import io, os
base = r'C:\eki\divenchy\poc\r3\01-sorot'

def edit(name, pairs):
    p = os.path.join(base, name)
    s = io.open(p, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s:
            print('MISS', name, a[:80])
        s = s.replace(a, b)
    io.open(p, 'w', encoding='utf-8').write(s)

edit('index.html', [
 ('<p class="lede">Booth pameran, panggung, dan interior yang dirancang untuk dilihat - lalu diingat. Dari sketsa sampai terpasang, dikerjakan satu tim sejak 1998.</p>',
  '<p class="lede">Divhency mengerjakan desain, produksi di workshop Tebet, dan pemasangan di venue. Sejak 1998.</p>'),
 ('<p>Setiap proyek dimulai dari satu pertanyaan: apa yang harus orang rasakan begitu masuk? Dari situ kami menyusun ruang, material, cahaya, dan detail - lalu membangunnya sendiri di workshop Tebet.</p>',
  '<p>Setiap proyek mulai dari brief: venue, tanggal, ukuran area, dan anggaran. Dari situ kami buat desain 3D dan rincian biaya sebelum produksi.</p>'),
 ('<figcaption>Workshop Bukit Duri, Tebet - produksi dikerjakan sendiri.</figcaption>',
  '<figcaption>Workshop Bukit Duri, Tebet. Produksi dikerjakan sendiri.</figcaption>'),
 ('<li><span>Workshop</span> Bukit Duri, Tebet - produksi dikerjakan sendiri.</li>',
  '<li><span>Workshop</span> Sendiri di Tebet.</li>'),
 ('<p>Hitung dalam tiga puluh detik, tanpa harus chat dulu. Hasilnya rentang awal - bukan penawaran resmi.</p>',
  '<p>Dapatkan rentang biaya dalam 30 detik. Bukan penawaran resmi.</p>'),
])

edit('estimasi.html', [
 ('<p class="lede" style="margin-top:20px">Pilih jenis pekerjaan, ukuran, dan kota. Hasilnya rentang awal untuk menyusun anggaran - bukan penawaran resmi.</p>',
  '<p class="lede" style="margin-top:20px">Pilih jenis pekerjaan, ukuran, dan kota. Hasilnya rentang awal untuk anggaran.</p>'),
])

print('ok')
