/* ============================================================
   SweetOrder — Illustrations
   Self-contained SVG cake artwork (no external images needed).
   Every function returns an SVG string scaled to its container.
   Palette mirrors the CSS design system.
   ============================================================ */

const SWEET_COLORS = {
  cream:     '#FAF2E0',
  creamDeep: '#F4E8CE',
  ivory:     '#FFFBF1',
  berry:     '#9B2D4E',
  berryDeep: '#7C2240',
  berrySoft: '#C25A78',
  blush:     '#F3CDD4',
  blushSoft: '#FBE7EA',
  cocoa:     '#3B2419',
  choco:     '#5A3A28',
  caramel:   '#CC8A4E',
  gold:      '#E0B36A',
  mint:      '#BBD4C2',
};

/* unique id generator so multiple SVGs on one page never clash gradients */
let _uid = 0;
const _id = () => 'so' + (++_uid);

/* small colour helper — darken a hex by a factor (0–1) */
function _shade(hex, amt) {
  const n = parseInt(hex.replace('#', ''), 16);
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  r = clamp(r * (1 - amt)); g = clamp(g * (1 - amt)); b = clamp(b * (1 - amt));
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

const Illus = {

  /* ---- Tiered / wedding cake ---- */
  tiered(top, bottom, accent) {
    top = top || SWEET_COLORS.blush;
    bottom = bottom || SWEET_COLORS.cream;
    accent = accent || SWEET_COLORS.gold;
    const g = _id();
    const dT = _shade(top, .12), dB = _shade(bottom, .1);
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kue bertingkat">
      <defs>
        <linearGradient id="${g}t" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${dT}"/></linearGradient>
        <linearGradient id="${g}b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${bottom}"/><stop offset="1" stop-color="${dB}"/></linearGradient>
      </defs>
      <ellipse cx="100" cy="178" rx="74" ry="11" fill="rgba(59,36,25,.12)"/>
      <!-- plate -->
      <ellipse cx="100" cy="171" rx="70" ry="13" fill="${SWEET_COLORS.ivory}"/>
      <ellipse cx="100" cy="168" rx="70" ry="13" fill="#fff"/>
      <!-- bottom tier -->
      <rect x="44" y="118" width="112" height="46" rx="10" fill="url(#${g}b)"/>
      <ellipse cx="100" cy="118" rx="56" ry="12" fill="${bottom}"/>
      <path d="M44 130 q14 10 28 0 t28 0 t28 0 t28 0" fill="none" stroke="${dB}" stroke-width="3" stroke-linecap="round" opacity=".5"/>
      <!-- middle tier -->
      <rect x="60" y="80" width="80" height="42" rx="9" fill="url(#${g}t)"/>
      <ellipse cx="100" cy="80" rx="40" ry="10" fill="${top}"/>
      <path d="M60 88 q8 12 0 18 M82 86 q8 14 0 20 M118 86 q-8 14 0 20 M140 88 q-8 12 0 18" fill="none" stroke="${dT}" stroke-width="3" stroke-linecap="round" opacity=".45"/>
      <!-- top tier -->
      <rect x="76" y="50" width="48" height="34" rx="8" fill="url(#${g}t)"/>
      <ellipse cx="100" cy="50" rx="24" ry="7" fill="${top}"/>
      <!-- accent bands -->
      <rect x="44" y="156" width="112" height="6" rx="3" fill="${accent}"/>
      <rect x="60" y="115" width="80" height="5" rx="2.5" fill="${accent}"/>
      <!-- topper / cherry -->
      <line x1="100" y1="30" x2="100" y2="50" stroke="${SWEET_COLORS.choco}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="100" cy="26" r="9" fill="${SWEET_COLORS.berry}"/>
      <circle cx="96" cy="23" r="2.6" fill="#fff" opacity=".6"/>
      <!-- dots -->
      <g fill="${accent}"><circle cx="88" cy="100" r="2.4"/><circle cx="112" cy="100" r="2.4"/><circle cx="100" cy="68" r="2.2"/></g>
    </svg>`;
  },

  /* ---- Round layer cake ---- */
  round(frost, accent) {
    frost = frost || SWEET_COLORS.berry;
    accent = accent || SWEET_COLORS.blush;
    const g = _id();
    const dF = _shade(frost, .14);
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kue bulat">
      <defs><linearGradient id="${g}f" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${frost}"/><stop offset="1" stop-color="${dF}"/></linearGradient></defs>
      <ellipse cx="100" cy="180" rx="72" ry="11" fill="rgba(59,36,25,.12)"/>
      <ellipse cx="100" cy="172" rx="68" ry="13" fill="${SWEET_COLORS.ivory}"/>
      <ellipse cx="100" cy="169" rx="68" ry="12" fill="#fff"/>
      <!-- body -->
      <rect x="46" y="92" width="108" height="72" rx="8" fill="url(#${g}f)"/>
      <ellipse cx="100" cy="164" rx="54" ry="10" fill="${dF}"/>
      <!-- frosting drips on top edge -->
      <path d="M46 96 v8 q8 14 16 0 q8 16 16 0 q8 16 16 0 q8 16 16 0 q8 16 16 0 q8 14 16 0 v-8 z" fill="${accent}"/>
      <ellipse cx="100" cy="92" rx="54" ry="12" fill="${_shade(accent, .04)}"/>
      <ellipse cx="100" cy="90" rx="54" ry="11" fill="${accent}"/>
      <!-- cream swirls on top -->
      <g fill="#fff" opacity=".92">
        <circle cx="74" cy="88" r="7"/><circle cx="100" cy="85" r="7"/><circle cx="126" cy="88" r="7"/>
      </g>
      <!-- berries -->
      <g fill="${frost}"><circle cx="74" cy="82" r="5"/><circle cx="100" cy="79" r="5"/><circle cx="126" cy="82" r="5"/></g>
      <g fill="${SWEET_COLORS.mint}"><path d="M74 76 l4 -5 -6 1z"/><path d="M100 73 l4 -5 -6 1z"/><path d="M126 76 l4 -5 -6 1z"/></g>
      <!-- side highlight -->
      <rect x="54" y="104" width="6" height="48" rx="3" fill="#fff" opacity=".18"/>
    </svg>`;
  },

  /* ---- Cake slice ---- */
  slice(sponge, cream) {
    sponge = sponge || SWEET_COLORS.berry;
    cream = cream || SWEET_COLORS.blush;
    const dS = _shade(sponge, .18);
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Potongan kue">
      <ellipse cx="100" cy="170" rx="74" ry="12" fill="rgba(59,36,25,.12)"/>
      <ellipse cx="100" cy="162" rx="70" ry="14" fill="#fff"/>
      <ellipse cx="100" cy="159" rx="70" ry="13" fill="${SWEET_COLORS.ivory}"/>
      <!-- slice body (triangle, point to the right) -->
      <path d="M48 64 L150 96 L48 150 Z" fill="${sponge}"/>
      <!-- top frosting layer -->
      <path d="M48 64 L150 96 L48 88 Z" fill="${cream}"/>
      <!-- cream stripes -->
      <path d="M48 96 L138 110 L48 106 Z" fill="${cream}" opacity=".95"/>
      <path d="M48 122 L120 128 L48 132 Z" fill="${cream}" opacity=".95"/>
      <!-- front face shading -->
      <path d="M48 64 L48 150 L40 146 L40 70 Z" fill="${dS}"/>
      <!-- berry on top -->
      <circle cx="70" cy="74" r="8" fill="${SWEET_COLORS.berry}"/>
      <circle cx="66" cy="71" r="2.4" fill="#fff" opacity=".6"/>
      <path d="M70 66 l4 -6 -7 1z" fill="${SWEET_COLORS.mint}"/>
      <!-- crumbs -->
      <g fill="${dS}"><circle cx="120" cy="150" r="2.4"/><circle cx="132" cy="156" r="1.8"/></g>
    </svg>`;
  },

  /* ---- Cupcake ---- */
  cupcake(frost, wrapper) {
    frost = frost || SWEET_COLORS.berry;
    wrapper = wrapper || SWEET_COLORS.caramel;
    const g = _id();
    const dW = _shade(wrapper, .15), dF = _shade(frost, .12);
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cupcake">
      <defs><linearGradient id="${g}f" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${_shade(frost, -.08) || frost}"/><stop offset="1" stop-color="${dF}"/></linearGradient></defs>
      <ellipse cx="100" cy="180" rx="56" ry="9" fill="rgba(59,36,25,.12)"/>
      <!-- wrapper -->
      <path d="M62 116 L138 116 L128 174 Q100 180 72 174 Z" fill="${wrapper}"/>
      <g stroke="${dW}" stroke-width="3" opacity=".6">
        <line x1="78" y1="118" x2="82" y2="172"/><line x1="92" y1="118" x2="93" y2="174"/>
        <line x1="108" y1="118" x2="107" y2="174"/><line x1="122" y1="118" x2="118" y2="172"/>
      </g>
      <ellipse cx="100" cy="116" rx="38" ry="7" fill="${dW}"/>
      <!-- frosting swirl -->
      <path d="M64 116 Q60 96 80 92 Q72 76 96 76 Q92 60 112 64 Q120 50 132 62 Q150 64 142 84 Q156 92 140 104 Q150 116 130 118 Z"
            fill="url(#${g}f)"/>
      <ellipse cx="92" cy="92" rx="10" ry="7" fill="#fff" opacity=".18"/>
      <!-- cherry -->
      <circle cx="112" cy="54" r="9" fill="${SWEET_COLORS.berry}"/>
      <circle cx="108" cy="51" r="2.6" fill="#fff" opacity=".6"/>
      <path d="M112 46 q6 -10 14 -8" fill="none" stroke="${SWEET_COLORS.choco}" stroke-width="2.4" stroke-linecap="round"/>
      <!-- sprinkles -->
      <g stroke-width="3" stroke-linecap="round">
        <line x1="86" y1="104" x2="90" y2="100" stroke="${SWEET_COLORS.gold}"/>
        <line x1="118" y1="100" x2="122" y2="104" stroke="${SWEET_COLORS.ivory}"/>
        <line x1="104" y1="108" x2="104" y2="112" stroke="${SWEET_COLORS.mint}"/>
      </g>
    </svg>`;
  },

  /* ---- Fruit tart ---- */
  tart(accent) {
    accent = accent || SWEET_COLORS.berry;
    const g = _id();
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tart buah">
      <defs><radialGradient id="${g}c" cx="50%" cy="40%" r="70%">
        <stop offset="0" stop-color="${SWEET_COLORS.gold}"/><stop offset="1" stop-color="${SWEET_COLORS.caramel}"/></radialGradient></defs>
      <ellipse cx="100" cy="160" rx="74" ry="13" fill="rgba(59,36,25,.12)"/>
      <ellipse cx="100" cy="150" rx="72" ry="16" fill="#fff"/>
      <!-- crust -->
      <ellipse cx="100" cy="118" rx="66" ry="34" fill="url(#${g}c)"/>
      <ellipse cx="100" cy="112" rx="66" ry="30" fill="${SWEET_COLORS.gold}"/>
      <!-- crust ridges -->
      <g fill="${_shade(SWEET_COLORS.caramel, .12)}">
        <circle cx="42" cy="116" r="4"/><circle cx="58" cy="128" r="4"/><circle cx="84" cy="134" r="4"/>
        <circle cx="116" cy="134" r="4"/><circle cx="142" cy="128" r="4"/><circle cx="158" cy="116" r="4"/>
      </g>
      <!-- custard -->
      <ellipse cx="100" cy="108" rx="54" ry="22" fill="${SWEET_COLORS.cream}"/>
      <!-- fruit -->
      <g fill="${accent}">
        <circle cx="78" cy="104" r="9"/><circle cx="100" cy="98" r="9"/><circle cx="122" cy="104" r="9"/>
        <circle cx="89" cy="116" r="8"/><circle cx="111" cy="116" r="8"/>
      </g>
      <g fill="${SWEET_COLORS.gold}"><circle cx="100" cy="112" r="6"/></g>
      <g fill="#fff" opacity=".5"><circle cx="75" cy="101" r="2.4"/><circle cx="97" cy="95" r="2.4"/><circle cx="119" cy="101" r="2.4"/></g>
      <!-- mint leaf -->
      <path d="M100 90 q10 -8 16 -2 q-6 8 -16 2z" fill="${SWEET_COLORS.mint}"/>
    </svg>`;
  },

  /* ---- Donut ---- */
  donut(glaze) {
    glaze = glaze || SWEET_COLORS.gold;
    const g = _id();
    const dG = _shade(glaze, .14);
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Donat">
      <defs><radialGradient id="${g}d" cx="50%" cy="40%" r="65%">
        <stop offset="0" stop-color="${SWEET_COLORS.caramel}"/><stop offset="1" stop-color="${SWEET_COLORS.choco}"/></radialGradient></defs>
      <ellipse cx="100" cy="168" rx="66" ry="11" fill="rgba(59,36,25,.12)"/>
      <!-- dough ring -->
      <circle cx="100" cy="108" r="62" fill="url(#${g}d)"/>
      <!-- glaze -->
      <path d="M100 46 a62 62 0 0 1 0 124 a62 62 0 0 1 0 -124 z" fill="none"/>
      <circle cx="100" cy="108" r="62" fill="${glaze}"/>
      <!-- glaze drips -->
      <g fill="${glaze}">
        <circle cx="58" cy="150" r="9"/><circle cx="100" cy="166" r="9"/><circle cx="142" cy="150" r="9"/>
        <circle cx="40" cy="118" r="8"/><circle cx="160" cy="118" r="8"/>
      </g>
      <circle cx="100" cy="108" r="62" fill="none" stroke="${dG}" stroke-width="0"/>
      <!-- hole -->
      <circle cx="100" cy="108" r="22" fill="url(#${g}d)"/>
      <circle cx="100" cy="108" r="22" fill="${SWEET_COLORS.choco}" opacity=".25"/>
      <!-- highlight -->
      <path d="M66 86 q14 -16 40 -14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/>
      <!-- sprinkles -->
      <g stroke-width="4" stroke-linecap="round">
        <line x1="70" y1="74" x2="76" y2="80" stroke="${SWEET_COLORS.berry}"/>
        <line x1="120" y1="76" x2="126" y2="70" stroke="${SWEET_COLORS.mint}"/>
        <line x1="148" y1="104" x2="142" y2="108" stroke="${SWEET_COLORS.ivory}"/>
        <line x1="62" y1="120" x2="56" y2="124" stroke="${SWEET_COLORS.berrySoft}"/>
        <line x1="118" y1="138" x2="124" y2="144" stroke="${SWEET_COLORS.ivory}"/>
        <line x1="86" y1="56" x2="90" y2="62" stroke="${SWEET_COLORS.berry}"/>
      </g>
    </svg>`;
  },
};

/* ---- Category card background (fills .cat-card, slices to cover) ---- */
function catBg(c1, c2) {
  c1 = c1 || SWEET_COLORS.berry;
  c2 = c2 || SWEET_COLORS.berryDeep;
  const g = _id();
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="${g}bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <rect width="400" height="500" fill="url(#${g}bg)"/>
    <g opacity=".10" fill="#fff">
      <circle cx="60" cy="70" r="40"/><circle cx="330" cy="120" r="26"/>
      <circle cx="300" cy="380" r="60"/><circle cx="90" cy="430" r="34"/>
    </g>
    <g opacity=".14" fill="#fff" transform="translate(0 18)">
      <!-- soft cake silhouette bottom -->
      <rect x="120" y="300" width="160" height="120" rx="16"/>
      <ellipse cx="200" cy="300" rx="80" ry="20"/>
      <rect x="150" y="250" width="100" height="60" rx="12"/>
      <ellipse cx="200" cy="250" rx="50" ry="14"/>
      <circle cx="200" cy="226" r="12"/>
    </g>
    <!-- bottom scrim for text legibility -->
    <rect x="0" y="320" width="400" height="180" fill="rgba(59,36,25,.28)"/>
  </svg>`;
}
