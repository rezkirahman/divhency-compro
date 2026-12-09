// Tangkap layar pada posisi gulir tertentu, lewat DevTools Protocol.
// Dipakai untuk memeriksa bagian yang hanya terlihat saat digulir.
//
// node scripts/shot.mjs <url> <keluaran.png> [selector|0..1]
import { spawn } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const [url, out, posisi = '0'] = process.argv.slice(2);
if (!url || !out) {
  console.error('Pakai: node scripts/shot.mjs <url> <keluaran.png> [selector|0..1]');
  process.exit(1);
}

const PORT = 9339;
const CANDIDATES = [
  process.env.BROWSER_EXE,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe',
].filter(Boolean);
const exe = CANDIDATES.find((p) => p && existsSync(p));
if (!exe) {
  console.error('Peramban tidak ditemukan. Set BROWSER_EXE.');
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), 'shot-'));
const browser = spawn(
  exe,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--window-size=1400,900',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    'about:blank',
  ],
  { stdio: 'ignore' }
);

async function ready() {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (r.ok) return;
    } catch {}
    await sleep(250);
  }
  throw new Error('DevTools tidak siap');
}

try {
  await ready();
  const tab = await (
    await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' })
  ).json();

  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res, { once: true });
    ws.addEventListener('error', rej, { once: true });
  });

  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((res) => {
      const n = ++id;
      pending.set(n, res);
      ws.send(JSON.stringify({ id: n, method, params }));
    });

  await send('Page.enable');
  // Jeda sebelum menangkap. Kecilkan lewat SHOT_DELAY untuk menangkap animasi
  // pembuka saat masih berjalan.
  await sleep(Number(process.env.SHOT_DELAY || 1800));

  // Peramban headless tidak bisa lebih sempit dari ~500px.
  // Lebar layar kecil harus dipaksa lewat DevTools.
  const lebar = Number(process.env.SHOT_WIDTH || 0);
  const tinggi = Number(process.env.SHOT_HEIGHT || 900);
  if (lebar) {
    await send('Emulation.setDeviceMetricsOverride', {
      width: lebar,
      height: tinggi,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await sleep(700);
  }

  const expr = `(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    const p = ${JSON.stringify(String(posisi))};
    const target = /^[0-9.]+$/.test(p)
      ? (document.documentElement.scrollHeight - innerHeight) * Number(p)
      : (() => { const el = document.querySelector(p); return el ? el.getBoundingClientRect().top + scrollY - innerHeight * 0.25 : 0; })();
    window.scrollTo(0, Math.max(0, target));
    return target;
  })()`;
  await send('Runtime.evaluate', { expression: expr, returnByValue: true });
  await sleep(700);

  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const data = shot.result?.data;
  if (!data) throw new Error('tidak ada gambar');
  await writeFile(out, Buffer.from(data, 'base64'));
  console.log(`tersimpan: ${out} (${Buffer.from(data, 'base64').length} byte)`);
  ws.close();
} finally {
  browser.kill();
  await sleep(300);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
