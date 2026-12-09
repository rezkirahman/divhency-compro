// Cek id tujuan untuk tautan ber-anchor (#), lalu cek relatif review.js.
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

const ids = new Map();
for (const page of pages) {
  const html = await readFile(page, 'utf8');
  const set = new Set();
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) set.add(m[1]);
  ids.set(urlPathOf(page), set);
}

const problems = [];
let anchors = 0;

for (const page of pages) {
  const from = urlPathOf(page);
  const html = await readFile(page, 'utf8');
  for (const m of html.matchAll(/href="([^"#]*)#([^"]+)"/g)) {
    const [, base, frag] = m;
    if (/^(https?:|mailto:|tel:)/.test(base)) continue;
    anchors++;
    const target = base === '' ? from : new URL(base, 'https://x.test' + from).pathname;
    const idsHere = ids.get(target);
    if (!idsHere) {
      problems.push(`${from}  ->  ${base}#${frag}  (halaman tujuan tidak ada)`);
    } else if (!idsHere.has(frag)) {
      problems.push(`${from}  ->  ${base}#${frag}  (id #${frag} tidak ada di ${target})`);
    }
  }
}

console.log(`tautan ber-anchor dicek: ${anchors}`);
console.log(problems.length ? 'MASALAH:\n' + [...new Set(problems)].map((p) => '  ' + p).join('\n') : 'semua anchor valid');

// Simulasi resolusi tautan bar pemilih dari halaman sedalam apa pun.
const rootUrl = 'http://localhost:4321/';
const designAt = (id) => new URL(id + '/', rootUrl).href;
console.log('\nbar pemilih ->', ['x', 'y', 'z', 'w', 'v', 'u', 't', 'k', 'p', 'e', 'b', 'l'].map(designAt).join('  '), '| home', rootUrl);
