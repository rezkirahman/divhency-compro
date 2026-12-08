import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const site = join(root, '..', 'site');

const pages = [
  { src: 'index.html', out: 'src/pages/index.astro', layout: 'Chooser' },
  { src: 'x/index.html', out: 'src/pages/x/index.astro', layout: 'X' },
  { src: 'x/proyek.html', out: 'src/pages/x/proyek.astro', layout: 'X' },
  { src: 'x/estimasi.html', out: 'src/pages/x/estimasi.astro', layout: 'X' },
  { src: 'y/index.html', out: 'src/pages/y/index.astro', layout: 'Y' },
  { src: 'y/proyek.html', out: 'src/pages/y/proyek.astro', layout: 'Y' },
  { src: 'y/estimasi.html', out: 'src/pages/y/estimasi.astro', layout: 'Y' },
  { src: 'z/index.html', out: 'src/pages/z/index.astro', layout: 'Z' },
  { src: 'z/proyek.html', out: 'src/pages/z/proyek.astro', layout: 'Z' },
  { src: 'z/estimasi.html', out: 'src/pages/z/estimasi.astro', layout: 'Z' },
];

function esc(s) {
  return String(s).replace(/"/g, '&quot;').trim();
}

for (const page of pages) {
  const html = readFileSync(join(site, page.src), 'utf8');
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [, 'DIVHENCY'])[1];
  const desc = (html.match(/<meta name="description" content="([\s\S]*?)">/) || [, ''])[1];
  let body = (html.match(/<body[^>]*>([\s\S]*?)<\/body>/) || [, ''])[1];

  body = body
    .replace(/\s*<link rel="stylesheet" href="\.\.\/review\.css">/g, '')
    .replace(/\s*<script src="\.\.\/review\.js" defer><\/script>/g, '')
    .replace(/<script src="\.\.\/calc\.js" defer><\/script>/g, '<script is:inline src="/calc.js" defer></script>')
    .replace(/\.\.\/assets\//g, '/assets/')
    .replace(/"previews\//g, '"/previews/')
    .replace(/href="([xyz])\/index\.html/g, 'href="\/')
    .replace(/href="index\.html/g, 'href="./')
    .replace(/href="proyek\.html/g, 'href="proyek/')
    .replace(/href="estimasi\.html/g, 'href="estimasi/');

  const depth = page.out.split('/').length - 2;
  const layoutPath = (depth > 0 ? '../'.repeat(depth) : './') + 'layouts/' + page.layout + '.astro';

  const out = `---
import Layout from '${layoutPath}';
---
<Layout title="${esc(title)}" description="${esc(desc)}">
${body.trim()}
</Layout>
`;

  const target = join(root, page.out);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, out, 'utf8');
  console.log('tulis', page.out, '(', out.length, 'char )');
}
