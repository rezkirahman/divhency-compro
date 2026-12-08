from PIL import Image, ImageDraw
import os, glob

src = r"C:\eki\divenchy\poc\assets\brand"
files = sorted(glob.glob(os.path.join(src, "img-*")))
files = [f for f in files if os.path.getsize(f) > 80_000]
print("n=", len(files))

cols, cell_w, cell_h = 5, 340, 210
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * cell_w, rows * (cell_h + 22)), (24, 24, 26))
d = ImageDraw.Draw(sheet)

for i, f in enumerate(files):
    im = Image.open(f).convert("RGB")
    im.thumbnail((cell_w - 8, cell_h - 8))
    x = (i % cols) * cell_w
    y = (i // cols) * (cell_h + 22)
    sheet.paste(im, (x + 4, y + 4))
    d.text((x + 6, y + cell_h + 2), os.path.basename(f), fill=(220, 220, 220))

out = os.path.join(r"C:\eki\divenchy\poc\_brand", "contact-sheet.jpg")
sheet.save(out, quality=88)
print(out, sheet.size)
