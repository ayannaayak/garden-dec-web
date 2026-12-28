"""One patio in three sets of colours, from the same spot. python looks.py coral|white|green SCALE SPP OUT.png"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import scenes as S
from kit import *
name, sc, spp, out = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
clayw = lambda c, n, v: (c, n, 1, 0, v)
if name == 'white': S.PINK, S.GREEN, S.CORAL, S.WHITE, S.PILLOW = '#fff0d8', clayw('#e9d9c2', 'sandclay', 3.0), clayw('#fbf3e8', 'whiteclay2', 3.4), clayw('#fbf3e8', 'whiteclay', 3.4), ('#efe2cc', 'pillow', .8, .15, 1.7)
if name == 'green': S.PINK, S.GREEN, S.WHITE, S.PILLOW = '#2f7355', clayw('#f0b13f', 'sunclay', 3.0), clayw('#ee7f68', 'coralclay', 3.0), ('#f3bf5a', 'pillow', .75, .4, 1.7)
plain, S.clay = S.clay, lambda loc, s=1.0, tint=None, *a, **k: plain(loc, s, tint or {'white': clayw('#f4dcc0', 'paleclay', 3.0), 'green': S.WHITE}.get(name), *a, **k)  # the plain clay pots change too
S.reset(); S.GROUPS.clear(); S.shell(); S.pot0(); S.dress(); S.canopy((.35, -3.3, 4.55), 40, 1.0); sky('kloofendal_48d_partly_cloudy_puresky', '4k', 235, .85)
cam((1.05, -5.0, 1.25), (1.05, 0, .98), 38); setup(int(2560*sc), int(1440*sc), spp, {'white': .45}.get(name, .25)); shot(out)
