# Prompt — Dasher “Simple Calculator” screen

Build a single mobile screen (390×844, web app, no native chrome) for a parcel-forwarding
service that ships goods **China → Russia (Гуанчжоу → Москва)**. UI language: Russian.

## Goal / product angle
Competitors’ shipping calculators quote prices that end up **higher** than the real charge at
pickup. Our differentiator is **trust**: the estimate IS the final price. The whole layout must
sell that. Instead of asking the user for weight/dimensions, they pick **predefined goods +
quantity**, and an honest price updates live.

## Layout (top → bottom)
1. **Gradient hero (~266px)** — holds the LIVE price so it’s always visible while picking goods:
   - Eyebrow: “ПРИМЕРНАЯ СТОИМОСТЬ ДОСТАВКИ” (uppercase, tracked).
   - Big price `54px bold` + `₽`. When nothing is selected, replace with prompt
     “Добавьте товары ниже, чтобы узнать цену”.
   - Subline: `≈ {weight} кг · 12–18 дней до Москвы`.
   - **Trust badge** (pill, translucent white): white check + “Финальная цена — при выдаче не доплачиваете”.
   - Decorative parcel box illustration, lower-right, slight rotation.
   - Floating glass top-nav titled “Калькулятор”.
2. **Body card** (rounded-top sheet overlapping hero):
   - **Route chip**: 🇨🇳 Гуанчжоу → 🇷🇺 Москва, with an “Изменить” link.
   - Section row: “Что отправляете?” + live counter `{count} товаров · {weight} кг`.
   - **Goods list** (white card, hairline dividers). Each row: emoji tile, name, sub + `≈ {kg} кг`,
     and a quantity control on the right. Selected rows get a light-blue background.
   - **Transparency note** (muted, with info icon): “Тариф авиа 1 090 ₽/кг · пошлина 0 ₽ (лимит 200 € не превышен) · упаковка и склад включены. Расчёт совпадает с финальной ценой.”
3. **Sticky CTA**: primary pill button — “Оформить · {price} ₽” when items chosen, else “Оформить доставку”.
4. Bottom tab bar (Главная / Калькулятор / Посылки / Профиль), Калькулятор active.

## Quantity control behavior
- qty 0 → a single outlined “＋” add button.
- qty ≥ 1 → compact stepper `[−] N [＋]` (− greys, ＋ blue). Decrementing past 1 removes the item.

## Data model
```js
RATE = 1090 // ₽ per kg (air)
CATALOG = [
  { id:'shoes',   emoji:'👟', name:'Кроссовки',  sub:'пара',          kg:1.0 },
  { id:'clothes', emoji:'👕', name:'Одежда',      sub:'футболка/худи', kg:0.4 },
  { id:'perfume', emoji:'🧴', name:'Парфюм',      sub:'флакон',        kg:0.5 },
  { id:'cosmet',  emoji:'💄', name:'Косметика',   sub:'набор',         kg:0.3 },
  { id:'tech',    emoji:'🎧', name:'Электроника', sub:'гаджет',        kg:0.4 },
  { id:'bag',     emoji:'👜', name:'Сумка',       sub:'шт',            kg:0.7 },
  { id:'watch',   emoji:'⌚', name:'Аксессуары',  sub:'шт',            kg:0.2 },
  { id:'toy',     emoji:'🧸', name:'Игрушки',     sub:'шт',            kg:0.5 },
]
```

## Pricing logic (keep it honest & transparent)
- `weight = Σ qty * kg`
- `count  = Σ qty`
- `price  = round(weight * RATE / 10) * 10`  // round to nearest 10 ₽
- Duty = 0 ₽ (under the 200 € / 31 kg duty-free limit); packaging & warehousing included.
- Format numbers with ru-RU thousands spaces (e.g. `2 180 ₽`).

## Visual system
- Type: Plus Jakarta Sans (UI), JetBrains Mono (numeric meta/labels).
- Brand: royal→cyan blue. Hero/price gradient `linear-gradient(135deg,#1d3da8,#2563eb,#38bdf8)`.
- Neutrals: ink `#0b1330`, body `#3b466b`, muted `#6b7592`, hairline `#e6e9f2`,
  field bg `#f3f5fb`, page bg `#f1f3f9`, accent blue `#2563eb`, blue-50 tint `#eef4ff`.
- Cards: radius 26, soft low-contrast shadows. Pills/steppers radius 999/14.
- Tone: clean, premium, restrained. Emoji only for goods/flags. No gradient-soup, no clutter.

## Interactions
- Live recompute of weight/count/price on every +/−.
- Default state should look populated (e.g. Кроссовки ×1, Парфюм ×2) so the screen reads complete.
- Reduced-motion safe; large 44px+ touch targets.

## Stack
Deliver as a self-contained **Vue 3** Single-File Component using `<script setup>` and the
Composition API:
- `ref`/`reactive` for the `qty` map; `computed` for `weight`, `count`, `price`, and formatted strings.
- Scoped styles (`<style scoped>`), or Tailwind utility classes if preferred — state your choice.
- No backend — pure client-side calc. No external UI libraries; plain SVG for icons.

Example state shape:
```js
import { ref, computed } from 'vue'
const qty = ref({ shoes: 1, perfume: 2 })
const inc = id => { qty.value[id] = (qty.value[id] || 0) + 1 }
const dec = id => { const v = (qty.value[id] || 0) - 1; v <= 0 ? delete qty.value[id] : qty.value[id] = v }
const weight = computed(() => CATALOG.reduce((s,c) => s + (qty.value[c.id]||0)*c.kg, 0))
const count  = computed(() => CATALOG.reduce((s,c) => s + (qty.value[c.id]||0), 0))
const price  = computed(() => Math.round(weight.value * RATE / 10) * 10)
const fmt = n => Math.round(n).toLocaleString('ru-RU')
```
```
