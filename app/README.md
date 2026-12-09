# DIVHENCY — situs Astro

Satu proyek, delapan desain, satu URL. Dibangun dengan **Astro** karena outputnya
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

## Delapan arah

| Kode | Nama | Nada | Rujukan |
|---|---|---|---|
| X | Lembar | Terang, padat, komersial | Halaman penjualan B2B |
| Y | Urutan | Gelap, sinematik, satu proyek satu layar | Situs arsitektur pemenang award |
| Z | Katalog | Kertas, garis 2px, seperti toko | Katalog produk |
| W | Rangka | Hitam pekat, satu aksen oranye, tipografi raksasa | adm Design & Build |
| V | Bingkai | Hitam murni, ungu neon, jendela membulat, tombol pill | leonardo.ai |
| U | Cetak Biru | Lembar gambar kerja: kertas ber-grid, garis ukur, blok judul | Gambar kerja / DED |
| T | Arsip | Lembar kontak cetak: foto kecil bernomor, spidol merah, cap | Arsip studio foto |
| K | Kabar | Koran: masthead, tajuk, kolom, iklan baris, kupon | Surat kabar cetak |

W mengikuti sistem adm: hitam `#080808`, oranye `#f57f00`, huruf grotesque besar,
semua bidang datar, satu aksen saja. Yang tidak ditiru: hurufnya Plus Jakarta
Sans (bukan Aeonik yang berbayar), animasi ruang 3D di halaman proyek mereka
tidak dipakai, dan tidak ada satu pun klaim atau angka baru.

V mengikuti sistem leonardo.ai: latar `#000`, permukaan `#0a0a0a` sampai
`#252525`, teks `#ededed` (bukan putih murni), aksen ungu `#6e60ee`, kartu
radius 16px, tombol pill, satu warna aksen saja untuk aksi utama. Yang tidak
ditiru: huruf UfficioDisplay dan CanvaSans (tidak tersedia bebas), dan
tipografi 3D melengkung di hero mereka. Diganti kata raksasa datar yang
mengapit jendela foto.
## Struktur

```
app/
  astro.config.mjs        site + sitemap
  src/layouts/            X, Y, Z, W, V, U, T, K (.astro) + Chooser.astro
  src/styles/             x, y, z, w, v, u, t, k (.css) + chooser.css, review.css
  src/pages/
    index.astro           halaman pemilih
    x/ y/ z/ w/ v/ u/ t/ k/  tiap desain: index, proyek, estimasi
  public/
    assets/  previews/  calc.js  review.js
  scripts/
    port.mjs              generator dari HTML statis (sekali pakai)
    check-links.mjs       tautan, anchor, dan berkas rujukan
    check-anchors.mjs     id tujuan tautan ber-anchor
    motion-check.mjs      uji gerak di peramban headless
    shot.mjs              tangkap layar pada posisi gulir tertentu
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

## Gerak

Semua animasi ditulis dengan CSS, tanpa pustaka dan tanpa JavaScript tambahan.
Dua mekanismenya:

- **Animasi berbasis scroll** (`animation-timeline: view()`) untuk elemen yang
  masuk layar, dan `scroll(root block)` untuk bar yang menempel (nav X yang
  mendapat bayangan, garis kemajuan Y).
- **Transisi biasa** untuk hover dan tekan: tombol X turun 1px, kartu Z
  bergeser 3px dengan bayangan keras, chip Z tertekan.

Prinsipnya:

1. **Progressive enhancement.** Semua aturan disembunyikan di dalam
   `@supports ((animation-timeline: view()) and (animation-range: entry))` dan
   `@media (prefers-reduced-motion: no-preference)`. Peramban yang tidak
   mendukung animasi scroll tidak melihat apa pun yang setengah jadi: halaman
   tampil utuh dan diam, bukan kosong.
2. **Hanya properti murah.** `opacity`, `translate`, `scale`, `transform`,
   `clip-path`. Tidak ada animasi `width`, `height`, `top`, atau `left`.
3. **Tidak membajak scroll.** Tidak ada `scroll-jacking`, tidak ada animasi yang
   menahan posisi gulir. Pengguna tetap mengendalikan halaman.
4. **Hormati `prefers-reduced-motion`.** Semua gerak mati, konten tetap terlihat
   penuh. Saringan katalog tetap berfungsi, hanya tanpa animasi.
5. **Kedalaman berbeda, gerak berbeda.** X cepat (jarak 18px, agresif pada
   angka), Y lambat dan besar (satu gerakan per layar, mask judul 1 detik),
   Z mekanis (kartu bergeser seperti karton, tanpa easing lembut).
6. **Pindah desain punya transisi.** `@view-transition { navigation: auto }`
   membuat navigasi X ke Y memudar dan naik 8px, bukan kedip putih. Ini
   View Transitions lintas dokumen, jadi hanya berlaku di peramban yang
   mendukung; sisanya navigasi biasa.

Berkas gerak ada di bagian bawah tiap `src/styles/*.css`, dan saringan katalog
ditangani skrip kecil di `src/pages/z/index.astro`.

Cek gerak sungguhan (butuh dev server jalan):

```powershell
npm run dev            # di satu terminal
npm run check:motion   # di terminal lain
```

Skrip itu membuka peramban headless lewat DevTools Protocol, menggulir setiap
halaman, lalu memastikan elemen benar-benar berubah dari transparan ke terlihat.
Gunakan `$env:REDUCED="1"` untuk menguji jalur `prefers-reduced-motion`.

### Pola dari Aceternity UI

Aceternity (114 komponen, React + Tailwind + Framer Motion) tidak bisa dipasang
di Astro tanpa membawa React. Yang diambil adalah polanya, ditulis ulang:

- **Sticky scroll reveal** — dipakai di bagian "Cara kerja" arah W: kolom tahap
  bergulir, foto di kanan menempel dan berganti tiap tahap. Tanpa JavaScript,
  memakai `view-timeline` bernama dan `animation-range` per gambar.
- **Hover image links** — dipakai di indeks karya W: baris membuka pratinjau
  foto saat disentuh, CSS saja.

Yang sengaja tidak dipakai: aurora, meteors, sparkles, vortex, bento grid, dan
shader. Semua itu latar bergaya "produk AI" dan bertabrakan dengan aturan
desain proyek ini.
### Sidik gerak situs acuan

Diukur dengan `npm run audit <url>` (membaca computed style setelah halaman
dimuat), bukan dikira-kira:

| Situs | Transisi mikro | Kemunculan elemen | Sticky | Animasi scroll CSS |
|---|---|---|---|---|
| adm Design & Build | 0.2s ease | 0.6s cubic-bezier(0.25, 1, 0.5, 1) | 3 | 0, memakai JS |
| Aceternity UI (dokumentasi) | 0.15s dan 0.2s cubic-bezier(0.4, 0, 0.2, 1) | Framer Motion (JS) | 5 | 0 |
| leonardo.ai | 200ms cubic-bezier(0.4, 0, 0.2, 1) dari DESIGN.md, situsnya memblokir peramban otomatis | idem | tidak terukur | tidak terukur |
| X kita | 160-180ms cubic-bezier(0.4, 0, 0.2, 1) | timeline scroll | 1 | 26 |
| W kita | 160-220ms cubic-bezier(0.4, 0, 0.2, 1) | timeline scroll | 1 | 31 |

Temuan: ketiga acuan masih memunculkan elemen dengan JavaScript (Framer Motion
atau interaksi Webflow), bukan animasi scroll CSS. Cara kita lebih ringan dan
lebih baru, jadi tidak perlu dikejar. Yang memang tertinggal adalah kurva
easing: kita memakai `ease` bawaan peramban, sedangkan acuan memakai kurva
eksplisit. Sekarang semua arah memakai token `--ease-ui` dan `--ease-plate`
yang nilainya diambil dari pengukuran di atas.
Rujukan yang dipakai:

- [Scroll entry and exit effects](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scroll-entry-exit-effects) — pola `animation-timeline: view()` dengan `@supports` dan fallback.
- [Scroll-driven animation timelines, MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines) — nama timeline dan `animation-range`.
- [Animated accordions with details and modern CSS](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/accordion) — `::details-content`, `interpolate-size`, `transition-behavior`.
- [@view-transition, MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition) — transisi antar halaman.
- [Depth Scroll Effects, Codrops](https://github.com/codrops/DepthScrollEffects) — acuan gerak kedalaman foto pada arah Y.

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
