// AI customs parser — 4 states (empty, parsing, parsed, confirm)

// Shared header for parser screens
function ParserHeader({ step }) {
  const t = window.dasherTokens;
  return (
    <>
      <div style={{ position: 'absolute', top: 24, left: 16, right: 16, zIndex: 5 }}>
        {/* Stepper */}
        <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
          {[1,2,3,4].map((s) => (
            <div key={s} style={{
              flex: 1, height: 4, borderRadius: 4,
              background: s <= step ? t.blue500 : t.hairline,
            }}/>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, fontWeight: 700, letterSpacing: 0.4, color: t.muted, textTransform: 'uppercase' }}>
          <span>Шаг {step} из&nbsp;4</span>
          <span>{['Загрузка','Распознавание','Проверка','Подтверждение'][step-1]}</span>
        </div>
      </div>
    </>
  );
}

// AI-filled field — value with sparkle marker
function AIField({ label, value, confidence, editable = true }) {
  const t = window.dasherTokens;
  return (
    <div style={{
      background: '#fff',
      borderRadius: 18,
      border: '1.5px solid ' + (confidence === 'low' ? '#fbbf24' : t.blue100),
      padding: '12px 16px',
      position: 'relative',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontSize: 10, fontWeight: 800, color: confidence === 'low' ? '#b45309' : t.blue600, letterSpacing: 0.6, textTransform: 'uppercase' }}>{label}</span>
        <span style={{ display: 'inline-flex', alignItems:'center', gap: 3, fontSize: 9, fontWeight: 800, padding: '2px 6px', borderRadius: 999, background: confidence === 'low' ? '#fef3c7' : t.blue50, color: confidence === 'low' ? '#b45309' : t.blue600 }}>
          <svg width="8" height="8" viewBox="0 0 12 12" fill="none"><path d="M6 1l1.4 3.2L11 5.6 8 8l.8 3.6L6 9.8 3.2 11.6 4 8 1 5.6l3.6-.4z" fill="currentColor"/></svg>
          AI {confidence === 'low' ? 'требует проверки' : 'распознано'}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: t.ink, letterSpacing: -0.1 }}>{value}</div>
        {editable && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M14 4l6 6-10 10H4v-6L14 4z" stroke={t.muted} strokeWidth="2" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
    </div>
  );
}

// State A — empty upload zone
function ScreenParserEmpty() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <ParserHeader step={1}/>

      <div style={{ position: 'absolute', top: 92, left: 16, right: 16, bottom: 0, padding: '16px 0 200px', overflow: 'hidden' }}>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.1, padding: '0 6px' }}>
          Загрузите скриншот<br/>с&nbsp;Poizon или&nbsp;другого магазина
        </div>
        <div style={{ fontSize: 14, color: t.muted, marginTop: 8, padding: '0 6px', lineHeight: 1.45, fontWeight: 500 }}>
          ИИ распознает товар и&nbsp;заполнит таможенную декларацию за&nbsp;вас.
        </div>

        {/* Dashed dropzone */}
        <div style={{
          marginTop: 18,
          border: '2px dashed ' + t.blue300,
          borderRadius: 28,
          background: 'linear-gradient(180deg, #f4f8ff 0%, #ffffff 100%)',
          padding: '28px 20px 24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
          position: 'relative',
        }}>
          <div style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)', padding: '4px 10px', borderRadius: 999, background: t.blue500, color: '#fff', fontSize: 10, fontWeight: 800, letterSpacing: 0.8, textTransform:'uppercase' }}>
            ✨ AI · бета
          </div>
          <Penguin size={150} pose="phone"/>
          <div style={{ fontSize: 17, fontWeight: 800, marginTop: 10, letterSpacing: -0.2 }}>Загрузите скриншот товара</div>
          <div style={{ fontSize: 13, color: t.muted, marginTop: 4, fontWeight: 500 }}>PNG · JPG · до 10 МБ</div>

          <div style={{ display: 'flex', gap: 10, marginTop: 18, width: '100%' }}>
            <div style={{ flex: 1, height: 48, borderRadius: 999, background: t.blue500, color: '#fff', fontSize: 14, fontWeight: 700, display:'flex', alignItems:'center', justifyContent:'center', gap: 8, boxShadow: '0 8px 18px -8px rgba(37,99,235,0.5)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Выбрать файл
            </div>
            <div style={{ width: 48, height: 48, borderRadius: 999, background: t.fieldBg, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" stroke={t.ink} strokeWidth="2" strokeLinejoin="round"/><circle cx="12" cy="13" r="4" stroke={t.ink} strokeWidth="2"/></svg>
            </div>
          </div>
        </div>

        {/* Supported sources */}
        <div style={{ marginTop: 18, fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '0 6px' }}>Поддерживаем</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
          {['Poizon','Taobao','Tmall','Weidian','1688','Pinduoduo'].map(s => (
            <div key={s} style={{ padding: '8px 14px', borderRadius: 999, background: '#fff', boxShadow: t.shadowCard, fontSize: 13, fontWeight: 700, color: t.body }}>{s}</div>
          ))}
        </div>
      </div>

      <BottomTabs active="parcels"/>
    </MobileFrame>
  );
}

// State B — parsing / scanning
function ScreenParserParsing() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <ParserHeader step={2}/>

      <div style={{ position: 'absolute', top: 92, left: 16, right: 16, bottom: 0, padding: '16px 0 200px', overflow: 'hidden' }}>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.1, padding: '0 6px' }}>
          Распознаём товар…
        </div>
        <div style={{ fontSize: 14, color: t.muted, marginTop: 8, padding: '0 6px', fontWeight: 500 }}>
          Это займёт несколько секунд.
        </div>

        {/* Image being scanned */}
        <div style={{ marginTop: 18, borderRadius: 28, overflow: 'hidden', position: 'relative', background: '#f1f3f9', height: 280, boxShadow: t.shadowCard }}>
          {/* mock screenshot of a sneaker — striped placeholder with caption */}
          <div style={{ position:'absolute', inset: 0, background:
            'repeating-linear-gradient(135deg, #e4e8f1 0 12px, #eef1f9 12px 24px)'
          }}/>
          <div style={{
            position: 'absolute', inset: 24,
            border: '1px solid rgba(15,31,71,0.1)',
            borderRadius: 18,
            background: 'rgba(255,255,255,0.7)',
            backdropFilter: 'blur(4px)',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <div style={{ textAlign: 'center', fontFamily: t.mono, fontSize: 11, color: t.muted }}>
              <div style={{ fontWeight: 700, color: t.body, fontSize: 13, marginBottom: 4 }}>poizon_nike_af1.png</div>
              скриншот товара · 1.8 МБ
            </div>
          </div>

          {/* Scanning line */}
          <div style={{
            position: 'absolute', left: 0, right: 0, top: '52%',
            height: 3, background: 'linear-gradient(90deg, transparent, ' + t.cyan + ', transparent)',
            boxShadow: '0 0 18px ' + t.cyan,
          }}/>
          {/* Corner brackets */}
          {[[12,12,'tl'],[12,12,'tr'],[12,12,'bl'],[12,12,'br']].map(([_,__,p]) => {
            const pos = {
              tl: { top: 12, left: 12, borderTop: '3px solid '+t.blue500, borderLeft: '3px solid '+t.blue500, borderTopLeftRadius: 12 },
              tr: { top: 12, right: 12, borderTop: '3px solid '+t.blue500, borderRight: '3px solid '+t.blue500, borderTopRightRadius: 12 },
              bl: { bottom: 12, left: 12, borderBottom: '3px solid '+t.blue500, borderLeft: '3px solid '+t.blue500, borderBottomLeftRadius: 12 },
              br: { bottom: 12, right: 12, borderBottom: '3px solid '+t.blue500, borderRight: '3px solid '+t.blue500, borderBottomRightRadius: 12 },
            }[p];
            return <div key={p} style={{ position: 'absolute', width: 28, height: 28, ...pos }}/>;
          })}
        </div>

        {/* Progress / detected items */}
        <Card style={{ marginTop: 16, padding: 18 }}>
          <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', border: '3px solid '+t.blue100, borderTopColor: t.blue500 }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Анализируем изображение</div>
              <div style={{ fontSize: 12, color: t.muted, marginTop: 2, fontWeight: 500 }}>67% · обнаружено 5&nbsp;полей</div>
            </div>
            <span style={{ fontFamily: t.mono, fontSize: 12, color: t.blue500, fontWeight: 700 }}>~3 сек</span>
          </div>
          <div style={{ marginTop: 14, height: 6, background: t.fieldBg, borderRadius: 6, overflow: 'hidden' }}>
            <div style={{ width: '67%', height: '100%', background: 'linear-gradient(90deg, '+t.blue500+', '+t.cyan+')', borderRadius: 6 }}/>
          </div>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              ['Поиск товара',  'done'],
              ['Категория и магазин',  'done'],
              ['Цена и валюта',  'active'],
              ['Перевод названия',  'pending'],
            ].map(([label, s]) => (
              <div key={label} style={{ display:'flex', alignItems:'center', gap: 10, fontSize: 13, color: s === 'pending' ? t.muted : t.body, fontWeight: 600 }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%',
                  background: s === 'done' ? t.blue500 : s === 'active' ? 'transparent' : t.fieldBg,
                  border: s === 'active' ? '2px solid ' + t.blue500 : 'none',
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}>
                  {s === 'done' && <svg width="10" height="8" viewBox="0 0 10 8"><path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  {s === 'active' && <div style={{ width: 6, height: 6, borderRadius: '50%', background: t.blue500 }}/>}
                </div>
                {label}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <BottomTabs active="parcels"/>
    </MobileFrame>
  );
}

// State C — parsed result, fields auto-filled
function ScreenParserParsed() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <ParserHeader step={3}/>

      <div style={{ position: 'absolute', top: 92, left: 16, right: 16, bottom: 0, padding: '14px 0 200px', overflow: 'hidden' }}>
        <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.6, lineHeight: 1.15, padding: '0 6px' }}>
          Проверьте данные —<br/>
          можно <span style={{ color: t.blue500 }}>править любое поле</span>
        </div>

        {/* Thumbnail + meta */}
        <Card style={{ marginTop: 14, padding: 14, display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ width: 72, height: 72, borderRadius: 14, background:
            'repeating-linear-gradient(135deg, #e4e8f1 0 8px, #eef1f9 8px 16px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            fontFamily: t.mono, fontSize: 9, color: t.muted, textAlign: 'center', padding: 4,
          }}>poizon_af1.png</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 8px', background: t.blue50, color: t.blue600, borderRadius: 999, fontSize: 10, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase' }}>
              <svg width="9" height="9" viewBox="0 0 12 12"><path d="M6 1l1.4 3.2L11 5.6 8 8l.8 3.6L6 9.8 3.2 11.6 4 8 1 5.6l3.6-.4z" fill="currentColor"/></svg>
              Распознано · 5 полей
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, marginTop: 6, letterSpacing: -0.2 }}>Nike Air Force 1 '07</div>
            <div style={{ fontSize: 12, color: t.muted, marginTop: 2, fontWeight: 500 }}>Poizon · 970 ¥ · уверенность 96%</div>
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
          <AIField label="Наименование" value="Nike Air Force 1 '07 Triple White" confidence="high"/>
          <AIField label="Категория" value="Обувь · кроссовки" confidence="high"/>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px', gap: 10 }}>
            <AIField label="Заявленная стоимость" value="12 400 ₽" confidence="high"/>
            <AIField label="Количество" value="1 шт" confidence="high"/>
          </div>
          <AIField label="Магазин" value="Poizon (得物)" confidence="low"/>
        </div>

      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton>Всё верно · продолжить</PrimaryButton>
      </div>
      <BottomTabs active="parcels"/>
    </MobileFrame>
  );
}

// State D — confirm summary
function ScreenParserConfirm() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <ParserHeader step={4}/>

      <div style={{ position: 'absolute', top: 92, left: 16, right: 16, bottom: 0, padding: '14px 0 200px', overflow: 'hidden' }}>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.1, padding: '0 6px' }}>
          Декларация готова
        </div>
        <div style={{ fontSize: 14, color: t.muted, marginTop: 8, padding: '0 6px', fontWeight: 500 }}>
          Прикрепим к&nbsp;посылке #DSH-4821 и&nbsp;передадим в&nbsp;таможню.
        </div>

        {/* Summary card */}
        <div style={{
          marginTop: 16,
          background: t.resultGradient,
          borderRadius: 28,
          padding: 22, color: '#fff',
          boxShadow: t.shadowResult, position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -50, right: -30, width: 180, height: 180, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.18), transparent 70%)' }}/>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(255,255,255,0.18)', backdropFilter:'blur(8px)', display: 'flex', alignItems:'center', justifyContent: 'center' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.2, opacity: 0.85, textTransform: 'uppercase' }}>Готово к&nbsp;отправке</div>
              <div style={{ fontSize: 20, fontWeight: 800, marginTop: 2, letterSpacing: -0.4 }}>Nike Air Force 1 '07</div>
            </div>
          </div>

          <div style={{ height: 1, background: 'rgba(255,255,255,0.18)', margin: '16px 0' }}/>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, fontWeight: 600 }}>
            {[
              ['Категория',         'Обувь · кроссовки'],
              ['Магазин',           'Poizon'],
              ['Заявленная стоимость', '12 400 ₽'],
              ['Количество',        '1 шт'],
              ['Получатель',        'Иван Петров'],
            ].map(([k,v]) => (
              <div key={k} style={{ display:'flex', justifyContent:'space-between', opacity: 0.95 }}>
                <span style={{opacity: 0.8}}>{k}</span><span>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Edit / re-scan options */}
        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <div style={{ flex: 1, padding: 14, borderRadius: 18, background: t.fieldBg, display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M14 4l6 6-10 10H4v-6L14 4z" stroke={t.ink} strokeWidth="2" strokeLinejoin="round"/></svg>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Изменить</span>
          </div>
          <div style={{ flex: 1, padding: 14, borderRadius: 18, background: t.fieldBg, display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 0115-6.7L21 8M3 16h6M21 12a9 9 0 01-15 6.7L3 16" stroke={t.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Скан заново</span>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton>Подтвердить и&nbsp;добавить</PrimaryButton>
      </div>
      <BottomTabs active="parcels"/>
    </MobileFrame>
  );
}

Object.assign(window, { ScreenParserEmpty, ScreenParserParsing, ScreenParserParsed, ScreenParserConfirm });
