# AGENTS.md — cara kerja di repo ini

Kesepakatan kerja untuk agen yang mengerjakan repo ini. Ditulis karena percobaan
pertama terlalu ketat: desainnya patuh aturan tapi terasa sama dan aman.

## Dua aturan yang tetap keras

1. **Jangan mengarang fakta.** Tidak ada testimoni, jumlah proyek, nama klien di
   luar daftar, harga pasti, atau ukuran yang tidak tercatat. Kalau angka tidak
   ada, jangan tulis angka.
2. **Jangan menimpa karya yang sudah disetujui.** Desain baru = arah baru
   dengan huruf sendiri. Yang lama tidak disentuh kecuali diminta eksplisit.

Selain dua itu, semuanya boleh ditawar.

## Desain: longgar

- **Satu ide kuat lebih berharga daripada sepuluh aturan yang dipatuhi.** Kalau
  sebuah arah tidak bisa dijelaskan dalam satu kalimat, itu bukan arah.
- Aturan dari skill desain (Hallmark, Impeccable, sloplint) adalah **saran**,
  bukan hukum. Eyebrow, tracked caps, em dash, bento, kartu besar, teks raksasa,
  semuanya boleh kalau idenya memang menuntut.
- **Jangan mendesain untuk lulus pemeriksa.** Kalau sebuah gerakan membuat
  halaman lebih jelas atau lebih berkesan, pakai, walaupun tidak ada di daftar
  "properti aman".
- Boleh membuat aset sendiri: denah, diagram, pola, tekstur, ilustrasi SVG.
  Jangan bergantung pada foto arsip resolusi rendah untuk memberi kesan.
- Boleh berbeda antar arah: huruf, warna, bentuk sudut, irama jarak, jenis gerak.
  Keseragaman bukan tujuan.

## Verifikasi: untuk kebenaran, bukan selera

Yang wajib dicek sebelum push:

- `npm run build` lolos.
- `npm run check`: semua tautan, anchor, dan berkas rujukan ada.
- Kalkulator masih mengeluarkan rentang yang benar.
- Tidak ada halaman yang elemennya tertinggal transparan.

Yang **tidak** perlu: mencocokkan nilai easing dengan situs acuan, menghitung
skor kaidah desain, atau menahan sebuah ide sampai lolos pemeriksaan otomatis.
Pemeriksaan dipakai untuk menangkap kerusakan, bukan untuk menilai rasa.

## Menambah arah desain

Huruf yang sudah dipakai: X, Y, Z, W, V, U. Arah berikutnya pakai huruf baru,
lengkapi tiga halaman (beranda, studi kasus, hitung), daftarkan di
`src/pages/index.astro` dan `public/review.js`, dan buat pratinjau
`public/previews/<huruf>.jpg`.

## Bahasa

Indonesia. Kalimat pendek, benda konkret. Tanpa superlatif.
