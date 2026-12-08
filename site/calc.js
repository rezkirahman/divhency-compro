/* Kalkulator estimasi — dipakai ketiga arah.
   Markup yang dibutuhkan:
   #k-jenis (select) #k-luas (range) #k-luas-num (output/input number)
   #k-tier (select) #k-kota (select) #k-hari (range) #k-hari-num [data-row="hari"]
   #k-range #k-rincian #k-wa
*/
(function () {
  var RATES = { booth: 1800000, panggung: 2000000, interior: 2400000 };
  var LABEL = { booth: 'Booth', panggung: 'Panggung & backdrop', interior: 'Interior' };
  var TIERS = { standard: { f: 1, n: 'Standard' }, premium: { f: 1.35, n: 'Premium' }, custom: { f: 1.7, n: 'Custom' } };
  var CITIES = { jakarta: { f: 1, n: 'Jakarta' }, bandung: { f: 1.08, n: 'Bandung' }, surabaya: { f: 1.12, n: 'Surabaya' }, luar: { f: 1.2, n: 'Luar Jawa' } };
  var ROUND = 500000;
  var MIN = 15000000;

  function rp(n) {
    return 'Rp ' + Math.round(n).toLocaleString('id-ID');
  }
  function pair(low, high) {
    var miliar = high >= 1000000000;
    var one = function (n) {
      var v = miliar ? n / 1000000000 : n / 1000000;
      return v.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    };
    return 'Rp ' + one(low) + ' – ' + one(high) + (miliar ? ' miliar' : ' jt');
  }
  function roundTo(n) {
    return Math.round(n / ROUND) * ROUND;
  }

  function init() {
    var $ = function (id) { return document.getElementById(id); };
    var jenis = $('k-jenis'); if (!jenis) return;
    var luas = $('k-luas'), luasNum = $('k-luas-num');
    var tier = $('k-tier'), kota = $('k-kota');
    var hari = $('k-hari'), hariNum = $('k-hari-num');
    var outRange = $('k-range'), outDetail = $('k-rincian'), wa = $('k-wa');
    var hariRow = document.querySelector('[data-row="hari"]');

    function state() {
      return {
        jenis: jenis.value,
        luas: Math.max(6, Math.min(200, Number(luas.value) || 36)),
        tier: tier.value,
        kota: kota.value,
        hari: Math.max(1, Math.min(7, Number(hari ? hari.value : 1) || 1))
      };
    }

    function compute(s) {
      var base = RATES[s.jenis], t = TIERS[s.tier], c = CITIES[s.kota];
      var dayF = (s.jenis === 'interior') ? 1 : (1 + 0.05 * (s.hari - 1));
      var subtotal = base * s.luas * t.f * c.f * dayF;
      var low = roundTo(subtotal * 0.85), high = roundTo(subtotal * 1.15);
      if (low < MIN) low = MIN;
      if (high < low) high = low;
      return { base: base, t: t, c: c, dayF: dayF, subtotal: subtotal, low: low, high: high };
    }

    function render() {
      var s = state(), r = compute(s);
      if (luasNum) luasNum.textContent = s.luas;
      if (hariNum) hariNum.textContent = s.hari;
      if (hariRow) hariRow.hidden = (s.jenis === 'interior');

      outRange.textContent = pair(r.low, r.high);
      outDetail.innerHTML =
        row('Tarif dasar', rp(r.base) + '/m²') +
        row('Luas', s.luas + ' m²') +
        row('Finishing ' + r.t.n, '× ' + r.t.f.toLocaleString('id-ID')) +
        row('Kota ' + r.c.n, '× ' + r.c.f.toLocaleString('id-ID')) +
        (s.jenis === 'interior' ? '' : row('Durasi ' + s.hari + ' hari', '× ' + r.dayF.toLocaleString('id-ID', { maximumFractionDigits: 2 }))) +
        row('Subtotal', rp(r.subtotal), 'strong');

      var msg = 'Halo DIVHENCY, saya ingin konsultasi ' + LABEL[s.jenis] + ' ' + s.luas + ' m²' +
        ', finishing ' + r.t.n + ', ' + r.c.n +
        (s.jenis === 'interior' ? '' : ', ' + s.hari + ' hari') +
        '. Estimasi dari kalkulator: ' + pair(r.low, r.high) + '.';
      wa.href = 'https://wa.me/6281311200020?text=' + encodeURIComponent(msg);
    }

    function row(k, v, cls) {
      return '<div class="calc-row' + (cls ? ' ' + cls : '') + '"><span>' + k + '</span><span class="num">' + v + '</span></div>';
    }

    [jenis, tier, kota].forEach(function (el) { el.addEventListener('change', render); });
    luas.addEventListener('input', function () { luas.setAttribute('value', luas.value); render(); });
    if (hari) hari.addEventListener('input', function () { hari.setAttribute('value', hari.value); render(); });

    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
