// Tracking — list, detail, empty state

// Russian plural for "товар"
function pluralItems(n) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'товар';
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return 'товара';
  return 'товаров';
}

const HATCH = 'repeating-linear-gradient(135deg, #e4e8f1 0 8px, #eef1f9 8px 16px)';

function BoxGlyph({ size = 26, color }) {
  const t = window.dasherTokens;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 7l9-4 9 4-9 4z" stroke={color || t.muted} strokeWidth="2" strokeLinejoin="round" />
      <path d="M3 7v10l9 4 9-4V7M12 11v10" stroke={color || t.muted} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

// A parcel is one shipment of 1+ items. Single → shows the item; multi → shows the bundle.
function ParcelRow({ parcel }) {
  const t = window.dasherTokens;
  const { id, items, status, statusKind, eta } = parcel;
  const multi = items.length > 1;

  const title = multi ? `${items.length} ${pluralItems(items.length)}` : items[0].name;
  const subtitle = multi
    ? items.slice(0, 2).map(i => i.name).join(', ') + (items.length > 2 ? ` +${items.length - 2}` : '')
    : items[0].store;

  return (
    <Card style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
      {/* Thumbnail — single item icon, or a stacked bundle with count */}
      {multi ? (
        <div style={{ position: 'relative', width: 56, height: 56, flexShrink: 0 }}>
          <div style={{ position: 'absolute', left: 8, top: 0, right: 0, bottom: 8, borderRadius: 13, background: HATCH, opacity: 0.55 }} />
          <div style={{ position: 'absolute', left: 0, top: 8, right: 8, bottom: 0, borderRadius: 14, background: '#fff', boxShadow: '0 2px 8px -3px rgba(15,31,71,0.18)', border: '1px solid ' + t.hairline, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BoxGlyph size={22} />
          </div>
          <div style={{ position: 'absolute', right: -3, top: -3, minWidth: 22, height: 22, padding: '0 5px', borderRadius: 11, background: t.blue500, color: '#fff', fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 6px -1px rgba(37,99,235,0.5)', border: '2px solid #fff' }}>
            ×{items.length}
          </div>
        </div>
      ) : (
        <div style={{ width: 56, height: 56, borderRadius: 16, flexShrink: 0, background: HATCH, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <BoxGlyph size={26} />
        </div>
      )}

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ fontFamily: t.mono, fontSize: 11, color: t.muted, fontWeight: 700 }}>{id}</div>
          {multi && <span style={{ fontSize: 9, fontWeight: 800, color: t.blue600, background: t.blue50, padding: '1px 6px', borderRadius: 999, letterSpacing: 0.4, textTransform: 'uppercase' }}>Объединено</span>}
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.1, marginTop: 2, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{title}</div>
        <div style={{ fontSize: 11, color: t.mutedSoft, fontWeight: 600, marginTop: 1, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{subtitle}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
          <StatusPill kind={statusKind} size="sm">{status}</StatusPill>
          <span style={{ fontSize: 12, color: t.muted, fontWeight: 600 }}>{eta}</span>
        </div>
      </div>
      <svg width="8" height="14" viewBox="0 0 8 14" style={{ flexShrink: 0 }}>
        <path d="M1 1l6 6-6 6" stroke={t.mutedSoft} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Card>);

}

// Loose items sitting at the Guangzhou warehouse — TOVARY, not yet shipped.
// "Объединить" turns selected ones into a single parcel. These are the pre-shipment stage.
const WAREHOUSE_ITEMS = [
  { id: 'IT-2051', name: 'Lego 75355 X-Wing', store: 'Tmall', cat: 'Детские товары', price: '8 200 ₽', weight: '1.4 кг', statusKind: 'warehouse', status: 'На складе', eta: 'склад · Гуанчжоу' },
  { id: 'IT-2048', name: 'Худи Essentials Fear of God', store: 'Poizon', cat: 'Одежда', price: '11 900 ₽', weight: '0.7 кг', statusKind: 'warehouse', status: 'На складе', eta: 'склад · Гуанчжоу' },
  { id: 'IT-2042', name: 'Чехол iPhone UAG', store: 'Pinduoduo', cat: 'Аксессуары', price: '1 800 ₽', weight: '0.2 кг', statusKind: 'warehouse', status: 'На складе', eta: 'склад · Гуанчжоу' },
  { id: 'IT-2039', name: 'Чай Da Hong Pao · 2\u00a0кор.', store: 'Taobao', cat: 'Другое', price: '2 400 ₽', weight: '0.6 кг', statusKind: 'purchased', status: 'Выкуплен', eta: 'едет на\u00a0склад' },
];

// Parcels = shipments (1+ items each). DSH-4798 is consolidated (3 items).
const PARCELS = [
  { id: 'DSH-4821', group: 'transit', statusKind: 'customs', status: 'Таможня', eta: 'до 26 мая',
    items: [{ name: "Nike Air Force 1 '07", store: 'Poizon' }] },
  { id: 'DSH-4798', group: 'transit', statusKind: 'shipped', status: 'Отправлен', eta: 'в пути · 9 дней',
    items: [
      { name: 'Куртка Stone Island', store: 'Poizon' },
      { name: 'Худи Essentials Fear of God', store: 'Poizon' },
      { name: 'Кроссовки New Balance 990', store: 'Poizon' }] },
  { id: 'DSH-4691', group: 'delivered', statusKind: 'delivered', status: 'Доставлен', eta: '14 мая · Москва',
    items: [{ name: 'iPhone-чехол UAG', store: 'Pinduoduo' }] },
];

// Warehouse item row — a single товар awaiting shipment (taps into item detail).
function ItemRow({ item }) {
  const t = window.dasherTokens;
  const { id, name, store, cat, price, weight, statusKind, status } = item;
  return (
    <Card style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ width: 56, height: 56, borderRadius: 16, flexShrink: 0, background: HATCH, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <BoxGlyph size={26} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ fontFamily: t.mono, fontSize: 11, color: t.muted, fontWeight: 700 }}>{id}</div>
          <span style={{ fontSize: 9, fontWeight: 800, color: t.mutedSoft, letterSpacing: 0.6, textTransform: 'uppercase' }}>товар</span>
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.1, marginTop: 2, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{name}</div>
        <div style={{ fontSize: 11, color: t.mutedSoft, fontWeight: 600, marginTop: 1, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{cat} · {store} · {weight}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
          <StatusPill kind={statusKind} size="sm">{status}</StatusPill>
          <span style={{ fontSize: 12, color: t.ink2, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>{price}</span>
        </div>
      </div>
      <svg width="8" height="14" viewBox="0 0 8 14" style={{ flexShrink: 0 }}>
        <path d="M1 1l6 6-6 6" stroke={t.mutedSoft} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Card>);

}

function ScreenTrackingList() {
  const t = window.dasherTokens;
  const hasWarehouse = WAREHOUSE_ITEMS.length > 0;
  // Default to the warehouse zone when items await shipment — they're the actionable ones.
  const [zone, setZone] = React.useState(hasWarehouse ? 'warehouse' : 'parcels');
  const [pf, setPf] = React.useState('all');

  const transit = PARCELS.filter(p => p.group === 'transit');
  const delivered = PARCELS.filter(p => p.group === 'delivered');
  const shownParcels = pf === 'transit' ? transit : pf === 'delivered' ? delivered : PARCELS;

  const Segment = ({ id, label, count }) => {
    const on = zone === id;
    return (
      <button onClick={() => setZone(id)} style={{
        flex: 1, border: 'none', cursor: 'pointer',
        padding: '11px 8px', borderRadius: 14,
        background: on ? '#fff' : 'transparent',
        boxShadow: on ? t.shadowCard : 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
        fontFamily: t.font, transition: 'all 160ms'
      }}>
        <span style={{ fontSize: 14, fontWeight: 800, color: on ? t.ink : t.muted, letterSpacing: -0.1 }}>{label}</span>
        <span style={{ fontSize: 11, fontWeight: 800, minWidth: 18, padding: '1px 6px', borderRadius: 999, background: on ? t.blue500 : t.fieldBg2, color: on ? '#fff' : t.muted, fontVariantNumeric: 'tabular-nums' }}>{count}</span>
      </button>);
  };

  return (
    <MobileFrame>
      <Hero height={170}>
        <div style={{ position: 'absolute', bottom: 20, left: 24, right: 24, color: '#fff' }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1.6, opacity: 0.85, textTransform: 'uppercase' }}>{WAREHOUSE_ITEMS.length} на&nbsp;складе · {transit.length} в&nbsp;пути</div>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.8, marginTop: 4, lineHeight: 1.05 }}>
            Отслеживание
          </div>
        </div>
      </Hero>

      <div style={{
        position: 'absolute', top: 150, left: 0, right: 0, bottom: 0,
        background: t.pageBg,
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        padding: '18px 16px 200px', overflow: 'hidden'
      }}>
        {/* Two zones: товары на складе vs реальные посылки */}
        <div style={{ display: 'flex', gap: 4, padding: 4, borderRadius: 18, background: t.fieldBg, marginBottom: 16 }}>
          <Segment id="warehouse" label="На складе" count={WAREHOUSE_ITEMS.length} />
          <Segment id="parcels" label="Посылки" count={PARCELS.length} />
        </div>

        {zone === 'warehouse' ? (
          <React.Fragment>
            {/* Combine prompt — only meaningful with 2+ items waiting */}
            {WAREHOUSE_ITEMS.length >= 2 &&
            <div style={{
              background: `linear-gradient(135deg, ${t.blue700} 0%, ${t.blue500} 100%)`,
              color: '#fff', borderRadius: 22, padding: '14px 16px', marginBottom: 14,
              display: 'flex', alignItems: 'center', gap: 12,
              boxShadow: '0 10px 24px -10px rgba(37,99,235,0.5)'
            }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="9" width="9" height="9" rx="1.5" stroke="#fff" strokeWidth="2" />
                  <rect x="13" y="3" width="9" height="9" rx="1.5" stroke="#fff" strokeWidth="2" />
                  <path d="M9 14l5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: -0.1 }}>{WAREHOUSE_ITEMS.length}&nbsp;{pluralItems(WAREHOUSE_ITEMS.length)} на&nbsp;складе</div>
                <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2, fontWeight: 600 }}>Объедините — заплатите за&nbsp;одну отправку</div>
              </div>
              <div style={{ padding: '8px 14px', borderRadius: 999, background: '#fff', color: t.blue700, fontSize: 12, fontWeight: 800, whiteSpace: 'nowrap' }}>
                Объединить
              </div>
            </div>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {WAREHOUSE_ITEMS.map(it => <ItemRow key={it.id} item={it} />)}
            </div>
          </React.Fragment>
        ) : (
          <React.Fragment>
            {/* Status sub-filter within shipments */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              {[['all', 'Все', PARCELS.length], ['transit', 'В пути', transit.length], ['delivered', 'Доставлены', delivered.length]].map(([id, l, n]) => {
                const on = pf === id;
                return (
                  <button key={id} onClick={() => setPf(id)} style={{
                    padding: '8px 14px', borderRadius: 999, border: 'none', cursor: 'pointer',
                    background: on ? t.ink : '#fff', color: on ? '#fff' : t.body,
                    fontSize: 13, fontWeight: 700, fontFamily: t.font,
                    display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0,
                    boxShadow: on ? 'none' : t.shadowCard
                  }}>
                    {l}<span style={{ fontSize: 11, opacity: 0.7 }}>{n}</span>
                  </button>);
              })}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {shownParcels.map(p => <ParcelRow key={p.id} parcel={p} />)}
            </div>
          </React.Fragment>
        )}
      </div>

      <BottomTabs active="parcels" />
    </MobileFrame>);

}

function ScreenTrackingDetail() {
  const t = window.dasherTokens;
  const steps = [
  { label: 'Заказ оформлен', date: '8 мая · 14:22', kind: 'done', detail: 'Получен от&nbsp;вас' },
  { label: 'Выкуплен', date: '10 мая · 09:10', kind: 'done', detail: 'Poizon → склад Гуанчжоу' },
  { label: 'На складе', date: '13 мая · 16:48', kind: 'done', detail: 'Упакован, фото в&nbsp;чате бота' },
  { label: 'Отправлен', date: '16 мая · 03:30', kind: 'done', detail: 'Авиа · CN → RU · трек CY938' },
  { label: 'Таможня', date: 'сегодня', kind: 'active', detail: 'Прибыл во&nbsp;Внуково, оформление' },
  { label: 'Доставлен', date: 'ожидается 26 мая', kind: 'pending', detail: 'Курьер · ул. Тверская, 12' }];

  return (
    <MobileFrame>
      <Hero height={230}>
        <div style={{ position: 'absolute', top: 90, left: 24, right: 24, color: '#fff' }}>
          <div style={{ fontFamily: t.mono, fontSize: 12, fontWeight: 700, opacity: 0.8, letterSpacing: 0.6 }}>#DSH-4821 · Poizon</div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8, marginTop: 6, lineHeight: 1.1 }}>
            Nike Air&nbsp;Force&nbsp;1&nbsp;'07
          </div>
          <div style={{ marginTop: 10, display: 'inline-flex', gap: 6, padding: '6px 12px', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', borderRadius: 999, fontSize: 12, fontWeight: 700, alignItems: 'center' }}>
            <span style={{ width: 6, height: 6, borderRadius: 99, background: '#fbbf24' }} />
            Таможня · до&nbsp;26&nbsp;мая
          </div>
        </div>
        {/* Decorative parcel */}
        <div style={{ position: 'absolute', top: 40, right: -20, opacity: 0.96, transform: 'rotate(-6deg)' }}>
          <img src="assets/box.svg" alt="" width={150} height={150 * 484 / 519} style={{ display: 'block', pointerEvents: 'none' }} draggable={false} />
        </div>
      </Hero>

      <div style={{
        position: 'absolute', top: 210, left: 0, right: 0, bottom: 0,
        background: t.pageBg,
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        padding: '20px 16px 200px', overflow: 'hidden'
      }}>
        {/* Summary mini-cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {[
          ['Вес', '1.8 кг'],
          ['Стоимость', '12 400 ₽'],
          ['Доставка', '2 980 ₽']].
          map(([k, v]) =>
          <div key={k} style={{ background: '#fff', borderRadius: 16, padding: '12px 12px', boxShadow: t.shadowCard }}>
              <div style={{ fontSize: 10, color: t.muted, fontWeight: 700, letterSpacing: 0.4, textTransform: 'uppercase' }}>{k}</div>
              <div style={{ fontSize: 15, fontWeight: 800, marginTop: 2, letterSpacing: -0.2 }}>{v}</div>
            </div>
          )}
        </div>

        {/* Timeline */}
        <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase', padding: '18px 6px 10px' }}>
          История перемещений
        </div>
        <Card style={{ padding: '18px 18px' }}>
          <div style={{ position: 'relative', paddingLeft: 28 }}>
            {/* line */}
            <div style={{ position: 'absolute', left: 11, top: 8, bottom: 8, width: 2, background: t.fieldBg }} />
            {steps.map((s, i) => {
              const isActive = s.kind === 'active';
              const isDone = s.kind === 'done';
              const isPending = s.kind === 'pending';
              return (
                <div key={i} style={{ position: 'relative', paddingBottom: i === steps.length - 1 ? 0 : 18 }}>
                  <div style={{
                    position: 'absolute', left: -28, top: 2,
                    width: 24, height: 24, borderRadius: 12,
                    background: isDone ? t.blue500 : isActive ? '#fff' : t.fieldBg,
                    border: isActive ? '3px solid ' + t.blue500 : 'none',
                    boxShadow: isActive ? '0 0 0 6px rgba(37,99,235,0.18)' : 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {isDone && <svg width="11" height="9" viewBox="0 0 11 9"><path d="M1 4.5L4 7.5L10 1" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                    {isActive && <div style={{ width: 8, height: 8, borderRadius: 99, background: t.blue500 }} />}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: isPending ? t.mutedSoft : t.ink, letterSpacing: -0.1 }}>{s.label}</div>
                    <div style={{ fontSize: 11, fontFamily: t.mono, color: isPending ? t.mutedSoft : t.muted, fontWeight: 600 }}>{s.date}</div>
                  </div>
                  <div style={{ fontSize: 13, color: isPending ? t.mutedSoft : t.body, marginTop: 2, fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: s.detail }} />
                </div>);

            })}
          </div>
        </Card>

        {/* Recipient quick row */}
        <Card style={{ marginTop: 14, padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: t.blue50, color: t.blue600, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>ИП</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>Иван Петров</div>
            <div style={{ fontSize: 12, color: t.muted, marginTop: 2, fontWeight: 500 }}>Москва · ул. Тверская, 12, кв. 48</div>
          </div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={t.muted} strokeWidth="2" /><path d="M9 9l6 6M15 9l-6 6" stroke={t.muted} strokeWidth="2" strokeLinecap="round" /></svg>
        </Card>

      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25, display: 'flex', gap: 10 }}>
        <SecondaryButton style={{ flex: 1 }}>В&nbsp;поддержку</SecondaryButton>
        <PrimaryButton style={{ flex: 1.4 }}>Открыть в&nbsp;боте</PrimaryButton>
      </div>
      <BottomTabs active="parcels" />
    </MobileFrame>);

}

function ScreenTrackingEmpty() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <div style={{ position: 'absolute', top: 36, left: 0, right: 0, bottom: 0, padding: '32px 16px 200px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ marginTop: 18, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: -16, borderRadius: '50%', background: 'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(56,189,248,0) 60%)' }} />
          <img src="assets/parcel-empty.svg" alt="" width={160} height={160 * 333 / 292} style={{ display: 'block', position: 'relative', pointerEvents: 'none' }} draggable={false} />
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.8, marginTop: 22, lineHeight: 1.1 }}>
          Ещё нет посылок
        </div>
        <div style={{ fontSize: 15, color: t.muted, marginTop: 12, lineHeight: 1.45, maxWidth: 300, fontWeight: 500 }}>
          Закажите товар на&nbsp;китайском магазине и&nbsp;укажите наш&nbsp;адрес склада в&nbsp;Гуанчжоу — отправим в&nbsp;Россию.
        </div>

        {/* Warehouse address pill */}
        <Card style={{ marginTop: 22, padding: 16, width: '100%', textAlign: 'left' }}>
          <div style={{ fontSize: 11, color: t.muted, fontWeight: 800, letterSpacing: 0.8, textTransform: 'uppercase' }}>Ваш адрес склада</div>
          <div style={{ fontSize: 14, fontFamily: t.mono, color: t.ink, marginTop: 6, fontWeight: 600, lineHeight: 1.4 }}>
            广东省 广州市 白云区 dasher‑warehouse<br />
            DSH‑U‑1042 · Ivan Petrov · +86 138 0000 0000
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <div style={{ flex: 1, padding: '10px 14px', borderRadius: 999, background: t.blue500, color: '#fff', fontSize: 13, fontWeight: 700, textAlign: 'center' }}>Скопировать</div>
            <div style={{ padding: '10px 14px', borderRadius: 999, background: t.fieldBg, color: t.body, fontSize: 13, fontWeight: 700 }}>QR</div>
          </div>
        </Card>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25 }}>
        <PrimaryButton>Рассчитать первую посылку</PrimaryButton>
      </div>
      <BottomTabs active="parcels" />
    </MobileFrame>);

}

// =======================
// Parcel consolidation — selection mode for combining items into one shipment.
// Forwarders' "consolidation": multiple items arrive at the warehouse from different
// stores, user picks which ones go together as one parcel to Russia.
// =======================

function SelectableParcelRow({ id, title, store, weight, price, thumb, selected, disabled }) {
  const t = window.dasherTokens;
  return (
    <div style={{
      borderRadius: 22,
      padding: 14,
      background: selected ? 'linear-gradient(180deg, #eef4ff 0%, #ffffff 100%)' : '#fff',
      boxShadow: selected ?
      '0 0 0 2px ' + t.blue500 + ', ' + t.shadowCard :
      t.shadowCard,
      display: 'flex', alignItems: 'center', gap: 12,
      opacity: disabled ? 0.5 : 1,
      position: 'relative'
    }}>
      {/* Checkbox */}
      <div style={{
        width: 24, height: 24, borderRadius: 8,
        border: '2px solid ' + (selected ? t.blue500 : t.hairline),
        background: selected ? t.blue500 : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0
      }}>
        {selected &&
        <svg width="13" height="10" viewBox="0 0 13 10" fill="none"><path d="M1 5l4 4 7-8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        }
      </div>
      {/* Thumb */}
      <div style={{
        width: 48, height: 48, borderRadius: 12, flexShrink: 0,
        background: thumb || 'repeating-linear-gradient(135deg, #e4e8f1 0 8px, #eef1f9 8px 16px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18
      }}>{thumb && typeof thumb === 'string' && thumb.startsWith('http') ? null : null}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: t.mono, fontSize: 10, color: t.muted, fontWeight: 700 }}>{id} · {store}</div>
        <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: -0.1, marginTop: 2, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{title}</div>
        <div style={{ display: 'flex', gap: 12, marginTop: 4, fontSize: 12, color: t.muted, fontWeight: 600 }}>
          <span>{weight}</span>
          <span>{price}</span>
        </div>
      </div>
      {disabled &&
      <div style={{ position: 'absolute', top: 10, right: 12, fontSize: 10, fontWeight: 700, color: t.muted, padding: '3px 8px', background: t.fieldBg, borderRadius: 999, letterSpacing: 0.4, textTransform: 'uppercase' }}>
          в&nbsp;пути
        </div>
      }
    </div>);

}

// Selection mode — user picks items to consolidate
function ScreenTrackingCombineSelect() {
  const t = window.dasherTokens;
  const selected = 3;
  return (
    <MobileFrame>
      <TopNav title="Объединить в&nbsp;посылку" action={
      <div style={{ height: 36, padding: '0 14px', borderRadius: 18, background: t.fieldBg, color: t.body, display: 'flex', alignItems: 'center', fontSize: 13, fontWeight: 700 }}>
          Отмена
        </div>
      } />

      <div style={{
        position: 'absolute', top: 88, left: 0, right: 0, bottom: 0,
        padding: '14px 16px 230px', overflow: 'hidden'
      }}>
        {/* Help banner */}
        <div style={{
          background: 'linear-gradient(135deg, #eef4ff 0%, #f3f6ff 100%)',
          border: '1px solid ' + t.blue100,
          borderRadius: 20, padding: '14px 16px',
          display: 'flex', alignItems: 'flex-start', gap: 12
        }}>
          <div style={{ width: 36, height: 36, borderRadius: 12, background: t.blue500, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M3 7l9-4 9 4-9 4z" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
              <path d="M3 7v10l9 4 9-4V7M12 11v10" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: t.ink, letterSpacing: -0.1 }}>Соберём всё в&nbsp;одну посылку</div>
            <div style={{ fontSize: 12, color: t.body, marginTop: 3, lineHeight: 1.4, fontWeight: 500 }}>
              Выберите товары на&nbsp;складе&nbsp;— отправим вместе и&nbsp;сэкономим на&nbsp;тарифе.
            </div>
          </div>
        </div>

        {/* Section: warehouse */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '20px 6px 10px' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>
            На&nbsp;складе · 4
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: t.blue600 }}>Выбрать всё</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <SelectableParcelRow id="DSH-4751" store="Tmall" title="Lego 75355 X-Wing" weight="1.4 кг" price="8 200 ₽" selected />
          <SelectableParcelRow id="DSH-4733" store="Taobao" title="Чай Da Hong Pao · 2 кор." weight="0.6 кг" price="2 400 ₽" selected />
          <SelectableParcelRow id="DSH-4729" store="Poizon" title="Худи Essentials Fear of God" weight="0.7 кг" price="11 900 ₽" selected />
          <SelectableParcelRow id="DSH-4720" store="Weidian" title="Ремень кожаный Loop" weight="0.2 кг" price="1 800 ₽" />
        </div>

        <div style={{ padding: '18px 6px 10px', fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>
          Недоступны · уже отправлены
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <SelectableParcelRow id="DSH-4798" store="Poizon" title="Куртка Stone Island" weight="1.2 кг" price="—" disabled />
        </div>
      </div>

      {/* Sticky summary CTA */}
      <div style={{
        position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25,
        background: '#fff', borderRadius: 28, padding: 16,
        boxShadow: '0 16px 40px -12px rgba(15,31,71,0.20), 0 0 0 1px rgba(15,31,71,0.04)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 11, color: t.muted, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase' }}>Выбрано · {selected}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 2 }}>
              <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.4, fontVariantNumeric: 'tabular-nums' }}>2.7&nbsp;кг</div>
              <div style={{ fontSize: 12, color: t.muted, fontWeight: 700 }}>· 22 500 ₽ товаров</div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, color: '#16a34a', fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase' }}>Экономия</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#16a34a', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>— 1 240 ₽</div>
          </div>
        </div>
        <PrimaryButton icon={
        <svg width="16" height="14" viewBox="0 0 18 14" fill="none"><path d="M1 7h15m0 0l-6-6m6 6l-6 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        }>Объединить · 3&nbsp;товара</PrimaryButton>
      </div>
      <BottomTabs active="parcels" />
    </MobileFrame>);

}

// Confirmation — preview of the consolidated parcel
function ScreenTrackingCombineSummary() {
  const t = window.dasherTokens;
  return (
    <MobileFrame>
      <Hero height={230}>
        <div style={{ position: 'absolute', top: 90, left: 24, right: 160, color: '#fff' }}>
          <div style={{ display: 'inline-flex', gap: 6, padding: '5px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', fontSize: 11, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase', alignItems: 'center' }}>
            <span style={{ width: 6, height: 6, borderRadius: 99, background: t.cyan }} />
            Сводная посылка
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.6, marginTop: 8, lineHeight: 1.1 }}>
            3 товара<br />
            объединены<br />
            в&nbsp;одну отправку
          </div>
        </div>
        <div style={{ position: 'absolute', top: 36, right: -16, transform: 'rotate(-6deg)', opacity: 0.98, pointerEvents: 'none' }}>
          <img src="assets/combine_parcel.svg" alt="" width={158} height={158 * 595 / 576} style={{ display: 'block' }} draggable={false} />
        </div>
      </Hero>

      <div style={{
        position: 'absolute', top: 210, left: 0, right: 0, bottom: 0,
        background: t.pageBg,
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        padding: '20px 16px 230px', overflow: 'hidden'
      }}>
        {/* Parcel name */}
        <div style={{ padding: '0 6px 10px', fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>
          Название посылки
        </div>
        <div style={{
          background: '#fff', borderRadius: t.rInput,
          border: '1.5px solid ' + t.blue500,
          boxShadow: '0 0 0 4px rgba(37,99,235,0.10)',
          padding: '0 16px', minHeight: 60,
          display: 'flex', alignItems: 'center', gap: 10
        }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: t.blue50, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 7l9-4 9 4-9 4z" stroke={t.blue600} strokeWidth="2" strokeLinejoin="round" /><path d="M3 7v10l9 4 9-4V7M12 11v10" stroke={t.blue600} strokeWidth="2" strokeLinejoin="round" /></svg>
          </div>
          <div style={{ flex: 1, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, top: 8, fontSize: 11, fontWeight: 700, color: t.blue500, letterSpacing: 0.4, textTransform: 'uppercase' }}>Название</div>
            <div style={{ paddingTop: 22, paddingBottom: 8, fontSize: 16, fontWeight: 600, color: t.ink, letterSpacing: -0.1 }}>
              Одежда для&nbsp;Ивана
              <span style={{ display: 'inline-block', width: 1.5, height: 18, background: t.blue500, verticalAlign: 'middle', marginLeft: 1, animation: 'blink 1s steps(2) infinite' }} />
            </div>
          </div>
        </div>
        {/* Name suggestions */}
        <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
          {['Посылка для Ивана', 'Одежда для Ивана', 'Заказ · май'].map((s, i) =>
          <div key={s} style={{
            padding: '8px 14px', borderRadius: 999,
            background: i === 1 ? t.blue500 : '#fff',
            color: i === 1 ? '#fff' : t.body,
            boxShadow: i === 1 ? 'none' : t.shadowCard,
            fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap'
          }}>{s}</div>
          )}
        </div>

        {/* Items being combined */}
        <div style={{ padding: '20px 6px 10px', fontSize: 11, fontWeight: 800, color: t.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>
          Состав посылки
        </div>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
            <div style={{ fontSize: 12, color: t.blue600, fontWeight: 700 }}>Изменить</div>
          </div>
          {[
          ['DSH-4751', 'Lego 75355 X-Wing', 'Tmall', '1.4 кг', '8 200 ₽'],
          ['DSH-4733', 'Чай Da Hong Pao · 2 кор.', 'Taobao', '0.6 кг', '2 400 ₽'],
          ['DSH-4729', 'Худи Essentials Fear of God', 'Poizon', '0.7 кг', '11 900 ₽']].
          map(([id, title, store, w, p], i) =>
          <div key={id} style={{
            padding: '12px 18px',
            borderTop: '1px solid ' + t.hairline,
            display: 'flex', alignItems: 'center', gap: 12
          }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'repeating-linear-gradient(135deg, #e4e8f1 0 6px, #eef1f9 6px 12px)', flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: t.mono, fontSize: 10, color: t.muted, fontWeight: 700 }}>{id} · {store}</div>
                <div style={{ fontSize: 13, fontWeight: 700, marginTop: 1, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{title}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 13, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{w}</div>
                <div style={{ fontSize: 11, color: t.muted, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{p}</div>
              </div>
            </div>
          )}
        </Card>

        {/* New parcel summary */}
        <div style={{
          marginTop: 14, borderRadius: 28, padding: 20,
          background: t.resultGradient, color: '#fff',
          boxShadow: t.shadowResult, position: 'relative', overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: -60, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%)' }} />
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.4, opacity: 0.85, textTransform: 'uppercase' }}>Новая посылка</div>
          <div style={{ fontFamily: t.mono, fontSize: 14, fontWeight: 700, opacity: 0.85, marginTop: 4 }}>#DSH-4830</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
            <div>
              <div style={{ fontSize: 10, opacity: 0.7, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase' }}>Общий вес</div>
              <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8, marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>2.7 кг</div>
            </div>
            <div>
              <div style={{ fontSize: 10, opacity: 0.7, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase' }}>Стоимость товаров</div>
              <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8, marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>22 500 ₽</div>
            </div>
          </div>
          <div style={{ height: 1, background: 'rgba(255,255,255,0.18)', margin: '14px 0' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.92 }}><span>Доставка одной посылкой</span><span style={{ fontVariantNumeric: 'tabular-nums' }}>3 480 ₽</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.92 }}><span>Если по&nbsp;отдельности</span><span style={{ textDecoration: 'line-through', opacity: 0.6, fontVariantNumeric: 'tabular-nums' }}>4 720 ₽</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#bbf7d0', fontWeight: 800 }}><span>Экономия</span><span style={{ fontVariantNumeric: 'tabular-nums' }}>— 1 240 ₽</span></div>
          </div>
        </div>

        {/* Recipient */}
        <Card style={{ marginTop: 14, padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: t.blue50, color: t.blue600, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>ИП</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: t.muted, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase' }}>Получатель</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 1 }}>Иван Петров · Москва</div>
          </div>
          <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke={t.muted} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Card>
      </div>

      <div style={{ position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 25, display: 'flex', gap: 10 }}>
        <SecondaryButton style={{ flex: 1 }}>Изменить</SecondaryButton>
        <PrimaryButton style={{ flex: 1.6 }}>Способ доставки</PrimaryButton>
      </div>
      <BottomTabs active="parcels" />
      <style>{`@keyframes blink { 0%, 50% { opacity: 1 } 50.01%, 100% { opacity: 0 } }`}</style>
    </MobileFrame>);

}

Object.assign(window, {
  ScreenTrackingList, ScreenTrackingDetail, ScreenTrackingEmpty,
  ScreenTrackingCombineSelect, ScreenTrackingCombineSummary,
  ParcelRow, BoxGlyph, HATCH, pluralItems
});