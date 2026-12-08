import io, os

def edit(path, pairs):
    s = io.open(path, encoding='utf-8').read()
    for a, b in pairs:
        s = s.replace(a, b)
    io.open(path, 'w', encoding='utf-8').write(s)

g = r'C:\eki\divenchy\poc\r3\02-gelar\styles.css'
edit(g, [
 ('.work-num {\n  position: absolute; top: 10px; left: 12px; font-family: var(--font-display);\n  font-weight: 900; font-size: 34px; color: var(--bone); mix-blend-mode: difference;\n}',
  '.work-num {\n  position: absolute; top: 10px; left: 12px; font-family: var(--font-display);\n  font-weight: 900; font-size: 22px; line-height: 1; color: var(--bone);\n  background: var(--ink); padding: 5px 8px 6px;\n}'),
])

r = r'C:\eki\divenchy\poc\r3\03-rangka\styles.css'
s = io.open(r, encoding='utf-8').read()
s = s.replace('--orange: #e8541e;', '--orange: #c8461a;')
s = s.replace('#bfd0d7', '#cddbe0')
s = s.replace('font-size: 10px;', 'font-size: 11px;')
s = s.replace('font-size: 10.5px;', 'font-size: 11px;')
s = s.replace('font-size: 9.5px;', 'font-size: 11px;')
io.open(r, 'w', encoding='utf-8').write(s)

a = r'C:\eki\divenchy\poc\r3\01-sorot\styles.css'
s = io.open(a, encoding='utf-8').read()
s = s.replace('font-size: 10.5px;', 'font-size: 11px;')
s = s.replace('font-size: 10px;', 'font-size: 11px;')
io.open(a, 'w', encoding='utf-8').write(s)
print('ok')
