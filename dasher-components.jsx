// MobileFrame — a clean mobile viewport mockup (no iOS chrome, no status bar).
// Just a 390px-wide rounded surface representing the web app's mobile canvas.

function MobileFrame({ children, height = 844, bg, label, style = {} }) {
  const t = window.dasherTokens;
  return (
    <div data-frame="1" style={{
      width: 390,
      height,
      borderRadius: 36,
      overflow: 'hidden',
      position: 'relative',
      background: bg || t.pageBg,
      boxShadow: '0 30px 60px -20px rgba(15,31,71,0.18), 0 0 0 1px rgba(15,31,71,0.06)',
      fontFamily: t.font,
      color: t.ink,
      ...style,
    }}>
      {children}
    </div>
  );
}

// Floating pill nav — pinned at top, detached, heavy round, soft shadow
function TopNav({ title, back = true, action, dark = false }) {
  const t = window.dasherTokens;
  const bg = dark ? 'rgba(255,255,255,0.16)' : '#fff';
  const fg = dark ? '#fff' : t.ink;
  const sub = dark ? 'rgba(255,255,255,0.7)' : t.muted;
  const border = dark ? '1px solid rgba(255,255,255,0.22)' : '1px solid rgba(15,31,71,0.05)';
  return (
    <div style={{
      position: 'absolute', top: 16, left: 16, right: 16, zIndex: 30,
      height: 56, borderRadius: 28,
      background: dark ? 'rgba(255,255,255,0.14)' : '#ffffffea',
      backdropFilter: 'blur(18px) saturate(160%)',
      WebkitBackdropFilter: 'blur(18px) saturate(160%)',
      border,
      boxShadow: dark
        ? '0 10px 30px -12px rgba(0,0,0,0.30)'
        : '0 12px 28px -14px rgba(15,31,71,0.20), 0 2px 6px -2px rgba(15,31,71,0.06)',
      display: 'flex', alignItems: 'center', padding: '0 8px 0 8px',
    }}>
      {back ? (
        <div style={{
          width: 40, height: 40, borderRadius: 20,
          background: dark ? 'rgba(255,255,255,0.18)' : t.fieldBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none">
            <path d="M7.5 1.5L1.5 8l6 6.5" stroke={fg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      ) : <div style={{width:40}}/>}
      <div style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: 700, color: fg, letterSpacing: -0.2 }}>
        {title}
      </div>
      {action ? action : (
        <div style={{
          width: 40, height: 40, borderRadius: 20,
          background: dark ? 'rgba(255,255,255,0.18)' : t.fieldBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <svg width="18" height="4" viewBox="0 0 18 4">
            <circle cx="2" cy="2" r="2" fill={sub}/>
            <circle cx="9" cy="2" r="2" fill={sub}/>
            <circle cx="16" cy="2" r="2" fill={sub}/>
          </svg>
        </div>
      )}
    </div>
  );
}

// Floating bottom tab bar — pill, matches top nav treatment
function BottomTabs({ active = 'home' }) {
  const t = window.dasherTokens;
  const items = [
    { id: 'home',  label: 'Главная',     icon: 'home' },
    { id: 'calc',  label: 'Калькулятор', icon: 'calc' },
    { id: 'parcels', label: 'Посылки',   icon: 'parcels' },
    { id: 'profile', label: 'Профиль',   icon: 'profile' },
  ];
  const Icon = ({ name, fill }) => {
    const s = { width: 22, height: 22, fill: 'none', stroke: fill, strokeWidth: 2, strokeLinecap:'round', strokeLinejoin:'round' };
    if (name === 'home') return <svg viewBox="0 0 24 24" {...s}><path d="M3 11l9-7 9 7v9a2 2 0 01-2 2h-3v-6h-8v6H5a2 2 0 01-2-2z"/></svg>;
    if (name === 'calc') return <svg viewBox="0 0 24 24" {...s}><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2M16 16h0"/></svg>;
    if (name === 'parcels') return <svg viewBox="0 0 24 24" {...s}><path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/></svg>;
    if (name === 'profile') return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>;
    return null;
  };
  return (
    <div style={{
      position: 'absolute', bottom: 20, left: 16, right: 16, zIndex: 30,
      height: 66, borderRadius: 33,
      background: '#0b1330',
      boxShadow: '0 18px 36px -10px rgba(15,31,71,0.35), 0 4px 14px -4px rgba(15,31,71,0.18)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      padding: '0 8px',
    }}>
      {items.map((it) => {
        const on = it.id === active;
        return (
          <div key={it.id} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: on ? '8px 14px' : '8px',
            borderRadius: 24,
            background: on ? t.blue500 : 'transparent',
            transition: 'all 200ms',
          }}>
            <Icon name={it.icon} fill={on ? '#fff' : '#7a86a8'} />
            {on && <span style={{ color: '#fff', fontSize: 13, fontWeight: 700, letterSpacing: -0.1 }}>{it.label}</span>}
          </div>
        );
      })}
    </div>
  );
}

// Pill primary button — sticky bottom CTA pattern
function PrimaryButton({ children, full = true, dark = false, style = {}, icon }) {
  const t = window.dasherTokens;
  return (
    <button style={{
      width: full ? '100%' : 'auto',
      height: 56,
      borderRadius: 999,
      border: 'none',
      background: dark
        ? `linear-gradient(180deg, ${t.blue600} 0%, ${t.blue700} 100%)`
        : `linear-gradient(180deg, ${t.blue400} 0%, ${t.blue600} 100%)`,
      color: '#fff',
      fontFamily: t.font, fontSize: 16, fontWeight: 700, letterSpacing: -0.1,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      boxShadow: t.shadowBtn || '0 14px 28px -12px rgba(37,99,235,0.65), 0 2px 6px -2px rgba(37,99,235,0.3), inset 0 1px 0 rgba(255,255,255,0.25)',
      cursor: 'pointer',
      ...style,
    }}>
      {children}
      {icon && icon}
    </button>
  );
}

function SecondaryButton({ children, style = {} }) {
  const t = window.dasherTokens;
  return (
    <button style={{
      height: 52, borderRadius: 999, border: 'none',
      background: t.fieldBg, color: t.ink,
      fontFamily: t.font, fontSize: 15, fontWeight: 600,
      padding: '0 20px', cursor: 'pointer',
      ...style,
    }}>{children}</button>
  );
}

// Rounded input with floating label
function Input({ label, value, placeholder, hint, prefix, suffix, type = 'text', focused = false, error, multiline = false }) {
  const t = window.dasherTokens;
  const hasValue = value !== undefined && value !== '';
  const float = focused || hasValue;
  return (
    <div style={{ width: '100%' }}>
      <div style={{
        position: 'relative',
        background: focused ? '#fff' : t.fieldBg,
        borderRadius: t.rInput,
        border: error ? '1.5px solid #ef4444' : focused ? '1.5px solid ' + t.blue500 : '1.5px solid transparent',
        boxShadow: focused ? '0 0 0 4px rgba(37,99,235,0.10)' : 'none',
        transition: 'all 150ms',
        padding: '0 18px',
        minHeight: multiline ? 96 : 60,
        display: 'flex', alignItems: multiline ? 'flex-start' : 'center', gap: 10,
      }}>
        {prefix && <div style={{ color: t.muted, fontSize: 15, paddingTop: multiline ? 22 : 0 }}>{prefix}</div>}
        <div style={{ flex: 1, position: 'relative' }}>
          <div style={{
            position: 'absolute',
            left: 0,
            top: float ? 8 : '50%',
            transform: float ? 'none' : 'translateY(-50%)',
            fontSize: float ? 11 : 15,
            fontWeight: float ? 600 : 500,
            color: focused ? t.blue500 : t.muted,
            letterSpacing: float ? 0.4 : 0,
            textTransform: float ? 'uppercase' : 'none',
            transition: 'all 160ms cubic-bezier(.2,.8,.2,1)',
            pointerEvents: 'none',
          }}>{label}</div>
          <div style={{
            paddingTop: float ? 22 : 0,
            paddingBottom: 8,
            fontSize: 16, fontWeight: 600, color: t.ink, letterSpacing: -0.1,
            minHeight: 22,
          }}>
            {hasValue ? value : (focused && placeholder ? <span style={{color: t.mutedSoft}}>{placeholder}</span> : '\u00A0')}
          </div>
        </div>
        {suffix && <div style={{ color: t.muted }}>{suffix}</div>}
      </div>
      {hint && <div style={{ fontSize: 12, color: error ? '#ef4444' : t.muted, padding: '6px 18px 0', fontWeight: 500 }}>{hint}</div>}
    </div>
  );
}

// Card — rounded, white, soft shadow
function Card({ children, style = {}, padded = true }) {
  const t = window.dasherTokens;
  return (
    <div style={{
      background: '#fff',
      borderRadius: t.rCard,
      boxShadow: t.shadowCard,
      padding: padded ? 20 : 0,
      ...style,
    }}>{children}</div>
  );
}

// Status pill
function StatusPill({ kind = 'shipped', children, size = 'md' }) {
  const t = window.dasherTokens;
  const map = {
    purchased: t.statusPurchased,
    warehouse: t.statusWarehouse,
    shipped:   t.statusShipped,
    customs:   t.statusCustoms,
    delivered: t.statusDelivered,
    picking:   t.statusPicking,
    payment:   t.statusPayment,
    paid:      t.statusPaid,
  };
  const c = map[kind] || map.shipped;
  const small = size === 'sm';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: c.bg, color: c.fg,
      borderRadius: 999,
      padding: small ? '4px 10px' : '6px 12px',
      fontSize: small ? 11 : 12, fontWeight: 700, letterSpacing: 0.1,
    }}>
      <span style={{ width: small?5:6, height: small?5:6, borderRadius:99, background: c.fg, opacity: 0.7 }}/>
      {children}
    </span>
  );
}

// Hero gradient block — saturated blue, signature
function Hero({ height = 280, children, style = {} }) {
  const t = window.dasherTokens;
  return (
    <div style={{
      position: 'relative',
      height,
      background: t.heroGradient,
      overflow: 'hidden',
      ...style,
    }}>
      {/* glossy bloom */}
      <div style={{
        position: 'absolute', width: 320, height: 320, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0) 65%)',
        top: -80, right: -60, pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute', width: 220, height: 220, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(96,165,250,0.45) 0%, rgba(96,165,250,0) 70%)',
        bottom: -60, left: -40, pointerEvents: 'none',
      }}/>
      {children}
    </div>
  );
}

Object.assign(window, {
  MobileFrame, TopNav, BottomTabs, PrimaryButton, SecondaryButton,
  Input, Card, StatusPill, Hero,
});
