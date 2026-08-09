// Screens: Добавить получателя — empty state + list with saved recipients

function RecipientCard({ name, city, phone, selected }) {
  const t = window.dasherTokens;
  return (
    <div style={{
      borderRadius: 22,
      padding: 16,
      background: selected ? 'linear-gradient(180deg, #eef4ff 0%, #ffffff 100%)' : '#fff',
      boxShadow: selected ? '0 0 0 2px ' + t.blue500 + ', ' + t.shadowCard : t.shadowCard,
      display: 'flex', alignItems: 'center', gap: 14,
    }}>
      <div style={{ width: 44, height: 44, borderRadius: 14, background: t.blue50, color: t.blue600, fontWeight: 800, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {name.split(' ').map(s => s[0]).slice(0,2).join('')}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{name}</div>
        <div style={{ fontSize: 12, color: t.muted, marginTop: 2, fontWeight: 500 }}>{city} · {phone}</div>
      </div>
      <div style={{
        width: 22, height: 22, borderRadius: 11,
        border: '2px solid ' + (selected ? t.blue500 : t.hairline),
        background: selected ? t.blue500 : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {selected && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        )}
      </div>
    </div>
  );
}

function ScreenRecipientList() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <TopNav title="Получатель" action={
        <div style={{ width: 40, height: 40, borderRadius: 20, background: t.blue500, display:'flex', alignItems:'center', justifyContent:'center', boxShadow: '0 6px 14px -6px rgba(37,99,235,0.5)' }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/></svg>
        </div>
      }/>

      <div style={{ position: 'absolute', top: 88, left: 0, right: 0, bottom: 0, padding: '12px 16px 200px', overflow: 'hidden' }}>
        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.05, padding: '0 4px' }}>
          Кому отправляем<br/>
          <span style={{ color: t.blue500 }}>посылку?</span>
        </div>
        <div style={{ fontSize: 14, color: t.muted, marginTop: 8, padding: '0 4px', fontWeight: 500 }}>
          Выберите получателя из&nbsp;сохранённых или&nbsp;добавьте нового.
        </div>

        {/* Saved recipients */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '22px 6px 10px' }}>
          Сохранённые · 3
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <RecipientCard name="Иван Петров" city="Москва" phone="+7 921 555 12 34" selected/>
          <RecipientCard name="Анна Соколова" city="Санкт-Петербург" phone="+7 911 444 88 90"/>
          <RecipientCard name="Мария Орлова" city="Казань" phone="+7 917 222 11 50"/>
        </div>

        {/* Add new — quick form preview */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '22px 6px 10px' }}>
          Или новый получатель
        </div>
        <Card style={{ padding: 18 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Input label="ФИО получателя" value="Петров Иван Сергеевич"/>
            <Input label="Телефон" value="+7 921 555 12 34" prefix={<span style={{fontSize:16}}>🇷🇺</span>}/>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 130px', gap: 10 }}>
              <Input label="Город" value="Москва"/>
              <Input label="Индекс" value="125009"/>
            </div>
            <Input label="Адрес" value="ул. Тверская, д. 12, кв. 48"/>
            <Input label="Серия и номер паспорта" placeholder="0000 000000" focused suffix={
              <div style={{ display:'flex', alignItems:'center', gap: 4, fontSize: 11, color: t.muted, fontWeight: 700 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="18" rx="2" stroke={t.muted} strokeWidth="2"/><path d="M8 7h8M8 11h8M8 15h5" stroke={t.muted} strokeWidth="2" strokeLinecap="round"/></svg>
                Скан
              </div>
            } hint="Требуется таможней РФ для&nbsp;посылок свыше 200 €"/>
          </div>
        </Card>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton>Подтвердить получателя</PrimaryButton>
      </div>
      <BottomTabs active="parcels"/>
    </MobileFrame>
  );
}

function ScreenRecipientEmpty() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <TopNav title="Получатель"/>
      <div style={{ position: 'absolute', top: 88, left: 0, right: 0, bottom: 0, padding: '32px 16px 200px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ marginTop: 24, position: 'relative' }}>
          <div style={{ position:'absolute', inset: -20, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.18) 0%, rgba(37,99,235,0) 60%)' }}/>
          <Penguin size={210} pose="letter"/>
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.8, marginTop: 24, lineHeight: 1.1 }}>
          Пока никого<br/>не&nbsp;добавлено
        </div>
        <div style={{ fontSize: 15, color: t.muted, marginTop: 12, lineHeight: 1.45, maxWidth: 300, fontWeight: 500 }}>
          Добавьте получателя — ФИО, адрес и&nbsp;паспортные данные для&nbsp;таможни. Затем выбирайте его&nbsp;в&nbsp;один тап.
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 22, padding: '10px 14px', borderRadius: 999, background: t.blue50, color: t.blue700 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-7 8-13a8 8 0 10-16 0c0 6 8 13 8 13z" stroke={t.blue700} strokeWidth="2"/><circle cx="12" cy="9" r="3" stroke={t.blue700} strokeWidth="2"/></svg>
          <span style={{ fontSize: 12, fontWeight: 700 }}>Адрес склада в&nbsp;Гуанчжоу уже&nbsp;выдан</span>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton icon={
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/></svg>
        }>Добавить получателя</PrimaryButton>
      </div>
      <BottomTabs active="parcels"/>
    </MobileFrame>
  );
}

// Full new-recipient form — between empty state and saved-list
function ScreenRecipientForm() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <TopNav title="Новый получатель" action={
        <div style={{ height: 36, padding: '0 14px', borderRadius: 18, background: t.fieldBg, color: t.body, display:'flex', alignItems:'center', fontSize: 13, fontWeight: 700 }}>
          Отмена
        </div>
      }/>

      <div style={{
        position: 'absolute', top: 88, left: 0, right: 0, bottom: 0,
        padding: '14px 16px 230px', overflow: 'hidden',
      }}>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.1, padding: '0 4px' }}>
          Кому отправляем<br/>
          <span style={{ color: t.blue500 }}>посылку?</span>
        </div>
        <div style={{ fontSize: 13, color: t.muted, marginTop: 6, padding: '0 4px', fontWeight: 500, lineHeight: 1.4 }}>
          Данные нужны для&nbsp;таможни РФ — сохраним и&nbsp;используем для&nbsp;следующих посылок.
        </div>

        {/* ФИО — section */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '22px 6px 10px' }}>
          ФИО получателя
        </div>
        <Card style={{ padding: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Input label="Фамилия" value="Петров"/>
            <Input label="Имя" value="Иван"/>
            <Input label="Отчество" value="Сергеевич" hint="При наличии — рекомендуется для&nbsp;таможни"/>
          </div>
        </Card>

        {/* Contact */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '18px 6px 10px' }}>
          Контакт
        </div>
        <Card style={{ padding: 14 }}>
          <Input label="Телефон" value="+7 921 555 12 34" prefix={<span style={{fontSize:16}}>🇷🇺</span>}/>
        </Card>

        {/* Address */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '18px 6px 10px' }}>
          Адрес доставки
        </div>
        <Card style={{ padding: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 130px', gap: 10 }}>
              <Input label="Город" value="Москва" suffix={
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 5l4 4 4-4" stroke={t.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              }/>
              <Input label="Индекс" value="125009"/>
            </div>
            <Input label="Улица, дом, квартира" value="ул. Тверская, д. 12, кв. 48" focused/>
            <Input label="Комментарий курьеру" placeholder="Код домофона, этаж…"/>
          </div>
        </Card>

        {/* Passport — collapsible-style card */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '18px 6px 10px' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>
            Паспортные данные
          </div>
          <div style={{ fontSize: 10, fontWeight: 800, color: t.blue600, letterSpacing: 0.4, textTransform: 'uppercase' }}>Требуется таможней</div>
        </div>
        <Card style={{ padding: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Input label="Серия и номер" placeholder="0000 000000" focused/>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Input label="Дата выдачи" placeholder="ДД.ММ.ГГГГ"/>
              <Input label="Код подразделения" placeholder="000-000"/>
            </div>
            {/* Upload scan tile */}
            <div style={{
              padding: 14, borderRadius: 16,
              background: t.fieldBg,
              border: '1.5px dashed ' + t.blue300,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: '#fff', display:'flex', alignItems:'center', justifyContent:'center', boxShadow: t.shadowCard }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke={t.blue500} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>Загрузить скан паспорта</div>
                <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 500 }}>Необязательно · ускоряет таможню</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Save as default */}
        <div style={{
          marginTop: 14, padding: 14, borderRadius: 18, background: '#fff',
          boxShadow: t.shadowCard,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 44, height: 26, borderRadius: 999, background: t.blue500,
            position: 'relative', flexShrink: 0,
          }}>
            <div style={{ position: 'absolute', top: 3, right: 3, width: 20, height: 20, borderRadius: 99, background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.15)' }}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Сохранить как получателя по&nbsp;умолчанию</div>
            <div style={{ fontSize: 11, color: t.muted, marginTop: 2, fontWeight: 500 }}>Будет подставляться автоматически</div>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton>Сохранить получателя</PrimaryButton>
      </div>
      <BottomTabs active="parcels"/>
    </MobileFrame>
  );
}

Object.assign(window, { ScreenRecipientList, ScreenRecipientEmpty, ScreenRecipientForm });
