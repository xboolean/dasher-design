# Dasher PWA · iOS + Android app-shell fix — implementation prompt (Vue)

Fix the mobile PWA so it behaves like a native app on **iOS (incl. Dynamic Island / notch)**
and **Android**. Stack: **Vue 3** (SPA / PWA). Two core defects to eliminate:

1. **Dynamic Island / notch overlaps the UI** (header sits under the island; bottom nav under
   the home indicator).
2. **The whole page scrolls / rubber-bands** instead of scrolling the intended list — body is
   acting as the scroller.

The fix is a **fixed app shell with exactly one internal scroll region**, plus safe-area
insets and correct viewport-height units. Apply globally, then per screen.

---

## 1. HTML HEAD — viewport + PWA metas

In `index.html` (the app entry):

```html
<!-- viewport-fit=cover is REQUIRED or env(safe-area-inset-*) all resolve to 0 -->
<meta name="viewport"
      content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1, user-scalable=no">

<!-- iOS standalone -->
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Dasher">

<!-- Android / theme -->
<meta name="theme-color" content="#15268f"> <!-- brand royal; match the hero so the bar blends -->
<meta name="mobile-web-app-capable" content="yes">
```

Notes:
- `black-translucent` makes the iOS status bar overlay content — looks right ONLY because we
  pad the top with the safe-area inset below (the blue hero then shows behind the island). If
  you prefer the system to reserve a solid bar, use `default` and the top inset becomes ~20px
  instead of overlapping.
- `maximum-scale/user-scalable=no` stops the double-tap-zoom + input-focus zoom jump on iOS.
  (Accessibility tradeoff — keep if the app is a controlled product UI.)
- Ensure `manifest.webmanifest` has `"display": "standalone"`, `"background_color"`,
  `"theme_color": "#15268f"`, and proper maskable icons (Android adaptive icon).

---

## 2. GLOBAL CSS — lock the document, define the shell

Add to the global stylesheet (e.g. `src/styles/app-shell.css`, imported once in `main.ts`):

```css
:root {
  /* JS fallback for old iOS that lacks svh; updated in main.ts */
  --vh: 1vh;
  --safe-top: env(safe-area-inset-top, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);
  --safe-left: env(safe-area-inset-left, 0px);
  --safe-right: env(safe-area-inset-right, 0px);
}

html, body, #app {
  height: 100%;
  margin: 0;
  overflow: hidden;            /* body NEVER scrolls → kills whole-page rubber-band */
  overscroll-behavior: none;
  position: fixed;             /* belt-and-suspenders against iOS body scroll */
  inset: 0;
  width: 100%;
  -webkit-text-size-adjust: 100%;
  -webkit-tap-highlight-color: transparent;
}

/* App shell: fixed full-viewport column. Prefer svh; fall back to --vh. */
.app-shell {
  position: relative;
  height: 100vh;               /* fallback */
  height: calc(var(--vh, 1vh) * 100); /* JS fallback */
  height: 100svh;              /* correct on iOS 15.4+ / modern Android */
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Fixed chrome — OUTSIDE the scroll region */
.app-header {
  flex: 0 0 auto;
  padding-top: var(--safe-top);          /* dodge island / notch */
  padding-left: var(--safe-left);
  padding-right: var(--safe-right);
}
.app-bottom-nav {
  flex: 0 0 auto;
  padding-bottom: var(--safe-bottom);    /* dodge home indicator */
  padding-left: var(--safe-left);
  padding-right: var(--safe-right);
}

/* THE ONE scroller per screen */
.app-scroll {
  flex: 1 1 auto;
  min-height: 0;               /* CRITICAL in a flex column or it won't scroll */
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-y: contain;  /* stop at edges, no scroll-chaining to body */
  touch-action: pan-y;             /* vertical pan only; stops horizontal misfire */
}
```

Rules (enforce in review):
- **Exactly one `.app-scroll` per screen.** Header + bottom nav are siblings outside it.
- **No `100vh`** anywhere except as the fallback line above — use `100svh` / `--vh`.
- Avoid nested `overflow:auto` unless required; nested scrollers are the #1 cause of "it
  scrolls the wrong thing" on iOS. If you need a horizontal rail (e.g. stories), give it
  `overflow-x:auto; overscroll-behavior-x: contain; touch-action: pan-x` and keep it short.
- Any `position: fixed` overlay (story viewer, bottom-sheet, payment confirm) must also respect
  insets: `padding-top: var(--safe-top)` / `padding-bottom: var(--safe-bottom)`.

---

## 3. JS — `--vh` fallback + visualViewport (main.ts)

For iOS < 15.4 (no `svh`) and keyboard/viewport changes:

```ts
function setVH() {
  const h = (window.visualViewport?.height ?? window.innerHeight);
  document.documentElement.style.setProperty('--vh', `${h * 0.01}px`);
}
setVH();
window.addEventListener('resize', setVH);
window.visualViewport?.addEventListener('resize', setVH);
window.addEventListener('orientationchange', () => setTimeout(setVH, 200));
```

(If you target only iOS 15.4+ and modern Android, `100svh` alone is enough and you can skip
this — but the fallback is cheap insurance.)

---

## 4. VUE — shell layout component

Create `AppShell.vue` used by every screen so the structure is guaranteed:

```vue
<template>
  <div class="app-shell">
    <header class="app-header"><slot name="header" /></header>
    <main class="app-scroll" ref="scroll"><slot /></main>
    <nav class="app-bottom-nav" v-if="$slots.nav"><slot name="nav" /></nav>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
const scroll = ref<HTMLElement | null>(null);
// expose scroll reset for route changes (see §5)
defineExpose({ scrollToTop: () => scroll.value?.scrollTo({ top: 0 }) });
</script>
```

Usage per screen:
```vue
<AppShell>
  <template #header><HomeHero /></template>
  <!-- default slot = the scrollable content -->
  <StoriesRail /> <Actions /> <LiveParcel /> ...
  <template #nav><BottomTabs active="home" /></template>
</AppShell>
```

- Header (e.g. the gradient `Hero`) gets the top safe-area inset automatically.
- `BottomTabs` goes in the `#nav` slot and gets the bottom inset automatically.
- The middle content is the only thing that scrolls.

---

## 5. VUE ROUTER — scroll position per route

Body-as-scroller usually means router scroll behavior is broken too. Since the scroller is now
`.app-scroll` (not window), Vue Router's `scrollBehavior` (which scrolls window) won't work —
reset manually:

```ts
// after each navigation, reset the active screen's .app-scroll to top
router.afterEach(() => {
  requestAnimationFrame(() => {
    document.querySelector('.app-scroll')?.scrollTo({ top: 0 });
  });
});
```
(Or keep a scroll-position map keyed by route for back-navigation restore.)

---

## 6. INPUT / KEYBOARD (iOS specifics)

- The `maximum-scale=1` meta prevents focus-zoom; alternatively give inputs `font-size: 16px`
  (iOS zooms on focus only when input font < 16px).
- When the keyboard opens, `visualViewport` resize fires → `--vh` updates → the shell shrinks
  instead of the keyboard covering the CTA. For sticky bottom CTAs, anchor them to the shell,
  not `position: fixed; bottom: 0` against the layout viewport.

---

## 7. ACCEPTANCE CHECKLIST

Test on a real iPhone with Dynamic Island (14 Pro+), an older notch iPhone, and an Android
device, **installed to home screen (standalone)**:
- [ ] `viewport-fit=cover` set; `env(safe-area-inset-*)` resolve to non-zero on notched devices.
- [ ] Header content clears the Dynamic Island / notch; nothing is occluded.
- [ ] Bottom nav clears the home indicator; tappable, not under the gesture bar.
- [ ] Only the content region scrolls; the page/body does NOT rubber-band as a whole.
- [ ] Reaching list top/bottom does not chain-scroll or bounce the shell.
- [ ] No `100vh` artifacts; layout correct in standalone and with the address bar (browser tab).
- [ ] Keyboard open: sticky CTA stays visible, layout shrinks via visualViewport, no zoom jump.
- [ ] Route changes reset scroll to top (or restore on back as desired).
- [ ] Overlays (story viewer, bottom-sheets, payment confirm) respect safe-area insets.
- [ ] Landscape / orientation change recomputes insets and height.

---

## 8. NOTE / ESCALATION
iOS PWA is the weakest target even when done right (limited push, no true splash control,
standalone quirks). If safe-area/scroll issues keep recurring per screen, evaluate wrapping the
PWA in **Capacitor** (one codebase, native shell handles insets/scroll/push/splash for both iOS
and Android) before investing further in PWA-specific workarounds. Not required for this fix —
the app-shell approach above resolves the reported problems — but keep it on the roadmap.
