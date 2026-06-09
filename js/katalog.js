/* ============================================================
   SweetOrder — Katalog
   Renders product grid, handles category + ingredient filters.
   ============================================================ */
(function () {
  const grid = document.getElementById('grid');
  if (!grid) return;

  const state = { cat: 'all', ing: new Set() };

  // honour ?cat= from category cards on the landing page
  const params = new URLSearchParams(location.search);
  if (params.get('cat')) {
    const c = params.get('cat');
    state.cat = c;
    document.querySelectorAll('#cat-chips .chip').forEach(ch => {
      ch.classList.toggle('active', ch.dataset.cat === c);
    });
    if (![...document.querySelectorAll('#cat-chips .chip')].some(ch => ch.dataset.cat === c)) {
      // unknown cat -> reset to all
      state.cat = 'all';
      document.querySelector('#cat-chips .chip[data-cat="all"]').classList.add('active');
    }
  }

  function card(p) {
    const tags = p.ing.map(i => `<span>${ING_LABELS[i] || i}</span>`).join('');
    return `<article class="product-card reveal">
      <div class="product-card__art">
        <span class="product-card__cat">${CAT_LABELS[p.cat] || p.cat}</span>
        ${photo(p.img, p.name)}
      </div>
      <div class="product-card__body">
        <h3>${p.name}</h3>
        <p class="pdesc">${p.desc}</p>
        <div class="ptags">${tags}</div>
        <div class="product-card__foot">
          <span class="price">${rupiah(p.price)}</span>
          <button class="add-btn" data-add="${p.id}">+ Keranjang</button>
        </div>
      </div>
    </article>`;
  }

  function render() {
    const list = PRODUCTS.filter(p => {
      if (state.cat !== 'all' && p.cat !== state.cat) return false;
      for (const ing of state.ing) if (!p.ing.includes(ing)) return false;
      return true;
    });

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">
        <p style="font-family:'Fraunces',serif;font-size:1.4rem;margin-bottom:6px">Belum ada kue yang cocok</p>
        <p>Coba kurangi filter bahan untuk melihat lebih banyak pilihan.</p></div>`;
      return;
    }
    grid.innerHTML = list.map(card).join('');

    // reveal-in immediately (observer already ran on initial DOM)
    requestAnimationFrame(() => grid.querySelectorAll('.reveal').forEach(el => el.classList.add('in')));

    grid.querySelectorAll('[data-add]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = findProduct(btn.dataset.add);
        Cart.add(p.id, 1);
        toast(`${p.name} ditambahkan ke keranjang`);
      });
    });
  }

  // category chips (single-select)
  document.querySelectorAll('#cat-chips .chip').forEach(ch => {
    ch.addEventListener('click', () => {
      document.querySelectorAll('#cat-chips .chip').forEach(x => x.classList.remove('active'));
      ch.classList.add('active');
      state.cat = ch.dataset.cat;
      render();
    });
  });

  // ingredient chips (multi-select toggle)
  document.querySelectorAll('#ing-chips .chip').forEach(ch => {
    ch.addEventListener('click', () => {
      const ing = ch.dataset.ing;
      if (state.ing.has(ing)) { state.ing.delete(ing); ch.classList.remove('active'); }
      else { state.ing.add(ing); ch.classList.add('active'); }
      render();
    });
  });

  render();
})();
