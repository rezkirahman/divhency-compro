import pymupdf, os, json

src = r"C:\eki\divenchy\COMPANY PROFILE DIVHENCY 2026.pdf"
out = r"C:\eki\divenchy\poc\assets\brand"
os.makedirs(out, exist_ok=True)

doc = pymupdf.open(src)
seen = {}
rows = []
for pno in range(doc.page_count):
    for img in doc[pno].get_images(full=True):
        xref = img[0]
        if xref in seen:
            continue
        try:
            info = doc.extract_image(xref)
        except Exception as e:
            continue
        ext = info.get("ext", "png")
        w, h = info.get("width", 0), info.get("height", 0)
        if w < 400 or h < 250:
            continue
        name = f"img-{xref:04d}.{ext}"
        path = os.path.join(out, name)
        with open(path, "wb") as f:
            f.write(info["image"])
        seen[xref] = True
        rows.append({"xref": xref, "page": pno + 1, "w": w, "h": h, "kb": round(len(info["image"]) / 1024), "file": name})

rows.sort(key=lambda r: r["w"] * r["h"], reverse=True)
print(json.dumps(rows[:40], indent=1))
print("total saved:", len(rows))
