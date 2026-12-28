"""The first screen, in layers so the headline can stand between them. python opening.py wide|tall SCALE SPP OUT_DIR
back.png: wall, floor and every shadow, with the objects left out. tree.png: the big tree alone, so it can sway. front.png: everything else, see-through."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import scenes as S
from kit import *
kind, sc, spp, out = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; os.makedirs(out, exist_ok=True)
reset(); S.GROUPS.clear(); S.shell(); room = [o for o in bpy.context.scene.collection.all_objects if o.type == 'MESH']
S.pot0(); S.dress(); S.canopy((.35, -3.3, 4.55), 40, 1.0); sky('kloofendal_48d_partly_cloudy_puresky', '4k', 235, .85)
named = lambda n: [o for o in bpy.data.objects if o.name.split('.')[0] == n and o.type == 'EMPTY']
if kind == 'wide':
    w, h = 2560, 1520; cam((.12, -6.0, 1.3), (.12, 0, 1.04), 36)
    for o in named('pachira_aquatica_01'): o.scale = (1.42,)*3; o.location.x += .1
else:
    w, h = 1080, 2100; cam((1.32, -6.4, 1.3), (1.32, 0, 1.3), 37, shift=(0, .085))
    for o in named('pachira_aquatica_01'): o.scale = (1.72,)*3; o.location.x += .2
dx, qs = (.36, 1.12) if kind == 'wide' else (.3, .9)  # the palm stands clear of the table
for o in named('quiver_tree_02'): o.scale = (qs,)*3; o.location.x += dx
for o in named('planter_pot_clay'):
    if abs(o.location.x-1.22) < .01: o.location.x += dx
for o in bpy.data.objects:
    if o.name.startswith('Circle') and abs(o.location.x-1.22) < .01: o.location.x += dx  # its soil
setup(int(w*sc), int(h*sc), spp, .25); s = bpy.context.scene; r = s.render; canopy = {o.name for o in s.collection.all_objects if o.name.startswith('island')}
things = [o for o in s.collection.all_objects if o.type == 'MESH' and o not in room and o.name not in canopy]
def of(o):
    while o.parent: o = o.parent
    return o.name.split('.')[0]
tree = [o for o in things if of(o) == 'pachira_aquatica_01']; rest = [o for o in things if o not in tree]
def show(obs, on):
    for o in obs: o.visible_camera = on
show(things, False); r.image_settings.color_mode = 'RGB'; shot(f'{out}/back.png')
show(room, False); r.film_transparent = True; r.image_settings.color_mode = 'RGBA'
show(tree, True); shot(f'{out}/tree.png'); show(tree, False); show(rest, True); shot(f'{out}/front.png'); print('OPENING DONE', len(tree), len(rest))
