/* ============================================================
   SweetOrder — Custom designer
   Live cake preview + automatic price estimate.
   ============================================================ */
(function () {
  const sizeSel  = document.getElementById('size');
  const layerSel = document.getElementById('layers');
  if (!sizeSel) return;

  const DECO_BASE = 35000; // dekorasi & tulisan
  const state = { color: '#F3CDD4' };

  const sSize  = document.getElementById('s-size');
  const sLayer = document.getElementById('s-layer');
  const sTotal = document.getElementById('s-total');
  const previewCake = document.getElementById('preview-cake');

  function drawPreview() {
    const layers = parseInt(layerSel.value, 10);
    // more tiers -> tiered cake, otherwise a round cake, tinted by chosen colour
    if (layers > 0) {
      previewCake.innerHTML = Illus.tiered(state.color, SWEET_COLORS.cream, SWEET_COLORS.gold);
    } else {
      previewCake.innerHTML = Illus.round(state.color, SWEET_COLORS.blush);
    }
  }

  function recalc() {
    const size  = parseInt(sizeSel.value, 10);
    const layer = parseInt(layerSel.value, 10);
    const total = size + layer + DECO_BASE;
    sSize.textContent  = rupiah(size);
    sLayer.textContent = rupiah(layer);
    sTotal.textContent = rupiah(total);
    return total;
  }

  // colour swatches
  document.querySelectorAll('#swatches .swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('#swatches .swatch').forEach(x => x.classList.remove('active'));
      sw.classList.add('active');
      state.color = sw.dataset.c;
      drawPreview();
    });
  });

  sizeSel.addEventListener('change', recalc);
  layerSel.addEventListener('change', () => { recalc(); drawPreview(); });

  // file upload label feedback
  const ref = document.getElementById('ref');
  const uploadText = document.getElementById('upload-text');
  if (ref) {
    ref.addEventListener('change', () => {
      uploadText.textContent = ref.files.length
        ? `✓ ${ref.files[0].name}`
        : 'Klik untuk mengunggah gambar referensi · JPG / PNG';
    });
  }

  // add custom cake to order
  document.getElementById('add-custom').addEventListener('click', () => {
    const total = recalc();
    const theme  = document.getElementById('theme').value.trim();
    const flavor = document.getElementById('flavor').value;
    const text   = document.getElementById('text').value.trim();
    const sizeLabel = sizeSel.options[sizeSel.selectedIndex].dataset.l || 'Custom';
    const layers = parseInt(layerSel.value, 10) > 0
      ? (layerSel.options[layerSel.selectedIndex].textContent.split(' ')[0] + ' tingkat')
      : '1 tingkat';

    const metaParts = [flavor, sizeLabel.split(' (')[0], layers];
    if (theme) metaParts.unshift(theme);

    Cart.add({
      name: 'Custom — ' + (theme || flavor),
      price: total,
      qty: 1,
      meta: metaParts.join(' · ') + (text ? ` · “${text}”` : ''),
      art: parseInt(layerSel.value, 10) > 0
        ? { t:'tiered', c:[state.color, SWEET_COLORS.cream, SWEET_COLORS.gold] }
        : { t:'round',  c:[state.color, SWEET_COLORS.blush] },
    });
    toast('Desain custom ditambahkan ke pesanan');
  });

  // initial paint
  drawPreview();
  recalc();
})();
