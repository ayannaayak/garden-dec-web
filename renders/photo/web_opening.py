"""Saves opening.py renders for the page. python web_opening.py WIDE_DIR TALL_DIR OUT_DIR"""
import sys, os
from PIL import Image
wide, tall, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True)
for n in ('back', 'tree', 'front'):
    for d, ws in ((wide, (1600, 2560)), (tall, (1080,))):
        im = Image.open(f'{d}/{n}.png').convert('RGB' if n == 'back' else 'RGBA')
        for w in ws:
            f = f"{out}/{n}-{'tall' if d == tall else w}.webp"; im.resize((w, round(im.height*w/im.width)), Image.LANCZOS).save(f, quality=84, alpha_quality=90, method=6); print(f, os.path.getsize(f)//1024, 'KB')
