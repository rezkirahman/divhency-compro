// Sidik gerak sebuah situs: transisi, animasi, sticky, dan font,
// dibaca dari computed style setelah halaman dimuat.
//
// node scripts/motion-audit.mjs <url> [url...]
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const urls = process.argv.slice(2);
if (!urls.length) {
  console.error('Pakai: node scripts/motion-audit.mjs <url> [url...]');
  process.exit(1);
}

const PORT = 9341;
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
const profile = await mkdtemp(path.join(tmpdir(), 'motion-audit-'));
const browser = spawn(
  exe,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--window-size=1440,900',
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

async function open(url) {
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
  return { send, tab, close: () => ws.close() };
}

const PROBE = `(() => {
  const all = [...document.querySelectorAll('*')];
  const trans = new Map(), anims = new Map();
  let sticky = 0, scrollDriven = 0, willChange = 0;
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (cs.position === 'sticky') sticky++;
    if (cs.willChange && cs.willChange !== 'auto') willChange++;
    if (cs.animationName && cs.animationName !== 'none') {
      const k = cs.animationDuration + '  ' + cs.animationTimingFunction + '  x' + cs.animationIterationCount;
      anims.set(k, (anims.get(k) || 0) + 1);
      if (cs.animationTimeline && cs.animationTimeline !== 'auto') scrollDriven++;
    }
    if (cs.transitionDuration && cs.transitionDuration !== '0s') {
      const k = cs.transitionDuration + '  ' + cs.transitionTimingFunction;
      trans.set(k, (trans.get(k) || 0) + 1);
    }
  }
  const top = (m, n) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
  const h1 = document.querySelector('h1');
  const body = document.querySelector('p');
  const btn = document.querySelector('a[class*=btn], a[class*=button], button');
  const css = btn ? getComputedStyle(btn) : null;
  return {
    elemen: all.length,
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    sticky, willChange, scrollDriven,
    fonts: {
      h1: h1 ? getComputedStyle(h1).fontFamily : null,
      p: body ? getComputedStyle(body).fontFamily : null,
    },
    tombol: css ? {
      radius: css.borderRadius,
      bg: css.backgroundColor,
      transisi: css.transitionDuration + ' ' + css.transitionTimingFunction,
    } : null,
    transisi: top(trans, 6),
    animasi: top(anims, 5),
  };
})()`;

try {
  await ready();
  for (const url of urls) {
    const { send, tab, close } = await open(url);
    await sleep(3500);
    const res = await send('Runtime.evaluate', { expression: PROBE, returnByValue: true });
    const v = res.result?.result?.value;
    console.log('\n=== ' + url);
    if (!v) {
      console.log('  gagal membaca halaman');
    } else {
      console.log(`  elemen ${v.elemen} | sticky ${v.sticky} | will-change ${v.willChange} | animasi scroll ${v.scrollDriven}`);
      console.log(`  scroll-behavior: ${v.scrollBehavior}`);
      console.log(`  font h1: ${String(v.fonts.h1).slice(0, 80)}`);
      console.log(`  font isi: ${String(v.fonts.p).slice(0, 80)}`);
      if (v.tombol) console.log(`  tombol: radius ${v.tombol.radius} | bg ${v.tombol.bg} | transisi ${v.tombol.transisi}`);
      if (v.transisi.length) {
        console.log('  transisi terbanyak:');
        v.transisi.forEach(([k, n]) => console.log(`    ${n}x  ${k}`));
      }
      if (v.animasi.length) {
        console.log('  animasi terbanyak:');
        v.animasi.forEach(([k, n]) => console.log(`    ${n}x  ${k}`));
      }
    }
    close();
    await fetch(`http://127.0.0.1:${PORT}/json/close/${tab.id}`);
  }
} finally {
  browser.kill();
  await sleep(300);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
