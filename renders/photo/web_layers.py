"""Turns layers.py output into the see-through pictures the scrolling patio is built from.
python web_layers.py LAYERS OUT   -> item0..8 and shade0..8 in two sizes, sketch, and layers.json with where each one sits (percent)"""
import sys, os, json, numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
L, OUT = sys.argv[1], sys.argv[2]; sys.argv = ['film', L, 'x']
from film import state, B, A, meta, H, W, px
from PIL import Image
os.makedirs(OUT, exist_ok=True); info = []; total = {2560: 0, 1280: 0}
def save(rgba, box, name, q):
    x0, y0, x1, y1 = box; im = Image.fromarray(np.clip(rgba[y0:y1, x0:x1]*255+.5, 0, 255).astype('u1'), 'RGBA')
    for w in (2560, 1280):
        k = w/2560; f = f'{OUT}/{name}-{w}.webp'; (im if k == 1 else im.resize((max(1, round(im.width*k)), max(1, round(im.height*k))), Image.LANCZOS)).save(f, quality=q, alpha_quality=80, method=6); total[w] += os.path.getsize(f)
    x0, y0, x1, y1 = map(int, box); return dict(l=round(x0/W*100, 3), t=round(y0/H*100, 3), w=round((x1-x0)/W*100, 3), h=round((y1-y0)/H*100, 3), pw=x1-x0, ph=y1-y0)
def tight(al, pad=6):
    ys, xs = np.where(al > .02); return max(0, xs.min()-pad), max(0, ys.min()-pad), min(W, xs.max()+pad), min(H, ys.max()+pad)
sketch = np.zeros((H, W), 'f')
for i, m in enumerate(meta):
    a = A[i]; it = save(a, tight(a[..., 3]), f'item{i}', 84)
    # shadow: the darkest-channel loss as opacity, so laying it over the earlier picture gives the shadowed one back
    S, T = state[i], B[i]; S = cv2.GaussianBlur(S, (0, 0), 2.2); T = cv2.GaussianBlur(T, (0, 0), 2.2); al = np.clip((S-T)/np.maximum(S, .06), 0, 1).max(2); g = np.clip((al-.018)/.05, 0, 1); al = al*g*g*(3-2*g)
    col = np.clip((T-S*(1-al[..., None]))/np.maximum(al[..., None], .02), 0, 1)*(al[..., None] > .01); sh = save(np.dstack([col, al]), tight(al), f'shade{i}', 60)
    # sketch: outline plus the strongest inner lines
    g8 = (np.clip((a[..., :3]*a[..., 3:]+(1-a[..., 3:])*.5).mean(2), 0, 1)*255).astype('u1'); g8 = cv2.bilateralFilter(g8, 9, 45, 7); e = cv2.Canny(g8, 60, 150).astype('f')/255; al8 = (a[..., 3] > .5).astype('u1'); inn = cv2.erode(al8, np.ones((3, 3), 'u1')); ol = (inn-cv2.erode(inn, np.ones((3, 3), 'u1'))).astype('f'); e = e*inn  # lines stay inside the item, so the real one covers them
    sketch *= 1-(a[..., 3] > .5); sketch = np.maximum(sketch, np.maximum(ol, e*.55))
    info.append(dict(name=m['name'], item=it, shade=sh))
sk = np.clip(cv2.GaussianBlur(cv2.dilate(sketch, np.ones((2, 2), 'u1')), (0, 0), .7)*1.3, 0, 1); info.append(dict(name='sketch', item=save(np.dstack([np.ones((H, W, 3), 'f'), sk]), tight(sk), 'sketch', 50)))
json.dump(info, open(f'{OUT}/layers.json', 'w'), indent=1); print({k: v//1024 for k, v in total.items()}, 'KB')
# proof: put it all together the way a browser would and compare
im = state[0].copy()
for i, d in enumerate(info[:-1]):
    for n in ('shade', 'item'):
        x, y = round(d[n]['l']*W/100), round(d[n]['t']*H/100); p = np.asarray(Image.open(f'{OUT}/{n}{i}-2560.webp').convert('RGBA'), 'f')/255; r = im[y:y+p.shape[0], x:x+p.shape[1]]; r[:] = r*(1-p[..., 3:])+p[..., :3]*p[..., 3:]
print('mean difference from the real render, of 255:', round(float(np.abs(im-state[-1]).mean()*255), 2)); Image.fromarray((im*255).astype('u1')).resize((1280, 720)).save(f'{OUT}/proof.png')
mid = state[0]*(1-sk[..., None]*.9)+sk[..., None]*.9; Image.fromarray((np.clip(mid, 0, 1)*255).astype('u1')).resize((1280, 720)).save(f'{OUT}/sketchproof.png')
