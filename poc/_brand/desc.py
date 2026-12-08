import io

p = r'C:\eki\divenchy\poc\sorot\index.html'
s = io.open(p, encoding='utf-8').read()

desc = {
    'Booth Hydro': 'Area demo dan rak display untuk produk air minum, dengan pencahayaan yang membuat produknya bersinar.',
    'Interior kafe': 'Fit-out ruang, counter, dan furniture kayu untuk kafe di Jakarta.',
    'Rumah tinggal': 'Tangga kayu, panel dinding, dan built-in yang menyatu dengan ruang keluarga.',
    'Panggung &amp; dekorasi acara': 'Backdrop, stage, dan properti untuk acara privat di Jakarta.',
    'Rapat Umum Pemegang Saham': 'Panggung utama dan backdrop lebar untuk agenda korporat di ballroom.',
}

for title, text in desc.items():
    old = '<h3 class="work-title">%s</h3>' % title
    new = old + '\n              <p class="work-desc">%s</p>' % text
    s = s.replace(old, new, 1)

io.open(p, 'w', encoding='utf-8').write(s)
print('work-desc count:', s.count('work-desc'))
