// Screen H — Оплата доставки. Reached from the parcel detail "Оплатить" CTA
// (status = require_payment). Final weight/price are known (warehouse weighed it);
// the shipping cost is charged against the profile balance.
// Interactive: idle → confirm bottom-sheet → success.

function ScreenParcelPayment({ balance = 4820 }) {
  const t = window.dasherTokens;
  const BALANCE = balance;
  const SHIPPING = 3620;
  const after = BALANCE - SHIPPING;
  const enough = after >= 0;
  const shortfall = enough ? 0 : SHIPPING - BALANCE;
  const fmt = n => n.toLocaleString('ru-RU').replace(/,/g, '\u00a0');

  const [phase, setPhase] = React.useState('idle'); // idle | confirm | done

  const breakdown = [
    ['Доставка авиа · 2.85\u00a0кг', '3 340 ₽'],
    ['Таможенное оформление', '280 ₽'],
    ['Упаковка склада', 'бесплатно', true],
  ];

  return (
    <MobileFrame>
      <TopNav title="Оплата доставки" />

      <div style={{
        position: 'absolute', top: 88, left: 0, right: 0, bottom: 0,
        background: t.pageBg, padding: '8px 16px 220px', overflow: 'hidden'
      }}>
        {/* Parcel mini-summary */}
        <Card style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ position: 'relative', width: 52, height: 52, flexShrink: 0 }}>
            <div style={{ position: 'absolute', left: 7, top: 0, right: 0, bottom: 7, borderRadius: 12, background: HATCH, opacity: 0.55 }} />
            <div style={{ position: 'absolute', left: 0, top: 7, right: 7, bottom: 0, borderRadius: 13, background: '#fff', boxShadow: '0 2px 8px -3px rgba(15,31,71,0.18)', border: '1px solid ' + t.hairline, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BoxGlyph size={20} />
            </div>
            <div style={{ position: 'absolute', right: -3, top: -3, minWidth: 20, height: 20, padding: '0 5px', borderRadius: 10, background: t.blue500, color: '#fff', fontSize: 10, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>×3</div>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: t.mono, fontSize: 11, color: t.muted, fontWeight: 700 }}>#DSH-4830</div>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: -0.2, marginTop: 1 }}>Посылка · 3&nbsp;товара</div>
            <div style={{ marginTop: 6 }}><StatusPill kind="payment" size="sm">Собрана · ждёт оплаты</StatusPill></div>
          </div>
        </Card>

        {/* Final-weight recalculation note */}
        <div style={{ marginTop: 12, padding: '12px 14px', borderRadius: 16, background: t.blue50, color: t.blue700, display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 12, fontWeight: 600, lineHeight: 1.45 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginTop: 1 }}><path d="M12 8v5l3 2" stroke={t.blue700} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="12" r="9" stroke={t.blue700} strokeWidth="2" /></svg>
          <span>Склад взвесил посылку: <b>2.85&nbsp;кг</b> вместо оценочных 2.7&nbsp;кг. Стоимость пересчитана по&nbsp;факту.</span>
        </div>

        {/* Cost breakdown */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 10px' }}>Расчёт доставки</div>
        <Card style={{ padding: '6px 18px' }}>
          {breakdown.map(([k, v, free], i) =>
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < breakdown.length - 1 ? '1px solid ' + t.hairline : 'none' }}>
              <span style={{ fontSize: 13, color: t.body, fontWeight: 600 }}>{k}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: free ? '#16a34a' : t.ink2, fontVariantNumeric: 'tabular-nums' }}>{v}</span>
            </div>
          )}
        </Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 6px 0' }}>
          <span style={{ fontSize: 15, fontWeight: 800, color: t.ink }}>Итого к&nbsp;оплате</span>
          <span style={{ fontSize: 24, fontWeight: 800, color: t.ink, letterSpacing: -0.6, fontVariantNumeric: 'tabular-nums' }}>{fmt(SHIPPING)} ₽</span>
        </div>

        {/* Payment source — balance */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 10px' }}>Списать с</div>
        <Card style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12, border: '1.5px solid ' + t.blue500, boxShadow: '0 0 0 4px rgba(37,99,235,0.08)' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: t.resultGradient, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" stroke="#fff" strokeWidth="2" /><path d="M16 13h2" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 800 }}>Баланс Dasher</div>
            <div style={{ fontSize: 12, color: t.muted, fontWeight: 600, marginTop: 1 }}>Доступно {fmt(BALANCE)}&nbsp;₽</div>
          </div>
          <div style={{ width: 24, height: 24, borderRadius: 99, background: t.blue500, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="13" height="10" viewBox="0 0 13 10"><path d="M1 5l4 4 7-8" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </Card>
        {/* Switch to card */}
        <div style={{ marginTop: 10, padding: 14, borderRadius: 18, background: '#fff', boxShadow: t.shadowCard, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', opacity: 0.85 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: t.fieldBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="5" width="20" height="14" rx="2" stroke={t.body} strokeWidth="2" /><path d="M2 10h20" stroke={t.body} strokeWidth="2" /></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>Картой •• 4821</div>
            <div style={{ fontSize: 12, color: t.muted, fontWeight: 600, marginTop: 1 }}>МИР · по&nbsp;умолчанию</div>
          </div>
          <div style={{ width: 22, height: 22, borderRadius: 99, border: '2px solid ' + t.hairline }} />
        </div>

        {/* Balance after */}
        <div style={{ marginTop: 14, padding: '14px 16px', borderRadius: 18, background: '#fff', boxShadow: t.shadowCard, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 11, color: t.muted, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase' }}>Баланс после оплаты</div>
            <div style={{ fontSize: 12, color: t.mutedSoft, fontWeight: 600, marginTop: 3 }}>{fmt(BALANCE)} − {fmt(SHIPPING)} ₽</div>
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5, color: enough ? t.ink : '#dc2626', fontVariantNumeric: 'tabular-nums' }}>{enough ? fmt(after) : '\u2212' + fmt(shortfall)} ₽</div>
        </div>

        {/* Insufficient-funds notice */}
        {!enough &&
        <div style={{ marginTop: 12, padding: '14px 16px', borderRadius: 18, background: '#fef2f2', border: '1px solid #fecaca', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 8v5" stroke="#dc2626" strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="17" r="1.2" fill="#dc2626"/><circle cx="12" cy="12" r="9" stroke="#dc2626" strokeWidth="2"/></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#991b1b' }}>Не хватает {fmt(shortfall)}&nbsp;₽ на&nbsp;балансе</div>
            <div style={{ fontSize: 12, color: '#b91c1c', fontWeight: 600, marginTop: 2, lineHeight: 1.4 }}>Пополните баланс или&nbsp;оплатите картой, чтобы отправить посылку.</div>
          </div>
        </div>}
      </div>

      {/* Sticky CTA — pay, or top-up when short on funds */}
      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        {enough ? (
          <div onClick={() => setPhase('confirm')} style={{ cursor: 'pointer' }}>
            <PrimaryButton icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            }>Оплатить · {fmt(SHIPPING)}&nbsp;₽</PrimaryButton>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 10 }}>
            <SecondaryButton style={{ flex: 1 }}>Картой</SecondaryButton>
            <div style={{ flex: 1.6, cursor: 'pointer' }}>
              <PrimaryButton icon={
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"/></svg>
              }>Пополнить на&nbsp;{fmt(shortfall)}&nbsp;₽</PrimaryButton>
            </div>
          </div>
        )}
      </div>

      {/* Confirm bottom-sheet */}
      {phase === 'confirm' &&
      <div style={{ position: 'absolute', inset: 0, zIndex: 60, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <div onClick={() => setPhase('idle')} style={{ position: 'absolute', inset: 0, background: 'rgba(11,19,48,0.45)', backdropFilter: 'blur(2px)' }} />
        <div style={{ position: 'relative', background: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: '24px 22px 110px', boxShadow: '0 -20px 50px -20px rgba(15,31,71,0.4)' }}>
          <div style={{ width: 40, height: 4, borderRadius: 99, background: t.hairline, margin: '0 auto 18px' }} />
          <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5, textAlign: 'center' }}>Списать {fmt(SHIPPING)}&nbsp;₽ с&nbsp;баланса?</div>
          <div style={{ fontSize: 13, color: t.muted, fontWeight: 600, textAlign: 'center', marginTop: 8, lineHeight: 1.45 }}>
            Посылка #DSH-4830 уйдёт в&nbsp;отправку сразу после&nbsp;оплаты. Баланс станет {fmt(after)}&nbsp;₽.
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
            <SecondaryButton style={{ flex: 1 }} ><span onClick={() => setPhase('idle')}>Отмена</span></SecondaryButton>
            <div onClick={() => setPhase('done')} style={{ flex: 1.4, cursor: 'pointer' }}>
              <PrimaryButton>Подтвердить</PrimaryButton>
            </div>
          </div>
        </div>
      </div>}

      {/* Success overlay */}
      {phase === 'done' &&
      <div style={{ position: 'absolute', inset: 0, zIndex: 70, background: t.heroGradient, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32, color: '#fff', textAlign: 'center' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 65%)' }} />
        <div style={{ width: 96, height: 96, borderRadius: 99, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
          <div style={{ width: 64, height: 64, borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="34" height="26" viewBox="0 0 34 26"><path d="M2 13l10 10L32 3" stroke={t.blue600} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8 }}>Оплачено</div>
        <div style={{ fontSize: 15, fontWeight: 600, opacity: 0.92, marginTop: 10, lineHeight: 1.5, maxWidth: 280 }}>
          {fmt(SHIPPING)}&nbsp;₽ списано с&nbsp;баланса. Посылка #DSH-4830 уходит в&nbsp;отправку.
        </div>
        <div style={{ marginTop: 18, padding: '10px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.16)', fontSize: 13, fontWeight: 700 }}>
          Баланс: {fmt(after)}&nbsp;₽
        </div>
        <div onClick={() => setPhase('idle')} style={{ marginTop: 30, padding: '14px 28px', borderRadius: 999, background: '#fff', color: t.blue700, fontSize: 15, fontWeight: 800, cursor: 'pointer', boxShadow: t.shadowCard }}>
          К&nbsp;посылке
        </div>
      </div>}

      <BottomTabs active="parcels" />
    </MobileFrame>);
}

Object.assign(window, { ScreenParcelPayment });
