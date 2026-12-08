import pymupdf, os, json, re

src = r"C:\eki\divenchy\COMPANY PROFILE DIVHENCY 2026.pdf"
out = r"C:\eki\divenchy\poc\_brand"
os.makedirs(out, exist_ok=True)

doc = pymupdf.open(src)
print("PAGES:", doc.page_count)
print("SIZE:", doc[0].rect)

meta = doc.metadata
print("META:", json.dumps(meta, ensure_ascii=False))

summary = []
for i, page in enumerate(doc):
    text = page.get_text("text").strip()
    imgs = page.get_images(full=True)
    # dominant colors sample
    summary.append({
        "page": i + 1,
        "chars": len(text),
        "images": len(imgs),
        "preview": re.sub(r"\s+", " ", text)[:180],
    })
    pix = page.get_pixmap(dpi=90)
    pix.save(os.path.join(out, f"page-{i+1:02d}.jpg"))

with open(os.path.join(out, "summary.json"), "w", encoding="utf-8") as f:
    json.dump(summary, f, ensure_ascii=False, indent=1)

for s in summary:
    print(s["page"], "chars:", s["chars"], "imgs:", s["images"], "|", s["preview"][:120])
