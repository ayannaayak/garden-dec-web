"""Assembles the 'patio decorates itself' film from layers.py output. python film.py LAYERS OUT.mp4 [frame ...]  (frame numbers: save stills instead)"""
import sys, json, os, subprocess, numpy as np, cv2
from PIL import Image
L, out, only = sys.argv[1], sys.argv[2], [int(a) for a in sys.argv[3:]]
rd = lambda n: np.asarray(Image.open(f'{L}/{n}.png'), 'f')/255
meta = json.load(open(f'{L}/meta.json')); s0 = rd('s0'); H, W = s0.shape[:2]; k = H/1440; FPS = 30
def px(b, pad=0): return max(0, int(b[0]*W)-pad), max(0, int((1-b[3])*H)-pad), min(W, int(np.ceil(b[2]*W))+pad), min(H, int(np.ceil((1-b[1])*H))+pad)
def feather(b):
    """Weight that fades to 0 at the crop's inner edges, so no seam shows."""
    x0, y0, x1, y1 = px(b); x1 = min(x1, int(b[2]*W)); y1 = min(y1, int((1-b[1])*H)); f = max(2, int(44*k)); X, Y = np.arange(W), np.arange(H); r = lambda d: np.clip(d/f, 0, 1)
    wx = np.minimum(r(X-x0) if b[0] > 0 else 1., r(x1-1-X) if b[2] < 1 else 1.); wy = np.minimum(r(Y-y0) if b[3] < 1 else 1., r(y1-1-Y) if b[1] > 0 else 1.); w = np.outer(np.broadcast_to(wy, H), np.broadcast_to(wx, W)).astype('f'); return w*w*(3-2*w)
# finished state after each item
state, B, A = [s0], [], []
for i, m in enumerate(meta):
    b = rd(f'b{i}'); a = rd(f'a{i}'); w = feather(m['b'])[..., None]; bg = state[-1]*(1-w)+b*w; B.append(bg); A.append(a); state.append(bg*(1-a[..., 3:])+a[..., :3]*a[..., 3:])
if __name__ == '__main__':
    HOLD0, GAP, FALL, SETTLE = 24, 21, 11, 13; start = [HOLD0+i*GAP for i in range(len(A))]; N = start[-1]+FALL+SETTLE+75
    def pose(t):
        """Height above the floor (0..1 of the drop) and squash, t in frames since the item set off."""
        if t < FALL: u = t/FALL; return 1-u*u, 1+.03*u
        u = (t-FALL)/SETTLE
        if u >= 1: return 0, 1
        return .035*np.sin(np.pi*min(1, u*1.6))*(1-u), 1-.045*np.exp(-4*u)*np.cos(u*9)
    layers = []
    for m, a in zip(meta, A):
        x0, y0, x1, y1 = px(m['a']); c = a[y0:y1, x0:x1]; layers.append(np.dstack([c[..., :3]*c[..., 3:], c[..., 3]]))
    def over(img, i, t):
        """Draws item i at its place in the fall, with smooth motion blur."""
        lift, sq = pose(t); x0, y0, x1, y1 = px(meta[i]['a']); pm = layers[i]; h, w = pm.shape[:2]; base = h-.03*H; drop = .42*H+h*.25
        X, Y = np.meshgrid(np.arange(w, dtype='f'), np.arange(y1, dtype='f')-y0); l = cv2.remap(pm, (w/2+(X-w/2)/(1 if meta[i]['a'][2] >= 1 else 2-sq)).astype('f'), (base+(Y-base+lift*drop)/sq).astype('f'), cv2.INTER_LINEAR if t < FALL else cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT)
        if t < FALL:  # half-frame shutter, like a film camera
            v = max(1, int(t/FALL/FALL*drop)); l = cv2.blur(l, (1, v), borderType=cv2.BORDER_REPLICATE)
        l = np.clip(l, 0, 1); img = img.copy(); r = img[:y1, x0:x1]; img[:y1, x0:x1] = r*(1-l[..., 3:])+l[..., :3]; return img
    def frame(f):
        i = max([j for j, s in enumerate(start) if f >= s], default=-1)
        if i < 0: return s0
        t = f-start[i]
        if t >= FALL+SETTLE: return state[i+1]
        sh = min(1, t/FALL)**2.2; return over(state[i]*(1-sh)+B[i]*sh, i, t)
    rng = np.random.default_rng(1); dither = (rng.random((H, W, 1), 'f')-.5)
    enc = lambda im: np.clip(im*255+.5+dither*.9, 0, 255).astype('u1')
    if only:
        for f in only: Image.fromarray(enc(frame(f))).save(f'{out}{f}.png')
    else:
        p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
        for f in range(N): p.stdin.write(enc(frame(f)).tobytes())
        p.stdin.close(); print('frames', N, 'seconds', N/FPS, 'exit', p.wait())
