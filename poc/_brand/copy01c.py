import io, os, glob

base = r'C:\eki\divenchy\poc\r3\01-sorot'
E = '\u2014'

def edit(name, pairs):
    p = os.path.join(base, name)
    s = io.open(p, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s:
            print('MISS', name, a[:70])
        s = s.replace(a, b)
    io.open(p, 'w', encoding='utf-8').write(s)

edit('index.html', [
 ('Booth pameran, panggung, dan interior yang dirancang untuk dilihat ' + E + ' lalu diingat. Dari sketsa sampai terpasang, dikerjakan satu tim sejak 1998.',
  'Divhency mengerjakan desain, produksi di workshop Tebet, dan pemasangan di venue. Sejak 1998.'),
 ('Setiap proyek dimulai dari satu pertanyaan: apa yang harus orang rasakan begitu masuk? Dari situ kami menyusun ruang, material, cahaya, dan detail ' + E + ' lalu membangunnya sendiri di workshop Tebet.',
  'Setiap proyek mulai dari brief: venue, tanggal, ukuran area, dan anggaran. Dari situ kami buat desain 3D dan rincian biaya sebelum produksi.'),
 ('Workshop Bukit Duri, Tebet ' + E + ' produksi dikerjakan sendiri.',
  'Workshop Bukit Duri, Tebet. Produksi dikerjakan sendiri.'),
 ('<li><span>Workshop</span> Bukit Duri, Tebet ' + E + ' produksi dikerjakan sendiri.</li>',
  '<li><span>Workshop</span> Sendiri di Tebet.</li>'),
 ('Hitung dalam tiga puluh detik, tanpa harus chat dulu. Hasilnya rentang awal ' + E + ' bukan penawaran resmi.',
  'Dapatkan rentang biaya dalam 30 detik. Bukan penawaran resmi.'),
])

edit('estimasi.html', [
 ('Pilih jenis pekerjaan, ukuran, dan kota. Hasilnya rentang awal untuk menyusun anggaran ' + E + ' bukan penawaran resmi.',
  'Pilih jenis pekerjaan, ukuran, dan kota. Hasilnya rentang awal untuk anggaran.'),
])

# report leftovers
for p in glob.glob(os.path.join(base, '*.html')):
    s = io.open(p, encoding='utf-8').read()
    if E in s:
        print('LEFT', os.path.basename(p), s.count(E))
        for line in s.splitlines():
            if E in line:
                print('  ', line.strip()[:140])
print('done')
