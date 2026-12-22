"""Optimise raw screenshots into src/img/<name>.webp (+ a tiny blurred teaser <name>.tiny.webp).
Usage: python3 tools/images.py <raw_dir>"""
import sys, pathlib
from PIL import Image
raw = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parent.parent / "src" / "img"
out.mkdir(parents=True, exist_ok=True)
for f in sorted(raw.glob("*.png")):
    im = Image.open(f).convert("RGB")
    phone = im.height > im.width * 1.4
    w = 640 if phone else 1800
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(out / f"{f.stem}.webp", "WEBP", quality=80, method=6)
    t = im.resize((24, max(1, round(im.height * 24 / im.width))), Image.LANCZOS)
    t.save(out / f"{f.stem}.tiny.webp", "WEBP", quality=50)
print("done", len(list(out.glob("*.webp"))))
