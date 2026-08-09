# Dasher · Отслеживание — implementation prompt (B list + G item detail)

You are implementing two screens in the Dasher parcel-forwarding app (China → Russia).
Build to this spec exactly. Mobile, 390px design width. Follow the existing design tokens
(brand royal→cyan blue, cool-slate neutrals, Plus Jakarta Sans, pill buttons, soft cards).

---

## CORE DOMAIN MODEL (read first — the whole task depends on this)

There are **two distinct entities**. Do not conflate them.

- **Item (товар)** — one product bought from a store. Fields: `id` (IT-xxxx), `name`,
  `name_original` (original zh/en), `category` (one of the 13-value enum), `declared_price`
  + currency (the customs value), `qty` (default 1), `weight`, `dims`, `store`,
  `source_url`, `photo_url`, `ai_status` ('recognized' | 'verified'), `parcel_id` (nullable).
  This is exactly what the AI parser produces.

- **Parcel (посылка)** — a shipment containing 1+ items. Fields: `id` (DSH-xxxx),
  `status` (lifecycle), `eta`, `weight_total`, `cost_goods`, `cost_shipping`, `recipient`,
  `tracking[]` (timeline), `items[]`.

**Lifecycle seam (critical):**
- `Выкуплен`, `На складе` → **item-level, pre-shipment.** The товар sits at the Guangzhou
  warehouse. It is NOT a parcel yet.
- `Отправлен`, `Таможня`, `Доставлен` → **parcel-level.** A parcel is born the moment items
  ship — alone, or consolidated via "Объединить".

---

## SCREEN B — Отслеживание list (CHANGE the existing screen)

Replace the old single flat list (which wrongly showed warehouse items as parcels) with a
**two-zone** screen driven by a segmented control.

### Layout
1. **Hero** (gradient, ~170px): eyebrow `{warehouseCount} на складе · {transitCount} в пути`,
   title **"Отслеживание"**.
2. **Segmented control** (full-width, 2 segments, selected = white pill + shadow, count badge):
   - **На складе** · count = number of warehouse items
   - **Посылки** · count = number of parcels

### Default selected segment (REQUIRED behavior)
When the user opens this screen (taps "Посылки" in the bottom nav), default the segment to
**"На складе" IF there is ≥1 warehouse item**; otherwise default to **"Посылки"**.
Rationale: warehouse items are the actionable ones (must be combined/shipped), so surface them first.

```js
const initialZone = warehouseItems.length > 0 ? 'warehouse' : 'parcels';
```

### Zone "На складе"
- If `warehouseItems.length >= 2`: show the blue **"Объединить"** promo banner
  (`{n} товаров на складе · Объедините — заплатите за одну отправку`, button → consolidation flow).
- List of **ItemRow**s. Each row: box thumbnail, `IT-xxxx` id + small "товар" tag, item name,
  `category · store · weight` subtitle, status pill (`На складе`/`Выкуплен`), declared price.
- Tapping a row → **Screen G (item detail)**.

### Zone "Посылки"
- Status sub-filter chips: **Все** / **В пути** / **Доставлены** (counts). "Все" default.
  `В пути` = statuses {Отправлен, Таможня}; `Доставлены` = {Доставлен}.
- List of **ParcelRow**s. Each row renders single vs multi:
  - **Single-item parcel**: box thumb, `DSH-xxxx`, **item name** as title, store as subtitle, status pill + eta.
  - **Multi-item parcel**: **stacked thumbnail with a ×N count badge**, `DSH-xxxx` + "Объединено"
    tag, title `"{N} товаров"` (Russian plural), subtitle = first 2 item names + `+{N-2}`,
    status pill + eta.
- Tapping a parcel → parcel detail (single-item → parcel detail directly; multi-item → parcel
  detail whose "Состав" list links onward to Screen G).

### Russian plural helper for "товар"
```js
function pluralItems(n){ const a=n%10,b=n%100;
  if(a===1&&b!==11) return 'товар';
  if(a>=2&&a<=4&&(b<10||b>=20)) return 'товара';
  return 'товаров'; }
```

---

## SCREEN G — Item detail (CREATE new screen)

Shows one товар — exactly the customs-declaration data the AI parser produced. Reached from
the warehouse ItemRow (B) and from a multi-item parcel's "Состав" list.

### Layout (top → bottom)
1. **Slim hero** (~150px): back arrow, centered title **"Товар"**, mono breadcrumb
   `в посылке #DSH-xxxx` (omit if item not yet in a parcel).
2. **Photo** — full-width image (rounded, ~208px). User-fillable slot; photo comes from the
   AI parser screenshot or the bot chat. (In the prototype this is an `<image-slot>`.)
3. **Name block**: large `name`, with `name_original` (zh/en) as a muted subline. Top-right
   **AI status badge**: green "AI · распознано" (`recognized`) or neutral "Проверено" (`verified`).
4. **Category chip** — single chip with the item's category (from the 13-value enum).
5. **"Данные для декларации" card** (rows):
   - **Заявленная стоимость** — emphasized (largest, bold). The customs value.
   - **Количество** — `{qty} шт`
   - **Вес** — mono
   - **Габариты** — mono
6. **"Источник" card** — store logo tile + `{store}` + truncated `source_url`, external-link
   icon → opens the product page.
7. **Backlink card** — "В составе посылки" → `#DSH-xxxx · {N} товаров`, chevron → parcel detail.
8. **Bottom CTAs**: secondary "Изменить данные" + primary "Готово".

### Category enum (13 values — must match parser + dropdown)
```
Одежда · Обувь · Сумки и аксессуары · Часы и украшения · Электроника ·
Телефоны и компьютеры · Бытовая техника · Косметика и парфюм · Дом и интерьер ·
Спорт и туризм · Детские товары · Авто-мото · Другое
```
(БАДы/медтовары excluded — пересылка запрещена; parser flags `is_prohibited` on the backend.)

---

## NAVIGATION SUMMARY
```
Bottom nav "Посылки"
   └─ Screen B (default segment = На складе if items exist)
        ├─ [На складе] ItemRow ─────────────► Screen G (item detail)
        └─ [Посылки]  ParcelRow
                       ├─ single item ──────► Parcel detail
                       └─ multi item ───────► Parcel detail
                                                 └─ "Состав" row ──► Screen G (item detail)
```

## ACCEPTANCE CHECKLIST
- [ ] B opens on "На складе" by default when ≥1 warehouse item exists, else on "Посылки".
- [ ] Warehouse items render as ITEMS (IT-id, "товар" tag), never with parcel status as if shipped.
- [ ] "Объединить" banner appears only in the warehouse zone and only with ≥2 items.
- [ ] Multi-item parcels show ×N badge + "{N} товаров" + name list; singles show the item name.
- [ ] "Посылки" sub-filters (Все/В пути/Доставлены) filter correctly by status group.
- [ ] G shows the customs declared price emphasized, plus name+original, category, qty,
      weight/dims, store+source link, AI status badge, and a backlink to its parcel.
