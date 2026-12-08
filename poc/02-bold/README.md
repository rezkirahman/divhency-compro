# DIVENCHY POC — Varian 02: Bold Exhibition

Varian desain statis berkarakter berani, kontras tinggi, dan bernuansa majalah pameran untuk brand placeholder **DIVENCHY** (Exhibition & Interior Contractor — Jakarta).

## Daftar Berkas

- `index.html` — Halaman utama (hero kapital, ticker marquee, statistik, 4 layanan, portofolio masonry + filter kategori, proses 5 langkah, wordmark klien, testimoni, blok CTA WhatsApp, footer).
- `proyek.html` — Studi kasus detail proyek **NORDIK** (meta spesifikasi, tantangan, solusi, 3 hasil terukur, galeri 6 frame art-directed, testimoni, proyek lain).
- `estimasi.html` — Kalkulator estimasi biaya live (jenis proyek, slider luas, tier material, kota, durasi hari event kondisional, rincian perhitungan, disclaimer, tombol WhatsApp otomatis, FAQ).
- `styles.css` — Stylesheet sistem desain `#111111` / `#F5F5F0` / `#E63329` / `#FFD400`, tipografi Anton + Inter, responsif 390px / 768px / 1280px, dan dukungan `prefers-reduced-motion`.
- `app.js` — Vanilla JS tanpa dependensi untuk menu mobile, filter kategori portofolio, dan kalkulator live.

## Pilihan Desain

1. **Tipografi & Kontras**: Menggabungkan **Anton** (display kapital untuk headline, angka statistik, nomor layanan, dan nama proyek) dengan **Inter** untuk keterbacaan copy panjang dan antarmuka kalkulator.
2. **Hierarki Warna**: Latar dominan `#111111`, tinta utama `#F5F5F0`, aksen merah `#E63329` untuk CTA utama, garis tepi aktif, dan slider kalkulator, serta kuning `#FFD400` untuk badge *"SINCE 2016"*, label venue, dan fokus keyboard.
3. **Placeholder Art-Directed**: Seluruh visual menggunakan kombinasi CSS gradient duotone gelap + tint merah dan SVG arsitektural inline dengan label proyek & venue, tanpa URL gambar eksternal.
4. **Kalkulator Transparan**: Menggunakan rumus pada `poc/BRIEF.md` (tarif per m², faktor tier, faktor kota, faktor hari event khusus Booth, batas minimum Rp 15 juta, rentang ±15% dibulatkan ke Rp 500.000 terdekat) dan menyusun pesan WhatsApp ter-encode otomatis.

## Catatan

- Semua identitas brand, nomor telepon (`+62 812-3456-7890` / `6281234567890`), alamat, email, dan data proyek/testimoni adalah placeholder sesuai `poc/BRIEF.md`.
- Pada `estimasi.html`, pilihan jenis proyek mencakup `Booth`, `Retail`, `Café`, dan `Office` (baris durasi hari event otomatis disembunyikan untuk `Retail`, `Café`, dan `Office`).
- Badge pengalih POC berada di pojok kanan bawah menuju `../01-editorial/index.html`, `../02-bold/index.html` (aktif), dan `../03-corporate/index.html`.

## Cara Membuka

Buka `index.html` langsung di browser, atau jalankan static server lokal dari folder `poc/`:

```bash
python -m http.server 8080
```

Lalu akses `http://localhost:8080/02-bold/index.html`.
