// Screens: payment methods list, add card, edit card

// Visual card — reusable for preview & list
function CardVisual({ network = 'mir', last4 = '4821', holder = 'IVAN PETROV', expiry = '08/27', dim = false }) {
  const t = window.dasherTokens;
  const palette = {
    mir: {
      bg: 'linear-gradient(135deg, #0b1330 0%, #1d3da8 55%, #2563eb 100%)',
      logo: <div style={{ color: '#fff', fontWeight: 800, fontSize: 22, letterSpacing: -0.5, fontStyle: 'italic' }}>МИР</div>,
    },
    visa: {
      bg: 'linear-gradient(135deg, #1a1f71 0%, #4361ee 100%)',
      logo: <div style={{ color: '#fff', fontWeight: 800, fontSize: 22, letterSpacing: 0.8, fontStyle: 'italic' }}>VISA</div>,
    },
    mc: {
      bg: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
      logo: (
        <div style={{ display: 'flex' }}>
          <div style={{ width: 22, height: 22, borderRadius: 99, background: '#eb001b' }}/>
          <div style={{ width: 22, height: 22, borderRadius: 99, background: '#f79e1b', marginLeft: -8, mixBlendMode: 'multiply' }}/>
        </div>
      ),
    },
  }[network];

  return (
    <div style={{
      width: '100%', aspectRatio: '1.586 / 1',
      borderRadius: 22,
      background: palette.bg,
      color: '#fff',
      padding: 22,
      position: 'relative', overflow: 'hidden',
      boxShadow: '0 24px 48px -16px rgba(15,31,71,0.5), inset 0 1px 0 rgba(255,255,255,0.18)',
      filter: dim ? 'grayscale(0.4) brightness(0.85)' : 'none',
      fontFamily: t.font,
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div style={{ position: 'absolute', top: -60, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%)', pointerEvents: 'none' }}/>
      <div style={{ position: 'absolute', bottom: -50, left: -30, width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle, rgba(76,184,255,0.20) 0%, rgba(76,184,255,0) 70%)', pointerEvents: 'none' }}/>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ width: 40, height: 30, borderRadius: 6, background: 'linear-gradient(135deg, #fbbf24, #d97706)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 4, border: '1px solid rgba(0,0,0,0.2)', borderRadius: 4 }}/>
          <div style={{ position: 'absolute', top: 12, left: 4, right: 4, height: 1, background: 'rgba(0,0,0,0.3)' }}/>
        </div>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M6 6c4 4 4 8 0 12" stroke="rgba(255,255,255,0.65)" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M10 4c6 5 6 11 0 16" stroke="rgba(255,255,255,0.65)" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M14 2c8 6 8 14 0 20" stroke="rgba(255,255,255,0.65)" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </div>

      <div style={{ fontFamily: t.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2, marginTop: 4 }}>
        •••• &nbsp;&nbsp;•••• &nbsp;&nbsp;•••• &nbsp;&nbsp;{last4}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, opacity: 0.7, fontWeight: 800, letterSpacing: 0.8, textTransform: 'uppercase' }}>Владелец</div>
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: 0.4, marginTop: 2, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{holder}</div>
        </div>
        <div>
          <div style={{ fontSize: 9, opacity: 0.7, fontWeight: 800, letterSpacing: 0.8, textTransform: 'uppercase' }}>Срок</div>
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: 0.4, marginTop: 2, fontFamily: t.mono }}>{expiry}</div>
        </div>
        <div style={{ alignSelf: 'flex-end' }}>{palette.logo}</div>
      </div>
    </div>
  );
}

// ===================== Payment methods list =====================
function ScreenPaymentMethods() {
  const t = window.dasherTokens;

  const NetIcon = ({ network }) => (
    <div style={{ width: 56, height: 36, borderRadius: 8,
      background: network === 'mir' ? 'linear-gradient(135deg, #1d3da8, #2563eb)'
                : network === 'visa' ? 'linear-gradient(135deg, #1a1f71, #4361ee)'
                : 'linear-gradient(135deg, #1a1a1a, #2d2d2d)',
      display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: 6, flexShrink: 0,
      boxShadow: '0 4px 10px -4px rgba(15,31,71,0.4)',
    }}>
      {network === 'mir' && <div style={{ color: '#fff', fontWeight: 800, fontSize: 10, fontStyle: 'italic' }}>МИР</div>}
      {network === 'visa' && <div style={{ color: '#fff', fontWeight: 800, fontSize: 10, fontStyle: 'italic', letterSpacing: 0.4 }}>VISA</div>}
      {network === 'mc' && (
        <div style={{ display: 'flex' }}>
          <div style={{ width: 10, height: 10, borderRadius: 99, background: '#eb001b' }}/>
          <div style={{ width: 10, height: 10, borderRadius: 99, background: '#f79e1b', marginLeft: -4, mixBlendMode: 'multiply' }}/>
        </div>
      )}
    </div>
  );

  const SavedCard = ({ network, last4, holder, expiry, def, expiring }) => (
    <Card style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
        <NetIcon network={network}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <div style={{ fontSize: 14, fontWeight: 800, fontFamily: t.mono, letterSpacing: 0.4 }}>•• {last4}</div>
            {def && <span style={{ fontSize: 9, fontWeight: 800, padding: '2px 7px', borderRadius: 999, background: t.blue50, color: t.blue600, letterSpacing: 0.4, textTransform: 'uppercase' }}>По умолчанию</span>}
            {expiring && <span style={{ fontSize: 9, fontWeight: 800, padding: '2px 7px', borderRadius: 999, background: '#fee2e2', color: '#991b1b', letterSpacing: 0.4, textTransform: 'uppercase' }}>Истекает</span>}
          </div>
          <div style={{ fontSize: 12, color: t.muted, marginTop: 3, fontWeight: 600 }}>{holder} · {expiry}</div>
        </div>
        <div style={{ width: 36, height: 36, borderRadius: 12, background: t.fieldBg, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M14 4l6 6-10 10H4v-6L14 4z" stroke={t.body} strokeWidth="2" strokeLinejoin="round"/></svg>
        </div>
      </div>
    </Card>
  );

  return (
    <MobileFrame>
      <div style={{
        position: 'absolute', top: 24, left: 0, right: 0, bottom: 0,
        padding: '14px 16px 230px', overflow: 'hidden',
      }}>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.1, padding: '0 4px' }}>
          Карты и&nbsp;счета
        </div>
        <div style={{ fontSize: 13, color: t.muted, marginTop: 6, padding: '0 4px', fontWeight: 500, lineHeight: 1.4 }}>
          Карта по&nbsp;умолчанию используется для&nbsp;автопополнения и&nbsp;оплаты доставки.
        </div>

        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '22px 6px 10px' }}>
          Сохранённые карты · 3
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <SavedCard network="mir"  last4="4821" holder="Иван Петров"      expiry="08/27" def/>
          <SavedCard network="visa" last4="0094" holder="Иван Петров"      expiry="06/26" expiring/>
          <SavedCard network="mc"   last4="3318" holder="Иван П. · корп."  expiry="11/28"/>
        </div>

        <div style={{ marginTop: 14, padding: 18, borderRadius: 22, border: '2px dashed ' + t.blue300, background: 'linear-gradient(180deg, #f4f8ff 0%, #ffffff 100%)', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: t.blue500, display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0, boxShadow: '0 8px 20px -8px rgba(37,99,235,0.55)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"/></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: -0.2 }}>Добавить карту</div>
            <div style={{ fontSize: 12, color: t.muted, marginTop: 2, fontWeight: 600 }}>МИР · Visa · Mastercard · UnionPay</div>
          </div>
        </div>

        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '22px 6px 10px' }}>
          Другие способы
        </div>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          {[
            { icon: 'sbp', name: 'СБП',                  sub: 'Сбербанк, Т-Банк, Альфа · по&nbsp;QR' },
            { icon: 'tg',  name: 'Telegram Stars',       sub: 'оплата в&nbsp;боте' },
            { icon: 'inv', name: 'Безналичный счёт',     sub: 'для&nbsp;юр. лиц' },
          ].map((m, i) => (
            <div key={m.name} style={{
              padding: '14px 16px', borderTop: i === 0 ? 'none' : '1px solid ' + t.hairline,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: t.fieldBg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
                {m.icon === 'sbp' && <div style={{ background: '#FFD600', borderRadius: 6, padding: '3px 6px', fontWeight: 800, fontSize: 10 }}>СБП</div>}
                {m.icon === 'tg' && <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 4L2 12l5 2 2 6 4-4 5 4 3-16z" fill="#229ED9"/></svg>}
                {m.icon === 'inv' && <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke={t.body} strokeWidth="2" strokeLinejoin="round"/><path d="M14 2v6h6" stroke={t.body} strokeWidth="2"/></svg>}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{m.name}</div>
                <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 600 }} dangerouslySetInnerHTML={{__html: m.sub}}/>
              </div>
              <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke={t.mutedSoft} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          ))}
        </Card>

        <div style={{
          marginTop: 18, padding: '12px 14px', borderRadius: 16,
          background: t.blue50, color: t.blue700,
          display: 'flex', gap: 10, alignItems: 'flex-start',
          fontSize: 12, fontWeight: 600, lineHeight: 1.4,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{flexShrink: 0, marginTop: 1}}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke={t.blue700} strokeWidth="2" strokeLinejoin="round"/><path d="M9 12l2 2 4-4" stroke={t.blue700} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Данные карт хранятся у&nbsp;банка-эквайера ЮKassa. Dasher видит только последние&nbsp;4 цифры.
        </div>
      </div>

      <BottomTabs active="profile"/>
    </MobileFrame>
  );
}

// ===================== Add card =====================
function ScreenAddCard() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <TopNav title="Новая карта" action={
        <div style={{ height: 36, padding: '0 14px', borderRadius: 18, background: t.fieldBg, color: t.body, display:'flex', alignItems:'center', fontSize: 13, fontWeight: 700 }}>
          Отмена
        </div>
      }/>

      <div style={{
        position: 'absolute', top: 88, left: 0, right: 0, bottom: 0,
        padding: '14px 16px 230px', overflow: 'hidden',
      }}>
        <div style={{ padding: '0 4px' }}>
          <CardVisual network="mir" last4="4821" holder="IVAN PETROV" expiry="08/27"/>
        </div>

        <div style={{
          marginTop: 14, padding: 12, borderRadius: 18,
          background: 'linear-gradient(135deg, #eef4ff 0%, #f3f6ff 100%)',
          border: '1px solid ' + t.blue100,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: t.blue500, display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M3 7V5a2 2 0 012-2h2M3 17v2a2 2 0 002 2h2M17 3h2a2 2 0 012 2v2M17 21h2a2 2 0 002-2v-2" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
              <rect x="7" y="9" width="10" height="6" rx="1" stroke="#fff" strokeWidth="2"/>
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: t.ink }}>Отсканировать камерой</div>
            <div style={{ fontSize: 11, color: t.body, marginTop: 2, fontWeight: 600 }}>Заполнит номер, дату, владельца</div>
          </div>
          <div style={{ padding: '8px 12px', borderRadius: 999, background: '#fff', color: t.blue700, fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap', boxShadow: t.shadowCard }}>
            Сканировать
          </div>
        </div>

        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '22px 6px 10px' }}>
          Данные карты
        </div>
        <Card style={{ padding: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Input
              label="Номер карты" value="2200 1234 5678 4821" focused
              suffix={<div style={{ width: 26, height: 18, borderRadius: 3, background: 'linear-gradient(135deg, #1d3da8, #2563eb)', display:'flex', alignItems:'center', justifyContent:'center', color: '#fff', fontSize: 8, fontWeight: 800, fontStyle: 'italic' }}>МИР</div>}
              hint="Распознали: МИР"
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Input label="Срок (ММ/ГГ)" value="08/27"/>
              <Input
                label="CVC" value="•••"
                suffix={<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke={t.muted} strokeWidth="2"/><path d="M2 12c2-5 6-7 10-7s8 2 10 7c-2 5-6 7-10 7s-8-2-10-7z" stroke={t.muted} strokeWidth="2"/></svg>}
                hint="3 цифры на&nbsp;обороте"
              />
            </div>
            <Input label="Имя владельца (как на&nbsp;карте)" value="IVAN PETROV"/>
            <Input label="Email для&nbsp;чека" value="ivan.petrov@gmail.com" hint="Отправим электронный чек после оплаты"/>
          </div>
        </Card>

        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ background: '#fff', borderRadius: 18, boxShadow: t.shadowCard, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 26, borderRadius: 999, background: t.blue500, position: 'relative', flexShrink: 0 }}>
              <div style={{ position: 'absolute', top: 3, right: 3, width: 20, height: 20, borderRadius: 99, background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.15)' }}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800 }}>Сохранить для&nbsp;будущих оплат</div>
              <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 600 }}>Токенизируется в&nbsp;ЮKassa, не&nbsp;храним номер</div>
            </div>
          </div>
          <div style={{ background: '#fff', borderRadius: 18, boxShadow: t.shadowCard, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 26, borderRadius: 999, background: t.fieldBg, position: 'relative', flexShrink: 0, border: '1px solid ' + t.hairline }}>
              <div style={{ position: 'absolute', top: 2, left: 2, width: 20, height: 20, borderRadius: 99, background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.15)' }}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800 }}>Назначить картой по&nbsp;умолчанию</div>
              <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 600 }}>Сейчас по&nbsp;умолчанию: •• 4821</div>
            </div>
          </div>
        </div>

        <div style={{
          marginTop: 14, padding: '12px 14px', borderRadius: 16,
          background: '#f0fdf4', color: '#15803d',
          display: 'flex', gap: 10, alignItems: 'flex-start',
          fontSize: 12, fontWeight: 600, lineHeight: 1.4,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{flexShrink: 0, marginTop: 1}}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#15803d" strokeWidth="2" strokeLinejoin="round"/><path d="M9 12l2 2 4-4" stroke="#15803d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Защищённый PCI-DSS канал. Спишем 1₽ для&nbsp;проверки, вернём моментально.
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton icon={
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round"/><path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        }>Добавить карту</PrimaryButton>
      </div>
      <BottomTabs active="profile"/>
    </MobileFrame>
  );
}

// ===================== Edit card =====================
// Card number / CVC cannot be edited (PCI). User can change holder display name,
// update expiry on re-issue, set as default, and remove.
function ScreenEditCard() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <TopNav title="Карта · •• 0094" action={
        <div style={{ height: 36, padding: '0 14px', borderRadius: 18, background: t.fieldBg, color: t.body, display:'flex', alignItems:'center', fontSize: 13, fontWeight: 700 }}>
          Готово
        </div>
      }/>

      <div style={{
        position: 'absolute', top: 88, left: 0, right: 0, bottom: 0,
        padding: '14px 16px 230px', overflow: 'hidden',
      }}>
        {/* Card preview */}
        <div style={{ padding: '0 4px' }}>
          <CardVisual network="visa" last4="0094" holder="IVAN PETROV" expiry="06/26"/>
        </div>

        {/* Expiry warning */}
        <div style={{
          marginTop: 14,
          background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
          border: '1px solid #fcd34d',
          borderRadius: 18, padding: '12px 14px',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 36, height: 36, borderRadius: 12, background: '#fff', display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#b45309" strokeWidth="2"/><path d="M12 7v6M12 17h0" stroke="#b45309" strokeWidth="2" strokeLinecap="round"/></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#7c2d12' }}>Срок истекает через 4 недели</div>
            <div style={{ fontSize: 11, color: '#9a3412', marginTop: 2, fontWeight: 600 }}>Обновите дату или&nbsp;удалите карту</div>
          </div>
        </div>

        {/* Editable section */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '22px 6px 10px' }}>
          Данные карты
        </div>
        <Card style={{ padding: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* Number — locked */}
            <div style={{
              position: 'relative', background: t.fieldBg, borderRadius: t.rInput,
              padding: '0 18px', minHeight: 60,
              display: 'flex', alignItems: 'center', gap: 10, opacity: 0.85,
            }}>
              <div style={{ flex: 1, position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: 8, fontSize: 11, fontWeight: 700, color: t.muted, letterSpacing: 0.4, textTransform: 'uppercase' }}>Номер карты</div>
                <div style={{ paddingTop: 22, paddingBottom: 8, fontSize: 16, fontWeight: 700, color: t.ink, fontFamily: t.mono, letterSpacing: 1 }}>•••• •••• •••• 0094</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 999, background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><rect x="1" y="5" width="8" height="6" rx="1" stroke={t.muted} strokeWidth="1.5"/><path d="M3 5V3a2 2 0 014 0v2" stroke={t.muted} strokeWidth="1.5"/></svg>
                <span style={{ fontSize: 10, fontWeight: 800, color: t.muted, letterSpacing: 0.4, textTransform: 'uppercase' }}>PCI</span>
              </div>
            </div>

            {/* Holder — editable display name */}
            <Input label="Имя владельца" value="IVAN PETROV" focused/>

            {/* Expiry editable */}
            <Input label="Срок действия (ММ/ГГ)" value="06/26" hint="Обновите после&nbsp;перевыпуска карты"/>

            {/* Cardholder email */}
            <Input label="Email для&nbsp;чеков" value="ivan.petrov@gmail.com"/>
          </div>
        </Card>

        {/* Toggles */}
        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ background: '#fff', borderRadius: 18, boxShadow: t.shadowCard, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 26, borderRadius: 999, background: t.fieldBg, position: 'relative', flexShrink: 0, border: '1px solid ' + t.hairline }}>
              <div style={{ position: 'absolute', top: 2, left: 2, width: 20, height: 20, borderRadius: 99, background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.15)' }}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800 }}>Сделать картой по&nbsp;умолчанию</div>
              <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 600 }}>Сейчас: •• 4821 · МИР</div>
            </div>
          </div>
          <div style={{ background: '#fff', borderRadius: 18, boxShadow: t.shadowCard, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 26, borderRadius: 999, background: t.blue500, position: 'relative', flexShrink: 0 }}>
              <div style={{ position: 'absolute', top: 3, right: 3, width: 20, height: 20, borderRadius: 99, background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.15)' }}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800 }}>Автопополнение баланса</div>
              <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 600 }}>Списывать 3 000 ₽ при&nbsp;балансе &lt;&nbsp;1 000 ₽</div>
            </div>
          </div>
        </div>

        {/* Recent operations on this card */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '22px 6px 10px' }}>
          Последние операции
        </div>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          {[
            ['Пополнение баланса', '12 мая', '+ 3 000 ₽', '#16a34a'],
            ['Доставка #DSH-4798', '5 мая',  '— 2 980 ₽', t.ink],
            ['Пополнение баланса', '21 апр', '+ 5 000 ₽', '#16a34a'],
          ].map(([title, date, amount, color], i) => (
            <div key={i} style={{
              padding: '12px 16px',
              borderTop: i === 0 ? 'none' : '1px solid ' + t.hairline,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{title}</div>
                <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 600 }}>{date}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color, fontVariantNumeric: 'tabular-nums' }}>{amount}</div>
            </div>
          ))}
        </Card>

        {/* Delete */}
        <div style={{
          marginTop: 22, padding: 14, borderRadius: 18,
          background: '#fff', boxShadow: t.shadowCard,
          display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
        }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: '#fee2e2', display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M5 6l1 14a2 2 0 002 2h8a2 2 0 002-2l1-14M10 11v6M14 11v6" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#dc2626' }}>Удалить карту</div>
            <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 600 }}>Можно будет добавить заново</div>
          </div>
          <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke="#dc2626" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton>Сохранить изменения</PrimaryButton>
      </div>
      <BottomTabs active="profile"/>
    </MobileFrame>
  );
}

Object.assign(window, { ScreenPaymentMethods, ScreenAddCard, ScreenEditCard });
