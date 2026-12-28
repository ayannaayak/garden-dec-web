"""Turns renders and plant photos into web images. Usage: python3 images.py RENDER_DIR PHOTO_DIR"""
import sys, os
from PIL import Image, ImageOps
src, ph = sys.argv[1], sys.argv[2]; out = 'static/img'; os.makedirs(out+'/plants', exist_ok=True)
sizes = {'hero': (1600, 2560), 'herotall': (1080,), 'balcony': (800, 1600), 'courtyard': (800, 1600), 'entry': (800, 1600, 2560), 'entrybare': (1600, 2560), 'pots': (800, 1600), 'bare': (800, 1600, 2560), 'walk': (800, 1600, 2560), 'look-coral': (800, 1600, 2560), 'look-white': (800, 1600, 2560), 'look-green': (800, 1600, 2560)}
for n, ws in sizes.items():
    im = Image.open(f'{src}/{n}.png').convert('RGB')
    for w in ws: im.resize((w, round(im.height*w/im.width)), Image.LANCZOS).save(f'{out}/{n}-{w}.webp', quality=82, method=6)
    if n not in ('hero', 'herotall', 'bare', 'entrybare'): ImageOps.fit(im, (1200, 630), Image.LANCZOS, centering=(.5, .6)).save(f'{out}/{n}.jpg', quality=86)
fs = sorted(os.listdir(ph)); tiles = []
for f in fs:
    im = ImageOps.exif_transpose(Image.open(f'{ph}/{f}')).convert('RGB'); im = ImageOps.fit(im, (600, 750), Image.LANCZOS); im.save(f'{out}/plants/{f[:-4]}.webp', quality=78, method=6); tiles.append(im)
og = Image.new('RGB', (1200, 630)); pick = ['muhly-grass', 'heliconia', 'seagrape', 'beach-sunflower']
for i, p in enumerate(pick): og.paste(ImageOps.fit(tiles[fs.index(p+'.jpg')], (300, 630), Image.LANCZOS), (i*300, 0))
og.save(f'{out}/plants.jpg', quality=86)
