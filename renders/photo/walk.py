"""The slow walk past a finished garden, in layers. The camera only slides sideways, so every layer shifts by its distance and nothing else changes.
python walk.py draft OUT.png SCALE SPP          one wide picture of everything
python walk.py layers OUT_DIR SCALE SPP [i ...] back.png and one see-through picture per group, plus meta.json with each distance; walk_film.py turns them into the film"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import scenes as S
from kit import *
from bpy_extras.object_utils import world_to_camera_view as w2c
GREEN, WHITE, CORAL, PILLOW = S.GREEN, S.WHITE, S.CORAL, S.PILLOW
W, H, F, CAM, SHIFT = 3840, 1440, 2560, (0, -5.0, 1.18), -.02  # F: focal length in pixels at full size
G = []
def group(name, y, f):
    b = set(bpy.data.objects); f(); G.append((name, CAM[1]*-1+y, [o for o in bpy.data.objects if o not in b and o.type == 'MESH' and o.name not in S.SRC()]))
def pot(x, y, s, tint, plant, parts, ro, sc, dz=0): z = clay((x, y, dz), s, tint); put(plant, parts, z, ro, sc)
def garden():
    reset(); G.clear(); st = tinted(tex('white_stucco'), '#ffcf95', 'stucco', val=1.6); t = tinted(tex('terracotta_floor_tiles'), '#ffd9c0', 'terra', sat=.8, val=2.1)
    slab((-9, 0, 0), (18, 0, 0), (0, 0, 5), st, 2); slab((-9, -9, 0), (18, 0, 0), (0, 9, 0), t, 2.1); box((0, -.02, .07), (18, .05, .14), tinted(tex('white_stucco'), '#fff3e2', 'skirt', val=1.4), .006)
    S.canopy((-.5, -3.4, 4.9), 70, 1.05); sky('kloofendal_48d_partly_cloudy_puresky', '4k', 236, .85)
    group('tree', -.5, lambda: pot(-2.0, -.5, 2.35, None, 'pachira_aquatica_01', ['leaves_d', 'bark_d'], 20, 1.45))
    group('quiver', -.46, lambda: pot(1.86, -.46, 2.1, WHITE, 'quiver_tree_02', ['LOD0'], 60, 1.1))
    group('anth', -.55, lambda: pot(2.95, -.55, 2.2, None, 'anthurium_botany_01', ['01_a'], 0, 1.35))
    def seat():
        put('painted_wooden_bench', None, (.5, -.42, 0), 0, 1.0, tint=('#3f8f78', 'greenbench', 1, 0, 2.6)); put('throw_pillows_01', ['pillow02'], (.2, -.44, .47), 6, .72, (0, 0), PILLOW, center='floor')
    group('bench', -.42, seat)
    group('fern', -.95, lambda: (put('wicker_basket_02', ['base'], (-2.72, -.95, 0), 0, 1.7), put('fern_02', ['_c'], (-2.72, -.95, .28), 30, .85)))
    group('leafy', -.72, lambda: put('potted_plant_02', None, (2.42, -.78, 0), 80, 1.2))
    def tea():
        put('folding_wooden_stool', None, (-.5, -.72, 0), 14, .92)
        for p, x, y, zz, ro in (('teapot_01', -.56, -.68, 0, 30), ('teapot_01_lid', -.56, -.68, 0, 30), ('saucer_circular_04', -.38, -.82, 0, 0), ('cup_small_01', -.38, -.82, .008, 60)): put('tea_set_01', ['tea_set_01_'+p], (x, y, .406+zz), ro, 1.0)
    group('tea', -.72, tea)
    group('striped', -1.0, lambda: pot(-1.32, -1.0, 1.6, GREEN, 'calathea_orbifolia_01', ['_a'], 40, 1.2))
    def flowers():
        z = clay((1.42, -1.02, 0), 1.35, CORAL)
        for k, (x, y, ro, sc) in enumerate([(0, 0, 0, 1.25), (.06, .04, 120, 1.1), (-.06, .03, 240, 1.15)]): put('periwinkle_plant', [f'0{1+k%2}_LOD0'], (1.42+x, -1.02+y, z[2]), ro, sc, key='fl')
    group('flowers', -1.02, flowers)
    group('lantern', -1.2, lambda: put('wooden_lantern_01', None, (-.92, -1.2, 0), 25, .95))
    group('can', -1.2, lambda: put('watering_can_metal_01', None, (1.08, -1.2, 0), 200, 1.0))
    group('near1', -3.2, lambda: pot(-1.3, -3.2, 1.8, None, 'anthurium_botany_01', ['01_a'], 120, 1.3, -.06))
    group('near2', -3.3, lambda: pot(1.36, -3.3, 1.9, None, 'calathea_orbifolia_01', ['_b'], 200, 1.35, .1))
    c = cam(CAM, (0, 0, CAM[2]), 36*F/W, fstop=.5, focus=4.3, shift=(0, SHIFT)); return c
if __name__ == '__main__':
    kind, out, sc, spp = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]); garden(); setup(int(W*sc), int(H*sc), spp, .3); s = bpy.context.scene; r = s.render
    if kind == 'draft': shot(out)
    else:
        os.makedirs(out, exist_ok=True); only = set(sys.argv[5:]); every = [o for g in G for o in g[2]]; room = [o for o in s.collection.all_objects if o.type == 'MESH' and o not in every]
        json.dump([dict(name=n, z=z) for n, z, _ in G], open(f'{out}/meta.json', 'w'))
        for o in every: o.visible_camera = False
        if not only or 'back' in only: r.image_settings.color_mode = 'RGB'; shot(f'{out}/back.png')
        r.film_transparent = True; r.image_settings.color_mode = 'RGBA'; r.use_border = True; r.use_crop_to_border = False
        for o in room: o.visible_camera = False
        for n, z, obs in G:
            if only and n not in only: continue
            for o in obs: o.visible_camera = True
            bpy.context.view_layer.update(); P = [w2c(s, s.camera, o.matrix_world @ V(c)) for o in obs for c in o.bound_box]; m = .06 if n.startswith('near') else .015; k = lambda v: max(0, min(1, v))
            r.border_min_x, r.border_max_x = k(min(p.x for p in P)-m), k(max(p.x for p in P)+m); r.border_min_y, r.border_max_y = k(min(p.y for p in P)-m*2), k(max(p.y for p in P)+m*2); shot(f'{out}/{n}.png')
            for o in obs: o.visible_camera = False
        print('LAYERS DONE')
