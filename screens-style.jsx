// Style reference — color tokens, type scale, core components

function StyleReference() {
  const t = window.dasherTokens;
  const Swatch = ({ color, name, hex, dark }) => (
    <div style={{ width: 132 }}>
      <div style={{ height: 84, borderRadius: 16, background: color, boxShadow: '0 4px 14px -6px rgba(15,31,71,0.18), inset 0 0 0 1px rgba(15,31,71,0.04)' }}/>
      <div style={{ marginTop: 10, fontSize: 12, fontWeight: 700, color: t.ink, letterSpacing: -0.1 }}>{name}</div>
      <div style={{ fontFamily: t.mono, fontSize: 11, color: t.muted, marginTop: 2 }}>{hex}</div>
    </div>
  );

  const SectionTitle = ({ children, sub }) => (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.6, color: t.muted, textTransform: 'uppercase' }}>{children}</div>
      {sub && <div style={{ fontSize: 14, color: t.body, marginTop: 4 }}>{sub}</div>}
    </div>
  );

  return (
    <div style={{ width: 1080, padding: 48, background: t.pageWarm, fontFamily: t.font, color: t.ink, borderRadius: 36, boxShadow: '0 30px 60px -20px rgba(15,31,71,0.14), 0 0 0 1px rgba(15,31,71,0.05)' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 24, marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 12, letterSpacing: 2, color: t.blue600, fontWeight: 800, textTransform: 'uppercase' }}>Dasher · design system</div>
          <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2, lineHeight: 1.02, marginTop: 6 }}>
            Друзья, посылки, <span style={{ color: t.blue600 }}>и&nbsp;немного синего.</span>
          </div>
          <div style={{ fontSize: 17, color: t.body, marginTop: 12, maxWidth: 640, lineHeight: 1.45 }}>
            Mobile web app aesthetic: floating pill chrome, royal-to-cyan hero gradient, near-white cards with low-contrast shadows, friendly grotesk type, and the penguin appearing only at hero & empty moments.
          </div>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <Penguin size={140} pose="wave"/>
        </div>
      </div>

      <div style={{ height: 1, background: t.hairline, margin: '32px 0' }}/>

      {/* Colors */}
      <SectionTitle sub="Saturated royal-to-cyan as the signature. Cool slate neutrals for ink and surfaces.">Colors</SectionTitle>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 24 }}>
        <Swatch name="Blue 700" hex="#1d3da8" color={t.blue700}/>
        <Swatch name="Blue 500" hex="#2563eb" color={t.blue500}/>
        <Swatch name="Blue 300" hex="#60a5fa" color={t.blue300}/>
        <Swatch name="Cyan" hex="#38bdf8" color={t.cyan}/>
        <Swatch name="Ink" hex="#0b1330" color={t.ink}/>
        <Swatch name="Body" hex="#3b466b" color={t.body}/>
        <Swatch name="Muted" hex="#6b7592" color={t.muted}/>
        <Swatch name="Page" hex="#f1f3f9" color={t.pageBg}/>
      </div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 36 }}>
        <div style={{ flex: 1, height: 110, borderRadius: 20, background: t.heroGradient, position: 'relative', boxShadow: t.shadowHero, display: 'flex', alignItems: 'flex-end', padding: 18 }}>
          <div>
            <div style={{ color: '#fff', fontSize: 13, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase', opacity: 0.85 }}>Hero gradient</div>
            <div style={{ color: '#fff', fontFamily: t.mono, fontSize: 11, opacity: 0.75, marginTop: 2 }}>155° · #15268f → #2453dc → #2f7df3 → #4cb8ff</div>
          </div>
        </div>
        <div style={{ width: 280, height: 110, borderRadius: 20, background: t.resultGradient, boxShadow: t.shadowResult, display: 'flex', alignItems: 'flex-end', padding: 18 }}>
          <div>
            <div style={{ color: '#fff', fontSize: 13, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase', opacity: 0.85 }}>Result card</div>
            <div style={{ color: '#fff', fontFamily: t.mono, fontSize: 11, opacity: 0.75, marginTop: 2 }}>135° · 1d3da8 → 2563eb → 38bdf8</div>
          </div>
        </div>
      </div>

      {/* Type */}
      <SectionTitle sub="Plus Jakarta Sans — a friendly grotesk. Mixed weights, tight leading, generous size jumps.">Type scale</SectionTitle>
      <div style={{ background: '#fff', borderRadius: 24, padding: '28px 32px', boxShadow: t.shadowCard, marginBottom: 36 }}>
        <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: -1.6, lineHeight: 1.0 }}>Привет, посылка <span style={{ color: t.blue500 }}>в&nbsp;пути.</span></div>
        <div style={{ fontFamily: t.mono, fontSize: 11, color: t.muted, marginTop: 4 }}>Display · 56 / 800 / -1.6</div>
        <div style={{ height: 1, background: t.hairline, margin: '20px 0' }}/>
        <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.1 }}>Рассчитать доставку</div>
        <div style={{ fontFamily: t.mono, fontSize: 11, color: t.muted, marginTop: 4 }}>H1 · 34 / 800 / -0.8</div>
        <div style={{ height: 1, background: t.hairline, margin: '20px 0' }}/>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.4 }}>Сохранённые получатели</div>
        <div style={{ fontFamily: t.mono, fontSize: 11, color: t.muted, marginTop: 4 }}>H2 · 22 / 700 / -0.4</div>
        <div style={{ height: 1, background: t.hairline, margin: '20px 0' }}/>
        <div style={{ fontSize: 16, fontWeight: 500, color: t.body, lineHeight: 1.45, maxWidth: 540 }}>
          Загрузите скриншот товара — пингвин Dasher распознает категорию, цену и магазин и заполнит таможенную декларацию за вас.
        </div>
        <div style={{ fontFamily: t.mono, fontSize: 11, color: t.muted, marginTop: 4 }}>Body · 16 / 500 / 1.45</div>
        <div style={{ height: 1, background: t.hairline, margin: '20px 0' }}/>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1.4, color: t.muted, textTransform: 'uppercase' }}>Подсказка · Caption</div>
        <div style={{ fontFamily: t.mono, fontSize: 11, color: t.muted, marginTop: 4 }}>Caption · 12 / 700 / +1.4 · UPPER</div>
      </div>

      {/* Components */}
      <SectionTitle sub="Pill chrome (28r), card surface (26r), input (18r), status chip (∞r).">Core components</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

        {/* Button */}
        <div style={{ background: '#fff', borderRadius: 24, padding: 24, boxShadow: t.shadowCard }}>
          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: 0.6, color: t.muted, textTransform: 'uppercase' }}>Button</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 16 }}>
            <PrimaryButton>Продолжить</PrimaryButton>
            <SecondaryButton full style={{ width: '100%' }}>Назад</SecondaryButton>
          </div>
        </div>

        {/* Input */}
        <div style={{ background: '#fff', borderRadius: 24, padding: 24, boxShadow: t.shadowCard }}>
          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: 0.6, color: t.muted, textTransform: 'uppercase' }}>Input</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
            <Input label="Телефон" value="+7 921 555 12 34" prefix="🇷🇺"/>
            <Input label="Email" placeholder="ivan@dasher.app" focused/>
          </div>
        </div>

        {/* Status pills */}
        <div style={{ background: '#fff', borderRadius: 24, padding: 24, boxShadow: t.shadowCard }}>
          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: 0.6, color: t.muted, textTransform: 'uppercase' }}>Status pill</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
            <StatusPill kind="purchased">Выкуплен</StatusPill>
            <StatusPill kind="warehouse">На складе</StatusPill>
            <StatusPill kind="shipped">Отправлен</StatusPill>
            <StatusPill kind="customs">Таможня</StatusPill>
            <StatusPill kind="delivered">Доставлен</StatusPill>
          </div>
        </div>

        {/* Card */}
        <div style={{ background: '#fff', borderRadius: 24, padding: 24, boxShadow: t.shadowCard }}>
          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: 0.6, color: t.muted, textTransform: 'uppercase' }}>Card · 26r · soft shadow</div>
          <div style={{ marginTop: 16, background: t.pageBg, padding: 16, borderRadius: 20 }}>
            <Card>
              <div style={{ fontSize: 15, fontWeight: 700 }}>Посылка #DSH-4821</div>
              <div style={{ fontSize: 13, color: t.muted, marginTop: 4 }}>Poizon · Nike Air Force 1</div>
              <div style={{ marginTop: 12 }}><StatusPill kind="warehouse">На складе в Гуанчжоу</StatusPill></div>
            </Card>
          </div>
        </div>

        {/* Top nav */}
        <div style={{ background: '#fff', borderRadius: 24, padding: 24, boxShadow: t.shadowCard, gridColumn: 'span 2' }}>
          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: 0.6, color: t.muted, textTransform: 'uppercase' }}>Floating top nav · Floating bottom tab bar</div>
          <div style={{ marginTop: 16, position: 'relative', height: 200, background: t.heroGradient, borderRadius: 20, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 16, left: 16, right: 16, height: 56, borderRadius: 28, background: '#ffffffea', backdropFilter: 'blur(18px)', display: 'flex', alignItems: 'center', padding: '0 8px', boxShadow: '0 12px 28px -14px rgba(15,31,71,0.30)' }}>
              <div style={{ width:40, height:40, borderRadius:20, background: t.fieldBg, display:'flex', alignItems:'center', justifyContent:'center'}}>
                <svg width="9" height="16" viewBox="0 0 9 16"><path d="M7.5 1.5L1.5 8l6 6.5" stroke={t.ink} strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
              </div>
              <div style={{ flex:1, textAlign:'center', fontWeight: 700, fontSize: 16 }}>Калькулятор</div>
              <div style={{ width:40, height:40, borderRadius:20, background: t.fieldBg }}/>
            </div>
            <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16, height: 60, borderRadius: 30, background: '#0b1330', display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 8px' }}>
              {['home','calc','box','user'].map((k,i) => (
                <div key={k} style={{
                  padding: i===1 ? '8px 14px' : '8px',
                  background: i===1 ? '#2563eb' : 'transparent',
                  borderRadius: 999, color: '#fff',
                  fontSize: 13, fontWeight: 700, display:'flex', gap: 6, alignItems:'center',
                }}>
                  <div style={{ width: 18, height: 18, borderRadius: 4, background: i===1 ? '#fff' : '#7a86a8' }}/>
                  {i===1 && 'Калькулятор'}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Footer note */}
      <div style={{ marginTop: 36, display: 'flex', gap: 32, color: t.muted, fontSize: 12, fontFamily: t.mono }}>
        <div>radius · nav 28 · card 26 · input 18 · chip ∞</div>
        <div>shadow · 0 8 24 -10 / rgba(15,31,71,0.10)</div>
        <div>spacing · 4 · 8 · 12 · 16 · 24 · 32 · 48</div>
      </div>
    </div>
  );
}

window.StyleReference = StyleReference;
