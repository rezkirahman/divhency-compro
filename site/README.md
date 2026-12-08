# DIVHENCY — tiga desain, satu situs

Satu URL untuk ditunjukkan ke klien. Tiga desain, tiap desain punya beranda
sendiri, dan bar di bawah layar untuk pindah desain tanpa kembali ke halaman
depan.

| | Folder | Nama | Karakter |
|---|---|---|---|
| X | `x/` | Lembar | Terang, padat, komersial. Kalkulator menempel, FAQ, ticker. |
| Y | `y/` | Urutan | Gelap, sinematik. Satu proyek satu layar, foto berskala. |
| Z | `z/` | Katalog | Katalog produk. Saringan kategori, blok harga, tabel banding. |

## Isi

```
site/
  index.html        halaman pemilih untuk klien
  chooser.css
  review.css        bar pindah desain
  review.js
  calc.js           kalkulator (dipakai X dan Z)
  previews/         tangkapan layar untuk halaman pemilih
  assets/           foto hasil ekstrak company profile
  x/  y/  z/
```

X dan Y baru beranda. Z sudah tiga halaman: beranda, detail proyek, hitung.

## Deploy ke Vercel

Paling cepat, dari folder ini:

```powershell
cd C:\eki\divenchy\site
npx vercel --prod
```

Saat ditanya: set up and deploy → pilih akun → framework **Other** → build
command kosong → output directory kosong. URL `.vercel.app` langsung jadi.

Lewat dashboard:

1. Push folder ini ke GitHub (repo boleh berisi folder `site` saja).
2. Vercel → Add New → Project → import repo.
3. **Root Directory**: `site` (kalau repo-nya lebih besar).
4. Framework Preset: **Other**. Build Command dan Output Directory: kosongkan.
5. Deploy.

Tidak ada build step, tidak ada environment variable. Hosting statis lain
(Netlify, Cloudflare Pages, GitHub Pages) juga jalan asal isi folder ini yang
diunggah.

## Sebelum dikirim ke klien

1. Semua halaman `noindex`; ini situs review, bukan situs resmi.
2. Foto masih arsip 658–800 px.
3. Angka biaya di X dan Z adalah estimasi dari kalkulator, sudah diberi label.
4. Nama klien dari company profile; pastikan boleh dipublikasikan.

## Setelah klien memilih

Desain terpilih dilengkapi halaman sisanya, lalu dibangun ulang dengan Astro +
Sanity + Cloudflare Pages. Token warna, tipografi, dan CSS-nya dipindah apa
adanya; teks dipindah ke CMS.

Arah yang tidak dipakai ada di `docs/design/ditolak/`.
