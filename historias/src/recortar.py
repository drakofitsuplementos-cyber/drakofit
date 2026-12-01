"""Recorta el margen negro de cada personaje (img/*.jpg -> img/recorte/*.jpg)."""
import pathlib
from PIL import Image
base = pathlib.Path(__file__).parent / 'img'
out = base / 'recorte'; out.mkdir(exist_ok=True)
for f in sorted(base.glob('*.jpg')):
    im = Image.open(f).convert('RGB')
    mask = im.convert('L').point(lambda v: 255 if v > 38 else 0)
    x0, y0, x1, y1 = mask.getbbox()
    pad = int(max(x1 - x0, y1 - y0) * 0.12)
    im.crop((max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad))).save(out / f.name, quality=92)
    print(f.name, (x0, y0, x1, y1))
