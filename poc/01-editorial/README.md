# DIVENCHY — POC Varian 01: Editorial / Architectural

Purwarupa situs statis tiga halaman untuk **DIVENCHY** (Exhibition & Interior Contractor, Jakarta) dengan pendekatan editorial dan studio arsitektur.

## File di Folder Ini

- `index.html` — Halaman utama (Hero editorial, statistik, 4 layanan accordion, 6 karya pilihan asimetris, 5 langkah proses, 8 wordmark klien, panggung testimoni satu kutipan besar, FAQ, blok CTA WhatsApp, footer lengkap).
- `proyek.html` — Studi kasus proyek **NORDIK** (paviliun pameran 6×6 dua lantai di JIExpo Kemayoran), meliputi spesifikasi teknis, tantangan, solusi, 3 hasil terukur, galeri arsitektural 6 frame, testimoni klien, dan tautan ke proyek lain.
- `estimasi.html` — Kalkulator estimasi biaya interaktif (live calculation) dengan rentang ±15%, pembulatan ke Rp 500.000 terdekat, rincian faktor pengali, serta integrasi pesan otomatis ke WhatsApp.
- `styles.css` — Token warna, tipografi editorial, layout grid asimetris, dan aturan responsif (390px, 768px, 1280px) dengan dukungan `prefers-reduced-motion`.
- `app.js` — Script ringan (vanilla JS) untuk menu seluler, pergantian kutipan testimoni, dan kalkulasi real-time pada halaman estimasi.

## Pilihan Desain

1. **Palet & Atmosfer**: Latar off-white `#F7F4EF`, permukaan krem `#EFEAE1` untuk panggung testimoni dan panel kalkulator, tinta gelap `#0E0E0E`, serta aksen brass (`#B08D57` untuk garis/aksen visual dan `#7A5C2E` untuk teks agar memenuhi rasio kontras aksesibilitas WCAG AA).
2. **Tipografi**: **Instrument Serif** untuk judul dan angka besar (statistik serta hasil kalkulator dengan `tabular-nums`), dipadukan dengan **Inter** untuk isi bacaan dan kontrol antarmuka.
3. **Ritme Ruang & Garis Tipis**: Pemisahan antar-blok menggunakan garis hairline `1px` dengan ruang bernapas yang luas, CTA berupa tautan bergaris bawah pada hero, dan daftar layanan bernomor berbasis elemen `<details>` bawaan HTML.
4. **Grid Portofolio Asimetris**: Menyusun enam proyek dalam dua kelompok pola `1 besar + 2 kecil` (`01`–`06`) lengkap dengan hover reveal dan tautan studi kasus NORDIK.
5. **Placeholder Art-Directed**: Seluruh frame visual memakai gradasi duotone beige ke batu hangat dengan garis elevasi/denah SVG geometris serta label kapital proyek dan venue, tanpa aset foto eksternal.

## Catatan

- Seluruh identitas brand, alamat (`Jl. Contoh Raya No. 1, Jakarta Timur`), nomor WhatsApp (`+62 812-3456-7890`), dan testimoni bersifat placeholder sesuai `BRIEF.md`.
- Kalkulator mengimplementasikan 3 kategori dengan tarif terdefinisi (`Booth`, `Retail`, `Café`); proyek fit-out `Office` diarahkan ke konsultasi langsung karena ketergantungan pada survei MEP gedung.
- Badge pemilih varian (`POC`) terpasang tetap di pojok kanan bawah untuk berpindah ke `../02-bold/index.html` dan `../03-corporate/index.html`.

## Cara Membuka

Buka file `index.html` langsung di browser modern (Chrome, Edge, Firefox, Safari), atau jalankan server statis sederhana dari folder `poc/`:

```powershell
python -m http.server 8080
```

Lalu akses `http://localhost:8080/01-editorial/index.html`.
