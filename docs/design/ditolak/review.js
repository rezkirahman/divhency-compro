/* Bar pemilih arah. Dibuat dari JS supaya tidak sembilan kali disalin. */
(function () {
  var dirs = [
    { id: 'a', name: 'Ruang', sub: 'Kriya interior' },
    { id: 'b', name: 'Catatan', sub: 'Catatan lapangan' },
    { id: 'c', name: 'Beton', sub: 'Workshop' }
  ];

  var script = document.currentScript;
  if (!script) return;
  var root = new URL('../', script.src);
  var here = new URL(location.href);
  var rel = here.pathname.slice(root.pathname.length);
  var parts = rel.split('/');
  var currentDir = parts[0];
  var page = parts[1] || 'index.html';

  var pageNames = {
    'index.html': 'beranda',
    'proyek.html': 'studi kasus',
    'estimasi.html': 'kalkulator'
  };

  var bar = document.createElement('div');
  bar.className = 'reviewbar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Pilih arah desain');

  var inner = document.createElement('div');
  inner.className = 'rb-in';

  var title = document.createElement('p');
  title.className = 'rb-title';
  title.textContent = 'Arah desain';
  inner.appendChild(title);

  var list = document.createElement('nav');
  list.className = 'rb-list';
  list.setAttribute('aria-label', 'Tiga arah desain');

  var active = null;
  dirs.forEach(function (d) {
    var a = document.createElement('a');
    a.href = '../' + d.id + '/' + page;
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
  home.href = '../index.html';
  home.textContent = 'Semua arah';
  inner.appendChild(home);

  var pickName = active ? active.name : 'Ruang';
  var pickId = active ? active.id.toUpperCase() : 'A';
  var pageName = pageNames[page] || 'halaman';
  var msg = 'Halo DIVHENCY, saya sudah lihat tiga arah desain. Kami pilih arah ' +
    pickId + ' — ' + pickName + ' (saat melihat ' + pageName + ').';
  var pick = document.createElement('a');
  pick.className = 'rb-pick';
  pick.href = 'https://wa.me/6281311200020?text=' + encodeURIComponent(msg);
  pick.textContent = 'Pilih arah ' + pickId;
  inner.appendChild(pick);

  bar.appendChild(inner);
  document.body.appendChild(bar);
})();
