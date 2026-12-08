import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Ganti `site` dengan domain produksi sebelum go-live.
// Sitemap dan canonical mengikuti nilai ini.
export default defineConfig({
  site: 'https://divhency-pilih.vercel.app',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
