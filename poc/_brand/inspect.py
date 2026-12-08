import io
p = r'C:\eki\divenchy\poc\r3\01-sorot\index.html'
s = io.open(p, encoding='utf-8').read()
for line in s.splitlines():
    if 'dirancang untuk dilihat' in line or 'Setiap proyek dimulai' in line or 'Workshop Bukit Duri' in line or 'tiga puluh' in line:
        print(repr(line))
        print('---')
