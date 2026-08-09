// Dasher design tokens — shared across all screens

const dasherTokens = {
  // Brand blue (royal -> cyan gradient)
  blue700: '#1d3da8',
  blue600: '#2453dc',
  blue500: '#2563eb',
  blue400: '#3b82f6',
  blue300: '#60a5fa',
  blue100: '#dbeafe',
  blue50:  '#eef4ff',
  cyan:    '#38bdf8',

  // Hero gradient (royal -> bright -> cyan)
  heroGradient: 'linear-gradient(155deg, #15268f 0%, #2453dc 38%, #2f7df3 70%, #4cb8ff 100%)',
  heroGradientSoft: 'linear-gradient(160deg, #2453dc 0%, #3b82f6 50%, #5cc1ff 100%)',
  resultGradient: 'linear-gradient(135deg, #1d3da8 0%, #2563eb 50%, #38bdf8 100%)',

  // Neutrals (cool slate)
  ink:      '#0b1330',
  ink2:     '#1f2a4d',
  body:     '#3b466b',
  muted:    '#6b7592',
  mutedSoft:'#9aa3bf',
  hairline: '#e6e9f2',
  fieldBg:  '#f3f5fb',
  fieldBg2: '#eef1f9',
  cardBg:   '#ffffff',
  pageBg:   '#f1f3f9',
  pageWarm: '#f6f7fb',

  // Status palette
  statusPurchased: { bg: '#fef3c7', fg: '#92400e' },   // Выкуплен
  statusWarehouse: { bg: '#e0e7ff', fg: '#3730a3' },   // На складе
  statusShipped:   { bg: '#dbeafe', fg: '#1d4ed8' },   // Отправлен
  statusCustoms:   { bg: '#fee2e2', fg: '#991b1b' },   // Таможня
  statusDelivered: { bg: '#d1fae5', fg: '#065f46' },   // Доставлен
  statusPicking:   { bg: '#fef3c7', fg: '#92400e' },   // Сборка
  statusPayment:   { bg: '#ffedd5', fg: '#9a3412' },   // Ждёт оплаты (action)
  statusPaid:      { bg: '#d1fae5', fg: '#065f46' },   // Оплачена

  // Accents
  orange: '#f97316',
  beak:   '#f59e0b',

  // Type
  font: '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',

  // Radii
  rNav: 28,
  rCard: 26,
  rInput: 18,
  rChip: 999,

  // Shadows (soft, low-contrast)
  shadowSoft:   '0 6px 18px -6px rgba(15,31,71,0.10), 0 2px 4px -2px rgba(15,31,71,0.06)',
  shadowFloat:  '0 14px 32px -12px rgba(15,31,71,0.18), 0 4px 10px -4px rgba(15,31,71,0.08)',
  shadowCard:   '0 8px 24px -10px rgba(15,31,71,0.10), 0 2px 6px -2px rgba(15,31,71,0.04)',
  shadowHero:   '0 22px 48px -16px rgba(37,99,235,0.45)',
  shadowResult: '0 24px 56px -18px rgba(37,99,235,0.55), 0 0 0 1px rgba(255,255,255,0.06) inset',
};

window.dasherTokens = dasherTokens;
