import glob, os

for p in glob.glob(r'C:\eki\divenchy\poc\r3\01-sorot\*.html'):
    b = open(p, 'rb').read()
    print(os.path.basename(p), '0x96:', b.count(b'\x96'), '0x97:', b.count(b'\x97'), 'ufffd:', b.count(b'\xef\xbf\xbd'))
    i = b.find(b'dilihat')
    if i != -1:
        print(repr(b[i:i+20]))
