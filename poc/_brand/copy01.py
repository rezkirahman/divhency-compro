import io, os

base = r'C:\eki\divenchy\poc\r3\01-sorot'

def edit(name, pairs, path_fix=True):
    p = os.path.join(base, name)
    s = io.open(p, encoding='utf-8').read()
    if path_fix:
        s = s.replace('src="assets/', 'src="../assets/')
        s = s.replace('content="assets/', 'content="../assets/')
    for a, b in pairs:
        if a not in s:
            print('MISS', name, '::', a[:70])
        s = s.replace(a, b)
    io.open(p, 'w', encoding='utf-8').write(s)

edit('index.html', [
 ('<h1>Ruang yang membuat orang <span class="ember">berhenti.</span></h1>',
  '<h1>Booth pameran, panggung, dan interior. <span class="ember">Satu tim</span> dari desain sampai bongkar.</h1>'),
 ('Booth pameran, panggung, dan interior yang dirancang untuk dilihat, lalu diingat. Dari sketsa sampai terpasang, dikerjakan satu tim sejak 1998.',
  'Divhency mengerjakan desain, produksi di workshop Tebet, dan pemasangan di venue. Sejak 1998.'),
 ('Mulai proyek <span class="arrow"', 'Konsultasi via WhatsApp <span class="arrow"'),
 ('<h2 class="reveal">Bukan sekadar bangun. Kami mengatur cara orang melihat.</h2>',
  '<h2 class="reveal">Desain, produksi, dan pemasangan dikerjakan satu tim.</h2>'),
 ('Setiap proyek dimulai dari satu pertanyaan: apa yang harus orang rasakan begitu masuk? Dari situ kami menyusun ruang, material, cahaya, dan detail, lalu membangunnya sendiri di workshop Tebet.',
  'Setiap proyek mulai dari brief: venue, tanggal, ukuran area, dan anggaran. Dari situ kami buat desain 3D dan rincian biaya sebelum produksi.'),
 ('Dari booth tiga kali tiga sampai ballroom penuh, hasilnya harus terlihat utuh dari jauh dan rapi saat dilihat dari dekat.',
  'Produksi dikerjakan di workshop sendiri di Tebet. Setelah itu tim kami pasang di venue, termasuk kerja malam bila jadwalnya mepet.'),
 ('<figcaption>Workshop Bukit Duri, Tebet: produksi dikerjakan sendiri.</figcaption>',
  '<figcaption>Workshop Bukit Duri, Tebet. Produksi dikerjakan sendiri.</figcaption>'),
 ('<h2>Karya terpilih</h2>', '<h2>Karya</h2>'),
 ('<p class="mono">Lima dari banyak proyek</p>', '<p class="mono">5 proyek</p>'),
 ('Area demo dan rak display untuk produk air minum, dengan pencahayaan yang membuat produknya bersinar.',
  'Area demo dan rak display untuk produk air minum.'),
 ('Fit-out ruang, counter, dan furniture kayu untuk kafe di Jakarta.',
  'Fit-out ruang, counter, dan furniture kayu.'),
 ('Tangga kayu, panel dinding, dan built-in yang menyatu dengan ruang keluarga.',
  'Tangga kayu, panel dinding, dan built-in.'),
 ('Backdrop, stage, dan properti untuk acara privat di Jakarta.',
  'Backdrop, stage, dan properti acara.'),
 ('Panggung utama dan backdrop lebar untuk agenda korporat di ballroom.',
  'Panggung utama dan backdrop lebar untuk agenda korporat.'),
 ('<h2>Yang kami bangun</h2>', '<h2>Layanan</h2>'),
 ('Empat hal yang paling sering diminta. Kalau bentuknya belum ada, kami gambar dulu.',
  'Empat pekerjaan yang paling sering kami tangani.'),
 ('Modular untuk dipakai berulang, atau custom penuh untuk satu momen. Termasuk struktur, finishing, dan instalasi di venue.',
  'Booth custom dan modular untuk pameran, expo, dan trade show. Termasuk struktur, finishing, listrik, dan instalasi.'),
 ('Stage, backdrop, dan dekorasi ruang untuk ballroom, hotel, dan venue besar. Dibuat agar terbaca dari baris paling belakang.',
  'Panggung, backdrop, dan dekorasi ruang untuk acara korporat, hotel, dan venue besar.'),
 ('Fit-out komersial dan hunian: kafe, kantor, retail, rumah. Dari gambar kerja sampai furniture dan pencahayaan.',
  'Fit-out kafe, kantor, retail, dan rumah. Dari gambar kerja sampai furniture dan pencahayaan.'),
 ('Bentuk yang belum ada di katalog. Kami prototipekan, uji di workshop, lalu produksi dan pasang.',
  'Bentuk yang belum ada di katalog. Kami buat prototipe, produksi, lalu pasang.'),
 ('<h2>Lima langkah, tanpa kejutan</h2>', '<h2>Cara kerja</h2>'),
 ('Kebutuhan, venue, tanggal, dan anggaran. Kami datang atau ngobrol lewat WhatsApp.',
  'Venue, tanggal, ukuran area, dan anggaran.'),
 ('Konsep, 3D, gambar kerja, dan rincian biaya. Disetujui dulu sebelum produksi.',
  'Anda lihat desain dan rincian biaya sebelum produksi.'),
 ('Dikerjakan di workshop Tebet. Kontrol kualitas sebelum berangkat ke venue.',
  'Dikerjakan di workshop sendiri di Tebet.'),
 ('Tim kami memasang di venue, termasuk kerja malam bila jadwalnya mepet.',
  'Tim kami pasang di venue, termasuk kerja malam.'),
 ('Bongkar, simpan, atau pakai ulang untuk event berikutnya.',
  'Setelah acara, kami bongkar atau simpan untuk dipakai lagi.'),
 ('Dari pameran di JIExpo sampai rapat pemegang saham di ballroom hotel, kami sudah mengerjakan ruang untuk perusahaan dan institusi lintas industri.',
  'Sudah mengerjakan booth, panggung, dan interior untuk perusahaan dan institusi di Jakarta.'),
 ('<li><span>Workshop</span> Bukit Duri, Tebet: produksi dikerjakan sendiri.</li>',
  '<li><span>Workshop</span> Sendiri di Tebet.</li>'),
 ('<li><span>Lingkup</span> Desain, produksi, instalasi, dan bongkar.</li>',
  '<li><span>Tim</span> Satu tim dari desain sampai pemasangan.</li>'),
 ('<li><span>Jangkauan</span> Jakarta dan luar kota sesuai kebutuhan.</li>',
  '<li><span>Jangkauan</span> Jakarta dan luar kota.</li>'),
 ('<h2>Berapa kira-kira biayanya?</h2>', '<h2>Hitung estimasi biaya</h2>'),
 ('Hitung dalam tiga puluh detik, tanpa harus chat dulu. Hasilnya rentang awal, bukan penawaran resmi.',
  'Dapatkan rentang biaya dalam 30 detik. Bukan penawaran resmi.'),
 ('<h2>Punya event atau ruang yang perlu dibangun?</h2>', '<h2>Punya event tahun ini?</h2>'),
 ('Ceritakan tanggal dan venue-nya. Kami balas cepat di jam kerja.',
  'Kirim tanggal dan venue. Kami balas di jam kerja.'),
])

edit('proyek.html', [
 ('<p class="mono">Panggung &amp; backdrop — Grand Hyatt Jakarta</p>\n      <h1 style="margin-top:16px">Rapat Umum Pemegang Saham Luar Biasa</h1>',
  '<h1>Panggung dan backdrop RUPS Gozco Plantations</h1>'),
 ('Panggung utama, backdrop, dan dekorasi ruang untuk agenda korporat yang harus terbaca jelas dari baris paling belakang.',
  'Panggung utama, backdrop, dan dekorasi ballroom untuk rapat pemegang saham di Grand Hyatt Jakarta.'),
 ('<h2>Tantangan</h2>', '<h2>Kebutuhan</h2>'),
 ('Ballroom besar dengan audiens korporat. Layar dan backdrop harus jadi titik fokus tanpa menenggelamkan pembicara, dan seluruh ruangan harus terlihat rapi sejak tamu masuk.',
  'Ballroom besar dengan audiens korporat. Backdrop harus terbaca dari baris belakang, dan ruangan harus rapi sejak tamu masuk.'),
 ('Waktu pemasangan terbatas karena venue dipakai agenda lain di hari yang sama.',
  'Waktu pemasangan terbatas.'),
 ('<h2>Pendekatan</h2>', '<h2>Yang kami kerjakan</h2>'),
 ('Komposisi simetris dengan bidang backdrop lebar, dipadukan material berserat dan pencahayaan hangat agar tidak terasa dingin.',
  'Panggung simetris dengan backdrop lebar, material berserat, dan pencahayaan hangat.'),
 ('Struktur dimodulasi supaya bisa dirakit cepat, dengan jalur kabel dan lampu yang disembunyikan di balik panel.',
  'Struktur dimodulasi agar bisa dirakit cepat. Kabel dan lampu disembunyikan di balik panel.'),
 ('<h2 class="reveal">Yang dibangun</h2>', '<h2 class="reveal">Yang terpasang</h2>'),
 ('<h2>Butuh panggung untuk agenda tahun ini?</h2>', '<h2>Butuh panggung untuk acara Anda?</h2>'),
])

edit('estimasi.html', [
 ('<p class="mono">Simulasi anggaran</p>\n      <h1 style="margin-top:14px">Hitung kasar dulu. Sisanya kita rapikan bersama.</h1>',
  '<h1>Hitung estimasi biaya</h1>'),
 ('Pilih jenis pekerjaan, ukuran, dan kota. Hasilnya rentang awal untuk menyusun anggaran, bukan penawaran resmi.',
  'Pilih jenis pekerjaan, ukuran, dan kota. Hasilnya rentang awal untuk anggaran.'),
 ('<h2 class="reveal" style="margin-bottom:26px">Pertanyaan yang sering muncul</h2>', '<h2 class="reveal" style="margin-bottom:26px">Pertanyaan umum</h2>'),
 ('Karena biaya akhir bergantung pada desain, material, struktur, dan kondisi venue. Rentang ini membantu menyiapkan anggaran sebelum desain dibuat.',
  'Biaya akhir tergantung desain, material, struktur, dan kondisi venue. Rentang ini untuk menyiapkan anggaran sebelum desain dibuat.'),
 ('Bisa. Booth modular atau material standar biasanya lebih hemat, terutama kalau sudah punya desain sendiri atau ingin dipakai berulang.',
  'Bisa. Booth modular atau material standar biasanya lebih hemat.'),
 ('Umumnya dua sampai enam minggu setelah desain disetujui, tergantung ukuran dan kompleksitas. Proyek mendesak bisa dibahas.',
  'Umumnya 2 sampai 6 minggu setelah desain disetujui, tergantung ukuran dan kompleksitas.'),
])

print('done')
