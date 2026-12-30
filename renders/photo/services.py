"""Pictures for the condo, home, hotel and founder pages. python services.py condo|home|hotel|studio SCALE SPP OUT.png"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import scenes as S
from kit import *
GREEN, WHITE, CORAL, PILLOW = S.GREEN, S.WHITE, S.CORAL, S.PILLOW
def pot(x, y, s, tint, plant, parts, ro, sc, dz=0): put(plant, parts, clay((x, y, dz), s, tint), ro, sc)
PACH, QUIV = ('pachira_aquatica_01', ['leaves_d', 'bark_d']), ('quiver_tree_02', ['LOD0'])
CHAIR = lambda x, y, r: put('outdoor_table_chair_set_01', ['chair_01'], (x, y, 0), r, 1.0, center=True)
TABLE = lambda x, y, r=8: put('outdoor_table_chair_set_01', ['_table'], (x, y, 0), r, 1.0, center=True)
def lamp(x, y, z=0, s=1.0, on=True):
    put('wooden_lantern_01', None, (x, y, z), 30+x*40, s)
    if on:
        l = bpy.data.lights.new('c', 'POINT'); l.energy = 9*s; l.color = lin('#ff9c45')[:3]; l.shadow_soft_size = .025; link(bpy.data.objects.new('c', l)).location = (x, y, z+.2*s)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.018*s, location=(x, y, z+.15*s)); o = bpy.context.object; o.scale = (1, 1, 2); o.data.materials.append(flat('flame', '#ffb45c', emit=60)); o.visible_shadow = False
def condo():
    """A corner terrace high over the water at sunset"""
    reset(); st = tinted(tex('white_stucco'), '#fbeee0', 'stucco', val=1.2); fl = tinted(tex('patio_tiles'), '#ffe9d6', 'deck', sat=.8, val=1.4)
    slab((-3.4, -5, 0), (8, 0, 0), (0, 6.2, 0), fl, 2.1); slab((-3.4, -5, 0), (0, 6.2, 0), (0, 0, 3.4), tinted(tex('painted_plaster_wall'), '#1c5a4c', 'greenwall', val=2.2, rough=.9), 2.6)
    box((.6, 1.2, -.12), (8.2, .14, .3), st, .01, 2); al = flat('rail', '#efe9df', .35, .1); rod((-3.4, 1.12, 1.08), (4.6, 1.12, 1.08), .026, al)
    gl = flat('glass', '#e9f6f4', .02, trans=1.0)
    for i in range(6): rod((-3.35+i*1.5, 1.12, 0), (-3.35+i*1.5, 1.12, 1.08), .02, al)
    for i in range(5): box((-2.6+i*1.5, 1.12, .56), (1.42, .012, .9), gl, 0)
    S.water()
    pot(-2.85, .35, 2.4, WHITE, *PACH, 40, 1.25); pot(-2.95, -.75, 1.6, None, 'calathea_orbifolia_01', ['_a'], 20, 1.25); pot(2.55, .6, 2.2, None, *QUIV, 30, 1.05); pot(1.9, .72, 1.5, CORAL, 'anthurium_botany_01', ['01_a'], 0, .9)
    TABLE(.1, .05); CHAIR(-.75, -.05, 195); CHAIR(.95, .12, 12); lamp(.02, .1, .73, .6); lamp(-2.1, .55, 0, 1.0); lamp(1.55, .2, 0, .9); lamp(-2.35, -.55, 0, .75)
    put('potted_plant_04', None, (.3, -.02, .73), 0, 1.0); put('throw_pillows_01', ['pillow02'], (-.72, -.05, .45), 195, .72, (0, 0), PILLOW, center='floor')
    bulbs((-3.35, -1.2, 2.95), (4.2, 1.0, 2.7), 15, .32)
    sky('belfast_sunset_puresky', '4k', 78, .75); area((1.5, -4.6, 2.8), (0, .4, .5), 3, 170, '#ffd0a0'); cam((.55, -3.9, 1.3), (.0, 1.0, 1.1), 29)
def home():
    """A house wall with a shuttered window, a bench under it and a border of pots"""
    reset(); st = tinted(tex('white_stucco'), '#ffe3c4', 'stucco', val=1.45); t = tinted(tex('floor_tiles_06'), '#ffeadb', 'floor', sat=.6, val=1.75); g = flat('shutter', '#1b5a49', .45, bump=.05, bscale=140); fr = flat('frame', '#f7efe2', .5)
    slab((-7, 0, 0), (14, 0, 0), (0, 0, 5), st, 2); slab((-7, -9, 0), (14, 0, 0), (0, 9, 0), t, 2.4); box((0, -.02, .09), (14, .05, .18), tinted(tex('white_stucco'), '#fff3e2', 'skirt', val=1.4), .006)
    box((0, -.005, 1.72), (1.34, .03, 1.24), flat('pane', '#22393a', .06), 0)
    for x in (-.69, .69, 0): box((x, -.036, 1.72), (.07 if x else .045, .075, 1.37), fr, .004)
    for z in (1.08, 1.72, 2.36): box((0, -.03, z), (1.44, .07, .07 if z != 1.72 else .04), fr, .008)
    box((0, -.09, 1.02), (1.62, .2, .07), fr, .01)
    for s in (-1, 1):
        x = s*1.03; box((x, -.035, 1.72), (.56, .04, 1.36), g, .008)
        for i in range(17): o = box((x, -.062, 1.14+i*.0725), (.44, .012, .058), g, .003); o.rotation_euler = (math.radians(-24), 0, 0)
    put('painted_wooden_bench', None, (0, -.5, 0), 0, 1.0, tint=('#3f8f78', 'greenbench', 1, 0, 2.6)); put('throw_pillows_01', ['pillow02'], (-.32, -.52, .47), 6, .72, (0, 0), PILLOW, center='floor')
    pot(-1.75, -.5, 2.3, None, *PACH, 20, 1.3); pot(1.75, -.48, 2.1, WHITE, *QUIV, 60, 1.05); put('potted_plant_02', None, (1.18, -.86, 0), 80, 1.1); pot(-1.12, -.92, 1.55, GREEN, 'calathea_orbifolia_01', ['_a'], 40, 1.15)
    pot(2.5, -.6, 2.2, None, 'anthurium_botany_01', ['01_a'], 0, 1.3); put('potted_plant_01', None, (-2.5, -.55, 0), 60, 1.1); put('watering_can_metal_01', None, (.72, -1.25, 0), 200, 1.0); put('wicker_basket_02', ['base'], (-2.05, -1.2, 0), 0, 1.5); put('fern_02', ['_c'], (-2.05, -1.2, .25), 30, .75)
    S.canopy((-.6, -3.6, 5.2), 90, 1.05); sky('kloofendal_48d_partly_cloudy_puresky', '4k', 238, .8); cam((0, -5.2, 1.35), (0, 0, 1.22), 36)
def hotel():
    """A pool terrace: one row of matching pots, two benches and still water"""
    reset(); st = tinted(tex('white_stucco'), '#fff1df', 'stucco', val=1.45); t = tinted(tex('patio_tiles'), '#ffe9d6', 'deck', sat=.7, val=1.7); pink = tinted(tex('painted_plaster_wall'), S.PINK, 'pinkwall', val=2.25, rough=.92)
    slab((-9, 0, 0), (18, 0, 0), (0, 0, 6), pink, 2.6); slab((-9, -2.25, 0), (18, 0, 0), (0, 2.25, 0), t, 2.1); box((0, -2.34, -.03), (18, .3, .1), st, .015, 2)
    slab((-9, -2.45, -.75), (18, 0, 0), (0, 0, .8), tinted(tex('floor_tiles_06'), '#8fd9d2', 'pooltile', sat=.3, val=1.8), 1.2); slab((-9, -12, -.75), (18, 0, 0), (0, 9.6, 0), tinted(tex('floor_tiles_06'), '#6fc9c6', 'poolfloor', sat=.3, val=1.8), 1.2)
    m = flat('pool', '#bdf0ea', .015, bump=.22, bscale=2.6, trans=1.0); bsdf(m).inputs['IOR'].default_value = 1.33; w = slab((-9, -12, -.13), (18, 0, 0), (0, 9.6, 0), m, 1, name='water'); w.visible_shadow = False
    for x in (-2.2, 2.2):  # two arches painted on the wall behind the benches
        n = 40; r = .86; h = 1.75; P = [V((x-r, -.012, 0)), V((x+r, -.012, 0))]+[V((x+r*math.cos(math.pi*i/n), -.012, h+r*math.sin(math.pi*i/n))) for i in range(n+1)]
        me = bpy.data.meshes.new('arch'); me.from_pydata(P, [], [tuple(range(len(P)))]); uv = me.uv_layers.new().data
        for i, p in enumerate(P): uv[i].uv = (p.x/2.6, p.z/2.6)
        me.materials.append(tinted(tex('painted_plaster_wall'), '#1f6a55', 'greenwall', val=2.2, rough=.9)); link(bpy.data.objects.new('arch', me))
        put('painted_wooden_bench', None, (x, -.55, 0), 0, 1.0, tint=('#f3e6d2', 'creambench', 1, 0, 3.2)); put('throw_pillows_01', ['pillow02'], (x-.3, -.57, .47), 6, .72, (0, 0), PILLOW, center='floor')
    for x, ro in ((-3.6, 0), (0, 80), (3.6, 160)): pot(x, -.6, 2.7, GREEN, *PACH, ro, 1.45)
    for x, ro in ((-.75, 0), (.75, 130)): pot(x, -.75, 1.75, GREEN, 'calathea_orbifolia_01', ['_a'], ro, 1.25)
    for x in (-3.0, 3.0): lamp(x, -1.15, 0, 1.0, False)
    S.canopy((1.6, -3.6, 5.6), 40, 1.0); sky('kloofendal_48d_partly_cloudy_puresky', '4k', 236, .85); cam((0, -7.4, 1.5), (0, 0, 1.02), 35)
def studio():
    """The founder's work table: clay pots, a plant waiting to be potted and a watering can"""
    reset(); S.shell()
    put('outdoor_table_chair_set_01', ['_table'], (.55, -.75, 0), 4, 1.25, center=True); z = .915
    for i in range(3): put('planter_pot_clay', None, (.3, -.72, z+i*.075), i*40, .62)
    put('potted_plant_04', None, (.72, -.72, z), 0, 1.25); put('watering_can_metal_01', None, (.05, -.98, 0), 200, 1.05)
    pot(-.75, -.5, 2.0, WHITE, *QUIV, 60, 1.0); put('potted_plant_02', None, (1.45, -.62, 0), 80, 1.2); pot(2.05, -.5, 2.2, None, *PACH, 200, 1.2); pot(1.3, -1.15, 1.35, GREEN, 'calathea_orbifolia_01', ['_b'], 40, 1.15)
    put('folding_wooden_stool', None, (-.12, -.55, 0), 14, .95); z = clay((-.12, -.55, .418), 1.1, CORAL); put('anthurium_botany_01', ['01_a'], z, 30, .7)
    put('planter_pot_clay', None, (.75, -1.3, 0), 20, 1.2); put('planter_pot_clay', None, (.98, -1.42, .1), 70, .8, (78, 10)); put('wicker_basket_02', ['base'], (-1.35, -.95, 0), 0, 1.5); put('fern_02', ['_c'], (-1.35, -.95, .25), 30, .75)
    S.canopy((.35, -3.3, 4.55), 40, 1.0); sky('kloofendal_48d_partly_cloudy_puresky', '4k', 235, .85); cam((.35, -4.7, 1.25), (.35, 0, .92), 36)
P = dict(condo=(condo, -.35), home=(home, .3), hotel=(hotel, .3), studio=(studio, .25))
if __name__ == '__main__':
    n, sc, spp, out = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; P[n][0](); setup(int(2560*sc), int(1707*sc), spp, P[n][1]); shot(out)
