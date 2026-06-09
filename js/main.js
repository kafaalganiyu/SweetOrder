/* ============================================================
   SweetOrder — Core (shared across all pages)
   Product catalog · Cart (localStorage) · toast · nav · reveal
   Loaded after illustrations.js, so SWEET_COLORS / Illus exist.
   ============================================================ */

/* ---- Shared product catalog ---- */
const C = SWEET_COLORS;
const PRODUCTS = [
  { id:'p1',  name:'Velvet Berry Dream',   cat:'ulang-tahun', price:285000,
    desc:'Red velvet lembut dengan krim keju ringan & selai berry segar.',
    ing:['halal','bebas-kacang'], art:{ t:'round',  c:[C.berry, C.blush] } },
  { id:'p2',  name:'Classic Vanilla Bean',  cat:'harian',     price:230000,
    desc:'Sponge vanila Madagaskar dengan buttercream lembut klasik.',
    ing:['halal','bebas-kacang'], art:{ t:'round',  c:[C.creamDeep, C.blush] } },
  { id:'p3',  name:'Choco Fudge Tower',     cat:'ulang-tahun', price:320000,
    desc:'Cokelat premium berlapis ganache pekat — untuk pecinta cokelat sejati.',
    ing:['halal'],                art:{ t:'tiered', c:[C.choco, C.caramel, C.gold] } },
  { id:'p4',  name:'Almond Wedding Tier',   cat:'pernikahan',  price:1250000,
    desc:'Kue pernikahan bertingkat dengan almond panggang & buttercream gading.',
    ing:['halal'],                art:{ t:'tiered', c:[C.cream, C.berry, C.gold] } },
  { id:'p5',  name:'Matcha Cloud Slice',    cat:'harian',      price:48000,
    desc:'Potongan matcha lembut bertekstur awan dengan krim ringan.',
    ing:['halal','vegan','bebas-laktosa'], art:{ t:'slice', c:[C.mint, C.blush] } },
  { id:'p6',  name:'Red Velvet Cupcake · Box 6', cat:'harian',  price:96000,
    desc:'Enam cupcake red velvet lembut dengan swirl cream cheese frosting.',
    ing:['halal'],                art:{ t:'cupcake', c:[C.berry, C.caramel] } },
  { id:'p7',  name:'Glaze Donut · Box 6',   cat:'harian',      price:84000,
    desc:'Enam donat empuk berglasir manis dengan taburan warna-warni.',
    ing:['halal','bebas-kacang'], art:{ t:'donut',  c:[C.gold] } },
  { id:'p8',  name:'Berry Garden Tart',     cat:'harian',      price:165000,
    desc:'Tart custard vanila dengan kebun buah berry segar di atasnya.',
    ing:['halal','bebas-gluten'], art:{ t:'tart',   c:[C.berry] } },
  { id:'p9',  name:'Ivory Rose Wedding',    cat:'pernikahan',  price:1450000,
    desc:'Tiga tingkat gading elegan dengan hiasan mawar buttercream.',
    ing:['halal'],                art:{ t:'tiered', c:[C.ivory, C.blush, C.gold] } },
  { id:'p10', name:'Lemon Sunshine',        cat:'ulang-tahun', price:265000,
    desc:'Sponge lemon segar dengan krim citrus yang cerah & menyegarkan.',
    ing:['halal','bebas-laktosa'], art:{ t:'round', c:[C.gold, C.cream] } },
  { id:'p11', name:'Pink Velvet Cupcakes · Box 6', cat:'ulang-tahun', price:102000,
    desc:'Enam cupcake pink velvet manis dengan swirl pastel.',
    ing:['halal','vegan'],        art:{ t:'cupcake', c:[C.berrySoft, C.blush] } },
  { id:'p12', name:'Caramel Drip Cake',     cat:'pernikahan',  price:540000,
    desc:'Kue karamel mewah dengan lelehan glaze emas yang menggoda.',
    ing:['halal','bebas-kacang'], art:{ t:'round',  c:[C.caramel, C.gold] } },
];

/* real cake photos (downloaded into /images) attached to each product */
const PRODUCT_IMG = {
  p1:'images/p1_redvelvet.jpg', p2:'images/p2_vanilla.jpg',  p3:'images/p3_choco.jpg',
  p4:'images/p4_wedding.jpg',   p5:'images/p5_matcha.jpg',   p6:'images/p6_cupcake.jpg',
  p7:'images/p7_donut.jpg',     p8:'images/p8_tart.jpg',     p9:'images/p9_white.jpg',
  p10:'images/p10_lemon.jpg',   p11:'images/p11_pinkcup.jpg', p12:'images/p12_caramel.jpg',
};
PRODUCTS.forEach(p => { p.img = PRODUCT_IMG[p.id]; });

/* full-bleed photo tag that covers its (position:relative) parent */
function photo(src, alt) {
  return `<img class="so-img" src="${src}" alt="${alt || ''}" loading="lazy">`;
}
/* framed photo that sits inside a coloured mat */
function photoFramed(src, alt) {
  return `<img class="so-frame" src="${src}" alt="${alt || ''}" loading="lazy">`;
}

const ING_LABELS = {
  'halal':'Halal', 'bebas-gluten':'Bebas Gluten', 'bebas-laktosa':'Bebas Laktosa',
  'vegan':'Vegan', 'bebas-kacang':'Bebas Kacang',
};
const CAT_LABELS = { 'ulang-tahun':'Ulang Tahun', 'pernikahan':'Pernikahan', 'harian':'Harian', 'custom':'Custom' };

const findProduct = (id) => PRODUCTS.find(p => p.id === id);

/* render an art recipe {t, c} -> svg string */
function renderArt(art) {
  if (!art || !Illus[art.t]) return '';
  return Illus[art.t](...(art.c || []));
}

/* ---- Money helper ---- */
const rupiah = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID');

/* ============================================================
   Cart — persisted in localStorage
   line = { key, name, price, qty, meta, art:{t,c} }
   ============================================================ */
const Cart = {
  KEY: 'sweetorder_cart',
  get() {
    try { return JSON.parse(localStorage.getItem(this.KEY)) || []; }
    catch (e) { return []; }
  },
  save(items) { localStorage.setItem(this.KEY, JSON.stringify(items)); updateBadge(); },

  add(idOrObj, qty = 1) {
    const items = this.get();
    if (typeof idOrObj === 'string') {
      const p = findProduct(idOrObj);
      if (!p) return;
      const line = items.find(i => i.key === p.id);
      if (line) line.qty += qty;
      else items.push({ key:p.id, name:p.name, price:p.price, qty, meta:CAT_LABELS[p.cat], art:p.art, img:p.img });
    } else {
      // custom / one-off line item
      const o = idOrObj;
      items.push({ key:'c' + Date.now(), name:o.name, price:o.price, qty:o.qty || qty,
                   meta:o.meta || 'Custom Desain', art:o.art });
    }
    this.save(items);
  },
  setQty(key, qty) {
    const items = this.get();
    const line = items.find(i => i.key === key);
    if (!line) return;
    line.qty = Math.max(1, qty);
    this.save(items);
  },
  remove(key) { this.save(this.get().filter(i => i.key !== key)); },
  clear() { this.save([]); },
  count() { return this.get().reduce((s, i) => s + i.qty, 0); },
  subtotal() { return this.get().reduce((s, i) => s + i.price * i.qty, 0); },
};

function updateBadge() {
  const n = Cart.count();
  document.querySelectorAll('.cart-btn .count').forEach(el => el.textContent = n);
}

/* ============================================================
   Toast
   ============================================================ */
function toast(msg) {
  let host = document.getElementById('so-toast-host');
  if (!host) {
    host = document.createElement('div');
    host.id = 'so-toast-host';
    document.body.appendChild(host);
    const style = document.createElement('style');
    style.textContent = `
      #so-toast-host{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);
        z-index:9999;display:flex;flex-direction:column;gap:10px;align-items:center;pointer-events:none}
      .so-toast{background:#3B2419;color:#FAF2E0;font-family:'Hanken Grotesk',system-ui,sans-serif;
        font-weight:600;font-size:.9rem;padding:13px 22px;border-radius:999px;
        box-shadow:0 14px 40px rgba(59,36,25,.3);display:flex;align-items:center;gap:10px;
        opacity:0;transform:translateY(16px);transition:opacity .35s cubic-bezier(.2,.7,.2,1),transform .35s cubic-bezier(.2,.7,.2,1);max-width:90vw}
      .so-toast.in{opacity:1;transform:none}
      .so-toast::before{content:"✦";color:#E0B36A}`;
    document.head.appendChild(style);
  }
  const t = document.createElement('div');
  t.className = 'so-toast';
  t.textContent = msg;
  host.appendChild(t);
  requestAnimationFrame(() => t.classList.add('in'));
  setTimeout(() => {
    t.classList.remove('in');
    setTimeout(() => t.remove(), 400);
  }, 2600);
}

/* ============================================================
   Photo styling (injected so HTML/CSS files stay untouched)
   ============================================================ */
(function injectPhotoCSS() {
  const style = document.createElement('style');
  style.textContent = `
    .so-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;z-index:0}
    .so-frame{width:100%;border-radius:16px;display:block;
      box-shadow:0 12px 34px rgba(59,36,25,.26);position:relative;z-index:2}
    .step-card__art,.product-card__art,.cat-card{position:relative;overflow:hidden}
    .feature__art,.about-story__art,.hero__art{position:relative}
    .product-card__cat{z-index:2}
    .cat-card__label{z-index:3}
    .cat-scrim{position:absolute;inset:0;z-index:1;
      background:linear-gradient(180deg,rgba(59,36,25,.05) 30%,rgba(59,36,25,.62))}
    .gallery-item{position:relative}
    .gallery-item .so-photo-box{position:relative;aspect-ratio:4/5;overflow:hidden}`;
  document.head.appendChild(style);
})();

/* ============================================================
   Nav toggle + scroll reveal + badge init
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  updateBadge();

  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(r => io.observe(r));
  }
});
