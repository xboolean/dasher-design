// Home stories — Instagram-style story tray + fullscreen viewer.
// Two story types: 'video' (single motion slide) and 'images' (multi-slide,
// tap left/right to navigate). Opens with a smooth scale-from-icon transition.
// Story icons come in 4 style variants — see StoryIcon({variant}).

// ---- one-time injected CSS (keyframes, scrollbar hide) ----
(function injectStoriesCSS() {
  if (document.getElementById('dsh-stories-css')) return;
  const s = document.createElement('style');
  s.id = 'dsh-stories-css';
  s.textContent = `
    .dsh-stories-rail::-webkit-scrollbar{ display:none; }
    .dsh-stories-rail{ scrollbar-width:none; }
    @keyframes dshDrift { 0%{ transform:scale(1.08) translate(0,0);} 50%{ transform:scale(1.16) translate(-3%,-2%);} 100%{ transform:scale(1.08) translate(0,0);} }
    @keyframes dshShine { 0%{ transform:translateX(-120%);} 100%{ transform:translateX(220%);} }
    @keyframes dshPulse { 0%,100%{ opacity:.55; transform:scale(1);} 50%{ opacity:.95; transform:scale(1.06);} }
    @media (prefers-reduced-motion: reduce){
      .dsh-anim-drift,.dsh-anim-shine,.dsh-anim-pulse{ animation:none !important; }
    }
  `;
  document.head.appendChild(s);
})();

// ---- story data ----
const STORY_GRADS = {
  start:   'linear-gradient(160deg, #15268f 0%, #2453dc 55%, #4cb8ff 100%)',
  consol:  'linear-gradient(160deg, #0e7490 0%, #2563eb 60%, #38bdf8 100%)',
  poizon:  'linear-gradient(160deg, #111827 0%, #1f2937 60%, #374151 100%)',
  customs: 'linear-gradient(160deg, #7c2d12 0%, #ea580c 60%, #fb923c 100%)',
  promo:   'linear-gradient(160deg, #1d3da8 0%, #2563eb 45%, #22d3ee 100%)',
  review:  'linear-gradient(160deg, #134e4a 0%, #0d9488 60%, #2dd4bf 100%)',
};

const G = {
  box: c => <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 7l9-4 9 4-9 4z" stroke={c} strokeWidth="2" strokeLinejoin="round"/><path d="M3 7v10l9 4 9-4V7M12 11v10" stroke={c} strokeWidth="2" strokeLinejoin="round"/></svg>,
  merge: c => <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="2" y="9" width="9" height="9" rx="1.6" stroke={c} strokeWidth="2"/><rect x="13" y="3" width="9" height="9" rx="1.6" stroke={c} strokeWidth="2"/><path d="M9 14l5-5" stroke={c} strokeWidth="2" strokeLinecap="round"/></svg>,
  bag: c => <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 7h12l1 13H5L6 7z" stroke={c} strokeWidth="2" strokeLinejoin="round"/><path d="M9 7a3 3 0 016 0" stroke={c} strokeWidth="2"/></svg>,
  customs: c => <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-7h6v7" stroke={c} strokeWidth="2" strokeLinejoin="round"/></svg>,
  percent: c => <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M19 5L5 19" stroke={c} strokeWidth="2.4" strokeLinecap="round"/><circle cx="7.5" cy="7.5" r="2.5" stroke={c} strokeWidth="2"/><circle cx="16.5" cy="16.5" r="2.5" stroke={c} strokeWidth="2"/></svg>,
  star: c => <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3l2.7 6.3L21 10l-5 4.3L17.5 21 12 17.3 6.5 21 8 14.3 3 10l6.3-.7z" fill={c}/></svg>,
};

const STORIES = [
  {
    id: 'start', label: 'Как начать', type: 'images', grad: STORY_GRADS.start, glyph: G.box,
    slides: [
      { eyebrow: 'Шаг 1', title: 'Скопируйте адрес склада', text: 'Вставьте его в поле доставки китайского магазина.', slot: false },
      { eyebrow: 'Шаг 2', title: 'Добавьте товар', text: 'Скриншот карточки — ИИ распознает название, категорию и цену.', slot: true },
      { eyebrow: 'Шаг 3', title: 'Объедините и отправьте', text: 'Несколько товаров — одна посылка, одна оплата за вес.', slot: false },
    ],
  },
  {
    id: 'consol', label: 'Объединение', type: 'video', grad: STORY_GRADS.consol, glyph: G.merge,
    slides: [{ eyebrow: 'Видео · 6 сек', title: 'Платите за вес, а не за место', text: 'Склад объединяет ваши заказы в одну коробку.' }],
  },
  {
    id: 'poizon', label: 'Poizon', type: 'images', grad: STORY_GRADS.poizon, glyph: G.bag,
    slides: [
      { eyebrow: 'Гайд', title: 'Заказ с Poizon (得物)', text: 'Находим товар, проверяем размер, оформляем выкуп.' },
      { eyebrow: 'Оплата', title: 'Мы выкупаем за вас', text: 'Вы платите в рублях — мы оплачиваем в юанях на месте.', slot: true },
    ],
  },
  {
    id: 'customs', label: 'Таможня', type: 'images', grad: STORY_GRADS.customs, glyph: G.customs,
    slides: [
      { eyebrow: 'Без сюрпризов', title: 'Беспошлинный лимит', text: 'Пошлина 0 ₽, пока в пределах лимита по весу и стоимости.' },
      { eyebrow: 'Декларация', title: 'Заполняем за вас', text: 'ИИ готовит данные для таможни автоматически.' },
    ],
  },
  {
    id: 'promo', label: '−15%', type: 'images', grad: STORY_GRADS.promo, glyph: G.percent, accent: true,
    slides: [
      { eyebrow: 'Промо', title: '−15% на первую доставку', text: 'Промокод DASHER15 — применится при оплате.' },
    ],
  },
  {
    id: 'review', label: 'Отзывы', type: 'video', grad: STORY_GRADS.review, glyph: G.star, seen: true,
    slides: [{ eyebrow: 'Видео', title: '4 000+ доставок', text: 'Что говорят покупатели о Dasher.' }],
  },
];

// =========================================================
// Story icon — 4 style variants
// =========================================================
function StoryIcon({ story, variant = 'gradient', seen, onOpen }) {
  const t = window.dasherTokens;
  const isVideo = story.type === 'video';
  const ringOn = !seen;
  const brandRing = 'conic-gradient(from 210deg, #2563eb, #22d3ee, #4cb8ff, #2563eb)';
  const greyRing = t.hairline;

  // small type badge (video ▶ / images ▣)
  const TypeBadge = ({ size = 17, bottom = -1, right = -1 }) => (
    <div style={{ position: 'absolute', bottom, right, width: size, height: size, borderRadius: 99, background: isVideo ? t.orange : t.blue600, border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {isVideo
        ? <svg width="7" height="7" viewBox="0 0 8 8"><path d="M1 0.5v7l6-3.5z" fill="#fff"/></svg>
        : <svg width="8" height="8" viewBox="0 0 10 10"><rect x="2.5" y="0.5" width="6" height="6" rx="1" stroke="#fff" strokeWidth="1.2"/><rect x="0.6" y="2.6" width="6" height="6" rx="1" fill={t.blue600} stroke="#fff" strokeWidth="1.2"/></svg>}
    </div>
  );

  const Thumb = ({ d = 56 }) => (
    <div style={{ width: d, height: d, borderRadius: 99, background: story.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -8, right: -8, width: 36, height: 36, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.28), rgba(255,255,255,0))' }} />
      {story.glyph('#fff')}
    </div>
  );

  const label = <div style={{ fontSize: 11, fontWeight: 700, color: seen ? t.mutedSoft : t.body, marginTop: 6, textAlign: 'center', maxWidth: 70, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', letterSpacing: -0.1 }}>{story.label}</div>;

  const press = e => onOpen(story, e);
  const wrap = { border: 'none', background: 'transparent', padding: 0, cursor: 'pointer', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: t.font };

  // --- VARIANT: gradient ring (classic) ---
  if (variant === 'gradient') {
    return (
      <button onClick={press} style={wrap}>
        <div style={{ width: 68, height: 68, borderRadius: 99, padding: 3, background: ringOn ? brandRing : greyRing, position: 'relative' }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 99, padding: 2.5, background: '#fff' }}>
            <Thumb d={57} />
          </div>
          <TypeBadge size={20} bottom={2} right={2} />
        </div>
        {label}
      </button>
    );
  }

  // --- VARIANT: segmented ring (matches lifecycle progress motif) ---
  if (variant === 'segmented') {
    const n = story.slides.length;
    const seg = 360 / n, gap = n > 1 ? 9 : 0;
    const stops = [];
    for (let i = 0; i < n; i++) {
      const a0 = i * seg, a1 = (i + 1) * seg - gap;
      stops.push(`${ringOn ? '#2563eb' : t.hairline} ${a0}deg ${a1}deg`, `transparent ${a1}deg ${i * seg + seg}deg`);
    }
    return (
      <button onClick={press} style={wrap}>
        <div style={{ width: 68, height: 68, borderRadius: 99, position: 'relative', background: `conic-gradient(from -90deg, ${stops.join(',')})` }}>
          <div style={{ position: 'absolute', inset: 3.5, borderRadius: 99, padding: 2.5, background: '#fff' }}>
            <Thumb d={55} />
          </div>
        </div>
        {label}
      </button>
    );
  }

  // --- VARIANT: squircle tile (card-like, on-brand rounded) ---
  if (variant === 'squircle') {
    return (
      <button onClick={press} style={{ ...wrap, width: 66 }}>
        <div style={{ width: 66, height: 84, borderRadius: 20, position: 'relative', background: story.grad, overflow: 'hidden', boxShadow: ringOn ? '0 0 0 2.5px #fff, 0 0 0 4.5px ' + t.blue500 + ', ' + t.shadowCard : '0 0 0 2.5px #fff, 0 0 0 4px ' + t.hairline }}>
          <div style={{ position: 'absolute', top: -10, right: -10, width: 44, height: 44, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.3), rgba(255,255,255,0))' }} />
          <div style={{ position: 'absolute', top: 9, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>{story.glyph('#fff')}</div>
          {/* type badge top-right */}
          <div style={{ position: 'absolute', top: 7, right: 7, width: 18, height: 18, borderRadius: 99, background: 'rgba(255,255,255,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {isVideo ? <svg width="7" height="7" viewBox="0 0 8 8"><path d="M1 0.5v7l6-3.5z" fill={t.orange}/></svg>
                     : <svg width="8" height="8" viewBox="0 0 10 10"><rect x="2.5" y="0.5" width="6" height="6" rx="1" stroke={t.blue600} strokeWidth="1.3"/><rect x="0.6" y="2.6" width="6" height="6" rx="1" fill="#fff" stroke={t.blue600} strokeWidth="1.3"/></svg>}
          </div>
          {/* label inside, bottom */}
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 6px 6px', background: 'linear-gradient(to top, rgba(0,0,0,0.5), rgba(0,0,0,0))', fontSize: 10.5, fontWeight: 800, color: '#fff', textAlign: 'center', letterSpacing: -0.2, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{story.label}</div>
        </div>
      </button>
    );
  }

  // --- VARIANT: minimal (thin ring + type chip) ---
  return (
    <button onClick={press} style={wrap}>
      <div style={{ width: 64, height: 64, borderRadius: 99, padding: ringOn ? 2 : 1.5, background: ringOn ? brandRing : t.hairline, position: 'relative' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 99, padding: 2, background: t.pageBg }}>
          <Thumb d={ringOn ? 52 : 53} />
        </div>
        <div style={{ position: 'absolute', bottom: -3, left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 3, padding: '2px 7px', borderRadius: 999, background: '#fff', boxShadow: t.shadowCard }}>
          {isVideo ? <svg width="6" height="6" viewBox="0 0 8 8"><path d="M1 0.5v7l6-3.5z" fill={t.orange}/></svg>
                   : <svg width="7" height="7" viewBox="0 0 10 10"><rect x="2.5" y="0.5" width="6" height="6" rx="1" stroke={t.blue600} strokeWidth="1.4"/><rect x="0.6" y="2.6" width="6" height="6" rx="1" fill="#fff" stroke={t.blue600} strokeWidth="1.4"/></svg>}
          <span style={{ fontSize: 8, fontWeight: 800, color: isVideo ? t.orange : t.blue600, letterSpacing: 0.2 }}>{isVideo ? 'ВИДЕО' : story.slides.length}</span>
        </div>
      </div>
      <div style={{ marginTop: 9 }}>{label}</div>
    </button>
  );
}

// =========================================================
// Story tray (horizontal rail)
// =========================================================
function StoriesRow({ variant = 'gradient', seen = {}, onOpen }) {
  return (
    <div className="dsh-stories-rail" style={{ display: 'flex', gap: 14, overflowX: 'auto', padding: '2px 2px 6px', margin: '0 -2px' }}>
      {STORIES.map(s => (
        <StoryIcon key={s.id} story={s} variant={variant} seen={seen[s.id] || s.seen} onOpen={onOpen} />
      ))}
    </div>
  );
}

// =========================================================
// Fullscreen viewer — video + image-set, tap nav, progress, smooth open
// =========================================================
function StoryViewer({ story, origin, onClose }) {
  const t = window.dasherTokens;
  const [shown, setShown] = React.useState(false);
  const [si, setSi] = React.useState(0);
  const n = story.slides.length;
  const isVideo = story.type === 'video';
  const dur = isVideo ? 6000 : 4000;

  React.useEffect(() => { const r = requestAnimationFrame(() => setShown(true)); return () => cancelAnimationFrame(r); }, []);

  // auto-advance
  React.useEffect(() => {
    const id = setTimeout(() => next(), dur);
    return () => clearTimeout(id);
  }, [si]); // eslint-disable-line

  function close() { setShown(false); setTimeout(onClose, 360); }
  function next() { if (si < n - 1) setSi(si + 1); else close(); }
  function prev() { if (si > 0) setSi(si - 1); else setSi(0); }

  function onTap(e) {
    const x = e.nativeEvent.offsetX, w = e.currentTarget.offsetWidth;
    if (x < w * 0.32) prev(); else next();
  }

  const slide = story.slides[si];

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 90, background: '#05070f',
      transformOrigin: `${origin.ox}% ${origin.oy}%`,
      transform: shown ? 'scale(1)' : 'scale(0.12)',
      opacity: shown ? 1 : 0,
      transition: 'transform 380ms cubic-bezier(.16,1,.3,1), opacity 280ms ease',
      overflow: 'hidden', borderRadius: shown ? 0 : 36,
    }}>
      {/* media */}
      <div style={{ position: 'absolute', inset: 0, background: story.grad, overflow: 'hidden' }}>
        <div className={isVideo ? 'dsh-anim-drift' : ''} style={{ position: 'absolute', inset: 0, background: story.grad, animation: isVideo ? 'dshDrift 7s ease-in-out infinite' : 'none' }} />
        <div style={{ position: 'absolute', top: -60, right: -50, width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.22), rgba(255,255,255,0))' }} />
        {/* video sheen */}
        {isVideo && <div className="dsh-anim-shine" style={{ position: 'absolute', top: 0, bottom: 0, width: 120, background: 'linear-gradient(100deg, transparent, rgba(255,255,255,0.18), transparent)', animation: 'dshShine 3.4s ease-in-out infinite', transform: 'skewX(-12deg)' }} />}

        {/* big glyph / image slot */}
        <div style={{ position: 'absolute', top: '20%', left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          {slide.slot ? (
            <image-slot id={`story-${story.id}-${si}`} shape="rounded" radius="26" placeholder="Фото для сторис"
              style={{ display: 'block', width: '240px', height: '300px', boxShadow: '0 20px 50px -20px rgba(0,0,0,0.6)' }}></image-slot>
          ) : (
            <div className="dsh-anim-pulse" style={{ width: 120, height: 120, borderRadius: 34, background: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'dshPulse 2.6s ease-in-out infinite' }}>
              <div style={{ transform: 'scale(2.2)' }}>{story.glyph('#fff')}</div>
            </div>
          )}
        </div>

        {/* bottom caption */}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '120px 26px 40px', background: 'linear-gradient(to top, rgba(2,4,12,0.82) 18%, rgba(2,4,12,0) 100%)', color: '#fff' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px', borderRadius: 999, background: story.accent ? t.orange : 'rgba(255,255,255,0.18)', fontSize: 11, fontWeight: 800, letterSpacing: 0.3, textTransform: 'uppercase' }}>{slide.eyebrow}</div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.6, marginTop: 12, lineHeight: 1.12 }}>{slide.title}</div>
          <div style={{ fontSize: 14, fontWeight: 500, opacity: 0.9, marginTop: 8, lineHeight: 1.45, maxWidth: 320 }}>{slide.text}</div>
          {story.accent && si === n - 1 &&
            <div style={{ marginTop: 18, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 20px', borderRadius: 999, background: '#fff', color: t.blue700, fontSize: 14, fontWeight: 800 }}>
              Активировать промокод
            </div>}
        </div>
      </div>

      {/* tap zones (below chrome) */}
      <div onClick={onTap} style={{ position: 'absolute', inset: 0, zIndex: 2 }} />

      {/* top chrome: progress + header (above tap zones) */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 4, padding: '12px 12px 0', pointerEvents: 'none' }}>
        {/* progress segments */}
        <div style={{ display: 'flex', gap: 5 }}>
          {story.slides.map((_, i) => (
            <div key={i} style={{ flex: 1, height: 3, borderRadius: 3, background: 'rgba(255,255,255,0.32)', overflow: 'hidden' }}>
              <div key={i === si ? 'run' + si : 'static'} style={{
                height: '100%', borderRadius: 3, background: '#fff',
                width: i < si ? '100%' : i === si ? '100%' : '0%',
                transition: i === si ? `width ${dur}ms linear` : 'none',
                // start the active fill from 0 then grow: use a mount toggle
                animation: i === si ? `none` : 'none',
              }} ref={el => { if (el && i === si) { el.style.width = '0%'; requestAnimationFrame(() => { el.style.width = '100%'; }); } }} />
            </div>
          ))}
        </div>
        {/* header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
          <div style={{ width: 34, height: 34, borderRadius: 99, background: story.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: 'scale(0.85)' }}>{story.glyph('#fff')}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>{story.label}</div>
            <div style={{ fontSize: 10.5, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>{isVideo ? 'Видео' : `${si + 1} из ${n}`} · Dasher</div>
          </div>
          <button onClick={close} style={{ pointerEvents: 'auto', border: 'none', background: 'rgba(255,255,255,0.16)', width: 32, height: 32, borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// =========================================================
// Hook: wires the row to the viewer with origin-aware open
// =========================================================
function useStories() {
  const [seen, setSeen] = React.useState({});
  const [active, setActive] = React.useState(null); // { story, origin }

  function open(story, e) {
    let ox = 50, oy = 18;
    try {
      const r = e.currentTarget.getBoundingClientRect();
      const frame = e.currentTarget.closest('[data-frame]');
      const fr = frame.getBoundingClientRect();
      ox = ((r.left + r.width / 2) - fr.left) / fr.width * 100;
      oy = ((r.top + r.height / 2) - fr.top) / fr.height * 100;
    } catch (_) {}
    setSeen(s => ({ ...s, [story.id]: true }));
    setActive({ story, origin: { ox, oy } });
  }

  const viewer = active ? <StoryViewer story={active.story} origin={active.origin} onClose={() => setActive(null)} /> : null;
  return { seen, open, viewer };
}

// =========================================================
// Standalone demo row (for the comparison canvas section)
// =========================================================
function StoriesRowDemo({ variant = 'gradient', title }) {
  const t = window.dasherTokens;
  const s = useStories();
  return (
    <MobileFrame height={250}>
      <div style={{ padding: '20px 16px', height: '100%', background: t.pageBg }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 4 }}>{title}</div>
        <div style={{ fontSize: 13, color: t.mutedSoft, fontWeight: 600, marginBottom: 16 }}>Нажмите на сторис — откроется просмотр</div>
        <StoriesRow variant={variant} seen={s.seen} onOpen={s.open} />
      </div>
      {s.viewer}
    </MobileFrame>
  );
}

Object.assign(window, { STORIES, StoryIcon, StoriesRow, StoryViewer, useStories, StoriesRowDemo });
