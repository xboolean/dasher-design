// Screen: Калькулятор доставки

function ScreenCalculator() {
  const t = window.dasherTokens;

  const Chip = ({ children, active }) => (
    <div style={{
      padding: '10px 16px',
      borderRadius: 999,
      background: active ? t.blue500 : t.fieldBg,
      color: active ? '#fff' : t.body,
      fontSize: 13, fontWeight: 700, letterSpacing: -0.1,
      whiteSpace: 'nowrap', flexShrink: 0,
    }}>{children}</div>
  );

  return (
    <MobileFrame>
      {/* Slim hero */}
      <Hero height={170}>
        <div style={{ position: 'absolute', bottom: 22, left: 24, right: 24, color: '#fff' }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1.6, opacity: 0.85, textTransform:'uppercase' }}>Калькулятор</div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.8, marginTop: 4, lineHeight: 1.05 }}>
            Сколько будет<br/>стоить доставка
          </div>
        </div>
      </Hero>

      {/* Content — scrollable card area */}
      <div style={{
        position: 'absolute', top: 150, left: 0, right: 0, bottom: 0,
        background: t.pageBg,
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        padding: '24px 16px 200px',
        overflow: 'hidden',
      }}>

        {/* Route card */}
        <Card style={{ padding: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, background: t.fieldBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>🇨🇳</div>
              <div>
                <div style={{ fontSize: 11, color: t.muted, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}>Откуда</div>
                <div style={{ fontSize: 15, fontWeight: 700 }}>Гуанчжоу</div>
              </div>
            </div>
            <div style={{ width: 36, height: 36, borderRadius: 18, background: t.blue50, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <svg width="16" height="14" viewBox="0 0 16 14" fill="none"><path d="M1 7h13m0 0l-5-5m5 5l-5 5" stroke={t.blue500} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, background: t.fieldBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>🇷🇺</div>
              <div>
                <div style={{ fontSize: 11, color: t.muted, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}>Куда</div>
                <div style={{ fontSize: 15, fontWeight: 700 }}>Москва</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Category chips */}
        <div style={{ marginTop: 18, fontSize: 11, fontWeight: 800, letterSpacing: 0.8, color: t.muted, textTransform: 'uppercase', padding: '0 6px' }}>Категория</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 10, overflow: 'hidden' }}>
          <Chip active>Одежда</Chip>
          <Chip>Обувь</Chip>
          <Chip>Электроника</Chip>
          <Chip>Аксессуары</Chip>
        </div>

        {/* Weight + dim card */}
        <Card style={{ padding: 0, marginTop: 18, overflow: 'hidden' }}>
          <div style={{ padding: '18px 18px 14px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>Вес</div>
            <div style={{ fontSize: 13, color: t.muted, fontWeight: 600 }}>≈ Nike Air Force × 2</div>
          </div>
          <div style={{ padding: '0 18px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.6, color: t.ink, fontVariantNumeric: 'tabular-nums' }}>1.8</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: t.muted }}>кг</div>
            </div>
            {/* Slider mock */}
            <div style={{ position: 'relative', height: 8, background: t.fieldBg, borderRadius: 8, marginTop: 10 }}>
              <div style={{ position: 'absolute', left: 0, top: 0, height: 8, width: '36%', borderRadius: 8, background: t.blue500 }}/>
              <div style={{ position: 'absolute', left: '36%', top: -8, width: 24, height: 24, borderRadius: 12, background: '#fff', boxShadow: '0 4px 10px -2px rgba(37,99,235,0.4), 0 0 0 4px ' + t.blue500, transform: 'translateX(-12px)' }}/>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 11, color: t.muted, fontFamily: t.mono }}>
              <div>0.1 кг</div><div>5 кг</div>
            </div>
          </div>
          <div style={{ height: 1, background: t.hairline }}/>
          <div style={{ padding: 18, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {[
              {l:'Длина', v: 32}, {l:'Ширина', v: 22}, {l:'Высота', v: 12}
            ].map((d) => (
              <div key={d.l} style={{ background: t.fieldBg, borderRadius: 14, padding: '12px 12px' }}>
                <div style={{ fontSize: 10, color: t.muted, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>{d.l}</div>
                <div style={{ marginTop: 2, display:'flex', alignItems:'baseline', gap: 4 }}>
                  <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.4, fontVariantNumeric: 'tabular-nums' }}>{d.v}</div>
                  <div style={{ fontSize: 11, color: t.muted, fontWeight: 600 }}>см</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Item value */}
        <Card style={{ padding: 18, marginTop: 14 }}>
          <div style={{ fontSize: 11, color: t.muted, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase' }}>Стоимость товара</div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 6 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: -0.8, fontVariantNumeric: 'tabular-nums' }}>12&nbsp;400</div>
              <div style={{ fontSize: 15, color: t.muted, fontWeight: 700 }}>₽</div>
            </div>
            <div style={{ fontSize: 12, color: t.muted, fontWeight: 600 }}>≈ ¥970</div>
          </div>
        </Card>

        {/* Result card */}
        <div style={{
          marginTop: 18, borderRadius: 28, padding: '22px 22px 24px',
          background: t.resultGradient, color: '#fff',
          boxShadow: t.shadowResult, position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -60, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%)' }}/>
          <div style={{ position: 'absolute', top: 8, right: -8, opacity: 0.96, transform: 'rotate(8deg)' }}>
            <ParcelBox size={120}/>
          </div>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.4, opacity: 0.85, textTransform:'uppercase' }}>Итого к&nbsp;оплате</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
            <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: -2, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>2&nbsp;980</div>
            <div style={{ fontSize: 24, fontWeight: 700, opacity: 0.85 }}>₽</div>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap: 6, marginTop: 8, opacity: 0.9, fontSize: 13, fontWeight: 600 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#fff" strokeOpacity="0.6" strokeWidth="2"/><path d="M12 7v5l3 2" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
            Доставка 12–18 дней до&nbsp;Москвы
          </div>
          <div style={{ height: 1, background: 'rgba(255,255,255,0.18)', margin: '16px 0' }}/>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
            {[
              ['Тариф · авиа', '1 980 ₽'],
              ['Страховка', '+ 240 ₽'],
              ['Таможенный сбор', '+ 760 ₽'],
            ].map(([k,v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.92, fontWeight: 600 }}>
                <span>{k}</span><span style={{fontVariantNumeric:'tabular-nums'}}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky CTA + tab bar */}
      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton>Оформить доставку</PrimaryButton>
      </div>
      <BottomTabs active="calc"/>
    </MobileFrame>
  );
}

window.ScreenCalculator = ScreenCalculator;

// =======================================================
// Simple calculator — pick predefined goods + quantity.
// Honest, live estimate shown in the hero. The whole
// pitch: "this is the final price, no surprises at pickup."
// =======================================================

function ScreenCalculatorSimple() {
  const t = window.dasherTokens;
  const RATE = 1090; // ₽ per kg — air, Гуанчжоу → Москва

  // Each good carries a realistic typical weight so the estimate is honest.
  const CATALOG = [
    { id: 'shoes',   emoji: '👟', name: 'Кроссовки',   sub: 'пара',    kg: 1.0 },
    { id: 'clothes', emoji: '👕', name: 'Одежда',       sub: 'футболка/худи', kg: 0.4 },
    { id: 'perfume', emoji: '🧴', name: 'Парфюм',       sub: 'флакон',  kg: 0.5 },
    { id: 'cosmet',  emoji: '💄', name: 'Косметика',    sub: 'набор',   kg: 0.3 },
    { id: 'tech',    emoji: '🎧', name: 'Электроника',  sub: 'гаджет',  kg: 0.4 },
    { id: 'bag',     emoji: '👜', name: 'Сумка',         sub: 'шт',      kg: 0.7 },
    { id: 'watch',   emoji: '⌚', name: 'Аксессуары',   sub: 'шт',      kg: 0.2 },
    { id: 'toy',     emoji: '🧸', name: 'Игрушки',       sub: 'шт',      kg: 0.5 },
  ];

  const [qty, setQty] = React.useState({ shoes: 1, perfume: 2 });

  const inc = (id) => setQty((q) => ({ ...q, [id]: (q[id] || 0) + 1 }));
  const dec = (id) => setQty((q) => {
    const v = (q[id] || 0) - 1;
    const n = { ...q };
    if (v <= 0) delete n[id]; else n[id] = v;
    return n;
  });

  const weight = CATALOG.reduce((s, c) => s + (qty[c.id] || 0) * c.kg, 0);
  const count  = CATALOG.reduce((s, c) => s + (qty[c.id] || 0), 0);
  const price  = Math.round((weight * RATE) / 10) * 10;
  const fmt    = (n) => Math.round(n).toLocaleString('ru-RU');
  const kgLabel = weight % 1 === 0 ? weight.toFixed(0) : weight.toFixed(1);
  const has = count > 0;

  // ---- compact quantity stepper ----
  const Stepper = ({ n, id }) => {
    if (!n) {
      return (
        <button onClick={() => inc(id)} style={{
          width: 40, height: 40, borderRadius: 14, flexShrink: 0,
          border: '1.5px solid ' + t.hairline, background: '#fff', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" stroke={t.blue500} strokeWidth="2.2" strokeLinecap="round"/></svg>
        </button>
      );
    }
    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0,
        background: '#fff', borderRadius: 14, padding: 3,
        boxShadow: t.shadowSoft,
      }}>
        <button onClick={() => dec(id)} style={{
          width: 34, height: 34, borderRadius: 11, border: 'none', cursor: 'pointer',
          background: t.fieldBg, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="14" height="14" viewBox="0 0 16 16"><path d="M2 8h12" stroke={t.ink2} strokeWidth="2.2" strokeLinecap="round"/></svg>
        </button>
        <div style={{ width: 26, textAlign: 'center', fontSize: 16, fontWeight: 800, color: t.ink, fontVariantNumeric: 'tabular-nums' }}>{n}</div>
        <button onClick={() => inc(id)} style={{
          width: 34, height: 34, borderRadius: 11, border: 'none', cursor: 'pointer',
          background: t.blue500, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/></svg>
        </button>
      </div>
    );
  };

  return (
    <MobileFrame>
      {/* Hero — holds the LIVE honest price. Always visible while you pick goods. */}
      <Hero height={266} style={{ background: t.resultGradient }}>
        <div style={{ position: 'absolute', top: 60, right: -10, opacity: 0.98, transform: 'rotate(8deg)', pointerEvents: 'none' }}>
          <img src="assets/box.svg" alt="" width={150} height={150 * 484/519} style={{ display: 'block' }} draggable={false}/>
        </div>
        <div style={{ position: 'absolute', left: 24, right: 24, bottom: 24, color: '#fff' }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.4, opacity: 0.85, textTransform: 'uppercase' }}>
            Примерная стоимость доставки
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6, minHeight: 56 }}>
            {has ? (
              <>
                <div style={{ fontSize: 54, fontWeight: 800, letterSpacing: -2, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{fmt(price)}</div>
                <div style={{ fontSize: 24, fontWeight: 700, opacity: 0.85 }}>₽</div>
              </>
            ) : (
              <div style={{ fontSize: 22, fontWeight: 700, opacity: 0.85, lineHeight: 1.2, paddingTop: 6 }}>
                Добавьте товары&nbsp;ниже,<br/>чтобы узнать&nbsp;цену
              </div>
            )}
          </div>
          {has && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8, fontSize: 13, fontWeight: 600, opacity: 0.92 }}>
              <span style={{ fontVariantNumeric: 'tabular-nums' }}>≈ {kgLabel} кг</span>
              <span style={{ opacity: 0.5 }}>·</span>
              <span>12–18 дней до Москвы</span>
            </div>
          )}
          {/* Trust strip — the differentiator */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 14,
            background: 'rgba(255,255,255,0.16)', borderRadius: 999, padding: '7px 14px 7px 10px',
            border: '1px solid rgba(255,255,255,0.22)',
          }}>
            <div style={{ width: 20, height: 20, borderRadius: 10, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="11" height="9" viewBox="0 0 11 9"><path d="M1 4.5L4 7.5L10 1" stroke={t.blue600} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: -0.1 }}>Финальная цена — при выдаче не доплачиваете</div>
          </div>
        </div>
      </Hero>

      {/* Body — pick goods */}
      <div style={{
        position: 'absolute', top: 248, left: 0, right: 0, bottom: 0,
        background: t.pageBg,
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        padding: '18px 16px 190px', overflow: 'hidden',
      }}>
        {/* Route chip */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: '#fff', borderRadius: 16, padding: '10px 14px',
          boxShadow: t.shadowCard,
        }}>
          <div style={{ width: 30, height: 30, borderRadius: 10, background: t.fieldBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🇨🇳</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: t.ink }}>Гуанчжоу</div>
          <svg width="20" height="12" viewBox="0 0 16 14" fill="none" style={{ flexShrink: 0 }}><path d="M1 7h13m0 0l-5-5m5 5l-5 5" stroke={t.mutedSoft} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <div style={{ width: 30, height: 30, borderRadius: 10, background: t.fieldBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🇷🇺</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: t.ink }}>Москва</div>
          <div style={{ marginLeft: 'auto', fontSize: 12, color: t.blue600, fontWeight: 700 }}>Изменить</div>
        </div>

        {/* Section label */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '18px 6px 10px' }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: t.ink, letterSpacing: -0.1 }}>Что отправляете?</div>
          <div style={{ fontSize: 11, color: t.muted, fontWeight: 700, fontFamily: t.mono }}>
            {has ? `${count} товаров · ${kgLabel} кг` : 'выберите товары'}
          </div>
        </div>

        {/* Goods list — tap +, adjust quantity */}
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          {CATALOG.map((c, i) => {
            const n = qty[c.id] || 0;
            return (
              <div key={c.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 14px',
                borderTop: i === 0 ? 'none' : '1px solid ' + t.hairline,
                background: n ? t.blue50 : 'transparent',
                transition: 'background 150ms',
              }}>
                <div style={{ width: 42, height: 42, borderRadius: 13, background: n ? '#fff' : t.fieldBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{c.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: t.ink, letterSpacing: -0.1 }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: t.muted, fontWeight: 600, marginTop: 1 }}>{c.sub} · ≈ {c.kg} кг</div>
                </div>
                <Stepper n={n} id={c.id}/>
              </div>
            );
          })}
        </Card>

        {/* Transparency note — reinforce honesty */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '14px 8px 0' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginTop: 1 }}><circle cx="12" cy="12" r="10" stroke={t.mutedSoft} strokeWidth="2"/><path d="M12 11v6" stroke={t.mutedSoft} strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="7.5" r="1.3" fill={t.mutedSoft}/></svg>
          <div style={{ fontSize: 11.5, color: t.muted, fontWeight: 600, lineHeight: 1.45 }}>
            Тариф авиа {fmt(RATE)} ₽/кг · пошлина 0 ₽ (лимит 200 € не превышен) · упаковка и склад включены. Расчёт совпадает с финальной ценой.
          </div>
        </div>
      </div>

      {/* Sticky CTA + tabs */}
      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton>{has ? `Оформить · ${fmt(price)} ₽` : 'Оформить доставку'}</PrimaryButton>
      </div>
      <BottomTabs active="calc"/>
    </MobileFrame>
  );
}

window.ScreenCalculatorSimple = ScreenCalculatorSimple;

// =======================
// City picker — choose destination city from a list
// =======================

function ScreenCalculatorCityPicker() {
  const t = window.dasherTokens;

  const popular = [
    { city: 'Москва',           tag: 'Центральный',     days: '12–16 дней' },
    { city: 'Санкт-Петербург',  tag: 'Северо-Западный', days: '13–17 дней' },
    { city: 'Екатеринбург',     tag: 'Уральский',       days: '14–19 дней' },
    { city: 'Новосибирск',      tag: 'Сибирский',       days: '15–20 дней' },
  ];
  const groups = [
    ['В', [
      { city: 'Владивосток',  tag: 'Дальневосточный', days: '7–10 дней' },
      { city: 'Волгоград',    tag: 'Южный',           days: '15–20 дней' },
      { city: 'Воронеж',      tag: 'Центральный',     days: '13–17 дней' },
    ]],
    ['К', [
      { city: 'Казань',       tag: 'Приволжский', days: '14–18 дней' },
      { city: 'Калининград',  tag: 'Северо-Западный', days: '17–22 дня' },
      { city: 'Краснодар',    tag: 'Южный',       days: '15–20 дней' },
      { city: 'Красноярск',   tag: 'Сибирский',   days: '14–19 дней' },
    ]],
    ['Н', [
      { city: 'Нижний Новгород',  tag: 'Приволжский', days: '13–17 дней' },
      { city: 'Новосибирск',      tag: 'Сибирский',   days: '15–20 дней' },
    ]],
    ['О', [
      { city: 'Омск',  tag: 'Сибирский', days: '15–20 дней' },
    ]],
  ];

  const Row = ({ city, tag, days, current }) => (
    <div style={{
      padding: '14px 16px',
      display: 'flex', alignItems: 'center', gap: 12,
      borderTop: '1px solid ' + t.hairline,
      background: current ? t.blue50 : 'transparent',
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.1, color: current ? t.blue700 : t.ink }}>{city}</div>
        <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 600 }}>{tag} · {days}</div>
      </div>
      {current ? (
        <div style={{ width: 22, height: 22, borderRadius: 11, background: t.blue500, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <svg width="11" height="9" viewBox="0 0 11 9"><path d="M1 4.5L4 7.5L10 1" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      ) : (
        <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke={t.mutedSoft} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
      )}
    </div>
  );

  const PopularChip = ({ city, days, active }) => (
    <div style={{
      padding: '12px 14px', borderRadius: 18,
      background: active ? t.blue500 : '#fff',
      color: active ? '#fff' : t.ink,
      boxShadow: active ? '0 8px 20px -8px rgba(37,99,235,0.5)' : t.shadowCard,
      display: 'flex', flexDirection: 'column', gap: 4,
      minWidth: 140, flexShrink: 0,
    }}>
      <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: -0.2 }}>{city}</div>
      <div style={{ fontSize: 10, fontWeight: 700, opacity: active ? 0.85 : 0.6, fontFamily: t.mono }}>{days}</div>
    </div>
  );

  return (
    <MobileFrame>
      <TopNav title="Город доставки" action={
        <div style={{ height: 36, padding: '0 14px', borderRadius: 18, background: t.fieldBg, color: t.body, display:'flex', alignItems:'center', fontSize: 13, fontWeight: 700 }}>
          Готово
        </div>
      }/>

      <div style={{
        position: 'absolute', top: 88, left: 0, right: 0, bottom: 0,
        padding: '14px 16px 230px', overflow: 'hidden',
      }}>
        {/* Search */}
        <div style={{
          background: '#fff', borderRadius: 18, height: 56,
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '0 18px',
          boxShadow: t.shadowCard,
          border: '1.5px solid ' + t.blue500,
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke={t.blue500} strokeWidth="2"/>
            <path d="M20 20l-3.5-3.5" stroke={t.blue500} strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <div style={{ flex: 1, fontSize: 16, fontWeight: 600, color: t.ink, letterSpacing: -0.1 }}>
            Каз<span style={{
              display: 'inline-block', width: 1.5, height: 18,
              background: t.blue500, verticalAlign: 'middle', marginLeft: 1,
              animation: 'blink 1s steps(2) infinite',
            }}/>
          </div>
          <div style={{ padding: '4px 10px', borderRadius: 999, background: t.fieldBg, fontSize: 11, color: t.muted, fontWeight: 700, fontFamily: t.mono }}>3 найдено</div>
        </div>

        {/* Use current location */}
        <div style={{
          marginTop: 12, padding: '12px 16px', borderRadius: 18,
          background: 'linear-gradient(135deg, #eef4ff 0%, #f3f6ff 100%)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 36, height: 36, borderRadius: 12, background: t.blue500, display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-7 8-13a8 8 0 10-16 0c0 6 8 13 8 13z" stroke="#fff" strokeWidth="2"/><circle cx="12" cy="9" r="3" stroke="#fff" strokeWidth="2"/></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: t.ink }}>Использовать моё местоположение</div>
            <div style={{ fontSize: 11, color: t.body, marginTop: 2, fontWeight: 600 }}>Москва · определена автоматически</div>
          </div>
        </div>

        {/* Popular cities */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '18px 6px 10px' }}>
          Популярные направления
        </div>
        <div style={{ display: 'flex', gap: 10, overflow: 'hidden' }}>
          {popular.map((p, i) => <PopularChip key={p.city} {...p} active={i === 0}/>)}
        </div>

        {/* All cities — alphabetical */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '20px 6px 10px' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>Все города · 142</div>
          <div style={{ fontSize: 12, color: t.blue600, fontWeight: 700 }}>А–Я</div>
        </div>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          {groups.map(([letter, items], gi) => (
            <div key={letter}>
              <div style={{
                padding: '10px 16px',
                background: t.fieldBg,
                fontSize: 12, fontWeight: 800, letterSpacing: 0.6, color: t.muted,
                borderTop: gi === 0 ? 'none' : '1px solid ' + t.hairline,
              }}>{letter}</div>
              {items.map((c, i) => (
                <Row key={c.city} {...c} current={c.city === 'Казань'}/>
              ))}
            </div>
          ))}
        </Card>
      </div>

      {/* Alphabet rail (decorative) */}
      <div style={{
        position: 'absolute', right: 6, top: 240, bottom: 230, zIndex: 10,
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        fontSize: 10, fontWeight: 800, color: t.mutedSoft, letterSpacing: 0.4,
        fontFamily: t.mono,
      }}>
        {'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ'.split('').map(c => (
          <div key={c} style={{ padding: '0 4px', color: c === 'К' ? t.blue600 : t.mutedSoft }}>{c}</div>
        ))}
      </div>

      <BottomTabs active="calc"/>
      <style>{`@keyframes blink { 0%, 50% { opacity: 1 } 50.01%, 100% { opacity: 0 } }`}</style>
    </MobileFrame>
  );
}

window.ScreenCalculatorCityPicker = ScreenCalculatorCityPicker;
