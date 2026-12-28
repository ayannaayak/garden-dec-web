import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
PINK = '#f79a85'; WHITE = ('#fbf3e8', 'whiteclay', 1, 0, 3.4); GREEN = ('#2a6b58', 'greenclay', 1, 0, 2.6, 0, .35); CORAL = ('#ee7f68', 'coralclay', 1, 0, 3.0, 0, .4); PILLOW = ('#f4c9a4', 'pillow', .5, .7, 1.4)

def shell(x0=-6, x1=6):
    slab((x0, 0, 0), (x1-x0, 0, 0), (0, 0, 5), tinted(tex('painted_plaster_wall'), PINK, 'pinkwall', val=2.25, rough=.92), 2.6, name='wall')
    slab((x0, -9, 0), (x1-x0, 0, 0), (0, 9, 0), tinted(tex('floor_tiles_06'), '#ffeadb', 'floor', sat=.6, val=1.75), 2.4, (.0, .02), name='floor')
    box(((x0+x1)/2, -.012, .05), (x1-x0, .024, .1), tinted(tex('painted_plaster_wall'), '#f6ece0', 'skirt', val=1.5), .004)
def canopy(loc, rot=0, s=1.0):
    e, o = put('island_tree_02', ['island_tree_02_LOD1'], loc, rot, s, key='canopy')
    for x in o: x.visible_camera = False
    return e
GROUPS = []
def SRC(): return {o.name for d in C.values() for o in d.values()}
def pot0(): put('planter_pot_clay', None, (-.12, -.4, 0), 30, 1.35); soil((-.12, -.4, .255), .158)
def dress(n=99):
    """Adds the first n groups, in the order they arrive in the film."""
    def flowers():
        for k, (x, y, ro, sc) in enumerate([(0, 0, 0, 1.25), (.06, .04, 120, 1.1), (-.06, .03, 240, 1.15), (.01, -.06, 60, 1.05)]): put('periwinkle_plant', [f'0{1+k%2}_LOD0'], (-.12+x, -.4+y, .25), ro, sc, key='fl')
    def quiver(): z = clay((1.22, -.42, 0), 1.95, WHITE); put('quiver_tree_02', ['LOD0'], z, 30, .98)
    def pachira(): z = clay((2.42, -.5, 0), 2.3); put('pachira_aquatica_01', ['leaves_d', 'bark_d'], z, 200, 1.2)
    def anth(): z = clay((1.84, -.42, 0), 1.5, GREEN); put('anthurium_botany_01', ['01_a'], z, 70, 1.0)
    def plant2(): put('potted_plant_02', None, (2.0, -1.05, 0), 40, 1.12)
    def chair(): put('outdoor_table_chair_set_01', ['chair_01'], (.38, -.95, 0), 212, 1.0, center=True)
    def table(): put('outdoor_table_chair_set_01', ['_table'], (1.12, -1.2, 0), 14, .9, center=True)
    def small(): put('throw_pillows_01', ['pillow02'], (.35, -.94, .45), 212, .72, (0, 0), PILLOW, center='floor'); put('potted_plant_04', None, (1.2, -1.14, .657), 0, 1.15)
    def lantern(): put('wooden_lantern_01', None, (1.62, -1.42, 0), 25, .9)
    for f in [flowers, quiver, pachira, anth, plant2, chair, table, small, lantern][:n]:
        b = set(bpy.data.objects); f(); GROUPS.append((f.__name__, [o for o in bpy.data.objects if o not in b and o.name not in SRC()]))
def patio(n=99, tall=False):
    reset(); GROUPS.clear(); shell(); pot0(); dress(n); canopy((.35, -3.3, 4.55), 40, 1.0)
    sky('kloofendal_48d_partly_cloudy_puresky', '4k', 235, .85)
    if tall: cam((1.2, -5.6, 1.3), (1.2, 0, 1.3), 37, shift=(0, .115))
    else: cam((.3, -5.7, 1.3), (.3, 0, .98), 37)
def water(z=-45):
    m = bpy.data.materials.new('sea'); m.use_nodes = True; nt = m.node_tree; b = bsdf(m); b.inputs['Base Color'].default_value = lin('#0f7f8c'); b.inputs['Roughness'].default_value = .12; b.inputs['IOR'].default_value = 1.33
    tc = nt.nodes.new('ShaderNodeTexCoord'); prev = None
    for sc, st in ((.05, .5), (.4, .35)):
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = 6; k = nt.nodes.new('ShaderNodeBump'); k.inputs['Strength'].default_value = st; k.inputs['Distance'].default_value = 1.2
        nt.links.new(tc.outputs['Object'], n.inputs['Vector']); nt.links.new(n.outputs[0], k.inputs['Height'])
        if prev: nt.links.new(prev, k.inputs['Normal'])
        prev = k.outputs[0]
    nt.links.new(prev, b.inputs['Normal']); slab((-9000, 5, z), (18000, 0, 0), (0, 16000, 0), m, 1, name='sea')
def balcony():
    reset(); st = tinted(tex('white_stucco'), '#fbf4ea', 'stucco', val=1.15); fl = tinted(tex('patio_tiles'), '#ffe9d6', 'deck', sat=.8, val=1.5)
    slab((-2.2, -4, 0), (6, 0, 0), (0, 5.2, 0), fl, 2.1, (.1, .1)); box((-2.28, -1.4, 1.6), (.16, 5.2, 3.6), st, .01, 2); box((.8, -1.4, 3.22), (6.4, 5.3, .24), st, .01, 2); box((.8, 1.2, -.12), (6.2, .14, .3), st, .01, 2)
    al = flat('rail', '#efe9df', .35, .1); rod((-2.2, 1.12, 1.08), (3.8, 1.12, 1.08), .026, al); rod((-2.2, 1.12, .1), (3.8, 1.12, .1), .016, al)
    for i in range(50): rod((-2.14+i*.12, 1.12, .1), (-2.14+i*.12, 1.12, 1.08), .0075, al)
    water(); z = clay((-1.72, .55, 0), 2.3, WHITE); put('pachira_aquatica_01', ['leaves_d', 'bark_d'], z, 40, 1.12)
    z = clay((-1.0, .72, 0), 1.6); put('anthurium_botany_01', ['01_a'], z, 0, .95)
    put('outdoor_table_chair_set_01', ['chair_01'], (-.42, -.1, 0), 118, 1.0, center=True); put('outdoor_table_chair_set_01', ['_table'], (.42, .32, 0), 8, .9, center=True); put('outdoor_table_chair_set_01', ['chair_01'], (1.25, .1, 0), -62, 1.0, center=True)
    put('potted_plant_04', None, (.36, .4, .657), 0, 1.2); put('potted_plant_02', None, (2.0, .62, 0), 80, 1.12)
    z = clay((1.45, .78, 0), 1.5, GREEN); put('calathea_orbifolia_01', ['_a'], z, 200, 1.15); put('wooden_lantern_01', None, (-1.18, -.35, 0), 30, .9)
    sky('kloofendal_48d_partly_cloudy_puresky', '4k', 28, .85); area((1.6, -3.9, 2.4), (0, .6, .6), 2.6, 130, '#fff0dc'); cam((.12, -3.55, 1.36), (.12, 1.1, .92), 30)
def courtyard(only=None):
    reset(); on = lambda g: only is None or g == only; w = tinted(tex('painted_plaster_wall'), '#1c5a4c', 'greenwall', val=2.0, rough=.9); t = tinted(tex('terracotta_floor_tiles'), '#ffd9c0', 'terra', sat=.8, val=2.1)
    slab((-6, 0, 0), (12, 0, 0), (0, 0, 2.75), w, 2.6); slab((-6, .22, 2.75), (12, 0, 0), (0, -.24, 0), w, 2.6); slab((-6, -9, 0), (12, 0, 0), (0, 9, 0), t, 2.1)
    z = clay((-2.0, -.55, 0), 2.35); put('pachira_aquatica_01', ['leaves_d', 'bark_d'], z, 10, 1.25)
    z = clay((2.05, -.5, 0), 2.1, WHITE); put('quiver_tree_02', ['LOD0'], z, 90, 1.05); put('potted_plant_01', None, (-1.28, -.42, 0), 30, 1.05); put('potted_plant_02', None, (1.35, -.5, 0), 200, 1.05)
    put('outdoor_table_chair_set_01', ['_table'], (.02, -1.35, 0), 8, 1.05, center=True); put('outdoor_table_chair_set_01', ['chair_01'], (-.78, -1.42, 0), 195, 1.0, center=True); put('outdoor_table_chair_set_01', ['chair_01'], (.84, -1.3, 0), 12, 1.0, center=True)
    for x, y, zz, ss in ((-.1, -1.3, .77, .62), (-1.45, -1.15, 0, 1.0), (1.55, -1.35, 0, 1.0), (1.86, -1.55, 0, .7)):
        put('wooden_lantern_01', None, (x, y, zz), 30+x*40, ss); l = bpy.data.lights.new('c', 'POINT'); l.energy = 7*ss*on('candles'); l.color = lin('#ff9c45')[:3]; l.shadow_soft_size = .025; link(bpy.data.objects.new('c', l)).location = (x, y, zz+.2*ss)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.018*ss, location=(x, y, zz+.15*ss)); o = bpy.context.object; o.scale = (1, 1, 2); o.data.materials.append(flat('flame', '#ffb45c', emit=60*on('candles') or 1e-6)); o.visible_shadow = False
    put('potted_plant_04', None, (.2, -1.45, .77), 0, 1.0)
    bulbs((-3.6, -.15, 2.9), (.3, -2.2, 2.95), 11, .32, on=on('string0'), tag='0'); bulbs((.3, -2.2, 2.95), (3.7, -.15, 2.9), 10, .3, on=on('string1'), tag='1'); bulbs((-3.4, -2.6, 3.0), (3.4, -.3, 2.8), 15, .4, on=on('string2'), tag='2')
    sky('belfast_sunset_puresky', '4k', 78, .5*on('sky')); cam((0, -5.1, 1.42), (0, 0, 1.3), 32)
def entry(bare=False):
    reset(); st = tinted(tex('white_stucco'), '#ffecd2', 'stucco', val=1.35); t = tinted(tex('terracotta_floor_tiles'), '#ffd9c0', 'terra', sat=.8, val=2.1); d = flat('door', '#e2725b', .42, bump=.05, bscale=140); d2 = flat('frame', '#174f41', .4, bump=.05, bscale=140); br = flat('brass', '#c99a4b', .28, 1)
    slab((-6, 0, 0), (5.42, 0, 0), (0, 0, 5), st, 2); slab((.58, 0, 0), (5.42, 0, 0), (0, 0, 5), st, 2); slab((-.58, 0, 2.42), (1.16, 0, 0), (0, 0, 2.58), st, 2); slab((-6, -9, 0), (12, 0, 0), (0, 9, 0), t, 2.1)
    for x in (-.55, .55): box((x, .06, 1.17), (.1, .2, 2.34), d2, .008)
    box((0, .06, 2.39), (1.2, .2, .1), d2, .008); box((0, .13, 1.2), (1.02, .05, 2.36), d, .004); box((0, -.24, .06), (1.7, .62, .12), tinted(tex('white_stucco'), '#efe2d0', 'step', val=1.0), .02, 2)
    for z, h in ((.55, .64), (1.29, .58), (1.96, .48)):
        for x in (-.235, .235):
            box((x, .098, z), (.37, .03, h), d, .012); box((x, .085, z), (.27, .03, h-.1), d, .02)
    rod((.4, .06, 1.0), (.4, .06, 1.28), .013, br); rod((.4, .1, 1.03), (.4, .06, 1.03), .01, br); rod((.4, .1, 1.25), (.4, .06, 1.25), .01, br); bpy.ops.mesh.primitive_torus_add(major_radius=.045, minor_radius=.008, location=(0, .085, 1.6), rotation=(math.pi/2, 0, 0)); bpy.context.object.data.materials.append(br); rod((0, .1, 1.645), (0, .07, 1.645), .018, br)
    box((0, -.34, 2.72), (1.9, .74, .1), st, .015, 2)
    if bare: canopy((-.6, -3.6, 5.2), 90, 1.05); sky('kloofendal_48d_partly_cloudy_puresky', '4k', 240, .75); return cam((0, -5.3, 1.45), (0, 0, 1.28), 35)
    for x, ro in ((-1.02, 0), (1.02, 130)): z = clay((x, -.42, 0), 2.0, GREEN); put('othonna_cerarioides', ['c_LOD0'], z, ro, .84)
    put('potted_plant_02', None, (1.72, -.62, 0), 30, 1.0); put('potted_plant_01', None, (-1.78, -.55, 0), 60, 1.0); z = clay((1.45, -1.15, 0), 1.2); put('calathea_orbifolia_01', ['_b'], z, 0, 1.2)
    z = clay((-2.45, -.6, 0), 2.1); put('quiver_tree_02', ['LOD0'], z, 0, 1.05); z = clay((2.5, -.6, 0), 2.2, WHITE); put('pachira_aquatica_01', ['leaves_d', 'bark_d'], z, 90, 1.1); put('watering_can_metal_01', None, (-1.42, -1.2, 0), 40, 1.1)
    canopy((-.6, -3.6, 5.2), 90, 1.05); sky('kloofendal_48d_partly_cloudy_puresky', '4k', 240, .75); cam((0, -5.3, 1.45), (0, 0, 1.28), 35)
def pots():
    reset(); w = tinted(tex('painted_plaster_wall'), '#1f6a55', 'greenwall', val=2.3, rough=.9); slab((-5, 0, 0), (10, 0, 0), (0, 0, 4), w, 2.6); slab((-5, -7, 0), (10, 0, 0), (0, 7, 0), tinted(tex('patio_tiles'), '#ffe9d6', 'deck', sat=.8, val=1.5), 2.1)
    put('folding_wooden_stool', None, (.28, -.42, 0), 12, .95); z = clay((.28, -.42, .418), 1.35, WHITE); put('anthurium_botany_01', ['01_a'], z, 30, .8)
    put('potted_plant_01', None, (-.62, -.38, 0), 0, 1.05); z = clay((-1.22, -.5, 0), 2.0, WHITE); put('quiver_tree_02', ['LOD0'], z, 0, .82); put('potted_plant_02', None, (-.26, -.98, 0), 20, 1.0)
    z = clay((1.02, -.45, 0), 2.0); put('pachira_aquatica_01', ['leaves_c', 'bark_c'], z, 60, 1.05); z = clay((.72, -1.05, 0), 1.35, CORAL); put('calathea_orbifolia_01', ['_a'], z, 40, 1.05)
    put('wicker_basket_02', ['base'], (1.5, -.95, 0), 0, 1.55); put('fern_02', ['_c'], (1.5, -.95, .25), 30, .72); put('potted_plant_04', None, (.22, -1.28, 0), 0, 1.15); put('watering_can_metal_01', None, (-1.02, -1.2, 0), 70, 1.1)
    canopy((-2.3, -3.5, 5.2), 10, .9); sky('kloofendal_48d_partly_cloudy_puresky', '4k', 232, .95); cam((.12, -4.45, 1.1), (.12, 0, .72), 40)
S = dict(hero=(patio, 2560, 1440, .25), bare=(lambda: patio(0), 2560, 1440, .25), herotall=(lambda: patio(tall=True), 1440, 2160, .25), balcony=(balcony, 2560, 1707, .3), courtyard=(courtyard, 2560, 1707, .4), entry=(entry, 2560, 1707, .3), entrybare=(lambda: entry(True), 2560, 1707, .3), pots=(pots, 2560, 1707, .35))
if __name__ == '__main__':
    n, sc, spp, out = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; f, w, h, ex = S[n]; f(); setup(int(w*sc), int(h*sc), spp, ex); shot(out)
