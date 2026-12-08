import io
p = r'C:\eki\divenchy\poc\r3\01-sorot\index.html'
s = io.open(p, encoding='utf-8').read()
s = s.replace(
    '<h1>Booth pameran, panggung, dan interior. <span class="ember">Satu tim</span> dari desain sampai bongkar.</h1>',
    '<h1>Booth pameran, panggung, dan interior.</h1>')
s = s.replace(
    'Divhency mengerjakan desain, produksi di workshop Tebet, dan pemasangan di venue. Sejak 1998.',
    'Satu tim dari desain sampai bongkar. Produksi di workshop Tebet, pemasangan di venue. Sejak 1998.')
io.open(p, 'w', encoding='utf-8').write(s)
print('01 ok', '<h1>' in s)
