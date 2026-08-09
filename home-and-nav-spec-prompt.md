# Prompt — Dasher “Главная” (Home dashboard) in Vue 3 + remove nav bars

You are implementing two changes in a **Vue 3** mobile web app for **Dasher**, a parcel-forwarding
service (**China → Russia**, Гуанчжоу → Москва). UI language: **Russian**. Mobile canvas is
**390px wide**. Use **Vue 3 `<script setup>` SFCs**, scoped styles (or Tailwind — state your choice),
plain inline SVG for icons, no UI libraries.

---

## PART 1 — Build the Home screen (`HomeView.vue`)

A logged-in dashboard. Top to bottom:

### 1. Greeting hero (compact, ~104px tall)
- Full-bleed brand gradient banner, white text.
- Left: a 48px glass avatar tile with initials **ИП**.
- Middle: small eyebrow **“Добрый день 👋”** + bold name **“Иван Петров”** (21px/800).
- Right: a 42px glass tile with a bell icon and a small pink unread dot (top-right of the bell).
- Keep it short — no balance widget here.

### 2. Body sheet
A page-colored sheet with a 32px rounded top, overlapping the hero by a few px, holding:

**a) Two primary action cards** — equal 2-col grid, gap 12, each 114px tall:
- **Добавить товар** — brand-gradient card, white text. A **white circular tile with a GREEN “+”
  (#16a34a) in the TOP-RIGHT corner**, title bottom-left + caption “Скриншот → ИИ заполнит”.
  (The green is a fixed semantic “add/positive” accent — it must NOT change when the brand palette
  changes.)
- **Мои заказы** — white card. Top row: a tinted parcel-icon tile (left) + a pill badge
  **“4 активные”** with a green dot (right). Bottom: title + caption “3 в пути · 1 на складе”.

**b) “Активная посылка” section** — uppercase label + “Все →” link, then a **live tracking strip**
(white card): square thumbnail, mono id “#DSH-4821 · Poizon”, title “Nike Air Force 1 '07”,
caption “Прибыл во Внуково · до 26 мая”, a status pill “Таможня”, and a **6-segment lifecycle
progress bar** (4 done = primary, 1 active = bright/cyan, 1 pending = hairline).

**c) “Адрес доставки” section** — uppercase label + “Изменить” link, then a card with two rows:
- Delivery row: 🇷🇺 tile, **“Москва”**, “Иван Петров · ул. Тверская, 12, кв. 48”, chevron.
- A tinted (blue-50) footer row: 🇨🇳 tile, **“Адрес склада в Китае”** + mono “DSH-U-1042 · укажите
  при заказе”, and a primary **“Копировать”** pill. (This warehouse address is the string users paste
  into Chinese stores — keep it one tap away.)

**d) “Помощь и сообщество” section** — uppercase label, then a **2-col grid of 4 horizontal cards**
(icon tile left, name + one-word caption right; ~58px tall each):
- **Telegram-канал** / “Новости” — paper-plane icon on Telegram blue (#229ED9)
- **Чат-бот** / “Оформление” — bot icon on brand primary
- **Общий чат** / “Комьюнити” — chat-bubble icon on blue-50
- **Поддержка** / “Онлайн” — headset icon on green-50, with a green online dot

### 3. Bottom tab bar
Floating dark pill, 4 tabs (Главная / Калькулятор / Посылки / Профиль), **Главная active**.

### Layout notes
- Static mobile frame (390px), NOT scrollable in the mock — everything must fit one viewport;
  keep cards compact (action cards 114px, support cards ~58px) so the support grid never collides
  with the tab bar.
- Use flex/grid with `gap` for all rows; never bare inline siblings.

---

## PART 2 — Remove the top nav bar from specific pages

The app has a floating pill top-nav component (back button · title · action). It eats vertical space
on small screens. **Rule of thumb: keep the top nav ONLY on form pages that have a Cancel/Done
action; remove it everywhere listed below and reclaim the freed space by shifting content up.**

**Remove the nav bar from:**
- **Калькулятор** — the goods calculator screen(s). *Exception: KEEP it on the “выбор города /
  город доставки” picker (it has a Готово action).*
- **Распознавание товара** — all AI-parser screens (keep the step progress indicator; just drop the
  nav and move the stepper + content up).
- **Отслеживание** — list, parcel detail, empty state, and the consolidation **summary/confirmation**.
  *Exception: KEEP it on the “Объединить в посылку” selection screen (it has an Отмена action).*
- **Профиль** — the profile screen and “Пополнение баланса”. *Exceptions: KEEP it on “Добавить
  карту” (Отмена) and “Редактировать карту” (Готово).*

**Do NOT touch** the nav on: Регистрация/Вход/сброс пароля, and Получатель screens.

**When removing a nav bar:**
- On **hero screens** (content sits below a gradient hero): just delete the floating nav; the hero
  already provides the title. Optionally pull hero content up to remove the gap the nav left.
- On **plain/white screens** (content was offset to clear the nav, e.g. `top: 88`): delete the nav
  AND shift the content block up (~56–64px) so it doesn’t leave a blank band.
- For the **Профиль** hero specifically: after removing the nav, shrink the blue hero (it had empty
  space where the nav was) and slide the overlapping balance card + content up to match.

---

## Visual system (shared)
- **Type:** Plus Jakarta Sans (UI), JetBrains Mono (ids / numeric meta).
- **Brand:** royal-blue → cyan. Primary `#2563eb`, deep `#1d3da8`, bright/cyan `#38bdf8`.
  Hero gradient `linear-gradient(155deg,#15268f,#2453dc,#2f7df3,#4cb8ff)`;
  card/result gradient `linear-gradient(135deg,#1d3da8,#2563eb,#38bdf8)`.
- **Neutrals:** ink `#0b1330`, body `#3b466b`, muted `#6b7592`, mutedSoft `#9aa3bf`,
  hairline `#e6e9f2`, field `#f3f5fb`, page `#f1f3f9`, blue-50 tint `#eef4ff`.
- **Semantic greens:** add/positive `#16a34a`, online dot `#22c55e`, soft green-50 `#dcfce7`.
- **Radii:** cards 18–26, hero sheet top 32, pills/dots 999. **Shadows:** soft, low-contrast.
- **Tone:** clean, premium, restrained. Emoji only for flags/greeting. No gradient-soup, no clutter.

Centralize colors/radii/shadows as design tokens (a JS object or CSS custom properties) so the brand
ramp lives in one place. Deliver self-contained SFCs; no backend.
