"""Assembles the 'evening lights' film: mixes one render per set of lights, like dimmers. python evening.py LAYERS OUT.mp4 [frame ...]   needs: pip install opencolorio"""
import sys, os, glob, subprocess, numpy as np, cv2, bpy, PyOpenColorIO as OCIO
L, out, only = sys.argv[1], sys.argv[2], [int(a) for a in sys.argv[3:]]; FPS, N = 30, 300
def load(n):
    if not os.path.exists(f'{L}/{n}.exr'): return None
    im = bpy.data.images.load(f'{L}/{n}.exr'); w, h = im.size; a = np.empty(w*h*4, 'f'); im.pixels.foreach_get(a); return a.reshape(h, w, 4)[::-1, :, :3].copy()
G = {n: load(n) for n in ('sky', 'string0', 'string1', 'string2', 'candles')}; G = {n: v for n, v in G.items() if v is not None}; H, W = G['sky'].shape[:2]; H -= H % 2; G = {n: v[:H] for n, v in G.items()}
def glow(v):
    """Soft warm halo round the bulbs and flames, as a camera lens gives."""
    hot = np.minimum(np.maximum(v-1.2, 0), 6); q = cv2.resize(hot, (W//4, H//4), interpolation=cv2.INTER_AREA); k = W/2560; h = sum(cv2.GaussianBlur(q, (0, 0), r*k/4)*w for r, w in ((14, .10), (46, .16), (130, .22))); return v+cv2.resize(h, (W, H), interpolation=cv2.INTER_LINEAR)*np.array([1.15, .78, .45], 'f')
G = {n: v if n == 'sky' else glow(np.ascontiguousarray(v)).astype('f') for n, v in G.items()}
cfg = OCIO.Config.CreateFromFile(glob.glob(os.path.join(bpy.utils.resource_path('LOCAL'), 'datafiles/colormanagement/config.ocio'))[0])
tr = OCIO.GroupTransform([OCIO.LookTransform(src='Linear Rec.709', dst='Linear Rec.709', looks='AgX - Medium High Contrast', skipColorSpaceConversion=False), OCIO.DisplayViewTransform(src='Linear Rec.709', display='sRGB', view='AgX')]); cpu = cfg.getProcessor(tr).getDefaultCPUProcessor()
ease = lambda t, a, b: (lambda u: u*u*(3-2*u))(np.clip((t-a)/(b-a), 0, 1))
rng = np.random.default_rng(4); nz = np.convolve(rng.random(N+40), np.hanning(7)/np.hanning(7).sum(), 'same')[20:]; dither = (rng.random((H, W, 1), 'f')-.5)
def bulb(t, on):
    """Old-style bulb: a quick overshoot, one dip, then steady."""
    u = t-on; return 0 if u < 0 else min(1, u/.07)*(1+.35*np.exp(-u*7)-.45*np.exp(-((u-.16)/.045)**2))
def frame(f):
    t = f/FPS; d = ease(t, .3, 3.4); day, night = np.array([2.6, 2.05, 1.75]), np.array([.4, .54, .92]); im = G['sky']*(day*(1-d)+night*d).astype('f')
    if 'candles' in G: im = im+G['candles']*np.float32(2.4*ease(t, 1.5, 2.3)*(.88+.24*nz[f]))
    for i, on in enumerate((2.7, 3.25, 3.8)):
        if f'string{i}' in G: im = im+G[f'string{i}']*np.float32(2.7*bulb(t, on))
    im = np.ascontiguousarray(im*np.float32(1.25), 'f'); cpu.applyRGB(im); return np.clip(im*255+.5+dither*.9, 0, 255).astype('u1')
if only:
    from PIL import Image
    for f in only: Image.fromarray(frame(f)).save(f'{out}{f}.png')
else:
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    for f in range(N): p.stdin.write(frame(f).tobytes())
    p.stdin.close(); print('seconds', N/FPS, 'exit', p.wait())
