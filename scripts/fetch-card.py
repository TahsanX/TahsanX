"""Download the GitFut card and bake it into card.b64 for the hero SVG.

The hero is one image so the card cannot wrap below the text on a narrow
README column. That means embedding, so the card is a snapshot: re-run this
(then `npm run build`) whenever the stats should be refreshed.

    python fetch-card.py           # usage
"""
import base64
import io
import pathlib
import urllib.request

from PIL import Image

URL = "https://gitfut.com/TahsanX.png?country=es"
WIDTH = 420  # 2x the 210px the hero draws it at
BG = (11, 12, 14, 255)  # C.bg — the card is flattened onto it, so no alpha
HERE = pathlib.Path(__file__).parent

raw = urllib.request.urlopen(URL, timeout=60).read()
im = Image.open(io.BytesIO(raw)).convert("RGBA")
im = im.resize((WIDTH, round(im.height * WIDTH / im.width)), Image.LANCZOS)
flat = Image.alpha_composite(Image.new("RGBA", im.size, BG), im).convert("RGB")

# 255-colour palette: the card is a gold gradient, so this is ~3x smaller than
# truecolour PNG with no visible banding at display size.
out = io.BytesIO()
flat.quantize(colors=255, method=Image.MEDIANCUT, dither=Image.FLOYDSTEINBERG).save(
    out, format="PNG", optimize=True
)
png = out.getvalue()
(HERE / "card.b64").write_text(base64.b64encode(png).decode(), encoding="utf-8")
(HERE / "card.json").write_text(
    '{"w": %d, "h": %d}\n' % flat.size, encoding="utf-8"
)
print(f"card.b64  {len(png) / 1024:.0f} KB source, {flat.size[0]}x{flat.size[1]}")
