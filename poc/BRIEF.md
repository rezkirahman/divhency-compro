# POC Brief — DIVENCHY (Exhibition & Interior Contractor)

Tujuan: 3 varian desain web untuk POC ke klien. Masing-masing varian adalah
situs statis 3 halaman, self-contained, tanpa build step, tanpa framework.

Brand masih PLACEHOLDER ("DIVENCHY"). Semua teks, nomor telepon, dan alamat
adalah placeholder yang nanti diganti klien.

---

## Aturan umum (WAJIB untuk semua varian)

- Bahasa konten: Indonesia (boleh istilah Inggris teknis: booth, fit-out, dsb).
- Hanya HTML + CSS + vanilla JS. TIDAK ADA npm, framework, build step, CDN JS.
- Google Fonts boleh via `<link>` CDN.
- Semua halaman responsif: 390px, 768px, 1280px.
- HTML semantik: tepat satu `<h1>` per halaman, hierarki heading rapi.
- Setiap halaman punya `<title>`, `<meta name="description">`, `<meta property="og:*">`,
  dan `<html lang="id">`.
- Aksesibilitas: kontras teks memadai, focus state terlihat, label form eksplisit,
  hormati `prefers-reduced-motion`.
- Tanpa library ikon eksternal: pakai SVG inline atau karakter/emoji minimal.
- Nomor WA: `6281234567890` (placeholder). Semua CTA WA:
  `https://wa.me/6281234567890?text=<pesan ter-encode>`.
- Gambar: BELUM ada foto proyek. Gunakan placeholder art-directed (CSS gradient /
  SVG / pola) yang terlihat sengaja, BUKAN kotak abu-abu polos. Setiap placeholder
  diberi label proyek + venue. Jangan pakai URL gambar eksternal.
- Tambahkan badge POC fixed di pojok (pojok kanan bawah) berisi tautan ke 3 varian:
  `../01-editorial/index.html`, `../02-bold/index.html`, `../03-corporate/index.html`,
  dengan varian aktif ditandai. Style badge netral, kecil, tidak mengganggu desain.
- Di akhir, tulis `README.md` di folder varian: pilihan desain, catatan, cara buka.

## Identitas brand (placeholder)

- Nama: DIVENCHY
- Deskripsi: Exhibition & Interior Contractor — Jakarta
- Tagline kandidat: "Booth yang diingat. Ruang yang dijual."
- Telepon: +62 812-3456-7890
- Email: hello@divenchy.id
- Alamat: Jl. Contoh Raya No. 1, Jakarta Timur
- Instagram: @divenchy.id

## Isi wajib (dipakai semua varian, silakan restyle)

Navigasi: Home · Layanan · Portofolio · Estimasi Biaya · Kontak + CTA WhatsApp

Layanan (4):
1. Exhibition Booth — booth pameran custom & modular
2. Retail & Mall — kios, booth mall, store interior
3. Café & F&B — interior café, counter, signage
4. Office — fit-out kantor, reception, meeting room

Statistik: 120+ Proyek · 18 Kota · 60+ Klien · 9 Tahun

Portofolio (6):
| Proyek | Kategori | Venue | Detail |
|---|---|---|---|
| NORDIK | Exhibition | JIExpo | Booth 6x6 dua lantai, fasad kayu |
| KOPI RUANG | Café | Kemang | Interior 45 m², counter beton |
| ATLAS MOTORS | Exhibition | IIMS | Booth 12x15, area test-drive |
| MIRA BEAUTY | Retail | Grand Indonesia | Kios 9 m², display modular |
| SORA | Exhibition | PRJ | Booth 3x3 modular, bongkar-pasang |
| TUNAS | Office | SCBD | Fit-out 220 m², 40 workstation |

Proses: Konsultasi → Desain 3D → Produksi → Instalasi → Dismantle

Testimoni (fiktif, jangan sebut klien nyata):
- "Booth kami jadi pusat perhatian selama pameran. Timnya rapi dan tepat waktu." — Rani, Marketing Lead, NORDIK
- "Dari brief sampai instalasi semuanya jelas. Nggak ada drama H-1." — Bagas, Owner, KOPI RUANG
- "Hasilnya melebihi render. Klien kami langsung minta repeat order." — Sinta, Brand Manager, MIRA BEAUTY

FAQ (3–5):
- Berapa lama pengerjaan booth? (2–6 minggu tergantung ukuran & kompleksitas)
- Apakah bisa custom penuh? (Ya, semua desain menyesuaikan brand)
- Melayani luar kota? (Ya, nasional)
- Bagaimana cara minta penawaran? (Gunakan kalkulator atau WhatsApp)

Klien (logo wordmark fiktif): NORDIK, ATLAS, MIRA, KOPI RUANG, SORA, TUNAS, VELA, OKTA

## Spesifikasi kalkulator (halaman `estimasi.html`)

Input:
- Jenis proyek: Booth (1.8jt/m²) · Retail (2.2jt/m²) · Café (2.5jt/m²)
- Luas: slider 6–200 m² (default 36)
- Tier: Standard (x1.0) · Premium (x1.35) · Custom (x1.7)
- Kota: Jakarta (x1.0) · Bandung (x1.08) · Surabaya (x1.12) · Luar Jawa (x1.2)
- Hari event: 1–7 (faktor 1 + 0.05*(hari-1)); untuk Retail/Café/Office abaikan/hidden.

Rumus:
```
subtotal = basePerSqm * luas * tierFactor * cityFactor * dayFactor
min = 15_000_000
range = ±15%
hasil dibulatkan ke 500.000 terdekat
```
Tampilkan: angka besar "Rp 45,0 – 60,0 jt" + rincian + disclaimer
"Estimasi awal, bukan penawaran resmi."

Tombol hasil → WhatsApp dengan pesan terisi otomatis, contoh:
"Halo DIVENCHY, saya ingin konsultasi Booth 36 m² tier Premium di Jakarta (3 hari).
Estimasi dari kalkulator: Rp 45,0–60,0 jt."

Live update saat input berubah. Format Rupiah Indonesia (titik ribuan, koma desimal).

## Halaman per varian

```
<variant-folder>/
├── index.html        # Home
├── proyek.html       # Detail proyek (studi kasus NORDIK)
├── estimasi.html     # Kalkulator
├── styles.css
├── app.js            # menu mobile, kalkulator, interaksi kecil
└── README.md
```

### Home wajib memuat
Hero + CTA · statistik · 4 layanan · 3–6 proyek pilihan · proses 5 langkah ·
logo klien · testimoni · blok CTA WhatsApp · footer lengkap (NAP konsisten).

### `proyek.html` (studi kasus NORDIK)
Judul + meta (klien, venue, luas, durasi, kategori) · tantangan · solusi ·
hasil (3 poin) · galeri placeholder 4–6 frame · testimoni · CTA · proyek lain.

### `estimasi.html`
Penjelasan singkat · form kalkulator · hasil besar · rincian perhitungan ·
disclaimer · CTA WA · FAQ kecil (2–3).

---

## Varian 01 — Editorial / Architectural

File: `poc/01-editorial/`

- Mood: tenang, mahal, seperti studio arsitektur. Banyak white space, garis tipis.
- Warna: `#0E0E0E`, off-white `#F7F4EF`, aksen brass `#B08D57`.
- Font: **Instrument Serif** (headline) + **Inter** (body).
- Hero: headline serif besar rata kiri, foto full-bleed placeholder dengan duotone
  beige, nav minimal dengan garis bawah tipis, CTA teks bergaris bawah (bukan tombol penuh).
- Grid portofolio asimetris (1 besar + 2 kecil), nomor proyek 01–06, hover reveal.
- Statistik: angka serif besar dipisah garis vertikal tipis.
- Layanan: daftar bernomor dengan accordion halus (buka/tutup tanpa JS berat).
- Testimoni: satu kutipan besar per layar.
- Kalkulator: blok krem, hasil serif besar.
- Placeholder foto: gradient beige→abu dengan label kecil kapital + nomor.

## Varian 02 — Bold Exhibition

File: `poc/02-bold/`

- Mood: berani, energik, magazine-like. Kontras tinggi, blok besar.
- Warna: `#111111`, `#F5F5F0`, aksen merah `#E63329`, kuning tipis `#FFD400` optional.
- Font: **Anton** (headline kapital) + **Inter** (body).
- Hero: headline kapital raksasa menimpa placeholder gelap, badge "SINCE 2016",
  ticker/marquee teks berjalan (CSS animation, hormati reduced-motion).
- Portofolio: grid masonry penuh-bleed, filter kategori (All/Exhibition/Retail/Café/Office)
  dengan JS sederhana, label venue di sudut.
- Statistik: angka besar + label kapital, garis tebal.
- Layanan: kartu dengan border tebal dan nomor besar.
- Kalkulator: panel gelap, slider merah, hasil besar + tombol WA menyala.
- Placeholder foto: duotone gelap + tint merah, label kapital besar.

## Varian 03 — Clean Corporate Trust

File: `poc/03-corporate/`

- Mood: profesional, terstruktur, mudah dipindai (B2B/procurement).
- Warna: navy `#12324F`, abu `#F4F6F8`, putih, aksen amber `#F2B705`.
- Font: **Sora** (headline) + **IBM Plex Sans** (body).
- Hero: split teks kiri + placeholder kanan, dua CTA (WhatsApp utama, sekunder "Lihat Portofolio").
- Statistik: stat bar horizontal dengan ikon SVG sederhana.
- Layanan: 4 kartu dengan ikon SVG, hover lift halus.
- Portofolio: card 3 kolom dengan ringkasan 1 baris + tag kategori + filter.
- Proses: 5 langkah bernomor horizontal (stack di mobile).
- Kalkulator: form bertahap visual (bukan wizard multi-halaman; cukup grup field rapi),
  hasil di panel kanan (sticky di desktop).
- Placeholder foto: gradient biru-abu dengan grid halus + label.

---

## Kriteria selesai

- [ ] 3 halaman + `styles.css` + `app.js` + `README.md` ada di folder varian.
- [ ] Navigasi antar halaman berfungsi, tidak ada link mati.
- [ ] Kalkulator menghitung benar dan tombol WA membawa pesan terisi.
- [ ] Responsif tanpa horizontal scroll di 390px.
- [ ] Tidak ada error console.
- [ ] Badge POC berfungsi ke ketiga varian.
- [ ] Meta title/description/OG terisi di ketiga halaman.
