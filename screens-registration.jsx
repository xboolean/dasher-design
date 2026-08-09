// Screen: Регистрация — phone/email signup with penguin hero

function ScreenRegistration() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <TopNav title="Регистрация" dark/>

      {/* Hero — blue gradient bleeds top */}
      <Hero height={310}>
        <div style={{ position: 'absolute', bottom: 0, right: -6, display: 'flex', justifyContent: 'flex-end' }}>
          <Penguin size={170} pose="wave"/>
        </div>
        {/* Title overlay */}
        <div style={{ position: 'absolute', top: 96, left: 24, right: 180, color: '#fff' }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1.6, opacity: 0.85, textTransform: 'uppercase' }}>Добро пожаловать</div>
        </div>
      </Hero>

      {/* Card bleeds up over hero */}
      <div style={{
        position: 'absolute', top: 270, left: 16, right: 16, bottom: 0,
        background: '#fff', borderRadius: 32,
        boxShadow: '0 -10px 30px -16px rgba(15,31,71,0.18)',
        padding: '32px 22px 0',
        overflow: 'hidden',
      }}>
        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.05 }}>
          Заберём посылку<br/>
          <span style={{ color: t.blue500 }}>из&nbsp;Китая</span> за&nbsp;вас
        </div>
        <div style={{ fontSize: 14, color: t.muted, marginTop: 10, fontWeight: 500, lineHeight: 1.4 }}>
          Регистрация займёт минуту. Затем мы выдадим адрес склада в Гуанчжоу.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 22 }}>
          <Input label="Телефон" value="+7 921 555 12 34" prefix={<span style={{fontSize:18}}>🇷🇺</span>}/>
          <Input label="Email" placeholder="ivan@dasher.app" focused/>
          <Input label="Имя" value="Иван Петров"/>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 18, fontSize: 13, color: t.body, lineHeight: 1.4 }}>
          <div style={{ width: 22, height: 22, borderRadius: 7, background: t.blue500, flexShrink: 0, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <svg width="12" height="9" viewBox="0 0 12 9" fill="none"><path d="M1 4.5L4.5 8L11 1" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div>
            Принимаю <span style={{ color: t.blue600, fontWeight: 700 }}>пользовательское соглашение</span> и&nbsp;политику обработки данных
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div style={{
        position: 'absolute', bottom: 24, left: 22, right: 22, zIndex: 20,
      }}>
        <PrimaryButton icon={
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M1 7h15m0 0l-6-6m6 6l-6 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        }>Продолжить</PrimaryButton>
        <div style={{ textAlign: 'center', fontSize: 13, color: t.muted, marginTop: 14, fontWeight: 500 }}>
          Уже есть аккаунт? <span style={{ color: t.blue600, fontWeight: 700 }}>Войти</span>
        </div>
      </div>
    </MobileFrame>
  );
}

window.ScreenRegistration = ScreenRegistration;

// Screen: Вход — email / password login, counterpart to registration

function ScreenLogin() {
  const t = window.dasherTokens;
  const eye = (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" stroke={t.muted} strokeWidth="2"/>
      <circle cx="12" cy="12" r="3" stroke={t.muted} strokeWidth="2"/>
    </svg>
  );
  return (
    <MobileFrame>
      <TopNav title="Вход" dark/>

      {/* Hero — same blue gradient + penguin */}
      <Hero height={310}>
        <div style={{ position: 'absolute', bottom: 0, right: -6, display: 'flex', justifyContent: 'flex-end' }}>
          <Penguin size={170} pose="wave"/>
        </div>
        <div style={{ position: 'absolute', top: 96, left: 24, right: 180, color: '#fff' }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1.6, opacity: 0.85, textTransform: 'uppercase' }}>С возвращением</div>
        </div>
      </Hero>

      {/* Card bleeds up over hero */}
      <div style={{
        position: 'absolute', top: 270, left: 16, right: 16, bottom: 0,
        background: '#fff', borderRadius: 32,
        boxShadow: '0 -10px 30px -16px rgba(15,31,71,0.18)',
        padding: '32px 22px 0',
        overflow: 'hidden',
      }}>
        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.05 }}>
          Рады видеть<br/>
          <span style={{ color: t.blue500 }}>вас&nbsp;снова</span>
        </div>
        <div style={{ fontSize: 14, color: t.muted, marginTop: 10, fontWeight: 500, lineHeight: 1.4 }}>
          Войдите, чтобы отслеживать посылки и оформлять доставку.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 22 }}>
          <Input label="Email" value="ivan@dasher.app"/>
          <Input label="Пароль" value="••••••••••" focused suffix={eye}/>
        </div>

        <div style={{ textAlign: 'right', marginTop: 14, fontSize: 13, color: t.blue600, fontWeight: 700 }}>
          Забыли пароль?
        </div>
      </div>

      {/* Sticky CTA */}
      <div style={{ position: 'absolute', bottom: 24, left: 22, right: 22, zIndex: 20 }}>
        <PrimaryButton icon={
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M1 7h15m0 0l-6-6m6 6l-6 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        }>Войти</PrimaryButton>
        <div style={{ textAlign: 'center', fontSize: 13, color: t.muted, marginTop: 14, fontWeight: 500 }}>
          Нет аккаунта? <span style={{ color: t.blue600, fontWeight: 700 }}>Зарегистрироваться</span>
        </div>
      </div>
    </MobileFrame>
  );
}

window.ScreenLogin = ScreenLogin;

// =======================================================
// Forgot-password / reset flow
// A · request email  →  B · code  →  C · new password  →  D · done
// =======================================================

// A — request a reset link/code by email
function ScreenForgotPassword() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <TopNav title="Сброс пароля" dark/>
      <Hero height={300}>
        <div style={{ position: 'absolute', bottom: -4, right: -4, display: 'flex', justifyContent: 'flex-end' }}>
          <Penguin size={158} pose="letter"/>
        </div>
        <div style={{ position: 'absolute', top: 96, left: 24, right: 170, color: '#fff' }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1.6, opacity: 0.85, textTransform: 'uppercase' }}>Не беда</div>
        </div>
      </Hero>

      <div style={{
        position: 'absolute', top: 264, left: 16, right: 16, bottom: 0,
        background: '#fff', borderRadius: 32,
        boxShadow: '0 -10px 30px -16px rgba(15,31,71,0.18)',
        padding: '32px 22px 0', overflow: 'hidden',
      }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.7, lineHeight: 1.08 }}>
          Восстановим<br/><span style={{ color: t.blue500 }}>доступ</span>
        </div>
        <div style={{ fontSize: 14, color: t.muted, marginTop: 10, fontWeight: 500, lineHeight: 1.45 }}>
          Укажите email от аккаунта — пришлём код для сброса пароля.
        </div>
        <div style={{ marginTop: 22 }}>
          <Input label="Email" value="ivan@dasher.app" focused/>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 22, right: 22, zIndex: 20 }}>
        <PrimaryButton icon={
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M1 7h15m0 0l-6-6m6 6l-6 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        }>Отправить код</PrimaryButton>
        <div style={{ textAlign: 'center', fontSize: 13, color: t.muted, marginTop: 14, fontWeight: 500 }}>
          Вспомнили пароль? <span style={{ color: t.blue600, fontWeight: 700 }}>Войти</span>
        </div>
      </div>
    </MobileFrame>
  );
}
window.ScreenForgotPassword = ScreenForgotPassword;

// Small round step badge used on the form steps
function StepBadge({ children }) {
  const t = window.dasherTokens;
  return (
    <div style={{
      width: 64, height: 64, borderRadius: 22,
      background: t.blue50, display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: 'inset 0 0 0 1px ' + t.hairline,
    }}>{children}</div>
  );
}
window.StepBadge = StepBadge;

// B — enter the 5-digit code sent to email
function ScreenResetCode() {
  const t = window.dasherTokens;
  const digits = ['4', '8', '1', '', ''];
  const activeIndex = 3;
  return (
    <MobileFrame bg="#fff">
      <TopNav title="Код из письма"/>
      <div style={{ position: 'absolute', top: 96, left: 22, right: 22, bottom: 0, overflow: 'hidden' }}>
        <StepBadge>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="3" stroke={t.blue600} strokeWidth="2"/><path d="M4 7l8 6 8-6" stroke={t.blue600} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </StepBadge>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.6, marginTop: 18 }}>Введите код</div>
        <div style={{ fontSize: 14, color: t.muted, marginTop: 8, fontWeight: 500, lineHeight: 1.45 }}>
          Отправили 5-значный код на<br/><span style={{ color: t.ink, fontWeight: 700 }}>ivan@dasher.app</span>
        </div>

        {/* Code boxes */}
        <div style={{ display: 'flex', gap: 10, marginTop: 26 }}>
          {digits.map((d, i) => {
            const active = i === activeIndex;
            return (
              <div key={i} style={{
                flex: 1, height: 64, borderRadius: 18,
                background: d ? t.blue50 : t.fieldBg,
                border: active ? '1.5px solid ' + t.blue500 : '1.5px solid transparent',
                boxShadow: active ? '0 0 0 4px rgba(37,99,235,0.10)' : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 26, fontWeight: 800, color: t.ink, fontVariantNumeric: 'tabular-nums',
              }}>
                {d || (active ? <span style={{ width: 2, height: 26, background: t.blue500, animation: 'blink 1s steps(2) infinite' }}/> : '')}
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 22, fontSize: 13, color: t.muted, fontWeight: 600 }}>
          Не пришёл код? <span style={{ color: t.mutedSoft }}>Отправить ещё раз через 0:42</span>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 22, right: 22, zIndex: 20 }}>
        <PrimaryButton>Подтвердить</PrimaryButton>
      </div>
      <style>{`@keyframes blink { 0%, 50% { opacity: 1 } 50.01%, 100% { opacity: 0 } }`}</style>
    </MobileFrame>
  );
}
window.ScreenResetCode = ScreenResetCode;

// C — set a new password
function ScreenResetNew() {
  const t = window.dasherTokens;
  const eye = (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" stroke={t.muted} strokeWidth="2"/>
      <circle cx="12" cy="12" r="3" stroke={t.muted} strokeWidth="2"/>
    </svg>
  );
  return (
    <MobileFrame bg="#fff">
      <TopNav title="Новый пароль"/>
      <div style={{ position: 'absolute', top: 96, left: 22, right: 22, bottom: 0, overflow: 'hidden' }}>
        <StepBadge>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="4" y="10" width="16" height="11" rx="3" stroke={t.blue600} strokeWidth="2"/><path d="M8 10V7a4 4 0 018 0v3" stroke={t.blue600} strokeWidth="2"/><circle cx="12" cy="15.5" r="1.6" fill={t.blue600}/></svg>
        </StepBadge>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.6, marginTop: 18 }}>Придумайте пароль</div>
        <div style={{ fontSize: 14, color: t.muted, marginTop: 8, fontWeight: 500, lineHeight: 1.45 }}>
          Минимум 8 символов. Старый пароль больше не подойдёт.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
          <Input label="Новый пароль" value="••••••••••" focused suffix={eye}/>
          <Input label="Повторите пароль" value="••••••••••" suffix={eye}/>
        </div>

        {/* Strength meter */}
        <div style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {[t.blue500, t.blue500, t.blue400, t.hairline].map((c, i) => (
              <div key={i} style={{ flex: 1, height: 6, borderRadius: 6, background: c }}/>
            ))}
          </div>
          <div style={{ fontSize: 12, color: t.body, marginTop: 8, fontWeight: 600 }}>
            Надёжный пароль — отлично
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 22, right: 22, zIndex: 20 }}>
        <PrimaryButton>Сохранить пароль</PrimaryButton>
      </div>
    </MobileFrame>
  );
}
window.ScreenResetNew = ScreenResetNew;

// D — success
function ScreenResetDone() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <TopNav title="Готово" dark/>
      <Hero height={360}>
        <div style={{ position: 'absolute', bottom: -4, left: '50%', transform: 'translateX(-50%)' }}>
          <Penguin size={176} pose="cheer"/>
        </div>
      </Hero>

      <div style={{
        position: 'absolute', top: 320, left: 16, right: 16, bottom: 0,
        background: '#fff', borderRadius: 32,
        boxShadow: '0 -10px 30px -16px rgba(15,31,71,0.18)',
        padding: '34px 24px 0', overflow: 'hidden', textAlign: 'center',
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: 28, margin: '0 auto',
          background: t.statusDelivered.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="28" height="22" viewBox="0 0 28 22"><path d="M2 11l8 8L26 3" stroke={t.statusDelivered.fg} strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.7, marginTop: 18 }}>Пароль обновлён</div>
        <div style={{ fontSize: 14, color: t.muted, marginTop: 10, fontWeight: 500, lineHeight: 1.45, padding: '0 6px' }}>
          Теперь войдите с новым паролем — посылки и адрес склада на месте.
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 22, right: 22, zIndex: 20 }}>
        <PrimaryButton icon={
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M1 7h15m0 0l-6-6m6 6l-6 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        }>Войти</PrimaryButton>
      </div>
    </MobileFrame>
  );
}
window.ScreenResetDone = ScreenResetDone;
