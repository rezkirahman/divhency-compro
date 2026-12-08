# DIVENCHY — Varian 03: Clean Corporate Trust

POC situs statis 3 halaman untuk brand fiktif **DIVENCHY** (Exhibition & Interior Contractor — Jakarta) dengan pendekatan visual B2B yang terstruktur, mudah dipindai oleh tim marketing maupun procurement.

## Struktur File

- `index.html` — Halaman utama (Hero split, stat bar, 4 kartu layanan, 6 portofolio dengan filter kategori, proses 5 tahap, logo klien, testimoni, FAQ, CTA WhatsApp, footer NAP).
- `proyek.html` — Studi kasus proyek **NORDIK** (Booth 6×6 m dua lantai di JIExpo Kemayoran: meta proyek, tantangan, solusi, 3 hasil terukur, galeri placeholder 4 frame, testimoni, CTA, proyek lainnya).
- `estimasi.html` — Kalkulator estimasi biaya interaktif dengan form bertahap visual, panel hasil *sticky* di desktop, rincian perhitungan *live*, dan tautan WhatsApp otomatis berisi ringkasan estimasi.
- `styles.css` — Stylesheet terpadu menggunakan CSS custom properties, layout responsif (`390px`, `768px`, `1280px`), dan dukungan `prefers-reduced-motion`.
- `app.js` — Vanilla JS untuk menu navigasi seluler, filter kategori portofolio, dan logika kalkulator estimasi.

## Pilihan Desain

- **Palet Warna**: Navy `#12324F` sebagai warna otoritas utama, abu terang `#F4F6F8` dan putih `#FFFFFF` untuk pemindaian informasi yang bersih, serta aksen amber `#F2B705` (dengan teks navy gelap `#0C2338` untuk kontras tinggi) pada CTA utama dan elemen penegas.
- **Tipografi**: `Sora` untuk judul/angka statistik dan `IBM Plex Sans` untuk teks badan, label formulir, serta rincian tabel dengan `tabular-nums`.
- **Placeholder Gambar Art-Directed**: Menggunakan pola grid teknis biru-abu (`blueprint-frame`) dengan ilustrasi vektor geometris bergaya gambar kerja arsitektural serta label nama proyek dan venue di setiap bingkai (tanpa aset foto atau URL gambar eksternal).
- **Kalkulator B2B**: Mengelompokkan input dalam 3 tahap visual yang dapat diakses langsung dalam satu halaman, dengan panel hasil kanan yang tetap mengikuti guliran layar (*sticky*) di desktop agar pengguna langsung melihat dampak perubahan parameter.

## Catatan

- Seluruh identitas perusahaan, nama proyek, testimoni, nomor telepon (`+62 812-3456-7890`), alamat, dan email merupakan data *placeholder* untuk keperluan POC.
- Pada kalkulator, kategori **Office** disertakan sebagai opsi keempat selain Booth, Retail, dan Café (dengan tarif placeholder Rp 2,4 jt/m² dan durasi event disembunyikan seperti Retail & Café) agar selaras dengan empat layanan utama DIVENCHY.
- Badge POC tetap berada di pojok kanan bawah untuk berpindah cepat antarvarian `01-editorial`, `02-bold`, dan `03-corporate`.

## Cara Membuka

Tidak memerlukan `npm`, server build, atau instalasi paket apa pun:

1. Buka langsung file `index.html`, `proyek.html`, atau `estimasi.html` di browser modern (Chrome, Edge, Firefox, Safari), **atau**
2. Jalankan static server lokal sederhana dari folder `C:\eki\divenchy\poc\` jika ingin menguji perpindahan antarvarian melalui URL relatif:
   ```powershell
   python -m http.server 8080
   ```
   Lalu buka `http://localhost:8080/03-corporate/index.html`.
