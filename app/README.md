# DIVHENCY — situs Astro

Satu proyek, tiga desain, satu URL. Dibangun dengan **Astro** karena outputnya
HTML statis penuh: tidak ada JavaScript framework yang dikirim ke browser,
setiap halaman bisa dibaca crawler tanpa render, dan kecepatannya bagus untuk
SEO company profile.

## Kenapa Astro

| Kebutuhan | Astro |
|---|---|
| HTML statis untuk crawler | Semua halaman di-prerender saat build |
| JS minimal | Nol JS framework; hanya dua skrip kecil (kalkulator, bar pemilih) |
| Meta per halaman | Layout mengurus title, description, canonical, OG |
| Sitemap | `@astrojs/sitemap` menghasilkan `sitemap-index.xml` otomatis |
| Kecepatan | CSS di-inline otomatis, HTML dikompres, tanpa hydration |
| Deploy | Vercel mendeteksi Astro tanpa konfigurasi |

## Struktur

```
app/
  astro.config.mjs        site + sitemap
  src/layouts/            X.astro, Y.astro, Z.astro, Chooser.astro
  src/styles/             x.css, y.css, z.css, chooser.css, review.css
  src/pages/
    index.astro           halaman pemilih
    x/ y/ z/              tiap desain: index, proyek, estimasi
  public/
    assets/  previews/  calc.js  review.js
  scripts/port.mjs        generator dari HTML statis (sekali pakai)
```

## Perintah

```powershell
cd C:\eki\divenchy\app
npm install
npm run dev       # http://localhost:4321
npm run build     # hasil di dist/
npm run preview   # cek hasil build
npm run check     # cek tautan internal + anchor di dist/
```

Tautan internal sengaja ditulis absolut dari root (`/x/`, `/x/proyek/`,
`/x/#karya`), bukan `./` atau `../`. Alasannya: halaman punya kedalaman
berbeda (`/x/` satu tingkat, `/x/proyek/` dua tingkat), dan tautan relatif akan
pecah di salah satunya. Bar pemilih desain menghitung alamatnya dari lokasi
`/review.js`, jadi tetap benar di halaman mana pun. `npm run check` menjaga ini
supaya tidak diam-diam rusak lagi.

## Deploy ke Vercel

Lewat dashboard: Add New → Project → import repo → Root Directory `app`.
Vercel mendeteksi Astro sendiri (build `npm run build`, output `dist`).

Lewat CLI:

```powershell
cd C:\eki\divenchy\app
npx vercel --prod
```

## SEO: yang sudah ada dan yang harus diubah saat go-live

Sudah terpasang:

- `<title>` dan `<meta name="description">` unik per halaman.
- `<link rel="canonical">` mengikuti `site` di `astro.config.mjs`.
- Open Graph (type, title, description, image) per halaman.
- JSON-LD `LocalBusiness` (nama, alamat, telepon, sejak 1998).
- `sitemap-index.xml` dari `@astrojs/sitemap`.
- Heading semantik, satu `h1` per halaman, `alt` pada semua gambar.
- HTML statis tanpa hydration; hanya dua skrip kecil.

Saat situs ini jadi situs resmi:

1. Hapus `noindex` — di layout, ubah default `noindex = true` menjadi `false`.
2. Ganti `site` di `astro.config.mjs` ke domain produksi (canonical + sitemap
   mengikuti).
3. Tambahkan `public/robots.txt` yang mengizinkan crawl dan menyebut sitemap:
   `Sitemap: https://domain-anda/sitemap-index.xml`.
4. Pilih satu desain; dua lainnya dihapus dari `src/pages` supaya tidak ada
   konten ganda.

## Catatan

- Foto masih arsip 658–800 px. Setelah foto baru ada, pindahkan ke
  `src/assets/` dan pakai komponen `<Image />` Astro supaya otomatis
  di-resize dan dikonversi ke WebP/AVIF.
- Angka biaya berasal dari `public/calc.js` (`RATES`, `TIERS`, `CITIES`) dan
  masih indikatif.
- CMS (Sanity) belum dipasang. Itu langkah berikutnya setelah desain dipilih:
  teks dipindah ke skema, halaman membaca data, kalkulator membaca tarif dari
  CMS.
- `site/` di root repo adalah versi statis sebelum migrasi; simpan sebagai
  rujukan, tidak perlu di-deploy.
