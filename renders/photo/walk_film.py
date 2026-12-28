"""Turns the layers from walk.py into the slow walk: 12 seconds, there and back, so it loops without a jump. python walk_film.py LAYERS OUT.mp4 [frame ...]  (frame numbers: save stills instead)"""
import sys, json, subprocess, numpy as np, cv2
from concurrent.futures import ThreadPoolExecutor
L, out, only = sys.argv[1], sys.argv[2], [int(a) for a in sys.argv[3:]]; cv2.setNumThreads(1)
FPS, N, REACH = 30, 360, .22  # REACH: metres the camera moves to each side
rd = lambda n: cv2.imread(f'{L}/{n}.png', cv2.IMREAD_UNCHANGED).astype('f')/255
back = rd('back'); H, WW = back.shape[:2]; k = H/1440; W = int(2560*k); F, CAMH, SHIFT = 2560*k, 1.18, -.02
x0 = (WW-W)/2; Y, X = np.mgrid[0:H, 0:W].astype('f')
# distance of the wall and of every row of the floor
hor = H/2+SHIFT*WW; rows = np.arange(H)-hor; Z = np.full(H, 5.0, 'f'); d = rows > 0; Z[d] = np.minimum(5.0, F*CAMH/rows[d]); Z = Z[:, None]
G = []
for m in json.load(open(f'{L}/meta.json')):
    a = rd(m['name']); ys, xs = np.nonzero(a[..., 3] > .002); y0, y1, u0, u1 = max(0, ys.min()-12), min(H, ys.max()+12), max(0, xs.min()-12), min(WW, xs.max()+12); c = a[y0:y1, u0:u1]
    pm = np.dstack([c[..., :3]*c[..., 3:], c[..., 3]]); pm = cv2.GaussianBlur(pm, (0, 0), 5*k) if m['name'].startswith('near') else pm; h, w = pm.shape[:2]; lift = np.clip((h-np.arange(h))/h, 0, 1)[:, None]**1.6
    G.append((m['name'], m['z'], y0, u0, pm, lift))
SWAY = dict(tree=5.5, quiver=1.6, anth=2.6, fern=2.4, leafy=2.6, striped=2.6, flowers=2.2, near1=7, near2=7); tau = 2*np.pi
def frame(f):
    a = tau*f/N; tx = -REACH*np.cos(a); img = cv2.remap(back, (X+x0+F*tx/Z).astype('f'), Y, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    for i, (n, z, y0, u0, pm, lift) in enumerate(G):
        h, w = pm.shape[:2]; pos = u0-x0-F*tx/z; l, r = int(max(0, np.floor(pos))), int(min(W, np.ceil(pos+w)))
        if r <= l: continue
        gx, gy = np.meshgrid(np.arange(l, r, dtype='f')-pos, np.arange(h, dtype='f'))
        if n in SWAY:  # a breath of wind: the pot stays, the leaf tips drift a few pixels
            s = SWAY[n]*k*lift; gx = gx-s*(np.sin(2*a+i)+.3*np.sin(5*a+i*2+gy/k*.006)); gy = gy-s*.22*np.sin(3*a+i+gx/k*.008)
        o = np.clip(cv2.remap(pm, gx.astype('f'), gy.astype('f'), cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT), 0, 1); q = img[y0:y0+h, l:r]; img[y0:y0+h, l:r] = q*(1-o[..., 3:])+o[..., :3]
    return img
dither = np.random.default_rng(1).random((H, W, 1), 'f')-.5; enc = lambda im: np.clip(im*255+.5+dither*.9, 0, 255).astype('u1')
if only:
    for f in only: cv2.imwrite(f'{out}{f}.png', enc(frame(f)))
else:
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    with ThreadPoolExecutor(4) as ex:
        for s in range(0, N, 16):
            for im in ex.map(lambda f: enc(frame(f)).tobytes(), range(s, min(N, s+16))): p.stdin.write(im)
    p.stdin.close(); print('seconds', N/FPS, 'exit', p.wait())
