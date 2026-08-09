# Dasher · Способ доставки (transport selection) — full-stack implementation prompt

Implement the **shipping-method selection** screen (plane vs train) and wire it through the
backend. Stack: **FastAPI**, **SQLAlchemy 2.x**, **Alembic**, **SQLAdmin**, frontend = the
existing Dasher mobile web app (React prototype components). Preserve the design system
(brand royal→cyan blue, cool-slate neutrals, Plus Jakarta Sans, soft rounded cards, pill
buttons). The screen `ScreenTransportSelect` already exists as a prototype — turn it into a
working, persisted step.

---

## 0. WHERE IT SITS IN THE FLOW

```
add items → (combine items, if several) → CHOOSE TRANSPORT → consolidation → payment
```

- Transport is chosen **before** the parcel goes to consolidation, for **every** parcel —
  single-item parcels (no combine step) included.
- The combine-summary screen (D) CTA "Способ доставки" opens this screen; this screen's CTA
  "На консолидацию" persists the choice and advances the parcel to `picking`.
- `shipping_type` is needed early because it changes **tariff, ETA, weight limit, and the
  allowed-contents rules** — and it feeds the price computed at `picked`.

---

## 1. BACKEND — add `shipping_type` to Parcel

### 1.1 Enum
```python
import enum
class ShippingType(str, enum.Enum):
    plane = "plane"   # авиа-карго
    train = "train"   # ЖД-карго
```

### 1.2 Model change (`Parcel`)
| Field | Type | Notes |
|---|---|---|
| `shipping_type` | `Enum(ShippingType)` **nullable** | NULL = not chosen yet. Set when the user confirms this screen. |
| `shipping_type_locked` | bool default False | optional: true once parcel left for consolidation, to forbid changes |

Keep it nullable (not a default) so "user hasn't chosen" is distinct from "chose plane".
Do NOT silently default to plane — force an explicit choice.

### 1.3 Alembic migration
- `op.add_column('parcels', sa.Column('shipping_type', sa.Enum('plane','train', name='shippingtype'), nullable=True))`
  - For PG: create the enum type first (`sa.Enum(...).create(bind, checkfirst=True)` in `upgrade`,
    `.drop(...)` in `downgrade`); autogenerate often misses enum creation.
  - For SQLite dev: the enum maps to a CHECK-constrained VARCHAR — fine.
- Optional `shipping_type_locked` boolean column, `server_default='false'`.
- Backfill existing rows: leave NULL (they predate the feature) — the app treats NULL as
  "needs selection" or, for already-shipped parcels, hides the step.

### 1.4 Tariff source (don't hard-code in the client)
Add a small server-owned tariff config per shipping type so the screen's numbers come from one
place (DB table or settings):
```
TARIFFS = {
  "plane": { "rate_rub_per_kg": 1090, "eta_days": [12, 18], "weight_limit_kg": 30 },
  "train": { "rate_rub_per_kg": 690,  "eta_days": [25, 35], "weight_limit_kg": 100 },
}
```
Expose via `GET /api/shipping-tariffs` so the UI renders live rates/ETA and the price engine
at `picked` uses the same source.

---

## 2. BACKEND — endpoints

```
GET /api/shipping-tariffs
  → { plane: {rate_rub_per_kg, eta_days:[min,max], weight_limit_kg, restrictions:[...]},
      train: {...} }
  Public. Drives the screen's stats + restriction lists.

PATCH /api/parcels/{id}/shipping-type
  body: { shipping_type: "plane" | "train" }
  Preconditions:
    - parcel belongs to the current user
    - parcel status is pre-consolidation (e.g. draft / combined / awaiting_transport) and
      shipping_type_locked == false; else 409.
  Effect: set parcel.shipping_type. Returns the updated parcel.
  (Does NOT advance status — choosing is reversible until the user confirms.)

POST /api/parcels/{id}/consolidate
  Precondition: parcel.shipping_type IS NOT NULL (else 422 "выберите способ доставки").
  Effect: shipping_type_locked = true; status → picking; enqueue warehouse consolidation.
  This is the screen's "На консолидацию" CTA target.
```

- Validate the body enum strictly; reject unknown values.
- Recompute/annotate the parcel's estimated price using the chosen tariff so detail screens
  can show "≈ X ₽ (самолёт)".
- The **final** price is still computed at `picked` from the **weighed** weight × the chosen
  type's rate — `shipping_type` is the input that selects the rate.

---

## 3. BACKEND — restrictions (allowed contents)

The plane/train "Ограничения" lists are product rules, not just copy. Keep them server-side so
they can change without an app release, and (optionally) so you can warn before consolidation:
```
restrictions: {
  plane: { forbidden: ["powerbank","li_battery_gt_100wh","liquids","perfume","aerosol","magnet"] },
  train: { forbidden: [], notes: ["perfume_limited","chemicals_limited"] }
}
```
*Optional safety check:* if any item in the parcel has a category/flag matching the chosen
type's `forbidden`, return a warning on `PATCH shipping-type` (or block `consolidate`) with a
clear message ("На самолёте нельзя пересылать пауэрбанки — выберите поезд").

---

## 4. SQLADMIN

- Add `shipping_type` (and `shipping_type_locked`) to the `Parcel` ModelView:
  `column_list` (show the value), `form_columns` (editable dropdown of plane/train).
- If you keep a DB-backed tariff table, add a `ShippingTariffAdmin` so staff can edit
  rate/ETA/limit/restrictions without a deploy. Otherwise tariffs live in settings.
- Render the value human-readably ("Самолёт"/"Поезд") via a `column_formatter`.

---

## 5. FRONTEND — `ScreenTransportSelect`

### 5.1 Data
- On mount, `GET /api/shipping-tariffs`; render rate/ETA/limit and the restriction lists from
  it (don't hard-code). Keep the marketing copy (taglines, "Лучше всего для", pros) client-side
  or move to the tariff payload if marketing wants to edit it.
- Pre-select from `parcel.shipping_type` if already set; else default to `plane` **visually**
  but treat "nothing persisted yet" as not-yet-chosen.

### 5.2 Interaction (already prototyped)
- Two toggle buttons **Самолёт / Поезд** swap the detail panel: illustration
  (`assets/plane.svg` / `assets/train.svg`), stat grid (Срок / Тариф / Лимит), Преимущества
  (green ✓) and Ограничения (red ✕), "Лучше всего для".
- Sticky CTA shows the selected type + rate.

### 5.3 Submit
- CTA "На консолидацию":
  1. `PATCH /api/parcels/{id}/shipping-type { shipping_type }` (if changed),
  2. then `POST /api/parcels/{id}/consolidate`.
  (Or a single confirm endpoint if you prefer — but keep "select" and "confirm" conceptually
  distinct so back-navigation doesn't accidentally consolidate.)
- On 422 "выберите способ доставки" → keep the user here. On a restriction warning → show a
  sheet offering to switch type.
- On success → navigate to the parcel detail (status now `picking`).

### 5.4 Reuse downstream
- Show the chosen type on parcel detail (F) and payment (H): a small chip "Самолёт · 12–18 дней"
  / "Поезд · 25–35 дней", and use its rate in the displayed shipping cost.

---

## 6. ACCEPTANCE CHECKLIST
- [ ] `Parcel.shipping_type` enum column added (nullable), migration applies on PG + SQLite.
- [ ] `GET /api/shipping-tariffs` returns rate/ETA/limit/restrictions for plane & train.
- [ ] `PATCH /parcels/{id}/shipping-type` sets the value, ownership + status guarded, strict enum.
- [ ] `POST /parcels/{id}/consolidate` 422s when shipping_type is NULL; else locks it and → picking.
- [ ] Screen renders live tariffs, toggles plane/train, persists choice, then consolidates.
- [ ] Chosen type surfaces on parcel detail + payment, and its rate drives the final price at picked.
- [ ] SQLAdmin shows/edits shipping_type; (optional) tariff table editable by staff.
- [ ] (Optional) forbidden-contents warning when an item conflicts with the chosen transport.
- [ ] Design matches the blue/slate system; illustrations from assets/plane.svg & train.svg.
