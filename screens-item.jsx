// Item detail + multi-item parcel detail.
// Model: a PARCEL is a shipment of 1+ ITEMS. Single-item parcels open the parcel
// detail directly; multi-item parcels list their items, each opening this item detail.

// ============================================================
// Multi-item parcel detail — status-driven. DSH-4830, 3 consolidated items.
// Lifecycle: picking → picked → require_payment → paid → shipped → received.
// The CTA swaps to "Оплатить" while the parcel is picked/awaiting payment
// (final weight & price are known); every other status shows "Открыть в боте".
// ============================================================
const PARCEL_STATES = {
  picking: {
    pill: 'picking', pillLabel: 'Сборка',
    heroNote: 'Сборка · склад комплектует', weightKnown: false,
  },
  require_payment: {
    pill: 'payment', pillLabel: 'Ждёт оплаты',
    heroNote: 'Собрана · ожидает оплаты', weightKnown: true, needsPayment: true,
  },
  paid: {
    pill: 'paid', pillLabel: 'Оплачена',
    heroNote: 'Оплачена · готова к отправке', weightKnown: true,
  },
  shipped: {
    pill: 'shipped', pillLabel: 'Отправлена',
    heroNote: 'Отправлен · в пути 9 дней', weightKnown: true,
  },
};

function ScreenParcelDetailMulti({ status = 'shipped' }) {
  const t = window.dasherTokens;
  const st = PARCEL_STATES[status] || PARCEL_STATES.shipped;
  const needsPayment = !!st.needsPayment;

  const items = [
    { name: 'Куртка Stone Island', store: 'Poizon', price: '24 900 ₽', weight: '0.9 кг', cat: 'Одежда' },
    { name: 'Худи Essentials Fear of God', store: 'Poizon', price: '11 900 ₽', weight: '0.7 кг', cat: 'Одежда' },
    { name: 'Кроссовки New Balance 990', store: 'Poizon', price: '18 400 ₽', weight: '1.1 кг', cat: 'Обувь' },
  ];

  // Timeline reflects the full lifecycle; the active node tracks the status.
  const order = ['Объединено', 'Сборка', 'Оплата', 'Отправлен', 'Получен'];
  const activeIdx = { picking: 1, require_payment: 2, paid: 3, shipped: 3 }[status] ?? 3;
  const rawSteps = [
    { label: 'Объединено', date: '15 мая · 11:02', detail: '3\u00a0товара → одна посылка' },
    { label: 'Сборка', date: status === 'picking' ? 'сейчас' : '16 мая · 09:20', detail: 'Взвешивание и упаковка на складе' },
    { label: 'Оплата', date: needsPayment ? 'требуется' : status === 'picking' ? 'ожидается' : '16 мая · 12:40', detail: needsPayment ? 'Оплатите доставку, чтобы отправить' : 'Доставка оплачена с баланса' },
    { label: 'Отправлен', date: status === 'shipped' ? '16 мая · 18:30' : 'ожидается', detail: 'Авиа · CN → RU' },
    { label: 'Получен', date: 'ожидается 26 мая', detail: 'Курьер · Москва' },
  ];
  const steps = rawSteps.map((s, i) => ({
    ...s,
    kind: i < activeIdx ? 'done' : i === activeIdx ? 'active' : 'pending',
  }));

  const summary = st.weightKnown
    ? [['Вес · факт', '2.85 кг'], ['Стоимость', '55 200 ₽'], ['Доставка', '3 620 ₽']]
    : [['Вес · оцен.', '~2.7 кг'], ['Стоимость', '55 200 ₽'], ['Доставка', '~3 480 ₽']];

  return (
    <MobileFrame>
      <Hero height={210}>
        <div style={{ position: 'absolute', top: 26, left: 20, width: 40, height: 40, borderRadius: 20, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none"><path d="M7.5 1.5L1.5 8l6 6.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div style={{ position: 'absolute', top: 88, left: 24, right: 24, color: '#fff' }}>
          <div style={{ fontFamily: t.mono, fontSize: 12, fontWeight: 700, opacity: 0.85, letterSpacing: 0.6 }}>#DSH-4830 · Poizon</div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8, marginTop: 6, lineHeight: 1.1 }}>
            Посылка · 3&nbsp;товара
          </div>
          <div style={{ marginTop: 10, display: 'inline-flex', gap: 6, padding: '6px 12px', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', borderRadius: 999, fontSize: 12, fontWeight: 700, alignItems: 'center' }}>
            <span style={{ width: 6, height: 6, borderRadius: 99, background: needsPayment ? '#fed7aa' : '#bfdbfe' }} />
            {st.heroNote}
          </div>
        </div>
        <div style={{ position: 'absolute', top: 30, right: -16, opacity: 0.96, transform: 'rotate(-6deg)' }}>
          <img src="assets/combine_parcel.svg" alt="" width={132} height={132 * 595 / 576} style={{ display: 'block', pointerEvents: 'none' }} draggable={false} />
        </div>
      </Hero>

      <div style={{ position: 'absolute', top: 192, left: 0, right: 0, bottom: 0, background: t.pageBg, borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: '20px 16px 200px', overflow: 'hidden' }}>
        {/* Payment-due banner — only while awaiting payment */}
        {needsPayment &&
        <div style={{ marginBottom: 16, borderRadius: 22, padding: '16px 18px', background: 'linear-gradient(135deg, #fb923c 0%, #f97316 100%)', color: '#fff', boxShadow: '0 14px 30px -12px rgba(249,115,22,0.6)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -40, right: -30, width: 150, height: 150, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 70%)' }} />
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase', opacity: 0.9 }}>Посылка собрана · взвешена</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 6 }}>
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -1, fontVariantNumeric: 'tabular-nums' }}>3 620 ₽</div>
            <div style={{ fontSize: 13, fontWeight: 700, opacity: 0.9 }}>к оплате</div>
          </div>
          <div style={{ fontSize: 12, marginTop: 6, fontWeight: 600, opacity: 0.95, lineHeight: 1.4 }}>
            Финальный вес 2.85&nbsp;кг — пересчитали по&nbsp;факту. Оплатите, чтобы отправить.
          </div>
        </div>}

        {/* Parcel-level summary */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {summary.map(([k, v]) =>
            <div key={k} style={{ background: '#fff', borderRadius: 16, padding: '12px 12px', boxShadow: t.shadowCard }}>
              <div style={{ fontSize: 10, color: t.muted, fontWeight: 700, letterSpacing: 0.4, textTransform: 'uppercase' }}>{k}</div>
              <div style={{ fontSize: 15, fontWeight: 800, marginTop: 2, letterSpacing: -0.2, fontVariantNumeric: 'tabular-nums' }}>{v}</div>
            </div>
          )}
        </div>

        {/* Composition — the bridge to item detail */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 6px 10px' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>Состав · 3&nbsp;товара</div>
          <div style={{ fontSize: 12, color: t.blue600, fontWeight: 700 }}>Для таможни</div>
        </div>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          {items.map((it, i) =>
            <div key={it.name} style={{ padding: '13px 16px', borderTop: i ? '1px solid ' + t.hairline : 'none', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0, background: HATCH, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BoxGlyph size={20} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: -0.1, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{it.name}</div>
                <div style={{ fontSize: 11, color: t.muted, fontWeight: 600, marginTop: 2 }}>{it.cat} · {it.store} · {it.weight}</div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 800, fontVariantNumeric: 'tabular-nums', letterSpacing: -0.2 }}>{it.price}</div>
                <div style={{ fontSize: 9, color: t.mutedSoft, fontWeight: 700, letterSpacing: 0.3, textTransform: 'uppercase' }}>заявлено</div>
              </div>
              <svg width="7" height="12" viewBox="0 0 8 14" style={{ flexShrink: 0 }}><path d="M1 1l6 6-6 6" stroke={t.mutedSoft} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          )}
        </Card>

        {/* Lifecycle timeline */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '18px 6px 10px' }}>Статус посылки</div>
        <Card style={{ padding: '18px 18px' }}>
          <div style={{ position: 'relative', paddingLeft: 28 }}>
            <div style={{ position: 'absolute', left: 11, top: 8, bottom: 8, width: 2, background: t.fieldBg }} />
            {steps.map((s, i) => {
              const isActive = s.kind === 'active', isDone = s.kind === 'done', isPending = s.kind === 'pending';
              const activeColor = needsPayment && s.label === 'Оплата' ? t.orange : t.blue500;
              return (
                <div key={i} style={{ position: 'relative', paddingBottom: i === steps.length - 1 ? 0 : 18 }}>
                  <div style={{ position: 'absolute', left: -28, top: 2, width: 24, height: 24, borderRadius: 12, background: isDone ? t.blue500 : isActive ? '#fff' : t.fieldBg, border: isActive ? '3px solid ' + activeColor : 'none', boxShadow: isActive ? '0 0 0 6px ' + (needsPayment && s.label === 'Оплата' ? 'rgba(249,115,22,0.18)' : 'rgba(37,99,235,0.18)') : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {isDone && <svg width="11" height="9" viewBox="0 0 11 9"><path d="M1 4.5L4 7.5L10 1" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                    {isActive && <div style={{ width: 8, height: 8, borderRadius: 99, background: activeColor }} />}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: isPending ? t.mutedSoft : t.ink, letterSpacing: -0.1 }}>{s.label}</div>
                    <div style={{ fontSize: 11, fontFamily: t.mono, color: isActive && needsPayment && s.label === 'Оплата' ? t.orange : isPending ? t.mutedSoft : t.muted, fontWeight: 700 }}>{s.date}</div>
                  </div>
                  <div style={{ fontSize: 13, color: isPending ? t.mutedSoft : t.body, marginTop: 2, fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: s.detail }} />
                </div>);
            })}
          </div>
        </Card>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25, display: 'flex', gap: 10 }}>
        {needsPayment ? (
          <React.Fragment>
            <SecondaryButton style={{ flex: 1 }}>Детали</SecondaryButton>
            <PrimaryButton style={{ flex: 1.6 }} icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="5" width="20" height="14" rx="3" stroke="#fff" strokeWidth="2" /><path d="M2 10h20" stroke="#fff" strokeWidth="2" /></svg>
            }>Оплатить · 3 620 ₽</PrimaryButton>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <SecondaryButton style={{ flex: 1 }}>В&nbsp;поддержку</SecondaryButton>
            <PrimaryButton style={{ flex: 1.4 }}>Открыть в&nbsp;боте</PrimaryButton>
          </React.Fragment>
        )}
      </div>
      <BottomTabs active="parcels" />
    </MobileFrame>);
}

// ============================================================
// Item detail — one product (товар) inside a parcel.
// Shows exactly the customs-declaration data the AI parser produces.
// ============================================================
function ItemMetaRow({ label, value, mono, accent, last }) {
  const t = window.dasherTokens;
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '14px 16px', borderTop: last ? 'none' : undefined, borderBottom: last ? 'none' : '1px solid ' + t.hairline }}>
      <span style={{ fontSize: 13, color: t.muted, fontWeight: 600 }}>{label}</span>
      <span style={{ fontSize: accent ? 17 : 14, fontWeight: accent ? 800 : 700, color: accent ? t.ink : t.ink2, fontFamily: mono ? t.mono : t.font, letterSpacing: accent ? -0.3 : 0, fontVariantNumeric: 'tabular-nums', textAlign: 'right' }}>{value}</span>
    </div>
  );
}

function ScreenItemDetail() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      {/* Slim hero with breadcrumb back to the parcel */}
      <Hero height={150}>
        <div style={{ position: 'absolute', top: 26, left: 20, width: 40, height: 40, borderRadius: 20, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none"><path d="M7.5 1.5L1.5 8l6 6.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div style={{ position: 'absolute', top: 34, left: 0, right: 0, textAlign: 'center', color: '#fff' }}>
          <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: -0.2 }}>Товар</div>
          <div style={{ fontFamily: t.mono, fontSize: 11, fontWeight: 600, opacity: 0.8, marginTop: 2 }}>в посылке #DSH-4798</div>
        </div>
      </Hero>

      <div style={{ position: 'absolute', top: 118, left: 0, right: 0, bottom: 0, background: t.pageBg, borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: '18px 16px 200px', overflow: 'hidden' }}>
        {/* Photo */}
        <image-slot id="item-stoneisland-photo" shape="rounded" radius="22" placeholder="Фото товара"
          style={{ display: 'block', width: '100%', height: '208px', boxShadow: t.shadowCard }}></image-slot>

        {/* Name + original + AI badge */}
        <div style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5, lineHeight: 1.15, flex: 1 }}>Куртка Stone&nbsp;Island</div>
            <span style={{ flexShrink: 0, marginTop: 3, display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 10, fontWeight: 800, padding: '4px 9px', borderRadius: 999, background: '#d1fae5', color: '#065f46', letterSpacing: 0.3, textTransform: 'uppercase' }}>
              <svg width="9" height="9" viewBox="0 0 12 12"><path d="M6 1l1.4 3.2L11 5.6 8 8l.8 3.6L6 9.8 3.2 11.6 4 8 1 5.6l3.6-.4z" fill="currentColor" /></svg>
              AI · распознано
            </span>
          </div>
          <div style={{ fontSize: 13, color: t.muted, fontWeight: 500, marginTop: 5 }}>斯通岛 · Stone Island Overshirt</div>
        </div>

        {/* Category chip */}
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '8px 14px', borderRadius: 999, background: '#fff', boxShadow: t.shadowCard, fontSize: 13, fontWeight: 700, color: t.ink2 }}>
            <span style={{ width: 7, height: 7, borderRadius: 99, background: t.blue500 }} />
            Одежда
          </span>
        </div>

        {/* Declaration data */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 10px' }}>Данные для декларации</div>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <ItemMetaRow label="Заявленная стоимость" value="24 900 ₽" accent />
          <ItemMetaRow label="Количество" value="1 шт" />
          <ItemMetaRow label="Вес" value="0.9 кг" mono />
          <ItemMetaRow label="Габариты" value="35 × 28 × 6 см" mono last />
        </Card>

        {/* Source store */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '18px 6px 10px' }}>Источник</div>
        <Card style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: '#111827', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, flexShrink: 0 }}>得物</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>Poizon · 得物</div>
            <div style={{ fontSize: 12, color: t.muted, fontWeight: 500, marginTop: 1, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>dw4.co/t/A/abc123 — открыть карточку</div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}><path d="M7 17L17 7M17 7H9M17 7v8" stroke={t.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Card>

        {/* Backlink to parcel */}
        <Card style={{ marginTop: 12, padding: 14, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: t.blue50, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <BoxGlyph size={20} color={t.blue600} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: t.muted, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase' }}>В составе посылки</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 1, fontFamily: t.mono }}>#DSH-4798 · 3&nbsp;товара</div>
          </div>
          <svg width="8" height="14" viewBox="0 0 8 14" style={{ flexShrink: 0 }}><path d="M1 1l6 6-6 6" stroke={t.muted} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Card>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25, display: 'flex', gap: 10 }}>
        <SecondaryButton style={{ flex: 1 }}>Изменить данные</SecondaryButton>
        <PrimaryButton style={{ flex: 1.2 }}>Готово</PrimaryButton>
      </div>
      <BottomTabs active="parcels" />
    </MobileFrame>);
}

Object.assign(window, { ScreenParcelDetailMulti, ScreenItemDetail });
