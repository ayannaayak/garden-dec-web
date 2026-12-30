"""Web sizes, phone crops and share pictures for the inner pages. Usage: python3 service_images.py RENDER_DIR [name ...]"""
import sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps
src, only = sys.argv[1], sys.argv[2:]; out = 'static/img'
new = {'condo': .42, 'home': .5, 'hotel': .2, 'studio': .62}  # where the square phone crop sits, from left to right
def save(im, w, name): im.resize((w, round(im.height*w/im.width)), Image.LANCZOS).save(f'{out}/{name}.webp', quality=82 if w > 900 else 78, method=6)
def one(n):
    im = Image.open(f'{src}/{n}.png').convert('RGB')
    if n in new:
        im = im if im.width >= 2560 else im.resize((2560, 1707), Image.LANCZOS)
        for w in (800, 1600): save(im, w, f'{n}-{w}')
        x = round((im.width-im.height)*new[n]); save(im.crop((x, 0, x+im.height, im.height)), 900, f'{n}-phone')
    if not n.startswith('look'): save(im, 2560, f'{n}-2560')
    ImageOps.fit(im, (1200, 630), Image.LANCZOS, centering=(.5, .65)).save(f'{out}/{n}.jpg', quality=84)
with ThreadPoolExecutor(4) as ex: list(ex.map(one, only or [*new, 'balcony', 'courtyard', 'entry', 'pots', 'look-coral']))
