/* ============================================================
   SweetOrder — Order flow
   5-step stepper · cart summary · schedule · method · checkout
   ============================================================ */
(function () {
  const stepper = document.getElementById('stepper');
  if (!stepper) return;

  const panels = document.querySelectorAll('.step-panel');
  const items  = document.querySelectorAll('.stepper__item');
  const TOTAL_STEPS = panels.length;

  const state = { step: 1, method: 'pickup', ship: 0, pay: 'transfer' };

  /* ---------- elements ---------- */
  const cartList   = document.getElementById('cart-list');
  const sumLines   = document.getElementById('sum-lines');
  const sumSub     = document.getElementById('sum-subtotal');
  const sumShip    = document.getElementById('sum-ship');
  const sumTotal   = document.getElementById('sum-total');
  const sumMeta    = document.getElementById('sum-meta');
  const summaryCard = document.getElementById('summary-card');
  const dateInput  = document.getElementById('date');
  const slotSel    = document.getElementById('slot');

  /* ---------- date: minimum H+2 ---------- */
  const min = new Date(); min.setDate(min.getDate() + 2);
  const iso = min.toISOString().split('T')[0];
  dateInput.min = iso; dateInput.value = iso;

  /* ---------- step navigation ---------- */
  function goStep(n) {
    state.step = n;
    panels.forEach(p => p.classList.toggle('active', +p.dataset.panel === n));
    items.forEach(it => {
      const s = +it.dataset.s;
      it.classList.toggle('active', s === n);
      it.classList.toggle('done', s < n);
    });
    summaryCard.style.display = (n === TOTAL_STEPS) ? 'none' : '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function validate(step) {
    if (step === 1 && !Cart.get().length) { toast('Keranjang masih kosong'); return false; }
    if (step === 2 && !dateInput.value)   { toast('Pilih tanggal pengambilan'); return false; }
    if (step === 3 && state.method === 'delivery') {
      if (!document.getElementById('addr').value.trim()) { toast('Lengkapi alamat pengiriman'); return false; }
    }
    return true;
  }

  document.querySelectorAll('[data-next]').forEach(b =>
    b.addEventListener('click', () => { if (validate(state.step)) goStep(state.step + 1); }));
  document.querySelectorAll('[data-prev]').forEach(b =>
    b.addEventListener('click', () => goStep(state.step - 1)));

  /* ---------- cart list (step 1) ---------- */
  function renderCart() {
    const lines = Cart.get();
    if (!lines.length) {
      cartList.innerHTML = `<div class="empty-state" style="padding:30px 0">
        <p style="font-family:'Fraunces',serif;font-size:1.3rem;margin-bottom:6px">Keranjang masih kosong</p>
        <p>Tambahkan kue dari katalog untuk mulai memesan.</p></div>`;
    } else {
      cartList.innerHTML = lines.map(l => `
        <div class="order-item" data-key="${l.key}">
          <div class="order-item__art" style="position:relative">${l.img ? photo(l.img, l.name) : renderArt(l.art)}</div>
          <div class="order-item__info">
            <h4>${l.name}</h4>
            ${l.meta ? `<small>${l.meta}</small><br>` : ''}
            <small>${rupiah(l.price)} / item</small>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
            <div class="qty" style="padding:5px 12px">
              <button data-dec="${l.key}">−</button><span>${l.qty}</span><button data-inc="${l.key}">+</button>
            </div>
            <button data-rm="${l.key}" style="font-size:.78rem;color:var(--berry);font-weight:600">Hapus</button>
          </div>
        </div>`).join('');

      cartList.querySelectorAll('[data-inc]').forEach(b => b.onclick = () => {
        const l = Cart.get().find(x => x.key === b.dataset.inc); Cart.setQty(l.key, l.qty + 1); refresh();
      });
      cartList.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => {
        const l = Cart.get().find(x => x.key === b.dataset.dec); Cart.setQty(l.key, l.qty - 1); refresh();
      });
      cartList.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => {
        Cart.remove(b.dataset.rm); refresh();
      });
    }
  }

  /* ---------- summary ---------- */
  function renderSummary() {
    const lines = Cart.get();
    sumLines.innerHTML = lines.map(l =>
      `<div class="row"><span>${l.name} × ${l.qty}</span><span>${rupiah(l.price * l.qty)}</span></div>`).join('');
    const sub = Cart.subtotal();
    sumSub.textContent   = rupiah(sub);
    sumShip.textContent  = state.method === 'delivery' ? rupiah(state.ship) : 'Gratis';
    sumTotal.textContent = rupiah(sub + (state.method === 'delivery' ? state.ship : 0));

    const parts = [];
    if (dateInput.value) {
      const d = new Date(dateInput.value);
      parts.push(d.toLocaleDateString('id-ID', { weekday:'long', day:'numeric', month:'long' }) + ' · ' + slotSel.value);
    }
    parts.push(state.method === 'delivery' ? 'Diantar ke alamat' : 'Ambil di toko');
    sumMeta.textContent = parts.join(' · ');
  }

  function refresh() { renderCart(); renderSummary(); }

  /* ---------- method (step 3) ---------- */
  const addrFields = document.getElementById('addr-fields');
  document.querySelectorAll('#method-cards .radio-card').forEach(c => {
    c.addEventListener('click', () => {
      document.querySelectorAll('#method-cards .radio-card').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      state.method = c.dataset.m;
      addrFields.style.display = state.method === 'delivery' ? 'block' : 'none';
      if (state.method === 'delivery') state.ship = parseInt(document.getElementById('zone').value, 10);
      renderSummary();
    });
  });
  document.getElementById('zone').addEventListener('change', (e) => {
    state.ship = parseInt(e.target.value, 10); renderSummary();
  });

  /* ---------- schedule listeners ---------- */
  dateInput.addEventListener('change', renderSummary);
  slotSel.addEventListener('change', renderSummary);

  /* ---------- payment (step 4) ---------- */
  document.querySelectorAll('#pay-cards .radio-card').forEach(c => {
    c.addEventListener('click', () => {
      document.querySelectorAll('#pay-cards .radio-card').forEach(x => x.classList.remove('active'));
      c.classList.add('active'); state.pay = c.dataset.p;
    });
  });

  /* ---------- place order (step 4 -> 5) ---------- */
  document.getElementById('place-order').addEventListener('click', () => {
    const name  = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    if (!name || !phone || !email) { toast('Lengkapi data penerima'); return; }

    const sub   = Cart.subtotal();
    const ship  = state.method === 'delivery' ? state.ship : 0;
    const total = sub + ship;
    const code  = 'SO-' + String(Math.floor(100000 + Math.random() * 900000));
    const d = new Date(dateInput.value);
    const dateStr = d.toLocaleDateString('id-ID', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
    const payLabel = { transfer:'Transfer Bank', ewallet:'E-Wallet', qris:'QRIS', cod:'Bayar di Toko' }[state.pay];

    document.getElementById('order-code').textContent = code;
    document.getElementById('confirm-detail').innerHTML = `
      <div class="row"><span>Penerima</span><span>${name}</span></div>
      <div class="row"><span>Jadwal</span><span>${dateStr}</span></div>
      <div class="row"><span>Waktu</span><span>${slotSel.value}</span></div>
      <div class="row"><span>Metode</span><span>${state.method === 'delivery' ? 'Diantar' : 'Ambil di toko'}</span></div>
      <div class="row"><span>Pembayaran</span><span>${payLabel}</span></div>
      <div class="total" style="font-size:1.1rem"><span>Total</span><span>${rupiah(total)}</span></div>`;

    Cart.clear();
    goStep(5);
    toast('Pesanan berhasil dibuat 🎂');
  });

  /* ---------- init ---------- */
  refresh();
  goStep(1);
})();
