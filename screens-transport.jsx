// Screen: Способ доставки — choose plane vs train BEFORE consolidation.
// Flow: combine items (if several) → ВЫБОР ТРАНСПОРТА → consolidation → payment.
// Applies to single- and multi-item parcels alike. Interactive: tap Самолёт/Поезд
// to swap the detail panel. Illustrations: assets/plane.svg, assets/train.svg.

const TRANSPORT = {
  plane: {
    key: 'plane', name: 'Самолёт', sub: 'Авиа-карго',
    img: 'assets/plane.svg', ratio: 549 / 723,
    accent: '#ea580c', tint: '#fff4ed', tintBorder: '#fed7aa',
    eta: '12–18 дней', etaShort: '2–3 нед', rate: '1090 ₽/кг', limit: 'до 30 кг',
    tagline: 'Самый быстрый способ. Дороже и со строгими ограничениями по составу.',
    pros: [
      'Самая быстрая доставка до России',
      'Подходит для срочных и ценных заказов',
      'Меньше перегрузок — ниже риск повреждений',
    ],
    cons: [
      'Нельзя: пауэрбанки, литиевые батареи > 100 Вт·ч',
      'Нельзя: жидкости, парфюм, аэрозоли, магниты',
      'Строже таможенный и авиационный контроль',
      'Самый высокий тариф за килограмм',
    ],
    bestFor: 'Одежда, обувь, электроника без встроенных батарей и жидкостей.',
  },
  train: {
    key: 'train', name: 'Поезд', sub: 'ЖД-карго',
    img: 'assets/train.svg', ratio: 549 / 729,
    accent: '#2563eb', tint: '#eef4ff', tintBorder: '#bfd3ff',
    eta: '25–35 дней', etaShort: '4–5 нед', rate: '690 ₽/кг', limit: 'до 100 кг',
    tagline: 'Дешевле и берёт почти всё. Зато идёт заметно дольше.',
    pros: [
      'Дешевле почти в 1.5 раза за килограмм',
      'Можно бóльшую часть товаров',
      'Подходит для тяжёлых и объёмных посылок',
      'Часто можно парфюм и бытовую химию (с лимитом)',
    ],
    cons: [
      'Долгий срок — от 3.5 недель в пути',
      'Дольше ждёт на складе перед отправкой',
    ],
    bestFor: 'Несрочные, тяжёлые и «сложные» по составу заказы.',
  },
};

function ScreenTransportSelect({ defaultMode = 'plane' }) {
  const t = window.dasherTokens;
  const [mode, setMode] = React.useState(defaultMode);
  const d = TRANSPORT[mode];

  const Toggle = ({ data }) => {
    const on = mode === data.key;
    return (
      <button onClick={() => setMode(data.key)} style={{
        flex: 1, cursor: 'pointer', textAlign: 'left',
        border: on ? '2px solid ' + data.accent : '2px solid ' + t.hairline,
        background: on ? data.tint : '#fff',
        borderRadius: 20, padding: '13px 14px',
        boxShadow: on ? '0 8px 20px -10px ' + data.accent + '66' : t.shadowCard,
        fontFamily: t.font, transition: 'all 160ms', position: 'relative',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 16, fontWeight: 800, color: on ? data.accent : t.ink, letterSpacing: -0.3 }}>{data.name}</span>
          <span style={{ width: 20, height: 20, borderRadius: 99, border: on ? 'none' : '2px solid ' + t.hairline, background: on ? data.accent : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {on && <svg width="11" height="8" viewBox="0 0 11 9"><path d="M1 4.5L4 7.5L10 1" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 8, fontSize: 11, fontWeight: 700, color: on ? data.accent : t.muted }}>
          <span>{data.etaShort}</span><span style={{ opacity: 0.5 }}>·</span><span>{data.rate}</span>
        </div>
      </button>
    );
  };

  const StatTile = ({ label, value }) => (
    <div style={{ flex: 1, background: '#fff', borderRadius: 16, padding: '12px 12px', boxShadow: t.shadowCard, textAlign: 'center' }}>
      <div style={{ fontSize: 10, color: t.muted, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontSize: 15, fontWeight: 800, marginTop: 3, letterSpacing: -0.3, color: t.ink, fontVariantNumeric: 'tabular-nums' }}>{value}</div>
    </div>
  );

  const Line = ({ ok, children }) => (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '9px 0' }}>
      <span style={{ width: 20, height: 20, borderRadius: 99, flexShrink: 0, marginTop: 1, background: ok ? '#dcfce7' : '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {ok
          ? <svg width="11" height="8" viewBox="0 0 11 9"><path d="M1 4.5L4 7.5L10 1" stroke="#16a34a" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          : <svg width="9" height="9" viewBox="0 0 10 10"><path d="M1 1l8 8M9 1L1 9" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" /></svg>}
      </span>
      <span style={{ fontSize: 13, color: t.body, fontWeight: 600, lineHeight: 1.4 }}>{children}</span>
    </div>
  );

  return (
    <MobileFrame>
      <TopNav title="Способ доставки" />

      <div style={{ position: 'absolute', top: 88, left: 0, right: 0, bottom: 0, background: t.pageBg, padding: '8px 16px 210px', overflow: 'hidden' }}>
        <div style={{ fontSize: 13, color: t.muted, fontWeight: 600, lineHeight: 1.45, padding: '4px 4px 14px' }}>
          Выберите, как доставить посылку из&nbsp;Китая. От&nbsp;этого зависят срок, цена и&nbsp;что можно везти.
        </div>

        {/* Two toggle buttons */}
        <div style={{ display: 'flex', gap: 10 }}>
          <Toggle data={TRANSPORT.plane} />
          <Toggle data={TRANSPORT.train} />
        </div>

        {/* Illustration */}
        <div style={{ marginTop: 14, borderRadius: 24, padding: '10px 10px 0', background: d.tint, border: '1px solid ' + d.tintBorder, overflow: 'hidden', position: 'relative' }}>
          <div style={{ position: 'absolute', top: 14, left: 16, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px', borderRadius: 999, background: '#fff', boxShadow: t.shadowCard, fontSize: 11, fontWeight: 800, color: d.accent, letterSpacing: 0.3, textTransform: 'uppercase', zIndex: 2 }}>
            {d.sub}
          </div>
          <img src={d.img} alt={d.name} style={{ display: 'block', width: '100%', height: 'auto', pointerEvents: 'none' }} draggable={false} />
        </div>

        {/* Headline + tagline */}
        <div style={{ padding: '16px 4px 4px' }}>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.6, color: t.ink }}>{d.name} · {d.eta}</div>
          <div style={{ fontSize: 13, color: t.body, fontWeight: 500, marginTop: 5, lineHeight: 1.45 }}>{d.tagline}</div>
        </div>

        {/* Stat grid */}
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <StatTile label="Срок" value={d.eta} />
          <StatTile label="Тариф" value={d.rate} />
          <StatTile label="Лимит веса" value={d.limit} />
        </div>

        {/* Pros */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 6px' }}>Преимущества</div>
        <Card style={{ padding: '6px 18px' }}>
          {d.pros.map((p, i) => <div key={p} style={{ borderTop: i ? '1px solid ' + t.hairline : 'none' }}><Line ok>{p}</Line></div>)}
        </Card>

        {/* Cons / restrictions */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '18px 6px 6px' }}>
          {mode === 'plane' ? 'Ограничения' : 'О чём помнить'}
        </div>
        <Card style={{ padding: '6px 18px' }}>
          {d.cons.map((c, i) => <div key={c} style={{ borderTop: i ? '1px solid ' + t.hairline : 'none' }}><Line ok={false}>{c}</Line></div>)}
        </Card>

        {/* Best for */}
        <div style={{ marginTop: 14, padding: '14px 16px', borderRadius: 18, background: d.tint, border: '1px solid ' + d.tintBorder, display: 'flex', gap: 11, alignItems: 'flex-start' }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" fill={d.accent} /></svg>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: d.accent, letterSpacing: 0.3, textTransform: 'uppercase' }}>Лучше всего для</div>
            <div style={{ fontSize: 13, color: t.ink, fontWeight: 600, marginTop: 2, lineHeight: 1.4 }}>{d.bestFor}</div>
          </div>
        </div>

        <div style={{ textAlign: 'center', fontSize: 11, color: t.mutedSoft, fontWeight: 600, padding: '16px 24px 0', lineHeight: 1.5 }}>
          Точная стоимость посчитается после взвешивания на&nbsp;складе.
        </div>
      </div>

      {/* Sticky CTA */}
      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <div style={{ background: '#fff', borderRadius: 26, padding: 12, boxShadow: '0 16px 40px -12px rgba(15,31,71,0.20), 0 0 0 1px rgba(15,31,71,0.04)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ paddingLeft: 6 }}>
            <div style={{ fontSize: 10, color: t.muted, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase' }}>Выбрано</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: d.accent, letterSpacing: -0.2, marginTop: 1 }}>{d.name} · {d.rate}</div>
          </div>
          <div style={{ flex: 1 }}>
            <PrimaryButton icon={
              <svg width="16" height="14" viewBox="0 0 18 14" fill="none"><path d="M1 7h15m0 0l-6-6m6 6l-6 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            }>На&nbsp;консолидацию</PrimaryButton>
          </div>
        </div>
      </div>

      <BottomTabs active="parcels" />
    </MobileFrame>);
}

Object.assign(window, { ScreenTransportSelect, TRANSPORT });
