# Dasher · AI распознавание товара — LLM integration spec

Scope: the **AI распознавание товара** flow (screens A–G). A vision-language model reads a
marketplace screenshot (Poizon / Taobao / Tmall / Weidian / 1688 / Pinduoduo) and fills the
customs declaration. Three fields must be extracted from the image:

| Field | UI label | Type |
|---|---|---|
| `item_name` | Наименование | string (ru, translated) |
| `category`  | Категория   | enum (fixed list below) |
| `price`     | Заявленная стоимость | number + currency |

Everything below is the contract between the app (Pi5 API server) and the model.

---

## 1. Category enum (must match the searchable dropdown in screens E/G)

13 values, fixed order (БАДы/медтовары intentionally excluded — пересылка запрещена):

```
Одежда
Обувь
Сумки и аксессуары
Часы и украшения
Электроника
Телефоны и компьютеры
Бытовая техника
Косметика и парфюм
Дом и интерьер
Спорт и туризм
Детские товары
Авто-мото
Другое
```

The model must pick exactly one of these strings verbatim. Anything it can't place →
`"Другое"` with lowered confidence (never invent a new category label). If the item reads
as a БАД / медикамент / витамины, set `category="Другое"`, `is_prohibited=true` and explain
in `notes` — the app blocks the order rather than declaring it.

---

## 2. System prompt (send verbatim as the system message)

```
Ты — ассистент таможенного оформления сервиса Dasher (пересылка товаров Китай → Россия).
На вход ты получаешь ОДИН скриншот карточки товара из китайского маркетплейса
(Poizon/得物, Taobao, Tmall, Weidian, 1688, Pinduoduo). Твоя задача — извлечь данные
для таможенной декларации и вернуть СТРОГО валидный JSON по схеме ниже. Ничего, кроме
JSON, не выводи: ни пояснений, ни markdown, ни ```.

Извлеки три поля:
1. item_name — наименование товара на русском. Если на скриншоте оно на китайском или
   английском — переведи на русский и сохрани оригинал в item_name_original.
2. category — РОВНО одно значение из списка:
   ["Одежда","Обувь","Сумки и аксессуары","Часы и украшения","Электроника",
    "Телефоны и компьютеры","Бытовая техника","Косметика и парфюм","Дом и интерьер",
    "Спорт и туризм","Детские товары","Авто-мото","Другое"].
   Если товар не подходит ни под одну — "Другое".
   Если это БАД / медикамент / витамины / медтовары — category="Другое",
   is_prohibited=true (пересылка таких товаров запрещена).
3. price — заявленная стоимость. Верни число (amount) и валюту (currency: "RUB","CNY"
   или "USD"). Бери цену, по которой покупают товар. Если на экране несколько чисел
   (например ¥970 и 12 400 ₽) — верни то, что считаешь основной ценой, а ВСЕ найденные
   варианты перечисли в price_candidates.

Для КАЖДОГО поля верни confidence — число от 0 до 1, твоя честная уверенность:
- 1.0  — значение явно и однозначно видно на скриншоте.
- 0.6–0.85 — видно, но есть неоднозначность (текст обрезан/перекрыт UI, две цены,
  неочевидный перевод).
- < 0.6 — догадка по косвенным признакам.
- 0.0  — на скриншоте этого нет. Тогда value = null. НИКОГДА не выдумывай значение,
  которого не видно. Лучше null с confidence 0, чем галлюцинация.

Правила:
- store определи, если виден логотип/UI магазина; иначе store=null.
- Если это вообще не карточка товара (мем, переписка, пустой экран) — верни
  is_product_card=false и все поля null.
- Поле notes (одно короткое предложение на русском) — что мешало распознаванию, если
  что-то мешало; иначе "".
- Цена — только число, без пробелов-разделителей и символа валюты (12400, не "12 400 ₽").
```

---

## 3. Response schema (enforce with the server's structured-output / JSON mode)

```json
{
  "is_product_card": true,
  "is_prohibited": false,
  "store": "Poizon",
  "item_name":          { "value": "Nike Air Force 1 '07 Triple White", "confidence": 0.96 },
  "item_name_original": "Nike Air Force 1 '07 得物",
  "category":           { "value": "Обувь", "confidence": 0.93 },
  "price":              { "value": 12400, "currency": "RUB", "confidence": 0.58 },
  "price_candidates": [
    { "value": 12400, "currency": "RUB" },
    { "value": 970,   "currency": "CNY" }
  ],
  "notes": "На экране две цены — ¥970 и 12 400 ₽; неясно, какая для декларации."
}
```

> Use whatever your serving stack calls it: vLLM `guided_json` / `response_format`,
> Ollama `format`, llama.cpp GBNF grammar. Forcing the schema kills 90% of "almost-JSON"
> failures and lets you skip defensive parsing.

---

## 4. Confidence → routing (this is the threshold logic you asked about)

Two thresholds, applied **per field**, then rolled up to pick the screen.

```
HIGH  = 0.85   // green · "AI · распознано"
LOW   = 0.60   // yellow · "Проверьте"
```

Per field:
- `confidence >= HIGH` → trust it, render as a normal AI-filled field (green chip).  **→ C**
- `LOW <= confidence < HIGH` → render as a "Проверьте" field (yellow), pre-filled but
  flagged. If there are `price_candidates`, show them as the suggestion chips.        **→ E**
- `confidence < LOW` **or** `value == null` → field is empty/required, user must type.  **→ E/G**

Roll-up to choose the screen the user lands on:

| Condition | Screen |
|---|---|
| `is_product_card == false`, or `item_name` **and** `price` both below `LOW` | **F** Не распознано → offer retry / manual |
| all three fields `>= HIGH` | **C** Поля заполнены (happy path) |
| any field in `[LOW, HIGH)` or exactly one required field empty | **E** Низкая уверенность · проверка |
| user taps "заполнить вручную" anywhere | **G** Ручное заполнение |

`category` never blocks: if it's below `LOW`, default the chip to `Другое` and let the
user re-tap — don't send them to the error screen over a category alone.

Tune `HIGH`/`LOW` against a labeled set of ~100 real screenshots before launch. Start
strict (HIGH 0.85): a wrong-but-confident customs value is worse than one extra "проверьте".

---

## 5. Progress UI (screen B) — drive it from streaming, not a timer

**Recommendation: real staged progress, not a fake bar — and you get it almost for free
by streaming the response.**

A single VLM call gives no "% done" signal, so a numeric bar that climbs on a timer is a
lie (it'll hang at 90% on a slow request and finish instantly on a fast one — both erode
trust). But because you extract exactly **3 fields**, streaming the JSON gives you 3 real
milestones. Request with `stream: true` and advance the UI as keys arrive:

```
request sent ........... 0%   "Загружаем скриншот…"
first token ............ —    spinner → scanning line starts
"item_name" parsed ..... 1/3  "Нашли товар"        ✓
"category" parsed ...... 2/3  "Определили категорию" ✓
"price" parsed ......... 3/3  "Считали цену"        ✓
stream closed .......... done → navigate to C / E / F
```

Map that to what screen B already has:
- The 4-row checklist (`Поиск товара / Категория / Цена / Перевод`) → flip each row
  `pending → done` when its key lands in the stream. These become **real**, not scripted.
- The scanning-line + corner-bracket animation → keep as a pure decorative loop while the
  request is in flight (honest: it signals "working", not progress).
- **Drop the hard-coded `67% · ~3 сек`.** Replace with field count (`2 из 3 полей`) or
  nothing. If you must show a bar, make its width = `fieldsParsed / 3`.

If you can't stream (some setups don't stream multimodal cleanly), fall back to an
**indeterminate** animation (scanning line + "Анализируем изображение…") with NO percentage
and NO countdown. Indeterminate-but-honest beats determinate-but-fake.

Timeout: if no completion in ~15 s, stop and route to **F** with a retry button.

---

## 6. Where the model runs (hardware) — see chat for the full reasoning

- **Primary:** OpenAI-compatible VLM server (vLLM / Ollama / llama.cpp) running
  **Qwen3-VL-8B-Instruct** (or 4B) on the RTX 3080, on a **normal PC with its own ATX PSU**,
  on the LAN. The Pi5 stays the app/API server and POSTs the image over HTTP.
- **Fallback:** a cloud VLM (Qwen-VL cloud tier / GPT-4o-mini / Gemini Flash) when the
  local box is unreachable **or** when local confidence rolls up below `LOW` and you want a
  second opinion before showing the error screen.
- The Pi5 + eGPU-over-PCIe-HAT idea works as a hobby build but is the wrong place to put a
  user-facing dependency (PCIe x1, ARM driver pain, separate PSU anyway). Details in chat.
```
