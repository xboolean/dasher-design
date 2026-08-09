// Screen: Тарифы — explains the non-fixed pricing model (₽/kg by weight).
// Doubles as moderation evidence for ЮKassa: no fixed product prices, the price
// is a SERVICE (delivery/consolidation) computed from weight. Matches calculator rates.

function ScreenTariffs() {
  const t = window.dasherTokens;
  const RATE = 1090; // ₽/kg — air, Гуанчжоу → Москва (matches ScreenCalculatorSimple)
  const fmt = n => n.toLocaleString('ru-RU').replace(/,/g, '\u00a0');

  const included = [
    ['Приём и хранение на складе', 'Гуанчжоу, до 30 дней'],
    ['Упаковка и переупаковка', 'плёнка, коробка'],
    ['Объединение посылок', 'консолидация в одну отправку'],
    ['Фото и проверка', 'перед отправкой'],
  ];

  const surcharges = [
    ['Объёмный вес', 'Д×Ш×В ÷ 6000, если больше фактического'],
    ['Хрупкое / усиленная упаковка', '+ 250 ₽'],
    ['Страховка (по желанию)', '2% от стоимости товара'],
  ];

  const examples = [
    ['Кроссовки · 1 шт', '1.0 кг', RATE * 1.0],
    ['Худи + футболка', '0.8 кг', RATE * 0.8],
    ['Консолидация · 3 товара', '2.85 кг', RATE * 2.85],
  ];

  return (
    <MobileFrame>
      <Hero height={210} style={{ background: t.resultGradient }}>
        <div style={{ position: 'absolute', top: 26, left: 20, width: 40, height: 40, borderRadius: 20, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none"><path d="M7.5 1.5L1.5 8l6 6.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div style={{ position: 'absolute', top: 30, right: -8, opacity: 0.96, transform: 'rotate(8deg)', pointerEvents: 'none' }}>
          <img src="assets/box.svg" alt="" width={128} height={128 * 484 / 519} style={{ display: 'block' }} draggable={false} />
        </div>
        <div style={{ position: 'absolute', bottom: 22, left: 24, right: 24, color: '#fff' }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.6, opacity: 0.85, textTransform: 'uppercase' }}>Тарифы · Гуанчжоу → Россия</div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.8, marginTop: 4, lineHeight: 1.05 }}>
            Платите за вес,<br />а не за место
          </div>
        </div>
      </Hero>

      <div style={{ position: 'absolute', top: 192, left: 0, right: 0, bottom: 0, background: t.pageBg, borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: '20px 16px 200px', overflow: 'hidden' }}>
        {/* Headline rate */}
        <div style={{ borderRadius: 24, padding: '20px 22px', background: '#fff', boxShadow: t.shadowCard, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 0.8, textTransform: 'uppercase' }}>Авиа · базовый тариф</div>
            <div style={{ fontSize: 12, color: t.mutedSoft, fontWeight: 600, marginTop: 4 }}>12–18 дней до Москвы</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1.4, color: t.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(RATE)}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: t.muted }}>₽/кг</div>
          </div>
        </div>

        {/* How price is formed — the key for moderation */}
        <div style={{ marginTop: 12, padding: '14px 16px', borderRadius: 18, background: t.blue50, color: t.blue700, display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 12, fontWeight: 600, lineHeight: 1.45 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginTop: 1 }}><circle cx="12" cy="12" r="9" stroke={t.blue700} strokeWidth="2" /><path d="M12 11v6" stroke={t.blue700} strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="7.5" r="1.3" fill={t.blue700} /></svg>
          <span>Цена не фиксирована: рассчитывается по&nbsp;<b>фактическому весу</b> посылки после взвешивания на&nbsp;складе. Оценить заранее можно в&nbsp;калькуляторе.</span>
        </div>

        {/* What's included */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 10px' }}>В тариф включено</div>
        <Card style={{ padding: '4px 18px' }}>
          {included.map(([k, v], i) =>
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderBottom: i < included.length - 1 ? '1px solid ' + t.hairline : 'none' }}>
              <div style={{ width: 24, height: 24, borderRadius: 99, background: '#d1fae5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="12" height="10" viewBox="0 0 11 9"><path d="M1 4.5L4 7.5L10 1" stroke="#16a34a" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: t.ink, letterSpacing: -0.1 }}>{k}</div>
                <div style={{ fontSize: 11, color: t.muted, fontWeight: 600, marginTop: 1 }}>{v}</div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#16a34a' }}>0 ₽</div>
            </div>
          )}
        </Card>

        {/* Surcharges */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 10px' }}>Может добавиться</div>
        <Card style={{ padding: '4px 18px' }}>
          {surcharges.map(([k, v], i) =>
            <div key={k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '13px 0', borderBottom: i < surcharges.length - 1 ? '1px solid ' + t.hairline : 'none' }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: t.ink, letterSpacing: -0.1 }}>{k}</span>
              <span style={{ fontSize: 12, color: t.muted, fontWeight: 700, textAlign: 'right', flexShrink: 0, maxWidth: 150 }}>{v}</span>
            </div>
          )}
        </Card>

        {/* Customs note */}
        <div style={{ marginTop: 12, padding: '14px 16px', borderRadius: 18, background: '#fff', boxShadow: t.shadowCard, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: t.fieldBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" stroke={t.body} strokeWidth="2" strokeLinejoin="round" /></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: t.ink }}>Таможенная пошлина</div>
            <div style={{ fontSize: 12, color: t.muted, fontWeight: 600, marginTop: 2, lineHeight: 1.45 }}>0 ₽, пока стоимость и вес в&nbsp;пределах беспошлинного лимита. Сверх лимита считается по&nbsp;ставке ФТС.</div>
          </div>
        </div>

        {/* Examples */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 10px' }}>Примеры расчёта</div>
        <Card style={{ padding: '4px 18px' }}>
          {examples.map(([name, kg, price], i) =>
            <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderBottom: i < examples.length - 1 ? '1px solid ' + t.hairline : 'none' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: t.ink, letterSpacing: -0.1 }}>{name}</div>
                <div style={{ fontSize: 11, color: t.muted, fontWeight: 600, marginTop: 1, fontFamily: t.mono }}>{kg} × {fmt(RATE)} ₽</div>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: t.ink, letterSpacing: -0.3, fontVariantNumeric: 'tabular-nums' }}>{fmt(Math.round(price / 10) * 10)} ₽</div>
            </div>
          )}
        </Card>

        <div style={{ textAlign: 'center', fontSize: 11, color: t.mutedSoft, fontWeight: 600, padding: '16px 20px 0', lineHeight: 1.5 }}>
          Итоговая сумма к&nbsp;оплате формируется после взвешивания и&nbsp;совпадает с&nbsp;расчётом калькулятора.
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton>Открыть калькулятор</PrimaryButton>
      </div>
      <BottomTabs active="calc" />
    </MobileFrame>);
}

window.ScreenTariffs = ScreenTariffs;
