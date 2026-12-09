// Uji apakah animasi berbasis scroll benar-benar jalan.
// Membuka peramban headless lewat DevTools Protocol, menggulir halaman, lalu
// membaca nilai opacity/translate sebelum dan sesudah elemen masuk layar.
//
// Pakai: node scripts/motion-check.mjs [url-dasar]
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const BASE = process.argv[2] || 'http://localhost:4321';
const PORT = 9338;

const CANDIDATES = [
  process.env.BROWSER_EXE,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe',
].filter(Boolean);

const { existsSync } = await import('node:fs');
const exe = CANDIDATES.find((p) => existsSync(p));
if (!exe) {
  console.error('Peramban tidak ditemukan. Set BROWSER_EXE.');
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), 'motion-check-'));

const browser = spawn(
  exe,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1400,900',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    ...(process.env.REDUCED ? ['--force-prefers-reduced-motion'] : []),
    'about:blank',
  ],
  { stdio: 'ignore' }
);

async function version() {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (r.ok) return r.json();
    } catch {}
    await sleep(250);
  }
  throw new Error('DevTools tidak siap');
}

async function newTab(url) {
  const r = await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, {
    method: 'PUT',
  });
  return r.json();
}

async function session(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res, { once: true });
    ws.addEventListener('error', rej, { once: true });
  });
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((res) => {
      const n = ++id;
      pending.set(n, res);
      ws.send(JSON.stringify({ id: n, method, params }));
    });
  return { send, close: () => ws.close() };
}

const CASES = [
  {
    name: 'X halaman depan',
    path: '/x/',
    probe: ['.sec-head', '.caps-list li:nth-child(2)', '.card:nth-child(1)', '.calc', '.faq details'],
  },
  {
    name: 'X studi kasus',
    path: '/x/proyek/',
    probe: ['.page-head', '.case-facts', '.plate', '.two-col > *'],
  },
  {
    name: 'U cetak biru',
    path: '/u/',
    probe: ['.spec-table tbody tr:nth-child(2)', '.plate', '.calc-form', '.faq details'],
  },
  {
    name: 'L alur',
    path: '/l/',
    probe: ['.rail figure', '.stack .card', '.fact', '.tbl-wrap'],
  },
  {
    name: 'P peta',
    path: '/p/',
    probe: ['.place:nth-child(2)', '.legend-item:nth-child(3)', '.panel', '.qa details'],
  },
  {
    name: 'E etalase',
    path: '/e/',
    probe: ['.index-row', '.list li:nth-child(2)', '.fact', '.calc'],
  },
  {
    name: 'B bengkel',
    path: '/b/',
    probe: ['.job:nth-child(2)', '.listbox', '.photo', '.calc'],
  },
  {
    name: 'K kabar',
    path: '/k/',
    probe: ['.photo', '.ad:nth-child(2)', '.coupon', '.qa details'],
  },
  {
    name: 'T arsip',
    path: '/t/',
    probe: ['.frame:nth-child(3)', '.svc li:nth-child(2)', '.step:nth-child(2)', '.result'],
  },
  {
    name: 'Y halaman depan',
    path: '/y/',
    probe: ['.frame-meta', '.about-head', '.about-facts > div:nth-child(2)', '.frame-copy'],
  },
  {
    name: 'W halaman depan',
    path: '/w/',
    probe: ['.statement', '.svc li:nth-child(2)', '.idx li:nth-child(3)', '.proc-steps li', '.band h2'],
    extra: `(async () => {
      const tunggu = (ms) => new Promise(r => setTimeout(r, ms));
      const imgs = [...document.querySelectorAll('.proc-media img')];
      if (!imgs.length) return { foto: 'tidak ada' };
      document.documentElement.style.scrollBehavior = 'auto';
      const proc = document.querySelector('.proc');
      const atas = proc.getBoundingClientRect().top + scrollY;
      const tinggi = proc.offsetHeight;
      const out = {};
      for (const f of [0, 0.25, 0.5, 0.75, 1]) {
        window.scrollTo(0, Math.max(0, atas + tinggi * f - innerHeight * 0.45));
        await tunggu(150);
        out['gulir ' + Math.round(f * 100) + '%'] = imgs.map(i => Number(getComputedStyle(i).opacity).toFixed(2)).join('  ');
      }
      return out;
    })()`,
  },
  {
    name: 'V halaman depan',
    path: '/v/',
    probe: ['.stat:nth-child(2)', '.tile:nth-child(1)', '.shot--c', '.step:nth-child(3)', '.panel h2'],
  },
  {
    name: 'Z katalog',
    path: '/z/',
    probe: ['.card:nth-child(1)', '.card:nth-child(4)', '.compare h2', '.spec-table'],
    extra: `(async () => {
      const tunggu = (ms) => new Promise(r => setTimeout(r, ms));
      const kartu = () => [...document.querySelectorAll('.card')];
      const out = {};
      const chip = (f) => [...document.querySelectorAll('.chip')].find(c => c.dataset.filter === f);
      chip('booth').click();
      await tunggu(60);
      out.penyaringan = kartu().filter(c => !c.hidden).length + ' kartu, hitungan "' + document.getElementById('count').textContent + '"';
      out.kelasSaatSaring = document.querySelector('.grid').className;
      out.animasiKartu = getComputedStyle(kartu().find(c => !c.hidden)).animationName;
      await tunggu(420);
      out.kelasSetelahnya = document.querySelector('.grid').className || '(kosong)';
      chip('all').click();
      await tunggu(60);
      out.semua = kartu().filter(c => !c.hidden).length + ' kartu, hitungan "' + document.getElementById('count').textContent + '"';
      return out;
    })()`,
  },
];

const probeScript = (selectors) => `(async () => {
  const sels = ${JSON.stringify(selectors)};
  // Scroll halus akan membuat pengukuran membaca posisi antara. Matikan dulu.
  document.documentElement.style.scrollBehavior = 'auto';
  const read = () => {
    const out = {};
    for (const s of sels) {
      const el = document.querySelector(s);
      if (!el) { out[s] = null; continue; }
      const cs = getComputedStyle(el);
      out[s] = { opacity: Number(cs.opacity), translate: cs.translate, timeline: cs.animationTimeline, name: cs.animationName };
    }
    return out;
  };
  const paint = async () => {
    await new Promise(r => requestAnimationFrame(r));
    await new Promise(r => requestAnimationFrame(r));
    await new Promise(r => setTimeout(r, 80));
  };
  const marks = {};
  window.scrollTo(0, 0);
  await paint();
  marks.atas = read();
  window.scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * 0.55);
  await paint();
  marks.tengah = read();
  window.scrollTo(0, document.documentElement.scrollHeight);
  await paint();
  marks.bawah = read();
  return marks;
})()`;

let failed = 0;
try {
  const v = await version();
  console.log(`peramban: ${v.Browser}\n`);

  for (const c of CASES) {
    const tab = await newTab(BASE + c.path);
    const s = await session(tab.webSocketDebuggerUrl);
    await s.send('Page.enable');
    await sleep(1200);

    const res = await s.send('Runtime.evaluate', {
      expression: probeScript(c.probe),
      awaitPromise: true,
      returnByValue: true,
    });
    const marks = res.result?.result?.value;

    console.log(c.name + '  ' + c.path);
    if (!marks) {
      console.log('  gagal membaca halaman\n');
      failed++;
      s.close();
      continue;
    }
    for (const sel of c.probe) {
      const a = marks.atas[sel];
      if (!a) {
        console.log(`  ${sel.padEnd(38)} tidak ada di halaman`);
        continue;
      }
      const akhir = Math.max(
        marks.tengah[sel] ? marks.tengah[sel].opacity : 0,
        marks.bawah[sel] ? marks.bawah[sel].opacity : 0
      );
      const scrollDriven = a.timeline && a.timeline !== 'auto';

      if (akhir < 0.95) {
        console.log(`  ${sel.padEnd(38)} GAGAL: tetap ${akhir.toFixed(2)} setelah digulir`);
        failed++;
      } else if (!scrollDriven) {
        console.log(`  ${sel.padEnd(38)} animasi waktu, bukan scroll (${a.name})`);
      } else if (a.opacity < 0.05) {
        console.log(`  ${sel.padEnd(38)} opacity ${a.opacity.toFixed(2)} -> ${akhir.toFixed(2)}  ${a.timeline}`);
      } else {
        console.log(`  ${sel.padEnd(38)} sudah terlihat sejak awal (${a.opacity.toFixed(2)}), naik ke ${akhir.toFixed(2)}`);
      }
    }

    if (c.extra) {
      const ex = await s.send('Runtime.evaluate', {
        expression: c.extra,
        awaitPromise: true,
        returnByValue: true,
      });
      const val = ex.result?.result?.value;
      console.log('  saringan:');
      if (!val) {
        console.log('    gagal menjalankan uji saringan');
        failed++;
      } else {
        for (const [k, v] of Object.entries(val)) console.log(`    ${k.padEnd(18)} ${v}`);
        if (val.kelasSaatSaring?.includes('is-filtering') === false) {
          console.log('    GAGAL: kelas is-filtering tidak terpasang');
          failed++;
        }
        if (val.kelasSetelahnya && val.kelasSetelahnya.includes('is-filtering')) {
          console.log('    GAGAL: kelas is-filtering tidak dilepas');
          failed++;
        }
      }
    }

    console.log('');
    s.close();
    await fetch(`http://127.0.0.1:${PORT}/json/close/${tab.id}`);
  }
} finally {
  browser.kill();
  await sleep(400);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}

console.log(failed === 0 ? 'semua animasi terverifikasi' : `${failed} pemeriksaan gagal`);
process.exit(failed === 0 ? 0 : 1);
