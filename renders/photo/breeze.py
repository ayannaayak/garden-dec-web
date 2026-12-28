"""A seamless 8 second loop of the finished patio with a light breeze: leaves and tree shadows drift a few pixels. python breeze.py LAYERS OUT.mp4 [frame ...]"""
import sys, subprocess, numpy as np, cv2
sys.argv, argv = [sys.argv[0], sys.argv[1], ''], sys.argv
import film as F
L, out, only = argv[1], argv[2], [int(a) for a in argv[3:]]; H, W, k = F.H, F.W, F.k; FPS, N = 30, 240
img = F.state[-1].astype('f'); blur = lambda m, s: cv2.GaussianBlur(m.astype('f'), (0, 0), max(1, s*k)); step = lambda u: (lambda v: v*v*(3-2*v))(np.clip(u, 0, 1))
Y, X = np.mgrid[0:H, 0:W].astype('f'); names = [m['name'] for m in F.meta]; al = {n: F.A[i][..., 3] for i, n in enumerate(names)}
still = np.clip(sum(blur(al[n], 7) for n in ('chair', 'table', 'small', 'lantern'))*2.2, 0, 1)
def plant(n, pivot, reach):
    """Weight for one plant: 0 at its pot rim, growing towards the leaf tips."""
    ys, xs = np.nonzero(al[n] > .5); y0, y1 = ys.min(), ys.max(); rim = y1-(y1-y0)*pivot; w = np.clip(blur(al[n] > .2, 26)*2.4, 0, 1)*step((rim-Y)/max(1, (rim-y0))*1.15); return w*reach
W_ = {'flowers': plant('flowers', .12, 3.2), 'quiver': plant('quiver', .42, 3.0), 'pachira': plant('pachira', .3, 7.5), 'anth': plant('anth', .45, 4.0), 'plant2': plant('plant2', .5, 4.5)}
floor = .775*H; leaf = np.clip(sum(np.clip(blur(al[n], 20)*2, 0, 1) for n in W_), 0, 1); shade = step((X/W-.52)/.16)*step((floor-Y)/(.12*H))*(1-leaf)*9
ph = {n: i*1.7 for i, n in enumerate(W_)}; tau = 2*np.pi
def frame(f):
    a = tau*f/N; dx = np.zeros((H, W), 'f'); dy = dx.copy(); gust = .72+.28*np.sin(a+.6)
    for n, w in W_.items():
        p = ph[n]; s = X/k*.004+Y/k*.0055; dx += w*k*(gust*np.sin(a+p+s*.5)+.32*np.sin(3*a+p*2+s*2.2)+.14*np.sin(5*a+s*7)); dy += w*k*(.28*np.sin(2*a+p+s*1.6)+.12*np.sin(4*a+s*6))
    s = X/k*.0022+Y/k*.003; dx += shade*k*(gust*np.sin(a+s)+.35*np.sin(2*a+1.3+s*2.4)); dy += shade*k*(.35*np.sin(a+2+s*1.4)+.2*np.sin(3*a+s*3))
    dx *= 1-still; dy *= 1-still; return cv2.remap(img, X-dx, Y-dy, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT_101)
dither = np.random.default_rng(1).random((H, W, 1), 'f')-.5; enc = lambda im: np.clip(im*255+.5+dither*.9, 0, 255).astype('u1')
if only:
    from PIL import Image
    for f in only: Image.fromarray(enc(frame(f))).save(f'{out}{f}.png')
else:
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    for f in range(N): p.stdin.write(enc(frame(f)).tobytes())
    p.stdin.close(); print('seconds', N/FPS, 'exit', p.wait())
