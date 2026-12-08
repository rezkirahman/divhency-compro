from PIL import Image, ImageEnhance, ImageFilter
import os

src = r"C:\eki\divenchy\poc\assets\brand"
dst = r"C:\eki\divenchy\poc\sorot\assets"
os.makedirs(dst, exist_ok=True)

picks = {
    "hero":        ("img-0874.png", 1800),
    "sketch":      ("img-1073.png", 1200),
    "chandelier":  ("img-0890.png", 1400),
    "cafe":        ("img-0936.png", 1400),
    "booth":       ("img-0893.png", 1400),
    "stage":       ("img-0905.png", 1400),
    "interior":    ("img-0694.jpeg", 1400),
    "backdrop":    ("img-0887.png", 1400),
    "build":       ("img-0896.png", 1400),
    "dramatic":    ("img-0825.png", 1600),
    "workshop":    ("img-0691.png", 1400),
}

for name, (fn, maxw) in picks.items():
    p = os.path.join(src, fn)
    im = Image.open(p).convert("RGB")
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)

    # consistent warm, slightly filmic grade
    im = ImageEnhance.Brightness(im).enhance(0.96)
    im = ImageEnhance.Contrast(im).enhance(1.10)
    im = ImageEnhance.Color(im).enhance(1.04)

    # warm tint
    tint = Image.new("RGB", im.size, (255, 116, 40))
    im = Image.blend(im, tint, 0.055)

    # subtle vignette
    w, h = im.size
    mask = Image.new("L", (w, h), 0)
    grad = Image.radial_gradient("L").resize((w, h))
    # radial_gradient is 256x256 white center -> black edges
    vignette = grad.point(lambda v: int(255 - (255 - v) * 0.55))
    im = Image.composite(im, ImageEnhance.Brightness(im).enhance(0.72), vignette)

    im.save(os.path.join(dst, name + ".jpg"), quality=84, optimize=True, progressive=True)
    print(name, im.size)

print("done")
