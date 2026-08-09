// Dasher mascot — line-art penguin with heart-shaped head & posable wings.
// Poses: default | wave | box | phone | lens | cheer | letter
// Hero & empty-state use only.

function Penguin({ size = 200, pose = 'default', tone = 'light' }) {
  // Wave pose uses the user-provided SVG asset.
  if (pose === 'wave') {
    const h = size * 391 / 306;
    return (
      <img
        src="assets/penguin-waving.svg"
        alt="Dasher penguin waving"
        width={size}
        height={h}
        style={{ display: 'block', userSelect: 'none', pointerEvents: 'none' }}
        draggable={false}
      />
    );
  }

  // Phone pose — penguin holding a phone, used in AI image recognition screens.
  if (pose === 'phone') {
    const h = size * 405 / 319;
    return (
      <img
        src="assets/penguin-photo.svg"
        alt="Dasher penguin with phone"
        width={size}
        height={h}
        style={{ display: 'block', userSelect: 'none', pointerEvents: 'none' }}
        draggable={false}
      />
    );
  }

  // Letter pose — penguin holding an envelope, used on recipient empty state.
  if (pose === 'letter') {
    const h = size * 472 / 488;
    return (
      <img
        src="assets/penguin-letter.svg"
        alt="Dasher penguin holding letter"
        width={size}
        height={h}
        style={{ display: 'block', userSelect: 'none', pointerEvents: 'none' }}
        draggable={false}
      />
    );
  }

  // Box pose — penguin holding a parcel, used on tracking screens.
  if (pose === 'box') {
    const h = size * 484 / 519;
    return (
      <img
        src="assets/penguin-parcel-detail.svg"
        alt="Dasher penguin with parcel"
        width={size}
        height={h}
        style={{ display: 'block', userSelect: 'none', pointerEvents: 'none' }}
        draggable={false}
      />
    );
  }

  const w = size;
  const h = size * 240 / 200;

  // Color: ink outlines on white; on dark hero use a light variant via `tone="onDark"`
  const ink    = tone === 'onDark' ? '#0b1f4a' : '#0b1330';
  const bodyFill = '#ffffff';
  const orange = '#f97316';
  const beak   = '#fcb315';
  const sw  = 3;     // main outline
  const sw2 = 2.2;   // inner lines
  const sw3 = 1.8;   // face features

  // Wing positions per pose
  // Each entry: { x, y, rx, ry, rot, raised? }
  const wings = (() => {
    switch (pose) {
      case 'wave':   return [
        { x: 36,  y: 160, rx: 13, ry: 34, rot: -15 },
        { x: 178, y: 80,  rx: 12, ry: 32, rot: 55 },  // right wing up
      ];
      case 'box':    return [
        { x: 44,  y: 168, rx: 14, ry: 36, rot: -55 },
        { x: 156, y: 168, rx: 14, ry: 36, rot: 55 },
      ];
      case 'phone':  return [
        { x: 36,  y: 160, rx: 13, ry: 34, rot: -15 },
        { x: 152, y: 150, rx: 13, ry: 30, rot: 35 },
      ];
      case 'lens':   return [
        { x: 36,  y: 160, rx: 13, ry: 34, rot: -15 },
        { x: 168, y: 130, rx: 12, ry: 28, rot: 60 },
      ];
      case 'cheer':  return [
        { x: 22,  y: 70,  rx: 12, ry: 32, rot: -45 },
        { x: 178, y: 70,  rx: 12, ry: 32, rot: 45 },
      ];
      case 'letter': return [
        { x: 56,  y: 170, rx: 13, ry: 32, rot: -45 },
        { x: 144, y: 170, rx: 13, ry: 32, rot: 45 },
      ];
      default:       return [
        { x: 32,  y: 160, rx: 14, ry: 36, rot: -12 },
        { x: 168, y: 160, rx: 14, ry: 36, rot: 12 },
      ];
    }
  })();

  const Wing = ({ x, y, rx, ry, rot }) => (
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={bodyFill} stroke={ink} strokeWidth={sw2} transform={`rotate(${rot} ${x} ${y})`} />
  );

  return (
    <svg viewBox="0 0 200 250" width={w} height={h} fill="none" style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <linearGradient id="dparcel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a"/>
          <stop offset="100%" stopColor="#f59e0b"/>
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="100" cy="240" rx="62" ry="5" fill="#0b1330" opacity="0.12"/>

      {/* Body outline — heart head into pear body */}
      <path d="
        M 100 14
        C 86 10 78 26 79 40
        C 79 48 75 52 68 54
        C 46 58 28 80 28 112
        C 28 138 34 158 40 174
        C 34 200 50 230 100 230
        C 150 230 166 200 160 174
        C 166 158 172 138 172 112
        C 172 80 154 58 132 54
        C 125 52 121 48 121 40
        C 122 26 114 10 100 14 Z
      " fill={bodyFill} stroke={ink} strokeWidth={sw} strokeLinejoin="round"/>

      {/* Face mask curve — separates dark head from belly */}
      <path d="M 38 104 C 56 130 78 140 100 140 C 122 140 144 130 162 104"
        fill="none" stroke={ink} strokeWidth={sw2} strokeLinecap="round"/>

      {/* Belly inner contour */}
      <path d="M 58 148 C 50 184 72 222 100 222 C 128 222 150 184 142 148"
        fill="none" stroke={ink} strokeWidth={sw2} strokeLinecap="round"/>

      {/* Eyes */}
      <circle cx="80" cy="94" r="5" fill={ink}/>
      <circle cx="120" cy="94" r="5" fill={ink}/>
      <circle cx="81.6" cy="92.4" r="1.5" fill="#fff"/>
      <circle cx="121.6" cy="92.4" r="1.5" fill="#fff"/>

      {/* Beak */}
      <path d="M 100 104 L 92 112 L 100 120 L 108 112 Z"
        fill={beak} stroke={ink} strokeWidth={sw3} strokeLinejoin="round"/>

      {/* Smile under beak */}
      <path d="M 92 118 Q 100 124 108 118" fill="none" stroke={ink} strokeWidth={sw3} strokeLinecap="round"/>

      {/* Cheek blush — playful but subtle */}
      <ellipse cx="64" cy="118" rx="6" ry="3" fill="#fda4af" opacity="0.55"/>
      <ellipse cx="136" cy="118" rx="6" ry="3" fill="#fda4af" opacity="0.55"/>

      {/* Feet */}
      <path d="M 74 228 C 68 240 82 244 94 240 L 94 228 Z"
        fill={orange} stroke={ink} strokeWidth={sw3} strokeLinejoin="round"/>
      <path d="M 106 228 L 106 240 C 118 244 132 240 126 228 Z"
        fill={orange} stroke={ink} strokeWidth={sw3} strokeLinejoin="round"/>

      {/* ====== POSE PROPS ====== */}

      {/* Big parcel held in front (box pose) — drawn BEFORE wings so wings sit on top */}
      {pose === 'box' && (
        <g>
          {/* main box */}
          <rect x="46" y="132" width="108" height="92" rx="8"
            fill="url(#dparcel)" stroke={ink} strokeWidth={sw}/>
          {/* tape cross */}
          <line x1="46" y1="170" x2="154" y2="170" stroke={ink} strokeWidth="2.5"/>
          <line x1="92" y1="132" x2="92" y2="224" stroke={ink} strokeWidth="2.5"/>
          <rect x="86" y="166" width="12" height="10" fill="#b45309" opacity="0.7"/>
          {/* shipping label */}
          <rect x="100" y="180" width="44" height="32" rx="3"
            fill="#fff" stroke={ink} strokeWidth="2"/>
          <line x1="106" y1="190" x2="138" y2="190" stroke={ink} strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="106" y1="196" x2="132" y2="196" stroke={ink} strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="106" y1="202" x2="136" y2="202" stroke={ink} strokeWidth="1.5" strokeLinecap="round"/>
          {/* fragile sticker */}
          <circle cx="64" cy="150" r="9" fill="#ef4444" stroke={ink} strokeWidth="1.8"/>
          <text x="64" y="153" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" fontFamily="Plus Jakarta Sans, system-ui">!</text>
        </g>
      )}

      {/* Phone held up (phone pose) */}
      {pose === 'phone' && (
        <g>
          <rect x="140" y="80" width="38" height="58" rx="6"
            fill="#fff" stroke={ink} strokeWidth={sw}/>
          <rect x="146" y="92" width="26" height="34" rx="3"
            fill="#dbeafe" stroke={ink} strokeWidth="1.5"/>
          <circle cx="159" cy="132" r="2" fill={ink}/>
          {/* sparkle */}
          <path d="M 134 82 l 2 5 l 5 2 l -5 2 l -2 5 l -2 -5 l -5 -2 l 5 -2 z"
            fill={beak} stroke={ink} strokeWidth="1.2"/>
        </g>
      )}

      {/* Magnifier (lens pose) */}
      {pose === 'lens' && (
        <g>
          <circle cx="172" cy="84" r="20" fill="#dbeafe" stroke={ink} strokeWidth={sw}/>
          <line x1="158" y1="98" x2="142" y2="118" stroke={ink} strokeWidth="5" strokeLinecap="round"/>
          {/* reflection */}
          <path d="M 165 76 a 12 12 0 0 1 8 -4" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
        </g>
      )}

      {/* Cheer pose — small confetti sparkles */}
      {pose === 'cheer' && (
        <g>
          {[[22,22],[50,12],[150,12],[178,22],[36,40],[164,40]].map(([cx, cy], i) => (
            <path key={i} d={`M ${cx} ${cy-4} l 1.4 2.6 l 2.6 1.4 l -2.6 1.4 l -1.4 2.6 l -1.4 -2.6 l -2.6 -1.4 l 2.6 -1.4 z`}
              fill={i % 2 ? '#3b82f6' : '#fbbf24'} stroke={ink} strokeWidth="1"/>
          ))}
        </g>
      )}

      {/* Envelope (letter pose) */}
      {pose === 'letter' && (
        <g>
          <rect x="60" y="140" width="80" height="56" rx="4"
            fill="#fff" stroke={ink} strokeWidth={sw}/>
          <path d="M 60 144 L 100 174 L 140 144"
            fill="none" stroke={ink} strokeWidth={sw2} strokeLinejoin="round"/>
          {/* stamp */}
          <rect x="116" y="146" width="18" height="14" fill="#3b82f6" stroke={ink} strokeWidth="1.5"/>
        </g>
      )}

      {/* Wings — always rendered on top of props so they appear to hold them */}
      {wings.map((wg, i) => <Wing key={i} {...wg}/>)}

      {/* Wave hand line on top of raised wing (wave pose only) */}
      {pose === 'wave' && (
        <g stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M 186 56 l 4 -4"/>
          <path d="M 196 70 l 5 -1"/>
          <path d="M 194 84 l 5 2"/>
        </g>
      )}
    </svg>
  );
}

// Bigger standalone parcel — for hero illustrations & empty states
function ParcelBox({ size = 200 }) {
  const ink = '#0b1330';
  return (
    <svg viewBox="0 0 240 220" width={size} height={size * 220 / 240} fill="none" style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <linearGradient id="pbTopL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7"/><stop offset="100%" stopColor="#fbbf24"/>
        </linearGradient>
        <linearGradient id="pbFrontL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fcd34d"/><stop offset="100%" stopColor="#d97706"/>
        </linearGradient>
        <linearGradient id="pbSideL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b"/><stop offset="100%" stopColor="#b45309"/>
        </linearGradient>
      </defs>

      <ellipse cx="120" cy="208" rx="90" ry="8" fill={ink} opacity="0.14"/>

      {/* Top */}
      <path d="M 40 70 L 120 30 L 200 70 L 120 110 Z"
        fill="url(#pbTopL)" stroke={ink} strokeWidth="2.5" strokeLinejoin="round"/>
      {/* Front */}
      <path d="M 40 70 L 120 110 L 120 200 L 40 160 Z"
        fill="url(#pbFrontL)" stroke={ink} strokeWidth="2.5" strokeLinejoin="round"/>
      {/* Side */}
      <path d="M 200 70 L 120 110 L 120 200 L 200 160 Z"
        fill="url(#pbSideL)" stroke={ink} strokeWidth="2.5" strokeLinejoin="round"/>

      {/* Tape vertical (across the front fold) */}
      <path d="M 80 50 L 80 130 L 120 150 L 120 70 Z" fill={ink} opacity="0.18"/>
      {/* Tape horizontal */}
      <path d="M 40 115 L 120 155 L 200 115 L 120 75 Z" fill={ink} opacity="0.12"/>

      {/* Shipping label */}
      <rect x="58" y="120" width="44" height="34" rx="3" fill="#fff" stroke={ink} strokeWidth="2"/>
      <line x1="64" y1="130" x2="96" y2="130" stroke={ink} strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="64" y1="136" x2="92" y2="136" stroke={ink} strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="64" y1="142" x2="96" y2="142" stroke={ink} strokeWidth="1.4" strokeLinecap="round"/>

      {/* Fragile sticker */}
      <circle cx="160" cy="130" r="14" fill="#ef4444" stroke={ink} strokeWidth="2"/>
      <text x="160" y="135" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff" fontFamily="Plus Jakarta Sans, system-ui">!</text>

      {/* Cyrillic 中→RU stamp on side */}
      <g transform="translate(150 80) rotate(-15)">
        <rect x="0" y="0" width="40" height="20" rx="3" fill="none" stroke={ink} strokeWidth="2" opacity="0.7"/>
        <text x="20" y="14" textAnchor="middle" fontSize="10" fontWeight="800" fill={ink} opacity="0.8" fontFamily="Plus Jakarta Sans, system-ui">CN→RU</text>
      </g>
    </svg>
  );
}

Object.assign(window, { Penguin, ParcelBox });
