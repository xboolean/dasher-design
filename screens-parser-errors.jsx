// AI parser — failure paths: full error, low-confidence mixed result, manual fallback

// Shared header (reuse from main parser file via window.ParserHeader if exported,
// but it isn't — redefine a slim version here)
function ParserHeaderE({ step, total = 4, title }) {
  const t = window.dasherTokens;
  return (
    <>
      <div style={{ position: 'absolute', top: 24, left: 16, right: 16, zIndex: 5 }}>
        <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
          {Array.from({length: total}).map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 4, borderRadius: 4,
              background: i < step ? t.blue500 : t.hairline,
            }}/>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, fontWeight: 700, letterSpacing: 0.4, color: t.muted, textTransform: 'uppercase' }}>
          <span>Шаг {step} из&nbsp;{total}</span>
          <span>{title}</span>
        </div>
      </div>
    </>
  );
}

// ============ A · Recognition failed entirely ============
function ScreenParserError() {
  const t = window.dasherTokens;
  const issues = [
    { ok: false, label: 'Не нашли товар на&nbsp;скриншоте', hint: 'Покажите карточку товара целиком' },
    { ok: false, label: 'Цена не&nbsp;распознана',            hint: 'Цифры могут быть закрыты UI' },
    { ok: true,  label: 'Магазин определён · Poizon',         hint: '' },
  ];
  return (
    <MobileFrame>
      <ParserHeaderE step={2} title="Не распознано"/>

      <div style={{ position: 'absolute', top: 92, left: 16, right: 16, bottom: 0, padding: '16px 0 230px', overflow: 'hidden' }}>

        {/* Big warning hero */}
        <div style={{
          borderRadius: 28,
          background: 'linear-gradient(160deg, #fff7ed 0%, #fed7aa 60%, #fcd34d 100%)',
          padding: '24px 22px',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -40, right: -30, width: 180, height: 180, borderRadius: '50%', background: 'radial-gradient(circle, rgba(249,115,22,0.25) 0%, rgba(249,115,22,0) 70%)' }}/>

          {/* Broken parcel icon */}
          <div style={{ width: 72, height: 72, borderRadius: 22, background: '#fff', boxShadow: '0 10px 22px -8px rgba(180,83,9,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect x="6" y="14" width="28" height="20" rx="3" fill="#fbbf24" stroke="#0b1330" strokeWidth="2"/>
              <path d="M6 20h28" stroke="#0b1330" strokeWidth="2"/>
              <circle cx="30" cy="10" r="7" fill="#ef4444" stroke="#0b1330" strokeWidth="2"/>
              <path d="M30 7v3M30 13h0" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>

          <div style={{ fontSize: 24, fontWeight: 800, color: '#7c2d12', letterSpacing: -0.6, lineHeight: 1.1 }}>
            Не получилось<br/>распознать товар
          </div>
          <div style={{ fontSize: 13, color: '#9a3412', marginTop: 8, lineHeight: 1.4, fontWeight: 600 }}>
            Скриншот загрузился, но&nbsp;ИИ нашёл слишком мало данных для&nbsp;декларации.
          </div>

          {/* Thumb of what was uploaded */}
          <div style={{
            marginTop: 16, padding: 10, background: 'rgba(255,255,255,0.6)', borderRadius: 16,
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{ width: 44, height: 44, borderRadius: 10,
              background: 'repeating-linear-gradient(135deg, #e4e8f1 0 6px, #eef1f9 6px 12px)',
              flexShrink: 0,
            }}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#7c2d12', fontFamily: t.mono, overflow:'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>poizon_blurry_v2.png</div>
              <div style={{ fontSize: 11, color: '#9a3412', marginTop: 2, fontWeight: 600 }}>1.8 МБ · 1080×2400 · 2 сек&nbsp;назад</div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#ef4444', padding: '4px 10px', borderRadius: 999, background: '#fff', letterSpacing: 0.4, textTransform: 'uppercase' }}>
              Ошибка
            </div>
          </div>
        </div>

        {/* Findings list */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 10px' }}>
          Что удалось понять
        </div>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          {issues.map((it, i) => (
            <div key={i} style={{
              padding: '14px 16px',
              borderTop: i === 0 ? 'none' : '1px solid ' + t.hairline,
              display: 'flex', alignItems: 'flex-start', gap: 12,
            }}>
              <div style={{
                width: 22, height: 22, borderRadius: 11, flexShrink: 0, marginTop: 1,
                background: it.ok ? '#dcfce7' : '#fee2e2',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {it.ok ? (
                  <svg width="11" height="9" viewBox="0 0 11 9"><path d="M1 4.5L4 7.5L10 1" stroke="#16a34a" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                ) : (
                  <svg width="10" height="10" viewBox="0 0 10 10"><path d="M1 1l8 8M9 1l-8 8" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/></svg>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: it.ok ? t.body : t.ink }} dangerouslySetInnerHTML={{__html: it.label}}/>
                {it.hint && <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 600 }}>{it.hint}</div>}
              </div>
            </div>
          ))}
        </Card>

        {/* Tips for better screenshot */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 10px' }}>
          Советы для&nbsp;лучшего распознавания
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            ['✦', 'Скриншот целиком — название, цена, изображение'],
            ['✦', 'Без обрезки и&nbsp;подписей сверху'],
            ['✦', 'Цена должна быть видна (¥ или ₽)'],
            ['✦', 'Не&nbsp;затемняйте экран при&nbsp;скрине'],
          ].map(([mark, txt], i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '8px 14px', borderRadius: 14, background: '#fff', boxShadow: t.shadowCard }}>
              <div style={{ color: t.blue500, fontWeight: 800, fontSize: 13, marginTop: 1 }}>{mark}</div>
              <div style={{ fontSize: 13, color: t.body, fontWeight: 600, lineHeight: 1.4 }} dangerouslySetInnerHTML={{__html: txt}}/>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryButton icon={
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 0115-6.7L21 8M3 16h6M21 12a9 9 0 01-15 6.7L3 16" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        }>Загрузить другой скриншот</PrimaryButton>
        <button style={{
          height: 52, borderRadius: 999, border: 'none',
          background: 'transparent', color: t.body,
          fontFamily: t.font, fontSize: 14, fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M14 4l6 6-10 10H4v-6L14 4z" stroke={t.body} strokeWidth="2" strokeLinejoin="round"/></svg>
          Заполнить вручную
        </button>
      </div>
      <BottomTabs active="parcels"/>
    </MobileFrame>
  );
}

// ============ B · Mixed / partial confidence — needs verification ============
// Reuses Step 3 styling but pushes uncertain fields to the top with prominent warnings
function ScreenParserLowConfidence() {
  const t = window.dasherTokens;

  // A bigger, more obvious "needs review" field block
  const ReviewField = ({ label, value, suggestion, why }) => (
    <div style={{
      background: '#fffbeb',
      borderRadius: 18,
      border: '1.5px solid #f59e0b',
      padding: '14px 16px',
      position: 'relative',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
        <span style={{ fontSize: 10, fontWeight: 800, color: '#b45309', letterSpacing: 0.6, textTransform: 'uppercase' }}>{label}</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 999, background: '#f59e0b', color: '#fff', letterSpacing: 0.4, textTransform: 'uppercase' }}>
          <svg width="9" height="9" viewBox="0 0 12 12"><path d="M6 1l5 9H1z" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/><path d="M6 5v2M6 9h0" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/></svg>
          Проверьте
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: t.ink, letterSpacing: -0.2 }}>{value}</div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M14 4l6 6-10 10H4v-6L14 4z" stroke="#b45309" strokeWidth="2" strokeLinejoin="round"/></svg>
      </div>
      {why && (
        <div style={{ marginTop: 8, fontSize: 11, color: '#92400e', fontWeight: 600, lineHeight: 1.4, display: 'flex', gap: 6, alignItems: 'flex-start' }}>
          <span style={{ marginTop: 1 }}>↳</span>
          <span>{why}</span>
        </div>
      )}
      {suggestion && (
        <div style={{ marginTop: 10, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: '#92400e', letterSpacing: 0.4, textTransform: 'uppercase', alignSelf: 'center' }}>Возможно:</div>
          {suggestion.map((s, i) => (
            <div key={i} style={{ padding: '5px 10px', borderRadius: 999, background: '#fff', color: '#b45309', fontSize: 12, fontWeight: 700, border: '1px solid #fed7aa' }}>{s}</div>
          ))}
        </div>
      )}
    </div>
  );

  const OkField = ({ label, value }) => (
    <div style={{
      background: '#fff', borderRadius: 18, border: '1.5px solid ' + t.blue100,
      padding: '12px 16px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontSize: 10, fontWeight: 800, color: t.blue600, letterSpacing: 0.6, textTransform: 'uppercase' }}>{label}</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 9, fontWeight: 800, padding: '2px 6px', borderRadius: 999, background: t.blue50, color: t.blue600, letterSpacing: 0.4, textTransform: 'uppercase' }}>
          <svg width="8" height="8" viewBox="0 0 12 12"><path d="M6 1l1.4 3.2L11 5.6 8 8l.8 3.6L6 9.8 3.2 11.6 4 8 1 5.6l3.6-.4z" fill="currentColor"/></svg>
          AI · распознано
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: t.ink, letterSpacing: -0.1 }}>{value}</div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M14 4l6 6-10 10H4v-6L14 4z" stroke={t.muted} strokeWidth="2" strokeLinejoin="round"/></svg>
      </div>
    </div>
  );

  return (
    <MobileFrame>
      <ParserHeaderE step={3} title="Нужна проверка"/>

      <div style={{ position: 'absolute', top: 92, left: 16, right: 16, bottom: 0, padding: '14px 0 230px', overflow: 'hidden' }}>

        {/* Warning banner */}
        <div style={{
          background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
          borderRadius: 22, padding: '14px 16px',
          display: 'flex', alignItems: 'center', gap: 12,
          border: '1px solid #fcd34d',
        }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: '#fff', display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0, boxShadow: '0 4px 10px -4px rgba(180,83,9,0.3)' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L1 21h22z" fill="#f59e0b" stroke="#0b1330" strokeWidth="1.8" strokeLinejoin="round"/>
              <path d="M12 9v5M12 17h0" stroke="#0b1330" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#7c2d12', letterSpacing: -0.1 }}>
              ИИ не уверен в&nbsp;2&nbsp;полях
            </div>
            <div style={{ fontSize: 12, color: '#9a3412', marginTop: 2, fontWeight: 600, lineHeight: 1.4 }}>
              Проверьте подсвеченные жёлтым — это влияет на&nbsp;таможню.
            </div>
          </div>
        </div>

        {/* Stats row — 3 declaration fields: item_name, category, price */}
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <div style={{ flex: 1, padding: 10, borderRadius: 14, background: t.blue50, textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: t.blue700, letterSpacing: -0.4 }}>1</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: t.blue700, letterSpacing: 0.4, textTransform: 'uppercase' }}>распознано</div>
          </div>
          <div style={{ flex: 1, padding: 10, borderRadius: 14, background: '#fef3c7', textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#b45309', letterSpacing: -0.4 }}>2</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#b45309', letterSpacing: 0.4, textTransform: 'uppercase' }}>проверить</div>
          </div>
        </div>

        {/* Fields needing attention first */}
        <div style={{ fontSize: 11, fontWeight: 800, color: '#b45309', letterSpacing: 1.2, textTransform: 'uppercase', padding: '18px 6px 10px' }}>
          ⚠ Нужна проверка
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <ReviewField
            label="Заявленная стоимость"
            value="12 400 ₽"
            why="На&nbsp;скриншоте видны два числа: 12 400 ₽ и&nbsp;¥970. Не&nbsp;уверены, что&nbsp;правильно для&nbsp;декларации."
            suggestion={['12 400 ₽', '¥970 ≈ 12 800 ₽', 'Другая сумма']}
          />
          <ReviewField
            label="Наименование"
            value="Nike Air Force 1 '07 Triple White"
            why="Название частично закрыто интерфейсом Poizon — последнее слово может быть Trip&nbsp;White или Triple&nbsp;White."
            suggestion={['Triple White', 'Trip White']}
          />
        </div>

        {/* Confirmed fields collapsed */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '18px 6px 10px' }}>
          ✓ Распознано точно
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <OkField label="Категория" value="Обувь"/>
          <OkField label="Магазин" value="Poizon (得物)"/>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25, display: 'flex', gap: 10 }}>
        <button style={{
          height: 56, padding: '0 18px', borderRadius: 999, border: 'none',
          background: t.fieldBg, color: t.body,
          fontFamily: t.font, fontSize: 14, fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 0115-6.7L21 8M3 16h6M21 12a9 9 0 01-15 6.7L3 16" stroke={t.body} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Заново
        </button>
        <PrimaryButton style={{ flex: 1 }}>Подтвердить</PrimaryButton>
      </div>
      <BottomTabs active="parcels"/>
    </MobileFrame>
  );
}

// 13 declarable categories (БАДы/медтовары excluded — пересылка запрещена)
const PARCEL_CATEGORIES = [
  'Одежда', 'Обувь', 'Сумки и аксессуары', 'Часы и украшения',
  'Электроника', 'Телефоны и компьютеры', 'Бытовая техника',
  'Косметика и парфюм', 'Дом и интерьер', 'Спорт и туризм',
  'Детские товары', 'Авто-мото', 'Другое',
];

// Searchable category dropdown — matches Input styling, opens an in-flow filtered list
function CategorySelect({ defaultValue = 'Обувь' }) {
  const t = window.dasherTokens;
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(defaultValue);
  const [query, setQuery] = React.useState('');
  const q = query.trim().toLowerCase();
  const list = q ? PARCEL_CATEGORIES.filter(c => c.toLowerCase().includes(q)) : PARCEL_CATEGORIES;

  return (
    <div style={{ width: '100%' }}>
      {/* Trigger — looks like an Input field */}
      <div
        onClick={() => setOpen(o => !o)}
        style={{
          position: 'relative', cursor: 'pointer',
          background: open ? '#fff' : t.fieldBg,
          borderRadius: t.rInput,
          border: open ? '1.5px solid ' + t.blue500 : '1.5px solid transparent',
          boxShadow: open ? '0 0 0 4px rgba(37,99,235,0.10)' : 'none',
          transition: 'all 150ms',
          padding: '0 18px', minHeight: 60,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <div style={{
            position: 'absolute', left: 0, top: 8,
            fontSize: 11, fontWeight: 600, letterSpacing: 0.4, textTransform: 'uppercase',
            color: open ? t.blue500 : t.muted, pointerEvents: 'none',
          }}>Категория</div>
          <div style={{ paddingTop: 22, paddingBottom: 8, fontSize: 16, fontWeight: 600, color: t.ink, letterSpacing: -0.1 }}>
            {value}
          </div>
        </div>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 180ms' }}>
          <path d="M3 5l4 4 4-4" stroke={t.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      {/* Open: search + scrollable list */}
      {open && (
        <div style={{
          marginTop: 8, background: '#fff', borderRadius: t.rInput,
          border: '1.5px solid ' + t.blue100, overflow: 'hidden',
          boxShadow: '0 18px 40px -16px rgba(15,31,71,0.22)',
        }}>
          {/* Search box */}
          <div style={{ padding: 10, borderBottom: '1px solid ' + t.hairline, display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginLeft: 4 }}>
              <circle cx="11" cy="11" r="7" stroke={t.muted} strokeWidth="2"/><path d="M21 21l-4-4" stroke={t.muted} strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Поиск категории…"
              style={{
                flex: 1, border: 'none', outline: 'none', background: 'transparent',
                fontFamily: t.font, fontSize: 15, fontWeight: 600, color: t.ink, padding: '6px 0',
              }}/>
            {query && (
              <div onClick={() => setQuery('')} style={{ cursor: 'pointer', padding: 4, color: t.muted, fontSize: 18, lineHeight: 1, marginRight: 4 }}>×</div>
            )}
          </div>
          {/* List */}
          <div style={{ maxHeight: 232, overflowY: 'auto' }}>
            {list.length === 0 && (
              <div style={{ padding: '16px 18px', fontSize: 14, color: t.muted, fontWeight: 600 }}>Ничего не найдено</div>
            )}
            {list.map(c => {
              const active = c === value;
              return (
                <div key={c}
                  onClick={() => { setValue(c); setOpen(false); setQuery(''); }}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '13px 18px', cursor: 'pointer',
                    background: active ? t.blue50 : 'transparent',
                    fontSize: 15, fontWeight: active ? 800 : 600,
                    color: active ? t.blue700 : t.body,
                  }}>
                  <span>{c}</span>
                  {active && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke={t.blue600} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ============ C · Manual fallback — full form, AI skipped ============
function ScreenParserManual() {
  const t = window.dasherTokens;

  return (
    <MobileFrame>
      <ParserHeaderE step={3} title="Ручное заполнение"/>

      <div style={{ position: 'absolute', top: 92, left: 16, right: 16, bottom: 0, padding: '14px 0 230px', overflow: 'hidden' }}>

        {/* Switch back to AI option */}
        <div style={{
          background: 'linear-gradient(135deg, #eef4ff 0%, #f3f6ff 100%)',
          borderRadius: 20, padding: '12px 14px',
          display: 'flex', alignItems: 'center', gap: 12,
          border: '1px solid ' + t.blue100,
        }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: t.blue500, display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 12 12"><path d="M6 1l1.4 3.2L11 5.6 8 8l.8 3.6L6 9.8 3.2 11.6 4 8 1 5.6l3.6-.4z" fill="#fff"/></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: t.ink }}>Хотите попробовать ИИ?</div>
            <div style={{ fontSize: 10, color: t.body, marginTop: 1, fontWeight: 600 }}>Загрузите скриншот — заполним за&nbsp;вас</div>
          </div>
          <div style={{ padding: '8px 12px', borderRadius: 999, background: '#fff', color: t.blue700, fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap' }}>
            Загрузить
          </div>
        </div>

        {/* Form */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 10px' }}>
          Что в&nbsp;посылке
        </div>
        <Card style={{ padding: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Input label="Наименование" placeholder="Например: Nike Air Force 1" focused/>

            {/* Category — searchable dropdown */}
            <CategorySelect defaultValue="Обувь"/>

            {/* Store */}
            <Input label="Магазин" value="Poizon" suffix={
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 5l4 4 4-4" stroke={t.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            }/>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px', gap: 10 }}>
              <Input label="Стоимость" placeholder="0" suffix={<span style={{ fontSize: 13, fontWeight: 700, color: t.muted }}>₽</span>}/>
              <Input label="Кол-во" value="1"/>
            </div>
            <Input label="Ссылка на товар" placeholder="https://poizon.com/..." hint="Необязательно — поможет курьеру"/>
          </div>
        </Card>

        {/* Photo upload (optional) */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '20px 6px 10px' }}>
          Фото · не&nbsp;обязательно
        </div>
        <div style={{
          padding: 16, borderRadius: 20,
          background: t.fieldBg,
          border: '1.5px dashed ' + t.hairline,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fff', display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0, boxShadow: t.shadowCard }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" stroke={t.body} strokeWidth="2" strokeLinejoin="round"/><circle cx="12" cy="13" r="4" stroke={t.body} strokeWidth="2"/></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Добавить фото товара</div>
            <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 600 }}>Если есть — поможет упаковке</div>
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{
          marginTop: 16, padding: '12px 14px', borderRadius: 16,
          background: '#fff', border: '1px solid ' + t.hairline,
          display: 'flex', gap: 10, alignItems: 'flex-start',
          fontSize: 11, color: t.body, fontWeight: 600, lineHeight: 1.45,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{flexShrink: 0, marginTop: 1}}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke={t.blue600} strokeWidth="2" strokeLinejoin="round"/></svg>
          Подтверждая, вы&nbsp;берёте ответственность за&nbsp;корректность данных для&nbsp;таможенной декларации.
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton>Подтвердить и&nbsp;добавить</PrimaryButton>
      </div>
      <BottomTabs active="parcels"/>
    </MobileFrame>
  );
}

Object.assign(window, { ScreenParserError, ScreenParserLowConfidence, ScreenParserManual });
