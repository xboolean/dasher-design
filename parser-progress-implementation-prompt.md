# Dasher · Screen B — streaming recognition progress (implementation prompt)

You are implementing the **AI распознавание товара · экран B** (the "идёт распознавание"
state) in the Dasher app. Replace the current FAKE progress (hard-coded `67% · ~3 сек` and a
static `width:67%` bar with scripted checklist states) with a **REAL, streaming-driven**
progress UI.

Preserve the existing visual language (brand royal→cyan blue, cool-slate neutrals, Plus
Jakarta Sans, soft cards, the photo frame with corner brackets + scanning line, the round
checklist bullets). The concrete layout MAY change — but it must still read as the same app.

---

## WHY THIS IS "BASICALLY FREE"

A single vision-model call gives no `% done` signal, so any numeric bar on a timer is a lie
(it hangs at 90% on a slow request, snaps shut on a fast one — both erode trust). But the
model returns a **structured JSON object with known keys**. If you request the response
**streamed**, you can advance the UI as each key is parsed out of the partial stream. The
milestones become *real* and you write almost no extra code — you're just listening to a
stream you already receive.

> If your serving stack can't stream multimodal cleanly: fall back to an **indeterminate**
> animation (scanning line + "Анализируем изображение…") with **NO percentage and NO
> countdown**. Honest-indeterminate beats fake-determinate. Do not reintroduce a timed bar.

---

## THE FIELDS (current parser output — 7 keys)

---

## BACKEND — FULL LIVE STREAM (DashScope → server → browser, httpx + FastAPI)

Two hops must both stream: **(1)** server ⇄ DashScope, **(2)** server ⇄ phone. Below adapts
the existing blocking `recognize()` (single `POST` + `resp.json()`) into a streaming one.

### What changes from the current code
- `client.post(...)` + `resp.json()`  →  `client.stream("POST", ...)` + `aiter_lines()`.
- Request body gains `"stream": True` (and `stream_options: {"include_usage": True}`).
- Instead of parsing once at the end, **accumulate the text** and watch for each key name
  appearing — that's the milestone signal. The authoritative parse + pydantic validation
  still happens ONCE at the end, on the full buffer (existing logic is preserved).

### Hop 1 — stream from DashScope, yield progress events

```python
# Keys in the ORDER the system prompt is told to emit them.
MILESTONES = ["is_product", "store", "item_name", "category", "price"]

async def recognize_stream(image_bytes: bytes):
    """Async generator. Yields ('progress', {done, total}) as keys arrive,
    a terminal ('result', ParsedItem) or ('error'/'gate', ...)."""
    payload = _build_payload(image_bytes, stream=True)           # + "stream": True
    payload["stream_options"] = {"include_usage": True}
    log.info("vision_ai.request", size=len(image_bytes), model=settings.vision_model_name)

    buf, seen = "", set()
    async with httpx.AsyncClient(timeout=settings.vision_timeout_seconds) as client:
        async with client.stream(
            "POST",
            f"{settings.vision_base_url}/chat/completions",
            headers={"Authorization": f"Bearer {settings.dashscope_api_key}"},
            json=payload,
        ) as resp:
            resp.raise_for_status()
            async for line in resp.aiter_lines():                # SSE: "data: {...}"
                if not line.startswith("data: "):
                    continue
                data = line[6:]
                if data == "[DONE]":
                    break
                choices = json.loads(data).get("choices") or []
                if not choices:
                    continue                                     # usage-only tail chunk
                buf += choices[0]["delta"].get("content", "")

                # milestone: a key is "done" once its name has appeared in the buffer
                for k in MILESTONES:
                    if k not in seen and f'"{k}"' in buf:
                        seen.add(k)
                        yield ("progress", {"done": len(seen), "total": len(MILESTONES)})

                # gates can short-circuit mid-stream (cheap substring checks)
                if '"is_product"' in buf and _peek_bool(buf, "is_product") is False:
                    yield ("gate", "F"); return
                if '"is_prohibited"' in buf and _peek_bool(buf, "is_prohibited") is True:
                    yield ("gate", "prohibited"); return

    # authoritative parse — REUSE existing logic, unchanged
    llm = VisionLLMResponse.model_validate(_parse_llm_json(buf))
    parsed = _map_to_parsed_item(llm)
    log.info("vision_ai.parsed", is_product_card=parsed.is_product_card,
             category=parsed.category.value, overall_confidence=parsed.overall_confidence)
    yield ("result", parsed)
```

`_peek_bool(buf, key)` = tolerant scan for `"key"\s*:\s*(true|false)`; returns None if the
value hasn't fully arrived yet. Keep your existing `_parse_llm_json` / `_map_to_parsed_item`
exactly — streaming is purely additive for progress; correctness still comes from the final
full-buffer parse.

> Keep `enable_thinking=False` (or omit reasoning) for the VL call — a thinking preamble
> streams tokens BEFORE the JSON starts, which would stall every milestone until it ends.
> Ask the model (system prompt) to output the JSON object first, keys in `MILESTONES` order.

### Hop 2 — relay to the browser as SSE (FastAPI)

```python
from fastapi.responses import StreamingResponse

@router.post("/recognize/stream")
async def recognize_sse(file: UploadFile):
    image_bytes = await file.read()

    async def events():
        async for kind, payload in recognize_stream(image_bytes):
            if kind == "progress":
                yield _sse("progress", payload)                  # {done,total}
            elif kind == "gate":
                yield _sse("route", {"to": payload}); return     # 'F' | 'prohibited'
            elif kind == "result":
                yield _sse("result", payload.model_dump())       # full ParsedItem
                yield _sse("route", {"to": "ready"})             # FE applies confidence routing

    return StreamingResponse(events(), media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})  # disable nginx buffering

def _sse(event: str, data: dict) -> str:
    return f"event: {event}\ndata: {json.dumps(data, ensure_ascii=False)}\n\n"
```

### Hop 2 — consume on the phone (EventSource)

```js
// POST the image first (or use fetch + ReadableStream if you must POST the file to the same call)
const es = new EventSource(`/recognize/stream?job=${jobId}`);
es.addEventListener("progress", e => {
  const { done, total } = JSON.parse(e.data);
  setProgress(done, total);                 // bar width = done/total, flip checklist rows
});
es.addEventListener("route", e => {
  const { to } = JSON.parse(e.data);        // 'F' | 'prohibited' | 'ready'
  es.close();
  navigate(to);                             // 'ready' → apply confidence routing → C / E
});
es.addEventListener("result", e => setResult(JSON.parse(e.data)));
```

> EventSource is GET-only. Either (a) POST the image to a job endpoint, get a `jobId`, then
> open the SSE GET with that id, or (b) skip EventSource and read the POST response body as a
> stream with `fetch()` + `response.body.getReader()`. Both are fine; (a) is simplest.

### Backend gotchas (these will bite on a Pi5 + reverse proxy)
- **Disable proxy buffering** or nothing streams: nginx `proxy_buffering off;` (or the
  `X-Accel-Buffering: no` header above); also `gzip off` for the SSE route.
- **No response-level gzip/deflate** on the stream — it buffers.
- **Heartbeat**: emit a `: ping\n\n` comment every ~10s so idle proxies don't drop the
  connection during a slow first token.
- **Timeout**: keep the 15s budget; on `httpx.ReadTimeout`/abort emit `route → F`.
- **One authoritative parse**: never trust mid-stream partials as the result — only for
  progress. The final `model_validate` is the source of truth.

---

## THE FIELDS — milestone reference

```
is_product            bool   — is this actually a product card? (gate)
is_prohibited         bool   — БАД/медтовар/запрещёнка? (backend safety gate)
store                 string|null
item_name             string — RU
item_name_original    string — original zh/en
category              enum (13 values)
price                 { value, currency }
```

(`item_name` + each field except the bools also carries a `confidence` 0..1 — used by the
routing logic on the NEXT screens, not by this progress UI.)

---

## STREAMING MILESTONE MAP

Request with streaming on. Drive the checklist + bar off keys appearing in the accumulating
JSON. Tell the model (system prompt) to emit keys in THIS order so milestones fire in a sensible
sequence. Five user-facing steps (collapse the two name keys into one, keep the two bool gates
mostly silent unless they fail):

| # | Fires when key parsed | Checklist label | Notes |
|---|---|---|---|
| 0 | request sent | "Загружаем скриншот…" | bar at 0, spinner/scan starts |
| 1 | `is_product` | "Проверяем карточку" | **gate**: if `false` → STOP, route to F (Не распознано) |
| 2 | `store` | "Определяем магазин" | store may be null — still mark done |
| 3 | `item_name` (+`item_name_original`) | "Распознаём товар" | flips done when name lands |
| 4 | `category` | "Категория" | — |
| 5 | `price` | "Считаем стоимость" | last visible step |
| — | `is_prohibited` | (no row) | **gate**: if `true` → route to "нельзя переслать" / backend block, not a progress step |
| ✓ | stream closes | — | navigate to C / E / F per routing rules |

**Progress value** = `parsedVisibleSteps / 5` (5 visible milestones). Never exceed the count of
keys actually parsed. The bar width animates between real milestones with a short CSS
transition (≤300ms) so it feels smooth without lying.

---

## REQUIRED BEHAVIOR

1. **Bar is real.** `width = (doneSteps / 5) * 100%`. No `setInterval` faking growth. No fixed
   `67%`. No `~N сек` countdown (a countdown is a fake promise — remove it).
2. **Checklist rows are real.** Each row is `pending → active → done`:
   - `active` = the next key we're waiting on (animated bullet/spinner).
   - `done` = its key has appeared in the stream (filled bullet + check).
   Flip them from the stream, not from a script.
3. **Caption** under the title shows honest counts, e.g. `3 из 5 полей` (not a percent+ETA).
   When 0 parsed: "Анализируем изображение".
4. **Scanning line / corner brackets** keep looping as pure decoration while the request is in
   flight — they signal "working", not progress. Gate the loop on reduced-motion.
5. **Gates short-circuit the stream:**
   - `is_product === false` → stop, go to **F** (Не распознано, retry/manual).
   - `is_prohibited === true` → stop, go to the prohibited/blocked state (backend refuses the
     order). Don't keep animating remaining steps.
6. **Timeout:** if the stream hasn't closed in ~15s, abort and route to **F** with a retry button.
7. **Reduced motion / print / no-JS:** show the end state (or a plain "Анализируем…"), never a
   frozen pre-animation frame.

---

## IMPLEMENTATION SKETCH (React-ish; adapt to the real stack)

```jsx
const STEPS = [
  { key: 'is_product', label: 'Проверяем карточку' },
  { key: 'store',      label: 'Определяем магазин' },
  { key: 'item_name',  label: 'Распознаём товар' },
  { key: 'category',   label: 'Категория' },
  { key: 'price',      label: 'Считаем стоимость' },
];

function useRecognitionStream(imageBlob) {
  const [seen, setSeen] = React.useState({});   // { key: true }
  const [route, setRoute] = React.useState(null); // 'F' | 'prohibited' | 'done'

  React.useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => { ctrl.abort(); setRoute('F'); }, 15000);

    streamRecognize(imageBlob, ctrl.signal, (partialJson) => {
      // partialJson = best-effort parse of accumulated stream
      const next = {};
      for (const s of STEPS) if (partialJson[s.key] !== undefined) next[s.key] = true;
      setSeen(next);
      if (partialJson.is_product === false)   { ctrl.abort(); setRoute('F'); }
      if (partialJson.is_prohibited === true) { ctrl.abort(); setRoute('prohibited'); }
    }, (finalJson) => {
      setRoute(finalJson.is_product === false ? 'F'
             : finalJson.is_prohibited     ? 'prohibited'
             : 'done'); // caller then applies confidence routing → C / E / F
    });

    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [imageBlob]);

  const doneCount = STEPS.filter(s => seen[s.key]).length;
  return { seen, doneCount, pct: (doneCount / STEPS.length) * 100, route };
}
```

```jsx
// bar
<div className="track"><div className="fill" style={{ width: pct + '%', transition: 'width 280ms ease' }}/></div>
// caption
<span>{doneCount === 0 ? 'Анализируем изображение' : `${doneCount} из ${STEPS.length} полей`}</span>
// checklist
{STEPS.map((s, i) => {
  const state = seen[s.key] ? 'done'
              : i === doneCount ? 'active'   // next awaited
              : 'pending';
  return <ChecklistRow key={s.key} label={s.label} state={state}/>;
})}
```

> `streamRecognize` wraps your serving stack's streaming endpoint (vLLM/Ollama
> `stream:true` + `guided_json`, etc.), accumulates the text, and calls back with a
> best-effort partial JSON parse on each chunk. Forcing the JSON schema server-side keeps
> partial parses well-formed enough to detect which keys have arrived.

---

## ACCEPTANCE CHECKLIST
- [ ] No hard-coded percentage, no `~N сек` countdown, no `setInterval`-driven width.
- [ ] Bar width = parsed-visible-steps / 5, animated only between real milestones.
- [ ] Checklist rows flip pending→active→done from the actual stream.
- [ ] `is_product === false` short-circuits to F; `is_prohibited === true` short-circuits to the blocked state.
- [ ] On stream close, hands off to the confidence-based routing (C / E / F).
- [ ] 15s timeout → F with retry.
- [ ] Reduced-motion / no-JS shows a sane state, not a frozen 0% frame.
- [ ] Visual style (blue gradient, scan line, corner brackets, round check bullets, Plus Jakarta Sans) preserved.
