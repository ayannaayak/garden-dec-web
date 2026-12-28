"""Renders the pieces the films are assembled from.
python layers.py patio OUT SCALE SPP   -> s0.png, then a<i>.png (item alone, see-through) and b<i>.png (its shadow on everything before it)
python layers.py lights OUT SCALE SPP sky string0 ...  -> <name>.exr, the courtyard lit by one set of lights at a time"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import scenes as S
from kit import *
from bpy_extras.object_utils import world_to_camera_view as w2c
mode, out, sc, spp = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]); os.makedirs(out, exist_ok=True)

def bbox(obs):
    s = bpy.context.scene; bpy.context.view_layer.update(); P = [w2c(s, s.camera, o.matrix_world @ V(c)) for o in obs if o.type == 'MESH' for c in o.bound_box]
    return min(p.x for p in P), min(p.y for p in P), max(p.x for p in P), max(p.y for p in P)
def border(x0, y0, x1, y1):
    r = bpy.context.scene.render; r.use_border = True; r.use_crop_to_border = False; c = lambda v: max(0, min(1, v)); r.border_min_x, r.border_min_y, r.border_max_x, r.border_max_y = c(x0), c(y0), c(x1), c(y1); return [c(x0), c(y0), c(x1), c(y1)]
if mode == 'patio':
    S.patio(); w, h = 2560, 1440; setup(int(w*sc), int(h*sc), spp, .25); s = bpy.context.scene; r = s.render; G = S.GROUPS; meta = []
    every = [o for g in G for o in g[1]]; room = [o for o in s.collection.all_objects if o.type == 'MESH' and o not in every]
    for o in every: o.hide_render = True
    r.image_settings.color_mode = 'RGB'; shot(f'{out}/s0.png')
    for i, (name, obs) in enumerate(G):
        for o in obs: o.hide_render = False
        x0, y0, x1, y1 = bbox(obs)
        # the item by itself
        r.film_transparent = True; r.image_settings.color_mode = 'RGBA'; earlier = [o for g in G[:i] for o in g[1]]
        for o in room+earlier: o.visible_camera = False
        a = border(x0-.02, y0-.03, x1+.02, y1+.03); shot(f'{out}/a{i}.png')
        # everything before it, with its shadow already falling
        r.film_transparent = False; r.image_settings.color_mode = 'RGB'
        for o in room+earlier: o.visible_camera = not o.name.startswith('island')
        for o in obs: o.visible_camera = False
        b = border(x0-.06, y0-.05, x1+.2, y1+.08); shot(f'{out}/b{i}.png')
        for o in obs: o.visible_camera = True
        meta.append(dict(name=name, a=a, b=b)); json.dump(meta, open(f'{out}/meta.json', 'w'))
else:
    for g in sys.argv[5:]:
        S.courtyard(g); setup(int(2560*sc), int(1707*sc), spp); im = bpy.context.scene.render.image_settings; im.file_format = 'OPEN_EXR'; im.color_depth = '16'; im.color_mode = 'RGB'; shot(f'{out}/{g}.exr')
print('LAYERS DONE')
