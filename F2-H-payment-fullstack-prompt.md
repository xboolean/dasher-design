# Dasher · F2 (parcel detail · awaiting payment) + H (pay shipping) — full-stack implementation prompt

Implement the **parcel shipping-payment** use case end-to-end: frontend screens **F2** and
**H**, plus the **backend** that drives them. Preserve the existing Dasher design system
(brand royal→cyan blue, cool-slate neutrals, Plus Jakarta Sans, soft rounded cards, pill
buttons, status pills). Concrete layout may differ from the prototype, but it must read as
the same app.

This prompt assumes the prototype components already exist (`ScreenParcelDetailMulti`,
`ScreenParcelPayment`, `StatusPill`, `Hero`, `Card`, `PrimaryButton`, `SecondaryButton`,
`TopNav`, `BottomTabs`). You are turning the static prototype into a working feature.

---

## 0. CRITICAL PRODUCT CONSTRAINTS (read first)

1. **Wallet/balance is NOT in the first releases.** Remove or **grey out** every
   balance-based payment path. Do **not** charge a "Dasher balance". The two live payment
   methods are **СБП (SBP / Система быстрых платежей)** and **bank card**. Any "Баланс
   Dasher" UI must be visibly disabled with a "Скоро" / "Скоро будет" tag — not selectable.
2. **Payment happens only after the warehouse picks & weighs the parcel.** Final weight,
   dimensions and shipping price are unknown until `picked`. The amount shown on H is the
   server's authoritative final price — never a client estimate.
3. **F2 already exists** as a layout but with the WRONG CTA actions and a **broken timeline**
   and **no payment entry element**. This prompt fixes those (see §3).

---

## 1. DOMAIN — parcel lifecycle & statuses

```
Item:   waiting_warehouse → warehouse
Parcel: picking → picked → require_payment → paid → shipped → received
```

- `picking` — warehouse is assembling/weighing. Weight/price NOT final. No payment yet.
- `picked` — physically assembled & weighed. Final weight/dims captured.
- `require_payment` — picked + price computed; **user action required**. (For the user, `picked`
  and `require_payment` are one moment: "parcel is ready, pay now". Treat both as "pay" on the
  client; the server may keep them distinct.)
- `paid` — shipping charged successfully → parcel proceeds to `shipped`.
- `shipped` / `received` — in transit / delivered.

**CTA rule on F2 (parcel detail):**
- status ∈ {`picked`, `require_payment`} → primary CTA = **"Оплатить · {amount} ₽"** → opens H.
- every other status → primary CTA = **"Открыть в боте"** (existing behavior).

---

## 2. BACKEND

### 2.1 Data model (additions to parcel)
```
parcel.status            enum (lifecycle above)
parcel.weight_estimate   grams      # shown while picking
parcel.weight_final      grams|null # set at picked
parcel.dims_final        {l,w,h}|null
parcel.shipping_cost     int|null   # kopecks; computed at picked, authoritative
parcel.cost_breakdown    [{label, amount, free?}]   # delivery, customs, packaging…
parcel.payment          {status, method, provider_id, paid_at}|null
```

### 2.2 Status transition: picked → require_payment
When a warehouse employee marks the parcel `picked`:
1. Persist `weight_final`, `dims_final`.
2. Compute `shipping_cost` from the final weight/dims + tariff; persist `cost_breakdown`.
3. Set status `require_payment`.
4. Notify the user (push / bot message): "Посылка #DSH-xxxx собрана, к оплате {amount} ₽".

### 2.3 Endpoints

```
GET  /parcels/{id}
  → parcel incl. status, weight_estimate|final, shipping_cost, cost_breakdown,
    payment, items[]. The client renders F2 / chooses the CTA from `status`.

POST /parcels/{id}/payment/intent
  body: { method: "sbp" | "card" }
  Precondition: status ∈ {picked, require_payment}. Else 409.
  Creates a payment intent with the PSP. Returns:
    method=sbp  → { payment_id, type:"sbp", qr_url, deeplink, expires_at }
    method=card → { payment_id, type:"card", confirmation_url | sdk_token }
  Amount is server-side = parcel.shipping_cost. NEVER trust a client amount.

GET  /parcels/{id}/payment/{payment_id}
  → { state: "pending" | "succeeded" | "failed" | "expired" }
  Client polls this (or receives a webhook-pushed SSE) after opening the SBP deeplink /
  finishing card entry.

POST /psp/webhook   (server-to-server, from the PSP)
  On "succeeded": mark parcel.payment.status=paid, parcel.status=paid → enqueue shipping.
  Idempotent on provider_id. This — not the client — is the source of truth for paid.
```

### 2.4 Payment methods (first release)
- **СБП**: create SBP QR / deeplink via your PSP (ЮKassa). On mobile web, open the
  `deeplink` (bank app) or show the `qr_url` for desktop.
- **Card**: PSP-hosted form / SDK (3-DS). Never collect PAN yourself.
- **Balance/wallet**: DO NOT IMPLEMENT. Leave a disabled placeholder only.

### 2.4.1 ЮKassa specifics (PSP = ЮKassa, самозанятый)

**Registration channel.** Because shipping price is NOT fixed (computed per parcel by
weight/volume), register the ЮKassa shop under **«Буду отправлять покупателям ссылку
на оплату»** (= выставление счётов / invoicing), NOT «На своём сайте» — the latter’s
moderation expects a fixed-price catalog. The API integration below works either way; the
invoicing channel just passes moderation for dynamic pricing. Provide the **Тарифы page +
calculator** as the pricing explanation during moderation.

**Self-employed (самозанятый) receipts (54-ФЗ).** Enable ЮKassa auto-generation of
self-employed receipts (чеки через «Мой налог»). The charged amount is a **service**
(доставка/консолидация), not transit of the goods’ value — label the receipt line accordingly.

**Create payment** (server-side, amount = `parcel.shipping_cost`, never client):
```
POST https://api.yookassa.ru/v3/payments
Auth: Basic base64(shopId:secretKey)
Idempotence-Key: <uuid per intent>
{
  "amount": { "value": "3620.00", "currency": "RUB" },
  "capture": true,
  "confirmation": { "type": "redirect", "return_url": "https://app.dasher/parcels/DSH-4830/pay/return" },
  "description": "Доставка посылки DSH-4830",
  "metadata": { "parcel_id": "DSH-4830" },
  "receipt": { ... self-employed receipt: customer contact + one service line ... }
}
```
- **СБП**: set `"confirmation": {"type":"qr"}` (or `payment_method_data: {"type":"sbp"}`) →
  response carries the SBP QR / `confirmation_url`; open the bank deeplink on mobile.
- **Card**: `"type":"redirect"` → redirect to `confirmation_url` (3-DS handled by ЮKassa).
- Response `id` = ЮKassa payment id; store it as `parcel.payment.provider_id`.

**Webhook** (`POST /psp/webhook`): subscribe to `payment.succeeded`, `payment.canceled`.
- Verify authenticity: re-fetch `GET /v3/payments/{id}` (or verify IP/notification), don’t
  trust the body blindly.
- On `payment.succeeded` → `parcel.payment.status=paid`, `parcel.status=paid` → enqueue shipping.
- Idempotent on ЮKassa `payment.id`.

### 2.5 Security / integrity
- Server is the single source of truth for `shipping_cost`. Client sends only `method`.
- `paid` flips **only** on a verified PSP webhook (signature-checked), never on client claim.
- Guard transitions: `/payment/intent` 409s unless status ∈ {picked, require_payment}.
- Idempotency: webhook + intent creation keyed by `provider_id` / idempotency-key.

---

## 3. FRONTEND — F2 (parcel detail · awaiting payment)

F2 = `ScreenParcelDetailMulti` rendered for status `require_payment`. **Fix three things:**

### 3.1 FIX the broken timeline
Render the lifecycle as 5 nodes: **Объединено · Сборка · Оплата · Отправлен · Получен**.
Drive node state off `parcel.status`, not hard-coded indices that break:
```
done    = node index < activeIndex(status)
active  = node index === activeIndex(status)
pending = node index > activeIndex(status)
activeIndex: picking→Сборка, require_payment→Оплата, paid/shipped→Отправлен, received→Получен
```
The **Оплата** node, when active (require_payment), is highlighted in the **action/orange**
accent (not blue) and its caption reads "требуется". Done nodes filled blue + check; pending
nodes muted. Verify the connecting rail spans all nodes and the active ring renders.

### 3.2 ADD the payment-entry element (missing today)
Above the summary, add a **"Собрана · взвешена"** banner (orange accent) shown ONLY when
status ∈ {picked, require_payment}:
- final weight (e.g. "2.85 кг — пересчитали по факту"),
- amount due ("3 620 ₽ к оплате"),
- it is the visual anchor for the pay action.
Also flip the 3 summary tiles from **estimate** ("Вес · оцен. ~2.7 кг", "~3 480 ₽") to
**final** ("Вес · факт 2.85 кг", "3 620 ₽") once `weight_final` exists.

### 3.3 FIX the CTA actions
- status ∈ {picked, require_payment}: primary = **"Оплатить · {amount} ₽"** → navigates to H
  (route `/parcels/{id}/pay`). Secondary = "Детали" (or remove).
- all other statuses: primary = **"Открыть в боте"** (deeplink to the bot), as before.
- The amount on the CTA comes from `parcel.shipping_cost` (server), formatted ru-RU.

---

## 4. FRONTEND — H (pay shipping)

Dedicated page (`ScreenParcelPayment`), NOT a popup, reached from F2's "Оплатить".
Route `/parcels/{id}/pay`.

### 4.1 Content (top→bottom)
1. `TopNav` "Оплата доставки" (back → F2).
2. Parcel mini-card: thumbnail (×N badge for multi), `#DSH-xxxx`, "Посылка · N товаров",
   status pill "Собрана · ждёт оплаты".
3. **Recalculation note** (blue): "Склад взвесил посылку: 2.85 кг вместо оценочных 2.7 кг.
   Стоимость пересчитана по факту." — justifies why payment is post-picking.
4. **Cost breakdown** card from `parcel.cost_breakdown` (Доставка авиа · вес, Таможенное
   оформление, Упаковка — бесплатно), then **"Итого к оплате {amount} ₽"**.
5. **Способ оплаты** (THE KEY CHANGE — no wallet):
   - **СБП** — primary, selected by default. Logo + "Оплата через банк". 
   - **Банковская карта** — second option (•• 4821 or "Новая карта").
   - **Баланс Dasher** — DISABLED placeholder: greyed row, lock/clock icon, tag **"Скоро"**,
     not tappable, `aria-disabled`. Do not show a balance number.
6. Sticky primary CTA: **"Оплатить · {amount} ₽"**.

### 4.2 Flow / states
```
idle → tap "Оплатить"
     → POST /payment/intent {method}
        method=sbp:  open bank deeplink / show QR sheet → poll GET payment → succeeded
        method=card: PSP form/3-DS → poll → succeeded
     → success overlay  ("Оплачено · посылка #DSH-xxxx уходит в отправку")
     → on return, F2 now shows status=paid/shipped, CTA back to "Открыть в боте"
failure/expired → error sheet, "Попробовать снова", stay on H
```
- Confirmation bottom-sheet before creating the intent is optional for card; for СБП you go
  straight to the bank deeplink/QR.
- The success state must be driven by the **payment poll/webhook result**, not an optimistic
  client flip.
- **Remove the old "Списать с баланса" / "Баланс после оплаты" UI entirely** (or behind a
  feature flag `wallet_enabled=false`).

### 4.3 Insufficient-funds branch — DROP for first release
Since there's no wallet, there is no "not enough balance" case. Remove that branch. (Card/СБП
either succeed or fail at the PSP; handle via the failure state, not a balance check.)

---

## 5. FEATURE FLAG
Gate wallet behind `wallet_enabled` (default **false**). When false: balance row disabled
("Скоро"), no balance math, methods = [СБП, card]. This lets you ship the wallet later
without touching this flow.

---

## 6. ACCEPTANCE CHECKLIST
- [ ] F2 timeline renders all 5 nodes with correct done/active/pending from `parcel.status` (no broken rail).
- [ ] F2 shows the orange "собрана · взвешена" payment-entry banner only for picked/require_payment.
- [ ] F2 summary tiles switch estimate→final once `weight_final` exists.
- [ ] F2 CTA = "Оплатить · {amount} ₽" only for picked/require_payment; "Открыть в боте" otherwise.
- [ ] H lists СБП (default) + card; "Баланс Dasher" is greyed with a "Скоро" tag and not selectable.
- [ ] No balance/wallet math anywhere; no "недостаточно средств" branch.
- [ ] Amount everywhere = server `parcel.shipping_cost`; client never computes or sends it.
- [ ] /payment/intent 409s unless status ∈ {picked, require_payment}.
- [ ] `paid` flips only on a signature-verified PSP webhook; success UI follows poll/webhook, not optimistic.
- [ ] After success, F2 reflects paid/shipped and reverts CTA to "Открыть в боте".
- [ ] Design matches the existing blue/slate system, Plus Jakarta Sans, pill buttons, status pills.
