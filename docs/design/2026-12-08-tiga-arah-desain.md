# Tiga arah desain DIVHENCY — situs untuk dipilih klien

Status: menunggu persetujuan
Tanggal: 2026-12-08

## Tujuan

Satu situs statis berisi **tiga arah desain** yang benar-benar berbeda, siap
di-deploy, dan bisa dibuka klien untuk memilih satu. Situs ini alat pemilihan,
bukan situs produksi.

Ukuran keberhasilan: klien membuka satu URL, membandingkan tiga arah pada
halaman yang sama (beranda, studi kasus, kalkulator), lalu menyatakan pilihan
lewat satu tombol.

## Non-goals

- Bukan situs produksi. Tidak ada CMS, tidak ada build step, tidak ada backend.
- Tidak menggantikan `PRODUCT.md`; fakta brand tetap dari sana.
- Tidak ada halaman layanan terpisah, blog, atau multi-bahasa.

## Constraints

- Static HTML + CSS + vanilla JS, tanpa framework dan tanpa build.
- Deploy: upload folder ke Cloudflare Pages (atau hosting statis apa pun).
- Copy dari `poc/r3/BRIEF.md` (brand asli, bukan placeholder).
- Foto: arsip hasil ekstrak company profile 2026, resolusi rendah. Dipakai
  sebagai plate, tidak pernah dilebarkan >800px.
- Nomor WhatsApp nyata: 6281311200020.

## Keputusan yang sudah diambil

Tiga arah lama (Sorot, Gelar, Rangka) **tidak dipakai**. Alasan dari pemilik
proyek: masih terasa dibuat. Arah baru dibangun dari nol dengan Hallmark v2,
tema di-deal dari katalog 50 tema.

## Tiga arah

| | Nama | Tema Hallmark | Posisi | Untuk siapa |
|---|---|---|---|---|
| A | **Ruang** | `loom` | Kriya interior. Kertas ecru, serif romawi, foto close-up, satu indigo. Tenang dan mahal. | Retail, kafe, hunian. Klien yang membeli rasa, bukan meter persegi. |
| B | **Catatan** | `furrow` | Catatan lapangan. Kertas manila, peta survei, kartu catatan, tangerine + hijau. | Korporat dan event. Pembeli yang butuh jadwal, checklist, kepastian. |
| C | **Beton** | `formwork` | Workshop. Abu beton, Oswald kapital, foto hitam-putih keras, oranye sinyal. | Booth pameran dan build besar. Yang menilai dari kemampuan produksi. |

Ketiganya sengaja tidak memakai palet lama (hitam-oranye editorial, oranye
penuh, kertas teknis biru).

## Shell situs

```
site/
  index.html          # chooser untuk klien
  a/index.html  a/proyek.html  a/estimasi.html  a/styles.css  a/app.js
  b/...  c/...
  assets/             # foto dari poc/assets/
  review.css  review.js   # bar pemilih arah, dipakai ketiga arah
```

**Chooser** — tiga kartu, tiap kartu: tangkapan layar beranda, nama arah, satu
kalimat posisi, dua tautan ("Lihat" dan "Pilih ini"). Bahasa klien, bukan bahasa
kerja internal.

**Bar pemilih arah** — menempel di bawah, muncul di semua halaman. Memindahkan
pengunjung ke halaman yang sama di arah lain (`a/proyek.html` → `b/proyek.html`).
Pilihan disimpan di `localStorage` supaya tidak hilang saat pindah halaman.

**Pilih desain ini** — membuka WhatsApp ke 6281311200020 dengan pesan terisi:
"Halo DIVHENCY, saya sudah lihat tiga arah desain. Kami pilih **B — Catatan**."
Tanpa backend, tanpa form.

## Yang tetap harus diputuskan pemilik

- Foto baru resolusi tinggi. Semua foto sekarang arsip.
- Hak publikasi nama klien (GOZCO, ITSF, HYDRO, BTPN, FIFGROUP).
- Tarif kalkulator, sampai sekarang ilustratif.

## Risiko

- Tiga arah berarti 9 halaman. Waktu habis di arah pertama kalau tidak dibagi
  rata: tiap arah dibangun berurutan, hero dulu, baru seksi lain.
- Foto arsip membatasi tema yang mengandalkan fotografi besar (Loom). Plate
  kecil + tipografi harus menutupi.
- `DESIGN.md` lama mendeskripsikan arah Sorot. Hallmark membacanya sebagai
  sistem terkunci, jadi file itu dipindahkan ke `docs/design/DESIGN-sorot.md`
  agar tidak mengikat arah baru.
