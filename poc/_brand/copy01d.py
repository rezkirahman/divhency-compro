import io, os, glob
base = r'C:\eki\divenchy\poc\r3\01-sorot'
E = '\u2014'

def edit(name, pairs):
    p = os.path.join(base, name)
    s = io.open(p, encoding='utf-8').read()
    for a, b in pairs:
        s = s.replace(a, b)
    io.open(p, 'w', encoding='utf-8').write(s)

edit('index.html', [
 ('DIVHENCY ' + E + ' Ruang yang membuat orang berhenti', 'DIVHENCY | Booth, Panggung & Interior Jakarta'),
 ('Booth pameran, panggung, dan interior yang dirancang untuk dilihat ' + E + ' lalu diingat. Sejak 1998.',
  'Booth pameran, panggung, dan interior. Desain, produksi, dan pemasangan satu tim. Sejak 1998.'),
 ('Contoh simulasi: booth 3 ' + E + ' 3 m, finishing standard, Jakarta ' + E + ' mulai Rp 16,2 juta.',
  'Contoh simulasi: booth 3x3 m, finishing standard, Jakarta, mulai Rp 16,2 juta.'),
 ('DIVHENCY ' + E + ' Booth Pameran, Panggung & Interior | Jakarta', 'DIVHENCY | Booth Pameran, Panggung & Interior Jakarta'),
 ('aria-label="Divhency ' + E + ' Beranda"', 'aria-label="Divhency, Beranda"'),
 ('Jakarta ' + E + ' Indonesia', 'Jakarta, Indonesia'),
])

edit('proyek.html', [
 ('Panggung RUPS Gozco Plantations ' + E + ' DIVHENCY', 'Panggung RUPS Gozco Plantations | DIVHENCY'),
 ('Tampak lebar ' + E + ' panggung utama', 'Tampak lebar: panggung utama'),
 ('Detail ' + E + ' bidang backdrop dan meja pimpinan', 'Detail: bidang backdrop dan meja pimpinan'),
 ('aria-label="Divhency ' + E + ' Beranda"', 'aria-label="Divhency, Beranda"'),
 ('Jakarta ' + E + ' Indonesia', 'Jakarta, Indonesia'),
])

edit('estimasi.html', [
 ('Estimasi Biaya Booth, Panggung & Interior ' + E + ' DIVHENCY', 'Estimasi Biaya Booth, Panggung & Interior | DIVHENCY'),
 ('Estimasi Biaya ' + E + ' DIVHENCY', 'Estimasi Biaya | DIVHENCY'),
 ('aria-label="Divhency ' + E + ' Beranda"', 'aria-label="Divhency, Beranda"'),
 ('6 m\u00b2 ' + E + ' 200 m\u00b2', '6 m\u00b2 sampai 200 m\u00b2'),
 ('Jakarta ' + E + ' Indonesia', 'Jakarta, Indonesia'),
])

for p in glob.glob(os.path.join(base, '*.html')):
    s = io.open(p, encoding='utf-8').read()
    if E in s:
        print('LEFT', os.path.basename(p), s.count(E))
print('ok')
