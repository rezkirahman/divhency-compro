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

## Gerak: jangan sekali lapis

Kegagalan yang paling sering terjadi di repo ini bukan soal rupa, tapi soal gerak.
Dua belas arah pertama hampir semuanya bergerak dengan cara yang sama: satu
properti (`opacity`), satu jarak (12px), satu kurva (`ease-out`), satu durasi.
Hasilnya rapi tapi datar. Aturan di bawah ditulis supaya itu tidak terulang.

- **Satu gerakan = minimal tiga hal berubah, dengan kecepatan berbeda.** Bingkai
  diam, foto mengecil 1,32× → 1, keterangan naik dari bawah, garis tumbuh. Kalau
  hanya satu properti yang berubah, itu belum gerakan, itu kedipan.
- **Jangan satu kurva.** `ease-out` untuk segalanya menghasilkan fade-up
  korporat. Pakai pegas (`linear()` yang melewati 1 lalu mengendap) untuk benda
  yang terasa punya massa, dan `steps()` untuk benda yang terasa mekanis.
- **Durasi harus berbeda-beda.** 180–300 ms untuk UI, 700–1200 ms untuk benda
  besar, 0 untuk yang tidak perlu bergerak. Kalau semuanya 700 ms, tidak ada
  yang terasa berat.
- **Utamakan yang dikendalikan gulir, bukan sekali jalan.** `animation-timeline`
  membuat gerakan bisa dimundurkan dan ditahan. Gerakan sekali jalan hanya
  terlihat sekali; gerakan yang mengikuti gulir terlihat sepanjang halaman.
- **Beri nama timeline di pembungkusnya** (`view-timeline: --x block`) dan rujuk
  dari anak-anaknya. Lebih tahan daripada `animation-timeline: view()` di tiap
  elemen, terutama untuk isi SVG dan elemen `position: sticky`.
- **Keadaan dasar = keadaan selesai.** Tanpa `@supports`, tanpa animasi gulir,
  atau dengan `prefers-reduced-motion`, halaman harus tetap terbaca utuh.
  Jangan pernah menyembunyikan isi dan berharap animasinya jalan.
- Contoh yang bisa ditiru ada di `/gerak/` (halaman, bukan arah desain). Ambil
  dari sana, jangan bikin pola baru yang lebih miskin.

## Memeriksa gerak

`npm run audit <url>` menghitung berapa animasi gulir yang benar-benar aktif.
Halaman yang geraknya serius punya puluhan; halaman yang cuma fade-up punya
hitungan transisi kecil. Angka itu bukan nilai mutu, tapi kalau angkanya kecil
untuk sebuah halaman yang katanya "bergerak", berarti belum ada apa-apa.

## Pintu depan

`/` adalah **sampul**, bukan daftar. Halaman pemilihan desain ada di `/pilih/`.

Kesalahan yang sudah terjadi: yang dibuka pertama kali adalah halaman pemilihan.
Layar pertama hanya teks di atas kertas krem — tidak ada foto, tidak ada warna,
tidak ada alasan untuk berhenti. Komentar yang muncul: "pas buka websitenya
tidak ada yang menarik". Wajar: yang terbuka adalah meja kerja, bukan perusahaan.

Aturan untuk sampul dan halaman mana pun yang dibuka pertama:

- **Layar pertama harus punya gambar, bukan hanya huruf.** Perusahaan ini menjual
  sesuatu yang dilihat. Foto penuh lebih jujur daripada satu kalimat janji.
- **Kalimat di layar pertama harus tentang perusahaan, bukan tentang situsnya.**
  "Booth, panggung, interior" benar. "Isinya sama, yang berbeda cara tampil"
  adalah instruksi internal; taruh di `/pilih/`, jangan di sampul.
- **Satu tindakan utama.** Di sampul: satu tombol jelas. Jangan buat pengunjung
  memilih sebelum diberi alasan.
- **Foto lanskap di layar tegak akan terpotong jadi seiris.** Di ponsel, turunkan
  foto jadi pita di bagian atas lalu pudarkan ke latar gelap; jangan paksa
  memenuhi 100svh.
- **Bar pemilih desain tidak dipasang di sampul.** Itu alat kerja, bukan bagian
  dari kesan pertama.

## Berpikir untuk seluruh set

Kesalahan yang sudah terjadi: satu halaman diperbaiki sampai bagus, sebelas
lainnya ditinggal. Setiap kali ada perbaikan, tanya dulu: **apakah ini berlaku
untuk semua arah?** Kalau ya, kerjakan untuk semuanya sekaligus.

- Yang menyangkut chrome (bar pemilih, transisi antar halaman, penutup) ada di
  `src/styles/review.css` karena berkas itu diimpor semua halaman. Taruh di sana,
  jangan salin ke dua belas berkas.
- Yang menyangkut satu dunia desain (pembuka, irama, warna) ditulis per berkas,
  tapi harus dikerjakan untuk kedua belas berkas dalam satu putaran.
- Periksa hasilnya sebagai satu set: `npm run shot` untuk tiap arah, lalu
  `scripts/sheet-open.py` menyusunnya jadi satu lembar kontak. Satu lembar itu
  yang menunjukkan mana yang tertinggal, bukan tangkapan layar satu halaman.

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

Huruf yang sudah dipakai: X, Y, Z, W, V, U, T, K, P, E, B, L. Arah berikutnya
pakai huruf baru, lengkapi tiga halaman (beranda, studi kasus, hitung), daftarkan
di `src/pages/pilih/index.astro`, `public/review.js`, dan daftar huruf di sampul
(`src/pages/index.astro`), lalu buat pratinjau `public/previews/<huruf>.jpg`.

## Bahasa

Indonesia. Kalimat pendek, benda konkret. Tanpa superlatif.
