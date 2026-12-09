/* Bar pemilih desain. Dibuat dari JS supaya tidak disalin ke setiap halaman. */
(function () {
  var dirs = [
    { id: 'x', name: 'Lembar', sub: 'Komersial' },
    { id: 'y', name: 'Urutan', sub: 'Sinematik' },
    { id: 'z', name: 'Katalog', sub: 'Produk' },
    { id: 'w', name: 'Rangka', sub: 'Struktural' },
    { id: 'v', name: 'Bingkai', sub: 'Neon' },
    { id: 'u', name: 'Cetak Biru', sub: 'Gambar kerja' },
    { id: 't', name: 'Arsip', sub: 'Lembar kontak' },
    { id: 'k', name: 'Kabar', sub: 'Koran' },
    { id: 'p', name: 'Peta', sub: 'Lokasi' },
    { id: 'e', name: 'Etalase', sub: 'Galeri' },
    { id: 'b', name: 'Bengkel', sub: 'Order kerja' },
    { id: 'l', name: 'Alur', sub: 'Bertahap' }
  ];

  var script = document.currentScript;
  if (!script) return;
  /* Akar situs dihitung dari lokasi skrip ini, bukan dari halaman yang dibuka.
     Dengan begitu tautan tetap benar di halaman sedalam apa pun. */
  var root = new URL('../', script.src);
  var here = new URL(location.href);
  var rel = here.pathname.slice(root.pathname.length);
  var currentDir = rel.split('/')[0];
  var designAt = function (id) {
    return new URL(id + '/', root).href;
  };

  var bar = document.createElement('div');
  bar.className = 'reviewbar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Pilih desain');

  var inner = document.createElement('div');
  inner.className = 'rb-in';

  var title = document.createElement('p');
  title.className = 'rb-title';
  title.textContent = 'Desain';
  inner.appendChild(title);

  var list = document.createElement('nav');
  list.className = 'rb-list';
  list.setAttribute('aria-label', 'Duabelas desain');

  var active = null;
  dirs.forEach(function (d) {
    var a = document.createElement('a');
    a.href = designAt(d.id);
    a.setAttribute('aria-current', d.id === currentDir ? 'true' : 'false');
    var b = document.createElement('b');
    b.textContent = d.id.toUpperCase() + ' — ' + d.name;
    a.appendChild(b);
    var s = document.createElement('span');
    s.textContent = d.sub;
    a.appendChild(s);
    list.appendChild(a);
    if (d.id === currentDir) active = d;
  });
  inner.appendChild(list);

  var home = document.createElement('a');
  home.className = 'rb-home';
  home.href = new URL('pilih/', root).href;
  home.textContent = 'Semua desain';
  inner.appendChild(home);

  var pickName = active ? active.name : 'Lembar';
  var pickId = active ? active.id.toUpperCase() : 'X';
  var msg = 'Halo DIVHENCY, saya sudah lihat duabelas desain. Kami pilih desain ' +
    pickId + ' — ' + pickName + '.';
  var pick = document.createElement('a');
  pick.className = 'rb-pick';
  pick.href = 'https://wa.me/6281311200020?text=' + encodeURIComponent(msg);
  pick.textContent = 'Pilih desain ' + pickId;
  inner.appendChild(pick);

  bar.appendChild(inner);
  document.body.appendChild(bar);
})();
