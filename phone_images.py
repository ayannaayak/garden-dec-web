"""Cuts the phone versions of the pictures and videos, so a phone never downloads the computer-size ones.
Usage: python3 phone_images.py RENDER_DIR WALK.mp4 EVENING.mp4   (RENDER_DIR holds the full-size PNG renders)"""
import sys, subprocess, tempfile, os
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
src, walk, evening = sys.argv[1:4]; out = 'static/img'
# name: (saved as, crop width / height, where the crop sits from left to right, width in pixels)
cuts = {'courtyard': ('courtyard-phone', 1, .5, 900), 'balcony': ('balcony-phone', 1, .52, 900), 'entry': ('entry-phone', 1, .5, 900), 'pots': ('pots-phone', 1, .5, 900),
        'look-coral': ('look-coral-phone', .95, .46, 900), 'look-white': ('look-white-phone', .95, .46, 900), 'look-green': ('look-green-phone', .95, .46, 900)}
def cut(im, ratio, at): w = min(im.width, round(im.height*ratio)); x = round((im.width-w)*at); return im.crop((x, 0, x+w, im.height))
def save(im, name, w, q=78): im.resize((w, round(im.height*w/im.width)), Image.LANCZOS).save(f'{out}/{name}.webp', quality=q, method=6)
def one(n): name, r, at, w = cuts[n]; save(cut(Image.open(f'{src}/{n}.png').convert('RGB'), r, at), name, w)
def door(n): save(cut(Image.open(f'{src}/{n}.png').convert('RGB'), .8, .5), f'{n}-tall', 960)
def hero(n):  # AVIF is about half the size of WebP here; older phones get the WebP
    im = Image.open(f'{out}/hero/{n}-tall.webp'); im.save(f'{out}/hero/{n}-tall.avif', quality=62, speed=3)
    im.resize((720, 1400), Image.LANCZOS).save(f'{out}/hero/{n}-tall-720.avif', quality=62, speed=3)
def small(f, w):  # the cut-out pots and the plant photos, in the size a phone shows them
    im = Image.open(f'{out}/{f}.webp'); w = w or round(im.width/2); im.resize((w, round(im.height*w/im.width)), Image.LANCZOS).save(f'{out}/{f}-s.webp', quality=76, method=6)
box = 'crop=1260:1440:745:0'  # the bench, the tea table and the wall between the two big plants
def ff(*a): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
def film(i, f, name, crf): ff('-i', i, '-vf', f + ':flags=lanczos', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', '-crf', str(crf), f'static/video/{name}.mp4')
def still():
    with tempfile.TemporaryDirectory() as t: f = os.path.join(t, 'walk.png'); ff('-i', walk, '-frames:v', '1', '-vf', box, f); save(Image.open(f).convert('RGB'), 'walk-phone', 1000)
with ThreadPoolExecutor(4) as ex:
    jobs = [ex.submit(small, 'plants/' + n, 460) for n in ('seagrape', 'muhly-grass', 'firebush', 'saw-palmetto', 'heliconia', 'beach-sunflower')] + [ex.submit(small, 'front/' + n, 400) for n in ('hang', 'lantern', 'leafy', 'near1', 'near2', 'shrub', 'stack')] + [ex.submit(small, f'cut/{n}', 0) for n in ('corner0', 'corner1', 'corner2', 'corner3', 'shelf0', 'shelf1', 'shelf2')] + [ex.submit(one, n) for n in cuts] + [ex.submit(door, n) for n in ('entry', 'entrybare')] + [ex.submit(hero, n) for n in ('back', 'tree', 'front')] + [ex.submit(still),
        ex.submit(film, walk, box + ',scale=960:-2', 'garden-walk-phone', 27), ex.submit(film, walk, 'scale=1280:-2', 'garden-walk-mid', 26), ex.submit(film, evening, 'crop=ih:ih,scale=800:-2', 'evening-lights-phone', 27), ex.submit(film, evening, 'scale=960:-2', 'evening-lights-mid', 27)]
    [j.result() for j in jobs]
