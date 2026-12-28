"""A seamless 8 second loop of the first screen's wall: the tree shadows drift as if in a light breeze. python drift.py back.png OUT.mp4 WIDTH"""
import sys, subprocess, numpy as np, cv2
src, out, W = sys.argv[1], sys.argv[2], int(sys.argv[3]); img = cv2.cvtColor(cv2.imread(src), cv2.COLOR_BGR2RGB); H = round(img.shape[0]*W/img.shape[1]/2)*2
img = cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA).astype('f')/255; k = W/2560; FPS, N, tau = 30, 240, 2*np.pi
step = lambda u: (lambda v: v*v*(3-2*v))(np.clip(u, 0, 1)); Y, X = np.mgrid[0:H, 0:W].astype('f')
w = step((X/W-.55)/.16)*step((.74*H-Y)/(.16*H))*10*k  # nothing moves on the floor or on the plain half of the wall
def frame(f):
    a = tau*f/N; g = .72+.28*np.sin(a+.6); s = X/k*.0022+Y/k*.003
    dx = w*(g*np.sin(a+s)+.35*np.sin(2*a+1.3+s*2.4)+.12*np.sin(5*a+s*6)); dy = w*(.35*np.sin(a+2+s*1.4)+.2*np.sin(3*a+s*3))
    return cv2.remap(img, (X-dx).astype('f'), (Y-dy).astype('f'), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT_101)
dither = np.random.default_rng(1).random((H, W, 1), 'f')-.5
p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
for f in range(N): p.stdin.write(np.clip(frame(f)*255+.5+dither*.9, 0, 255).astype('u1').tobytes())
p.stdin.close(); print(W, H, 'exit', p.wait())
