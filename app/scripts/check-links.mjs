// Cek tautan internal di dist: setiap href yang menunjuk ke situs ini
// harus punya berkas tujuan yang benar-benar ada.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const files = await walk(dist);
const pages = files.filter((f) => f.endsWith('.html'));

function urlPathOf(file) {
  const rel = path.relative(dist, file).split(path.sep).join('/');
  if (rel === 'index.html') return '/';
  return '/' + rel.replace(/index\.html$/, '');
}

function existsFor(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  const rel = clean.replace(/^\//, '');
  if (rel === '') return files.includes(path.join(dist, 'index.html'));
  if (rel.endsWith('/')) return files.includes(path.join(dist, rel, 'index.html'));
  const asFile = path.join(dist, rel);
  if (files.includes(asFile)) return true;
  return files.includes(path.join(dist, rel, 'index.html'));
}

const problems = [];
let checked = 0;

for (const page of pages) {
  const from = urlPathOf(page);
  const html = await readFile(page, 'utf8');
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const href = m[1];
    if (/^(https?:|mailto:|tel:|#|data:)/.test(href)) continue;
    checked++;
    const target = href.startsWith('/')
      ? href
      : new URL(href, 'https://x.test' + from).pathname;
    if (!existsFor(target)) {
      problems.push(`${from}  ->  ${href}`);
    }
  }
}

console.log(`halaman: ${pages.length}, tautan internal dicek: ${checked}`);
if (problems.length === 0) {
  console.log('semua tautan internal valid');
} else {
  console.log(`RUSAK (${problems.length}):`);
  [...new Set(problems)].forEach((p) => console.log('  ' + p));
}

/* Jangkauan: halaman mana yang tidak punya satu pun tautan masuk. */
const inbound = new Map(pages.map((p) => [urlPathOf(p), 0]));
for (const page of pages) {
  const from = urlPathOf(page);
  const html = await readFile(page, 'utf8');
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const href = m[1];
    if (/^(https?:|mailto:|tel:|#|data:)/.test(href)) continue;
    const target = href.startsWith('/')
      ? href
      : new URL(href, 'https://x.test' + from).pathname;
    if (target !== from && inbound.has(target)) {
      inbound.set(target, inbound.get(target) + 1);
    }
  }
}
const orphans = [...inbound.entries()].filter(([u, n]) => n === 0 && u !== '/');
console.log(
  orphans.length
    ? `TANPA TAUTAN MASUK (${orphans.length}): ` + orphans.map(([u]) => u).join(', ')
    : 'semua halaman punya tautan masuk'
);

/* Berkas yang dirujuk src/href (gambar, skrip) harus benar-benar ada di dist. */
const missing = [];
let media = 0;
for (const page of pages) {
  const html = await readFile(page, 'utf8');
  for (const m of html.matchAll(/(?:src|href)="(\/[^"]+\.(?:png|jpe?g|webp|svg|js|css|woff2?))"/g)) {
    media++;
    const rel = m[1].replace(/^\//, '');
    if (!files.includes(path.join(dist, rel))) missing.push(`${urlPathOf(page)}  ->  ${m[1]}`);
  }
}
console.log(
  missing.length
    ? `BERKAS HILANG (${missing.length}):\n` + [...new Set(missing)].map((p) => '  ' + p).join('\n')
    : `berkas rujukan dicek: ${media}, semua ada`
);

