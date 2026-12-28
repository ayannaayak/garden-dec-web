"""Trims front.py renders, bakes in a soft shadow and saves them for the page. python web_front.py IN_DIR OUT_DIR  -> <name>.webp and front.json"""
import sys, json, os, numpy as np
from PIL import Image, ImageEnhance, ImageFilter
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True); info = {}
# name: (web width, shadow strength, how far the shadow falls, standing on something?, side that runs off the screen)
kinds = dict(lantern=(560, .34, .03, 1, 0), stack=(520, .34, .03, 1, 0), leafy=(560, .34, .03, 1, 0), shrub=(420, .34, .04, 1, 0), hang=(480, .26, .05, 0, 0), near1=(860, .22, .06, 0, 1), near2=(700, .2, .07, 0, 1))
tone = dict(hang=1.22, lantern=.8, near2=1.12)  # the basket hangs over white, the lanterns stand in an evening picture
for n, (W, dark, far, stands, off) in kinds.items():
    if not os.path.exists(f'{src}/{n}.png'): print('missing', n); continue
    im = Image.open(f'{src}/{n}.png').convert('RGBA'); a = np.asarray(im)[..., 3]; ys, xs = np.where(a > 24); x0, x1, y0, y1 = int(xs.min()), int(xs.max())+1, int(ys.min()), int(ys.max())+1; im = im.crop((x0, y0, x1, y1))
    if n in tone: al = im.getchannel('A'); im = ImageEnhance.Brightness(im.convert('RGB')).enhance(tone[n]).convert('RGBA'); im.putalpha(al)
    k = W/im.width; im = im.resize((W, round(im.height*k)), Image.LANCZOS); d = round(W*far); blur = d*.8; p = round(d+blur*2)
    top = 0 if n == 'hang' else p; left = p; w, h = W+left+(0 if off else p), im.height+top+(0 if stands else p)
    sh = Image.new('L', (w+p, h+p), 0); sh.paste(im.getchannel('A'), (left+d, top+d)); sh = sh.filter(ImageFilter.GaussianBlur(blur)).crop((0, 0, w, h)).point(lambda v: round(v*dark))
    o = Image.merge('RGBA', [Image.new('L', (w, h), c) for c in (13, 40, 31)]+[sh]); o.alpha_composite(im, (left, top)); o.save(f'{out}/{n}.webp', quality=86, alpha_quality=88, method=6)
    info[n] = dict(w=w, h=h, side=round(p/w*100, 2)); print(n, w, h, os.path.getsize(f'{out}/{n}.webp')//1024, 'KB')
json.dump(info, open(f'{out}/front.json', 'w'), indent=1)
