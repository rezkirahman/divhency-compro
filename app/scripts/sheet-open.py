"""Susun dua belas tangkapan layar jadi satu lembar kontak berlabel."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

SHOTS = Path(r"C:\eki\divenchy\docs\design\shots")
OUT = SHOTS / "open-sheet.png"
LETTERS = ["x", "y", "z", "w", "v", "u", "t", "k", "p", "e", "b", "l"]
NAMES = {
    "x": "X Lembar", "y": "Y Urutan", "z": "Z Katalog", "w": "W Rangka",
    "v": "V Bingkai", "u": "U Cetak Biru", "t": "T Arsip", "k": "K Kabar",
    "p": "P Peta", "e": "E Etalase", "b": "B Bengkel", "l": "L Alur",
}

COLS = 4
CELL_W = 480
PAD = 10
LABEL_H = 26

cells = []
for letter in LETTERS:
    src = SHOTS / f"open-{letter}.png"
    img = Image.open(src).convert("RGB")
    h = round(img.height * CELL_W / img.width)
    cells.append((letter, img.resize((CELL_W, h), Image.LANCZOS)))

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

sheet.save(OUT, quality=92)
print(f"tersimpan: {OUT} ({sheet.width}x{sheet.height})")
