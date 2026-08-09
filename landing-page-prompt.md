# Dasher · Landing page — implementation prompt

Build a **marketing landing page** for **Dasher** — a parcel-forwarding / delivery web app
(users order goods from foreign stores, Dasher buys, consolidates and ships them; the app has
AI-powered order parsing, delivery-cost calculator, tracking, tariffs, payments).

Single static page (HTML/CSS/JS or React — implementer's choice), desktop + mobile responsive.
**All copy in Russian**, except the app name **"Dasher"** (always Latin).

---

## 1. DESIGN SYSTEM (mandatory — do not invent your own)

The page must look like it belongs to the existing Dasher app. Use these tokens exactly.

### 1.1 Color

```
Brand blues:  #1d3da8 (blue700) · #2453dc (blue600) · #2563eb (blue500)
              #3b82f6 (blue400) · #60a5fa (blue300) · #dbeafe (blue100) · #eef4ff (blue50)
Cyan accent:  #38bdf8
Hero gradient:        linear-gradient(155deg, #15268f 0%, #2453dc 38%, #2f7df3 70%, #4cb8ff 100%)
Hero gradient (soft): linear-gradient(160deg, #2453dc 0%, #3b82f6 50%, #5cc1ff 100%)
Result gradient:      linear-gradient(135deg, #1d3da8 0%, #2563eb 50%, #38bdf8 100%)

Neutrals (cool slate):
  ink #0b1330 · ink2 #1f2a4d · body #3b466b · muted #6b7592 · mutedSoft #9aa3bf
  hairline #e6e9f2 · fieldBg #f3f5fb · cardBg #ffffff · pageBg #f1f3f9 · pageWarm #f6f7fb

Accents: orange #f97316 · beak/amber #f59e0b (use sparingly — mascot & small highlights only)
```

Rules: white/light sections on `pageBg`/`pageWarm`; one or two full-bleed sections use the
hero gradient with white text. No other hues. No dark mode.

### 1.2 Type

```
font: "Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif
mono: "JetBrains Mono", ui-monospace, monospace   (numbers/labels only, sparingly)
```

Load Plus Jakarta Sans (400/600/700/800) from Google Fonts. Headings: 700–800, tight
letter-spacing (−0.02em), color `ink`. Body: 400–500, color `body`. Landing scale: hero H1
~56–72px desktop / 34–40px mobile; section titles ~36–44px; body 17–19px.

### 1.3 Shape & elevation

```
Radii:  cards 26px · inputs 18px · nav pill 28px · chips/buttons 999px (full pill)
Shadows:
  soft:  0 6px 18px -6px rgba(15,31,71,.10), 0 2px 4px -2px rgba(15,31,71,.06)
  float: 0 14px 32px -12px rgba(15,31,71,.18), 0 4px 10px -4px rgba(15,31,71,.08)
  card:  0 8px 24px -10px rgba(15,31,71,.10), 0 2px 6px -2px rgba(15,31,71,.04)
  hero:  0 22px 48px -16px rgba(37,99,235,.45)
```

### 1.4 Component language (mirror the app)

- **Buttons**: full-pill. Primary = solid `blue600` bg, white text, shadowFloat. Secondary =
  white bg, `blue600` text, 1px hairline border. Height ≥ 52px, generous horizontal padding.
- **Cards**: white, 26px radius, shadowCard, 20–28px padding. No colored left borders.
- **Nav**: floating detached pill header (white, 28px radius, shadowSoft) that stays fixed on
  scroll — same treatment as the app's TopNav/BottomTabs.
- **Chips/badges**: full-pill, tinted bg (e.g. `blue50` bg + `blue700` text).
- **Mascot**: Dasher has a line-art penguin mascot (heart-shaped head, amber beak). Use the
  existing SVG assets (`assets/penguin-waving.svg`, `assets/penguin-photo.svg`,
  `assets/penguin-letter.svg`) in the hero and at most one other section. Do NOT redraw it.
- No emoji. No gradients other than the three listed. No stock-photo imagery — use app-screen
  mockups (390px-wide rounded mobile canvas, radius ~40px, shadowFloat) and the penguin.

---

## 2. PAGE STRUCTURE (top → bottom)

### 2.1 Fixed header
Floating pill: Dasher wordmark + penguin glyph left; anchor links «Возможности»,
«Тарифы», «Как это работает», «FAQ»; right — primary pill button **«Открыть приложение»**
linking to the web app URL (make it a constant `APP_URL` at the top of the file).

### 2.2 Hero — «зачем нужен Dasher»
Full-bleed hero gradient. Must clearly state the app's point in one sentence, e.g.:

- H1: **«Доставка покупок из-за рубежа — просто и честно»**
- Sub: «Dasher выкупает, консолидирует и доставляет ваши заказы. Честный расчёт стоимости
  ещё до оформления — без скрытых комиссий.»
- Primary CTA «Открыть приложение» (white pill, `blue700` text) + secondary «Рассчитать
  доставку» (ghost, white border) anchoring to the calculator/advantages section.
- Right side: mobile mockup of the app home screen (placeholder screenshot slot) + waving
  penguin. Feel free to use a real screenshot placeholder (`<img>` with clear TODO comment).

### 2.3 Advantages — «Почему Dasher» (vs competitors)
Section title + 3 large cards (grid 3-up desktop, stacked mobile). Exactly these three
advantages, each with a short supporting paragraph:

1. **«Честный расчёт стоимости доставки»** — точная цена по весу и габаритам до оплаты;
   никаких скрытых сборов; калькулятор в приложении.
2. **«Цены ниже рынка»** — тарифы дешевле, чем у конкурентов; сравнение/экономия в цифрах
   (использовать placeholder-цифры с TODO-комментарием, не выдумывать реальные).
3. **«Удобное приложение с ИИ-функциями»** — ИИ сам распознаёт заказ по ссылке или скриншоту,
   заполняет данные, распознаёт товары по фото.

Icons: simple line icons in `blue600` inside `blue50` pill circles (48–56px). No emoji.

### 2.4 Как это работает
3–4 numbered steps (заказ → выкуп → склад/консолидация → доставка и трекинг), horizontal on
desktop. Steps connected visually by the glowing path (see §3).

### 2.5 ИИ-функции (highlight)
One gradient (heroGradientSoft) full-width band: «ИИ, который делает всё за вас» — вставка
скриншота парсера + penguin-photo asset. One CTA.

### 2.6 FAQ
5–6 collapsible questions (native `<details>` ok, styled as cards). Placeholder answers with
TODO comments where real policy data is needed.

### 2.7 Final CTA + footer
Gradient card: «Начните экономить на доставке уже сегодня» + «Открыть приложение».
Footer on `ink` bg: wordmark, nav links, контакты/e-mail placeholder, «© 2026 Dasher».
Define `a { color }` / `a:hover` styles from the palette.

---

## 3. SCROLL EFFECT — glowing path / fading tail (signature feature)

A luminous path follows the user while scrolling:

- An SVG path (or canvas) running down the page — a smooth curved line weaving between
  sections (left ↔ right), stroke = resultGradient colors, with a soft glow
  (`filter: drop-shadow(0 0 12px rgba(56,189,248,.55))`).
- Progress is bound to scroll: use `stroke-dasharray`/`stroke-dashoffset` driven by
  `scrollY / (docHeight − viewport)` in a `requestAnimationFrame` scroll handler. The head of
  the line sits roughly at the viewport's vertical center; behind the head the stroke **fades
  out** (mask or gradient stroke) — a comet-like fading tail.
- The path should visually connect hero → advantages → steps → final CTA (pass near/through
  the step numbers in §2.4).
- Performance: transform/stroke updates only, passive scroll listener + rAF throttle, no
  layout thrash. Disable entirely under `@media (prefers-reduced-motion: reduce)` and hide on
  screens < 768px if it clutters.

---

## 4. GENERAL REQUIREMENTS

- Language: **всё по-русски**, кроме «Dasher». Тон — дружелюбный, уверенный, без канцелярита
  и без англицизмов, где есть русское слово.
- Semantic HTML (`header/main/section/footer`), unique `id` per section for anchor nav.
- Smooth-scroll for anchors (CSS `scroll-behavior: smooth`).
- Meta: `<title>Dasher — доставка покупок из-за рубежа</title>`, description, og-tags,
  favicon placeholder.
- Subtle reveal-on-scroll animations (IntersectionObserver, fade+rise ≤ 24px, 400–500ms),
  also gated by `prefers-reduced-motion`.
- Lighthouse-friendly: no heavy libs; vanilla JS or one small framework max.
- Every place needing real data (screenshots, prices, contacts, FAQ answers, APP_URL) —
  clear `TODO:` comment, do not fabricate.
