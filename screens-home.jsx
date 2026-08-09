// Screen: Главная — home dashboard. Greeting + balance, two primary action
// cards (Добавить товар / Мои заказы), a live "continue tracking" strip,
// delivery destination address, and a support/community grid.

function ScreenHome({ storyVariant = 'segmented' }) {
  const t = window.dasherTokens;
  const stories = useStories();

  // ---- primary action card: Добавить товар ----
  const AddCard =
  <div style={{
    borderRadius: 22, padding: 16, height: 114,
    background: t.resultGradient, color: '#fff',
    boxShadow: t.shadowResult, position: 'relative', overflow: 'hidden',
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
  }}>
      <div style={{ position: 'absolute', top: -50, right: -40, width: 150, height: 150, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0) 70%)' }} />
      {/* add glyph — top right */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ width: 40, height: 40, borderRadius: 13, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 14px -6px rgba(0,0,0,0.28)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" /></svg>
        </div>
      </div>
      <div>
        <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.3 }}>Добавить товар</div>
        <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.9, marginTop: 3, lineHeight: 1.35 }}>Скриншот → ИИ заполнит</div>
      </div>
    </div>;

  // ---- primary action card: Мои заказы ----
  const OrdersCard =
  <div style={{
    borderRadius: 22, padding: 16, height: 114,
    background: '#fff', boxShadow: t.shadowCard,
    position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
  }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ width: 46, height: 46, borderRadius: 15, background: t.blue50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 7l9-4 9 4-9 4z" stroke={t.blue600} strokeWidth="2" strokeLinejoin="round" /><path d="M3 7v10l9 4 9-4V7M12 11v10" stroke={t.blue600} strokeWidth="2" strokeLinejoin="round" /></svg>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 9px', borderRadius: 999, background: t.blue500, color: '#fff', fontSize: 11, fontWeight: 800, letterSpacing: -0.1 }}>
          <span style={{ width: 6, height: 6, borderRadius: 99, background: '#bbf7d0' }} />
          4 активные
        </div>
      </div>
      <div>
        <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.3, color: t.ink }}>Мои заказы</div>
        <div style={{ fontSize: 12, fontWeight: 600, color: t.muted, marginTop: 3 }}>3 в&nbsp;пути · 1 на&nbsp;складе</div>
      </div>
    </div>;


  // ---- "continue tracking" live strip ----
  const trackSteps = ['done', 'done', 'done', 'done', 'active', 'pending']; // 6-step lifecycle
  const ActiveStrip =
  <div style={{
    marginTop: 10, borderRadius: 20, background: '#fff', boxShadow: t.shadowCard,
    padding: '12px 14px'
  }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
        width: 40, height: 40, borderRadius: 12, flexShrink: 0,
        background: 'repeating-linear-gradient(135deg, #e4e8f1 0 7px, #eef1f9 7px 14px)'
      }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: t.mono, fontSize: 10, color: t.muted, fontWeight: 700 }}>#DSH-4821 · Poizon</div>
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: -0.1, marginTop: 1, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>Nike Air&nbsp;Force&nbsp;1&nbsp;'07</div>
          <div style={{ fontSize: 11, color: t.muted, fontWeight: 600, marginTop: 2 }}>Прибыл во&nbsp;Внуково · до&nbsp;26&nbsp;мая</div>
        </div>
        <StatusPill kind="customs" size="sm">Таможня</StatusPill>
      </div>
      {/* mini lifecycle progress */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 10 }}>
        {trackSteps.map((s, i) =>
      <div key={i} style={{
        flex: 1, height: 5, borderRadius: 5,
        background: s === 'done' ? t.blue500 : s === 'active' ? t.cyan : t.hairline
      }} />
      )}
      </div>
    </div>;


  // ---- support / community card ----
  const SupportCard = ({ tile, icon, name, sub, dot }) =>
  <div style={{
    borderRadius: 18, background: '#fff', boxShadow: t.shadowCard,
    padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, minHeight: 58
  }}>
      <div style={{ width: 36, height: 36, borderRadius: 11, background: tile, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        {icon}
        {dot && <span style={{ position: 'absolute', top: -2, right: -2, width: 11, height: 11, borderRadius: 99, background: '#22c55e', border: '2px solid #fff' }} />}
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: t.ink, letterSpacing: -0.2, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{name}</div>
        <div style={{ fontSize: 11, color: t.muted, fontWeight: 600, marginTop: 1 }}>{sub}</div>
      </div>
    </div>;


  const plane = (c) => <svg width="19" height="19" viewBox="0 0 24 24" fill="none"><path d="M21 4L2 12l5 2 2 6 4-4 5 4 3-16z" fill={c} /></svg>;

  return (
    <MobileFrame>
      {/* Greeting hero */}
      <Hero height={104}>
        <div style={{ position: 'absolute', top: 24, left: 20, right: 20, display: 'flex', alignItems: 'center', gap: 12, color: '#fff' }}>
          <div style={{
            width: 48, height: 48, borderRadius: 16,
            background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, fontWeight: 800, letterSpacing: -0.2, flexShrink: 0
          }}>ИП</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.82, letterSpacing: 0.2 }}>Добрый день 👋</div>
            <div style={{ fontSize: 21, fontWeight: 800, letterSpacing: -0.4, marginTop: 1 }}>Иван Петров</div>
          </div>
          <div style={{
            width: 42, height: 42, borderRadius: 14, flexShrink: 0,
            background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.24)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M14 21a2 2 0 01-4 0" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span style={{ position: 'absolute', top: 8, right: 10, width: 8, height: 8, borderRadius: 99, background: '#fb7185', border: `1.5px solid ${t.blue600}` }} />
          </div>
        </div>
      </Hero>

      {/* Body sheet */}
      <div style={{
        position: 'absolute', top: 96, left: 0, right: 0, bottom: 0,
        background: t.pageBg,
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        padding: '16px 16px 100px', overflow: 'hidden'
      }}>
        {/* Stories tray */}
        <div style={{ marginBottom: 14 }}>
          <StoriesRow variant={storyVariant} seen={stories.seen} onOpen={stories.open} />
        </div>

        {/* Two primary actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {AddCard}
          {OrdersCard}
        </div>

        {/* Continue tracking */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '14px 6px 4px' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>Активная посылка</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: t.blue600 }}>Все →</div>
        </div>
        {ActiveStrip}

        {/* Delivery destination */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '14px 6px 8px' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>Адрес доставки</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: t.blue600 }}>Изменить</div>
        </div>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: 13, background: t.fieldBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>🇷🇺</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: -0.2 }}>Москва</div>
              <div style={{ fontSize: 12, color: t.muted, fontWeight: 600, marginTop: 2, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>Иван Петров · ул.&nbsp;Тверская, 12, кв.&nbsp;48</div>
            </div>
            <svg width="8" height="14" viewBox="0 0 8 14" style={{ flexShrink: 0 }}><path d="M1 1l6 6-6 6" stroke={t.mutedSoft} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          {/* warehouse shortcut — the address you paste into Chinese stores */}
          <div style={{ borderTop: '1px solid ' + t.hairline, padding: '9px 12px', display: 'flex', alignItems: 'center', gap: 10, background: t.blue50 }}>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flexShrink: 0 }}>🇨🇳</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: t.blue700, letterSpacing: -0.1 }}>Адрес склада в&nbsp;Китае</div>
              <div style={{ fontSize: 10.5, fontFamily: t.mono, color: t.blue600, fontWeight: 600, marginTop: 1 }}>DSH-U-1042 · укажите при&nbsp;заказе</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 13px', borderRadius: 999, background: t.blue500, color: '#fff', fontSize: 12, fontWeight: 800, flexShrink: 0 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><rect x="9" y="9" width="11" height="11" rx="2" stroke="#fff" strokeWidth="2.2" /><path d="M5 15V5a2 2 0 012-2h10" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></svg>
              Копировать
            </div>
          </div>
        </Card>

        {/* Support & community */}
        <div style={{ padding: '14px 6px 8px', fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>
          Помощь и&nbsp;сообщество
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <SupportCard
            tile="#229ED9"
            icon={plane('#fff')}
            name="Telegram-канал"
            sub="Новости" />
          
          <SupportCard
            tile={t.blue500}
            icon={<svg width="19" height="19" viewBox="0 0 24 24" fill="none"><rect x="4" y="7" width="16" height="12" rx="3" stroke="#fff" strokeWidth="2" /><path d="M12 7V3M9 13h0M15 13h0" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /><path d="M2 11v4M22 11v4" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>}
            name="Чат-бот"
            sub="Оформление" />
          
          <SupportCard
            tile="#eef4ff"
            icon={<svg width="19" height="19" viewBox="0 0 24 24" fill="none"><path d="M21 11.5a8.38 8.38 0 01-9 8.5 9.5 9.5 0 01-4-1L3 20l1-4a8.5 8.5 0 01-1-4 8.38 8.38 0 018.5-8.5A8.5 8.5 0 0121 11.5z" stroke={t.blue600} strokeWidth="2" strokeLinejoin="round" /></svg>}
            name="Общий чат"
            sub="Комьюнити" />
          
          <SupportCard
            tile="#dcfce7"
            icon={<svg width="19" height="19" viewBox="0 0 24 24" fill="none"><path d="M4 14v-3a8 8 0 0116 0v3" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" /><rect x="2" y="13" width="5" height="7" rx="2" stroke="#16a34a" strokeWidth="2" /><rect x="17" y="13" width="5" height="7" rx="2" stroke="#16a34a" strokeWidth="2" /></svg>}
            name="Поддержка"
            sub="Онлайн"
            dot />
          
        </div>
      </div>

      <BottomTabs active="home" />
      {stories.viewer}
    </MobileFrame>);

}

window.ScreenHome = ScreenHome;