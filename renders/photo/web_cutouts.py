"""Splits cutouts.py renders into single pots for the page. python web_cutouts.py IN_DIR OUT_DIR  -> <group><i>.webp and cutouts.json"""
import sys, json, os, numpy as np, cv2
from PIL import Image
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True); info = {}
for g in ('shelf', 'corner'):
    a = np.asarray(Image.open(f'{src}/{g}.png').convert('RGBA')).copy(); solid = (a[..., 3] > 20).astype('u1'); ys, xs = np.where(solid); X0, X1, Y0, Y1 = xs.min(), xs.max()+1, ys.min(), ys.max()+1
    n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(solid, np.ones((5, 5), 'u1'))); big = sorted([i for i in range(1, n) if st[i, 4] > 9000], key=lambda i: st[i, 0]); parts = []; near = np.zeros_like(lab)
    cx = {i: st[i, 0]+st[i, 2]/2 for i in big}
    for i in range(1, n): near[lab == i] = i if i in big else min(big, key=lambda b: abs(cx[b]-(st[i, 0]+st[i, 2]/2)))
    for k, i in enumerate(big):
        c = a.copy(); c[near != i] = 0; y, x = np.where(c[..., 3] > 2); x0, x1, y0, y1 = int(x.min()), int(x.max())+1, int(y.min()), int(y.max())+1; im = Image.fromarray(c[y0:y1, x0:x1]); im.save(f'{out}/{g}{k}.webp', quality=86, alpha_quality=90, method=6)
        r = lambda v, d: round(float(v)/float(d)*100, 2); parts.append(dict(l=r(x0-X0, X1-X0), b=r(Y1-y1, Y1-Y0), w=r(x1-x0, X1-X0), pw=x1-x0, ph=y1-y0))
    info[g] = dict(ratio=round(float((X1-X0)/(Y1-Y0)), 4), parts=parts)
json.dump(info, open(f'{out}/cutouts.json', 'w'), indent=1); print(json.dumps(info))
