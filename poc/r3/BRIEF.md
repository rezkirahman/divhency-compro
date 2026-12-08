# R3 — Tiga arah desain untuk DIVHENCY

Tujuan: tiga rekomendasi desain yang benar-benar berbeda, semua memakai brand
dan konten asli. Bukan tiga skin dari layout yang sama.

Brand: DIVHENCY — Design & Build, Jakarta, sejak 1998.
Workshop: Jl. Bukit Duri Tanjakan No 54 Blok B204, Bukit Duri, Tebet,
Jakarta Selatan 12840.
Kontak: 0813-11-2000-20 (Baghas), 0851-7220-2801 (Yashin),
divhency@yahoo.co.id, Instagram @divhency.
Palet identitas: hitam, oranye, ungu-biru, putih. Logo: matahari dengan mata.

---

## ATURAN COPY (WAJIB)

Suara: seperti project lead yang berpengalaman bicara ke marketing manager.
Kalimat pendek. Benda konkret. Tanpa metafora. Tanpa em-dash.

DILARANG:
- "ruang yang membuat orang berhenti", "momen", "cahaya", "mengatur cara orang
  melihat", "naik kelas", "elevate", "unforgettable", "dirancang untuk dilihat",
  "lebih dari sekadar".
- Kalimat puitis, superlatif kosong, dan copy yang terdengar seperti AI.
- Tanda pisah panjang (—).

CONTOH BAIK (kalibrasi):
- "Booth jadi, tanpa ribet."
- "Desain 3D sebelum produksi."
- "Produksi tim sendiri."
- "Pasang dan bongkar kami urus."
- "Booth yang sudah kami buat."
- "Pertanyaan umum."

### Naskah bersama (pakai ini, jangan dikarang ulang)

Hero:
- H1: "Booth pameran, panggung, dan interior. Satu tim dari desain sampai bongkar."
- Sub: "Divhency mengerjakan desain, produksi di workshop Tebet, dan pemasangan di venue. Sejak 1998."
- CTA utama: "Konsultasi via WhatsApp"
- CTA kedua: "Lihat karya"

Karya (5):
1. Booth Hydro — Booth pameran · Jakarta — "Area demo dan rak display untuk produk air minum."
2. Interior kafe — Interior · Jakarta — "Fit-out ruang, counter, dan furniture kayu."
3. Rumah tinggal — Interior hunian · Jakarta — "Tangga kayu, panel dinding, dan built-in."
4. Panggung & dekorasi — Panggung · Jakarta — "Backdrop, stage, dan properti acara."
5. RUPS Gozco — Panggung & backdrop · Grand Hyatt Jakarta — "Panggung utama dan backdrop lebar untuk agenda korporat."

Layanan:
- Judul: "Layanan"
- Intro: "Empat pekerjaan yang paling sering kami tangani."
1. Booth pameran — "Booth custom dan modular untuk pameran, expo, dan trade show. Termasuk struktur, finishing, listrik, dan instalasi."
2. Panggung & backdrop — "Panggung, backdrop, dan dekorasi ruang untuk acara korporat, hotel, dan venue besar."
3. Interior — "Fit-out kafe, kantor, retail, dan rumah. Dari gambar kerja sampai furniture dan pencahayaan."
4. Custom build — "Bentuk yang belum ada di katalog. Kami buat prototipe, produksi, lalu pasang."

Cara kerja (5 tahap, urutan penting):
1. Konsultasi — "Venue, tanggal, ukuran area, dan anggaran."
2. Desain 3D & RAB — "Anda lihat desain dan rincian biaya sebelum produksi."
3. Produksi — "Dikerjakan di workshop sendiri di Tebet."
4. Instalasi — "Tim kami pasang di venue, termasuk kerja malam."
5. Bongkar & simpan — "Setelah acara, kami bongkar atau simpan untuk dipakai lagi."

Bukti:
- Judul: "Sejak 1998"
- Teks: "Sudah mengerjakan booth, panggung, dan interior untuk perusahaan dan institusi di Jakarta."
- Tiga fakta: "Workshop sendiri di Tebet." / "Satu tim dari desain sampai pemasangan." / "Melayani Jakarta dan luar kota."
- Nama klien: GOZCO PLANTATIONS · ITSF · HYDRO · BTPN · FIFGROUP

Estimasi:
- Judul: "Hitung estimasi biaya"
- Teks: "Dapatkan rentang biaya dalam 30 detik. Bukan penawaran resmi."
- CTA: "Buka kalkulator"

CTA penutup:
- Judul: "Punya event tahun ini?"
- Teks: "Kirim tanggal dan venue. Kami balas di jam kerja."
- CTA: "Chat WhatsApp"

Footer: alamat, dua nomor, email, Instagram, "Design & Build. Jakarta, sejak 1998."

### Halaman proyek (`proyek.html`)

- H1: "Panggung dan backdrop RUPS Gozco Plantations"
- Lede: "Panggung utama, backdrop, dan dekorasi ballroom untuk rapat pemegang saham di Grand Hyatt Jakarta."
- Meta: Klien PT Gozco Plantations Tbk · Venue Grand Hyatt Jakarta · Lingkup Panggung, backdrop, dekorasi · Status Selesai
- "Kebutuhan": "Ballroom besar dengan audiens korporat. Backdrop harus terbaca dari baris belakang, dan ruangan harus rapi sejak tamu masuk. Waktu pemasangan terbatas."
- "Yang kami kerjakan": "Panggung simetris dengan backdrop lebar, material berserat, dan pencahayaan hangat. Struktur dimodulasi agar bisa dirakit cepat. Kabel dan lampu disembunyikan di balik panel."
- "Yang terpasang": daftar 4: "Panggung utama", "Backdrop cetak lebar", "Meja pimpinan", "Lighting ruang".
- Galeri: 2 gambar dari `../assets/hero.jpg` (satu crop lebar, satu crop detail).
- CTA: "Butuh panggung untuk acara Anda?"

### Kalkulator (`estimasi.html`)

- H1: "Hitung estimasi biaya"
- Lede: "Pilih jenis pekerjaan, ukuran, dan kota. Hasilnya rentang awal untuk anggaran."
- Field: Jenis pekerjaan (Booth / Panggung & backdrop / Interior), Luas area, Tingkat finishing (Standard / Premium / Custom), Kota (Jakarta / Bandung / Surabaya / Luar Jawa), Durasi acara (hanya Booth & Panggung).
- Rumus: lihat bagian TEKNIS.
- Hasil: "Rp 60,5 – 82,0 jt" + rincian + "Rentang awal. Bukan penawaran resmi."
- FAQ 3: "Kenapa hasilnya berupa rentang?", "Bisa lebih murah?", "Berapa lama pengerjaannya?"

---

## TEKNIS (sama untuk ketiga arah)

- HTML + CSS + vanilla JS. Tanpa framework, tanpa npm, tanpa build.
- Google Fonts lewat `<link>` boleh.
- Aset gambar: `../assets/<nama>.jpg`. Jangan pakai URL gambar eksternal.
- File: `index.html`, `proyek.html`, `estimasi.html`, `styles.css`, `app.js`, `README.md`.
- `lang="id"`, satu `<h1>`, `<title>`, meta description, OG tags per halaman.
- Responsif 390 / 768 / 1280 tanpa horizontal scroll.
- Kalkulator live, format Rupiah Indonesia, hasil dibulatkan ke Rp 500.000,
  minimum Rp 15 juta, rentang ±15%.
  - Tarif dasar: booth 1.800.000/m², panggung 2.000.000/m², interior 2.400.000/m².
  - Tier: standard ×1, premium ×1.35, custom ×1.7.
  - Kota: Jakarta ×1, Bandung ×1.08, Surabaya ×1.12, Luar Jawa ×1.2.
  - Durasi: ×(1 + 0.05 × (hari−1)), hanya booth/panggung.
  - Tombol WhatsApp: `https://wa.me/6281311200020?text=...` dengan hasil ter-encode.
- Semua CTA WhatsApp memakai nomor 6281311200020.
- Kontras AA, teks fungsional minimal 11px, focus state terlihat,
  `prefers-reduced-motion` dihormati.
- DILARANG: kartu seragam berisi ikon + judul + teks sebagai struktur halaman,
  label kecil di atas heading (eyebrow/kicker), gradient text, glow shadow,
  emoji sebagai ikon, border kiri berwarna >1px, shadow keras.

---

## Arah 01 — SOROT (warm editorial)

Folder: `poc/r3/01-sorot/`

- Dunia: galeri pameran saat load-in. Hitam pekat, kertas bone, satu oranye.
  Cahaya sebagai tema, tapi copy tetap datar dan faktual.
- Palet: ink `#0b0a0c`, bone `#f3ede3`, ember `#ff4d1c`, muted `#a49a90`,
  muted-dark `#5f554b`.
- Font: Bricolage Grotesque (display 700, tracking −0.03em) + Schibsted Grotesk
  (body) + Fragment Mono (meta 11–12px).
- Hero: headline besar kiri, foto lingkaran (aperture) kanan, rim tipis, glow
  hangat; CTA terlihat tanpa scroll. Di hover, lingkaran menampilkan sorot
  cahaya yang mengikuti kursor (opsional, halus).
- Karya: baris bergantian 7/4 kolom, caption bergaris di sisi lain.
- Layanan: baris bergaris, bukan kartu.
- Cara kerja: lima kolom berurutan dengan garis atas dan titik oranye.
- Signature: lingkaran aperture + sorot kursor.
- Risiko yang wajar: foto arsip resolusi rendah harus ditempatkan sebagai plate
  maksimal ~800px.

## Arah 02 — GELAR (poster pameran)

Folder: `poc/r3/02-gelar/`

- Dunia: poster pameran dan wayfinding hall. Tipografi raksasa, bidang oranye
  penuh, hitam dan bone, ritme keras.
- Palet: oranye `#ff4a12`, hitam `#111014`, bone `#f4efe5`, aksen kuning
  `#ffd23f` sangat sedikit.
- Font: Archivo (variable, 800–900, uppercase untuk display) + Public Sans
  (body) + Spline Sans Mono (meta).
- Hero: kata besar "BOOTH / PANGGUNG / INTERIOR" bertumpuk, bidang oranye di
  belakang, foto kecil sebagai bukti, CTA tebal. Boleh ada marquee teks layanan.
- Karya: grid rapat 2 kolom dengan nomor besar dan label venue; hover membalik
  warna (oranye/ink).
- Layanan: daftar besar, tiap baris seperti poster (judul raksasa + satu baris
  penjelasan).
- Cara kerja: pita horizontal dengan angka besar.
- Signature: marquee + blok poster hero.
- Risiko: jangan sampai terasa seperti template event murah; disiplin grid dan
  spasi.

## Arah 03 — RANGKA (technical / architectural)

Folder: `poc/r3/03-rangka/`

- Dunia: gambar kerja dan monograf arsitektur. Kertas terang, garis tipis,
  keterangan teknis, foto sebagai plate.
- Palet: kertas `#f1efe9`, grafit `#1b1b1a`, biru-abu `#3e5c6b`, aksen oranye
  hanya untuk penanda aktif.
- Font: Familjen Grotesk (display) + Public Sans (body) + Spline Sans Mono
  (meta/measurement).
- Hero: judul rata kiri, garis ukur/dimension line, satu foto plate dengan
  caption "Fig. 01 — ...", CTA di bawah. Tanpa lingkaran.
- Karya: daftar proyek seperti indeks: nomor, nama, venue, tahun, thumbnail
  kecil di kanan; hover menampilkan gambar lebih besar.
- Layanan: tabel spesifikasi (lingkup, output, durasi).
- Cara kerja: timeline horizontal dengan tanda ukur.
- Signature: dimension lines + caption "Fig. 0X".
- Risiko: jangan terlalu dingin; kehangatan datang dari foto dan copy.

---

## Kriteria selesai (per arah)

- [ ] 3 halaman + CSS + JS + README.
- [ ] Semua copy memakai naskah di atas (boleh dipotong, tidak boleh dipuitiskan).
- [ ] Kalkulator benar dan tombol WA membawa hasil.
- [ ] Mobile 390px tanpa horizontal scroll.
- [ ] `node --check app.js` lolos.
- [ ] Tidak ada link mati.
