// Screens: Профиль — balance, top-up, user data form, warehouse address

function ScreenProfile() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <Hero height={150}>
        <div style={{ position: 'absolute', top: 30, left: 16, right: 16 }}>
          {/* Avatar row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#fff' }}>
            <div style={{
              width: 52, height: 52, borderRadius: 18,
              background: 'rgba(255,255,255,0.18)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 800, letterSpacing: -0.2,
            }}>ИП</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.2 }}>Иван Петров</div>
              <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2, fontWeight: 600, fontFamily: t.mono }}>@ivan_petrov · DSH-U-1042</div>
            </div>
          </div>
        </div>
      </Hero>

      {/* Balance card — bleeds up over hero */}
      <div style={{
        position: 'absolute', top: 120, left: 16, right: 16, zIndex: 5,
        borderRadius: 28, padding: 22, color: '#fff',
        background: `linear-gradient(135deg, ${t.ink} 0%, ${t.blue700} 100%)`,
        boxShadow: '0 22px 40px -16px rgba(15,31,71,0.55)',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -60, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(76,184,255,0.32) 0%, rgba(76,184,255,0) 70%)' }}/>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.4, opacity: 0.75, textTransform: 'uppercase' }}>Баланс</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6 }}>
              <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1.6, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>4&nbsp;820</div>
              <div style={{ fontSize: 20, fontWeight: 700, opacity: 0.8 }}>₽</div>
            </div>
            <div style={{ fontSize: 12, color: '#bbf7d0', marginTop: 6, fontWeight: 700, display:'flex', alignItems:'center', gap: 6 }}>
              <svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 2v8M2 6l4-4 4 4" stroke="#bbf7d0" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              + 1 200 ₽ за&nbsp;7 дней
            </div>
          </div>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="6" width="20" height="14" rx="2.5" stroke="#fff" strokeWidth="1.8" opacity="0.6"/>
            <path d="M2 11h20" stroke="#fff" strokeWidth="1.8" opacity="0.6"/>
            <circle cx="17" cy="16" r="1.5" fill="#fff" opacity="0.9"/>
          </svg>
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
          <div style={{
            flex: 1, height: 48, borderRadius: 999,
            background: '#fff', color: t.blue700,
            fontSize: 14, fontWeight: 800, letterSpacing: -0.1,
            display:'flex', alignItems:'center', justifyContent:'center', gap: 8,
            boxShadow: '0 4px 12px -4px rgba(0,0,0,0.2)',
          }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12" stroke={t.blue700} strokeWidth="2.4" strokeLinecap="round"/></svg>
            Пополнить
          </div>
          <div style={{
            flex: 1, height: 48, borderRadius: 999,
            background: 'rgba(255,255,255,0.14)',
            border: '1px solid rgba(255,255,255,0.22)',
            color: '#fff',
            fontSize: 14, fontWeight: 800,
            display:'flex', alignItems:'center', justifyContent:'center', gap: 8,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 12h14M11 6l6 6-6 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            История
          </div>
        </div>
      </div>

      {/* Scrollable below */}
      <div style={{
        position: 'absolute', top: 150, left: 0, right: 0, bottom: 0,
        background: t.pageBg,
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        padding: '172px 16px 160px',
        overflow: 'hidden',
      }}>

        {/* Quick stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {[
            ['Активные',   '4'],
            ['В&nbsp;пути',  '3'],
            ['Доставлено',  '12'],
          ].map(([k,v]) => (
            <div key={k} style={{ background: '#fff', borderRadius: 16, padding: '12px 12px', boxShadow: t.shadowCard }}>
              <div style={{ fontSize: 10, color: t.muted, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase' }} dangerouslySetInnerHTML={{__html: k}}/>
              <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2, letterSpacing: -0.2, fontVariantNumeric: 'tabular-nums' }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Warehouse address card */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '20px 6px 10px' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>Адрес склада в&nbsp;Китае</div>
          <div style={{ fontSize: 11, fontWeight: 800, color: t.blue600, letterSpacing: 0.4, textTransform: 'uppercase' }}>Подробнее</div>
        </div>
        <Card style={{ padding: 18 }}>
          <div style={{ display:'flex', alignItems:'center', gap: 10, marginBottom: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 12, background: t.blue50, display:'flex', alignItems:'center', justifyContent:'center', fontSize: 20 }}>🇨🇳</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 800 }}>Гуанчжоу · район Байюнь</div>
              <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 700, fontFamily: t.mono }}>DSH-U-1042</div>
            </div>
          </div>
          <div style={{
            padding: 14, borderRadius: 16, background: t.fieldBg,
            fontFamily: t.mono, fontSize: 12, color: t.ink, fontWeight: 600, lineHeight: 1.5,
          }}>
            <div style={{ fontSize: 9, color: t.muted, fontWeight: 800, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 6 }}>Получатель (укажите в&nbsp;магазине)</div>
            DSH-U-1042 Ivan Petrov<br/>
            +86 138 0000 0000<br/>
            <span style={{ color: t.blue700 }}>广东省 广州市 白云区</span><br/>
            dasher-warehouse, Building B, Unit 4
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <div style={{ flex: 1, padding: '10px 14px', borderRadius: 999, background: t.blue500, color: '#fff', fontSize: 13, fontWeight: 800, textAlign: 'center', display: 'flex', alignItems:'center', justifyContent:'center', gap: 6 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><rect x="9" y="9" width="11" height="11" rx="2" stroke="#fff" strokeWidth="2"/><path d="M5 15V5a2 2 0 012-2h10" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
              Скопировать
            </div>
            <div style={{ padding: '10px 14px', borderRadius: 999, background: '#fff', boxShadow: t.shadowCard, color: t.body, fontSize: 13, fontWeight: 800, display:'flex', alignItems:'center', gap: 6 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" stroke={t.body} strokeWidth="2"/><rect x="14" y="3" width="7" height="7" stroke={t.body} strokeWidth="2"/><rect x="3" y="14" width="7" height="7" stroke={t.body} strokeWidth="2"/><path d="M14 14h3v3M14 21h3M21 14v7" stroke={t.body} strokeWidth="2" strokeLinecap="round"/></svg>
              QR
            </div>
          </div>
        </Card>

        {/* Account data — editable */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '24px 6px 10px' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>Личные данные</div>
          <div style={{ fontSize: 11, fontWeight: 800, color: t.blue600, letterSpacing: 0.4, textTransform: 'uppercase' }}>Редактировать</div>
        </div>
        <Card style={{ padding: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Input label="Фамилия" value="Петров"/>
            <Input label="Имя" value="Иван"/>
            <Input label="Отчество" value="Сергеевич"/>
            <Input label="Email" value="ivan.petrov@gmail.com" focused/>
            {/* Telegram — locked */}
            <div style={{
              position: 'relative',
              background: t.fieldBg,
              borderRadius: t.rInput,
              padding: '0 18px',
              minHeight: 60,
              display: 'flex', alignItems: 'center', gap: 10,
              opacity: 0.85,
            }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: '#229ED9', display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M21 4L2 12l5 2 2 6 4-4 5 4 3-16z" fill="#fff"/></svg>
              </div>
              <div style={{ flex: 1, position: 'relative' }}>
                <div style={{
                  position: 'absolute', left: 0, top: 8,
                  fontSize: 11, fontWeight: 700, color: t.muted, letterSpacing: 0.4, textTransform: 'uppercase',
                }}>Telegram</div>
                <div style={{ paddingTop: 22, paddingBottom: 8, fontSize: 16, fontWeight: 700, color: t.ink }}>@ivan_petrov</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 999, background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><rect x="1" y="5" width="8" height="6" rx="1" stroke={t.muted} strokeWidth="1.5"/><path d="M3 5V3a2 2 0 014 0v2" stroke={t.muted} strokeWidth="1.5"/></svg>
                <span style={{ fontSize: 10, fontWeight: 800, color: t.muted, letterSpacing: 0.4, textTransform: 'uppercase' }}>Через бот</span>
              </div>
            </div>
            <Input label="Телефон" value="+7 921 555 12 34" prefix={<span style={{fontSize:16}}>🇷🇺</span>}/>
          </div>
        </Card>

        {/* Menu items */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '22px 6px 10px' }}>Настройки</div>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          {[
            { icon: 'bell',    label: 'Уведомления', sub: 'Telegram бот · push', toggle: true },
            { icon: 'shield',  label: 'Безопасность', sub: 'Пароль, 2FA' },
            { icon: 'doc',     label: 'Документы',    sub: 'Квитанции, декларации' },
            { icon: 'help',    label: 'Помощь',       sub: 'FAQ, поддержка' },
          ].map((it, i, arr) => (
            <div key={it.label} style={{
              padding: '14px 16px',
              borderTop: i === 0 ? 'none' : '1px solid ' + t.hairline,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: t.fieldBg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
                {it.icon === 'bell' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M14 21a2 2 0 01-4 0" stroke={t.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                {it.icon === 'shield' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke={t.ink} strokeWidth="2" strokeLinejoin="round"/></svg>}
                {it.icon === 'doc' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke={t.ink} strokeWidth="2" strokeLinejoin="round"/><path d="M14 2v6h6M9 13h6M9 17h6" stroke={t.ink} strokeWidth="2" strokeLinecap="round"/></svg>}
                {it.icon === 'help' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={t.ink} strokeWidth="2"/><path d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4M12 17h0" stroke={t.ink} strokeWidth="2" strokeLinecap="round"/></svg>}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{it.label}</div>
                <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 600 }}>{it.sub}</div>
              </div>
              {it.toggle ? (
                <div style={{ width: 38, height: 22, borderRadius: 999, background: t.blue500, position: 'relative', flexShrink: 0 }}>
                  <div style={{ position: 'absolute', top: 2, right: 2, width: 18, height: 18, borderRadius: 99, background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.15)' }}/>
                </div>
              ) : (
                <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke={t.mutedSoft} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              )}
            </div>
          ))}
        </Card>

        {/* Logout */}
        <div style={{ textAlign: 'center', padding: '24px 6px 0', fontSize: 13, fontWeight: 700, color: '#ef4444' }}>
          Выйти из&nbsp;аккаунта
        </div>
      </div>

      <BottomTabs active="profile"/>
    </MobileFrame>
  );
}

// Top-up screen — choose amount and payment method
function ScreenProfileTopUp() {
  const t = window.dasherTokens;

  const Quick = ({ amount, active }) => (
    <div style={{
      flex: 1,
      padding: '14px 8px',
      borderRadius: 18,
      background: active ? t.blue500 : '#fff',
      color: active ? '#fff' : t.ink,
      boxShadow: active ? '0 10px 22px -8px rgba(37,99,235,0.5)' : t.shadowCard,
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.4, fontVariantNumeric: 'tabular-nums' }}>{amount}</div>
      <div style={{ fontSize: 10, fontWeight: 700, opacity: active ? 0.85 : 0.5, marginTop: 2 }}>₽</div>
    </div>
  );

  const Method = ({ icon, name, sub, active, badge }) => (
    <div style={{
      padding: 14,
      borderRadius: 18,
      background: active ? 'linear-gradient(180deg, #eef4ff 0%, #ffffff 100%)' : '#fff',
      boxShadow: active ? '0 0 0 2px ' + t.blue500 + ', ' + t.shadowCard : t.shadowCard,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <div style={{ width: 44, height: 44, borderRadius: 14, background: t.fieldBg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ fontSize: 14, fontWeight: 800 }}>{name}</div>
          {badge && <span style={{ fontSize: 9, fontWeight: 800, padding: '2px 6px', borderRadius: 999, background: t.blue50, color: t.blue600, letterSpacing: 0.4, textTransform: 'uppercase' }}>{badge}</span>}
        </div>
        <div style={{ fontSize: 12, color: t.muted, marginTop: 2, fontWeight: 600 }}>{sub}</div>
      </div>
      <div style={{
        width: 22, height: 22, borderRadius: 11,
        border: '2px solid ' + (active ? t.blue500 : t.hairline),
        background: active ? t.blue500 : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        {active && <div style={{ width: 8, height: 8, borderRadius: 99, background: '#fff' }}/>}
      </div>
    </div>
  );

  return (
    <MobileFrame>
      <div style={{
        position: 'absolute', top: 24, left: 0, right: 0, bottom: 0,
        padding: '14px 16px 230px', overflow: 'hidden',
      }}>
        {/* Current balance + amount input */}
        <div style={{
          borderRadius: 28, padding: 22,
          background: t.resultGradient, color: '#fff',
          boxShadow: t.shadowResult, position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -60, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%)' }}/>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, fontWeight: 800, letterSpacing: 1.2, opacity: 0.85, textTransform: 'uppercase' }}>
            <span>Сумма пополнения</span>
            <span>Текущий баланс · 4 820 ₽</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8, marginTop: 14, paddingBottom: 6, borderBottom: '2px solid rgba(255,255,255,0.4)' }}>
            <div style={{ fontSize: 60, fontWeight: 800, letterSpacing: -2.4, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>5&nbsp;000</div>
            <div style={{ fontSize: 28, fontWeight: 700, opacity: 0.85 }}>₽</div>
            <div style={{
              display: 'inline-block', width: 2.5, height: 36,
              background: '#fff',
              marginLeft: 2,
              animation: 'blink 1s steps(2) infinite',
            }}/>
          </div>
          <div style={{ textAlign: 'center', marginTop: 10, fontSize: 12, opacity: 0.85, fontWeight: 600 }}>
            После пополнения: <b>9 820 ₽</b>
          </div>
        </div>

        {/* Quick amounts */}
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <Quick amount="1 000"/>
          <Quick amount="3 000"/>
          <Quick amount="5 000" active/>
          <Quick amount="10 000"/>
        </div>

        {/* Method */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 10px' }}>
          Способ оплаты
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Method
            icon={
              <div style={{ width: 26, height: 18, borderRadius: 3, background: 'linear-gradient(135deg, #2563eb, #38bdf8)', display:'flex', alignItems:'center', justifyContent:'flex-end', paddingRight: 3 }}>
                <div style={{ width: 6, height: 4, borderRadius: 1, background: '#fbbf24' }}/>
              </div>
            }
            name="Карта · MIR" sub="•• 4821 · Иван П." active badge="по умолчанию"
          />
          <Method
            icon={<div style={{ width: 28, height: 28, borderRadius: 8, background: '#FFD600', display:'flex', alignItems:'center', justifyContent:'center', fontWeight: 800, fontSize: 14 }}>СБП</div>}
            name="СБП · Сбербанк" sub="через QR · мгновенно"
          />
          <Method
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 4L2 12l5 2 2 6 4-4 5 4 3-16z" fill="#229ED9"/></svg>}
            name="Через Telegram" sub="Stars · оплата в&nbsp;боте"
          />
          <Method
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={t.body} strokeWidth="2"/><path d="M12 7v5l3 2" stroke={t.body} strokeWidth="2" strokeLinecap="round"/></svg>}
            name="Безналичный счёт" sub="для&nbsp;юр. лиц · 1–2 дня"
          />
        </div>

        {/* Note */}
        <div style={{
          marginTop: 16, padding: '12px 14px', borderRadius: 16,
          background: t.blue50, color: t.blue700,
          display: 'flex', gap: 10, alignItems: 'flex-start',
          fontSize: 12, fontWeight: 600, lineHeight: 1.4,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{flexShrink: 0, marginTop: 2}}><circle cx="12" cy="12" r="9" stroke={t.blue700} strokeWidth="2"/><path d="M12 7v6M12 17h0" stroke={t.blue700} strokeWidth="2" strokeLinecap="round"/></svg>
          Без комиссии. Средства поступят моментально, кроме безналичных оплат.
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton>Пополнить на&nbsp;5 000 ₽</PrimaryButton>
      </div>
      <BottomTabs active="profile"/>
      <style>{`@keyframes blink { 0%, 50% { opacity: 1 } 50.01%, 100% { opacity: 0 } }`}</style>
    </MobileFrame>
  );
}

Object.assign(window, { ScreenProfile, ScreenProfileTopUp });
