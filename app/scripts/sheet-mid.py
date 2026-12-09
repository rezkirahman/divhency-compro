"""Susun tangkapan layar tengah-halaman tiap arah jadi satu lembar kontak.

Dipakai bersama `shot.mjs`: tangkap tiap arah pada posisi gulir yang sama, lalu
lihat semuanya sekaligus untuk menilai gerakan mana yang tertinggal.
"""
from pathlib import Path
from PIL import Image, ImageDraw

SHOTS = Path(r"C:\eki\divenchy\docs\design\shots")
LETTERS = ["x", "y", "z", "w", "v", "u", "t", "k", "p", "e", "b", "l"]
NAMES = {
    "x": "X Lembar", "y": "Y Urutan", "z": "Z Katalog", "w": "W Rangka",
    "v": "V Bingkai", "u": "U Cetak Biru", "t": "T Arsip", "k": "K Kabar",
    "p": "P Peta", "e": "E Etalase", "b": "B Bengkel", "l": "L Alur",
}

PREFIX = "mid"
OUT = SHOTS / f"{PREFIX}-sheet.png"
COLS = 4
CELL_W = 480
PAD = 10
LABEL_H = 26

cells = []
for letter in LETTERS:
    src = SHOTS / f"{PREFIX}-{letter}.png"
    if not src.exists():
        continue
    img = Image.open(src).convert("RGB")
    h = round(img.height * CELL_W / img.width)
    cells.append((letter, img.resize((CELL_W, h), Image.LANCZOS)))

if not cells:
    raise SystemExit("belum ada tangkapan")

cell_h = max(c.height for _, c in cells)
rows = (len(cells) + COLS - 1) // COLS
W = COLS * CELL_W + (COLS + 1) * PAD
H = rows * (cell_h + LABEL_H) + (rows + 1) * PAD

sheet = Image.new("RGB", (W, H), (235, 232, 226))
draw = ImageDraw.Draw(sheet)

for i, (letter, img) in enumerate(cells):
    r, c = divmod(i, COLS)
    x = PAD + c * (CELL_W + PAD)
    y = PAD + r * (cell_h + LABEL_H + PAD)
    draw.text((x + 2, y + 6), NAMES[letter], fill=(20, 20, 22))
    sheet.paste(img, (x, y + LABEL_H))

sheet.save(OUT)
print(f"tersimpan: {OUT} ({sheet.width}x{sheet.height}, {len(cells)} sel)")
