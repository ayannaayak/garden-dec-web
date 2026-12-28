"""See-through objects for the front layer of the page. python front.py NAME SCALE SPP OUT.png"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from scenes import GREEN, WHITE, CORAL
def hang():
    rope = flat('rope', '#c9ad80', .9); z = clay((0, 0, 0), 1.75); top = V((0, 0, 1.12))
    for k in range(3):
        a = math.radians(25+k*120); p = V((.232*math.cos(a), .232*math.sin(a), .375)); rod(p, top, .0055, rope); rod(p, V((.14*math.cos(a), .14*math.sin(a), .0)), .0055, rope)
    rod(top, top+V((0, 0, .9)), .0065, rope)
    for ro, s, h in ((0, 1.3, .0), (130, 1.2, .02), (250, 1.25, .01)): put('fern_02', ['_c'], (0, 0, z[2]+h), ro, s)
    cam((0, -7, .75), (0, 0, .72), 105); return 1100, 1300
def lantern():
    put('wooden_lantern_01', None, (0, 0, 0), 24, 1.25); put('potted_plant_04', None, (.31, -.12, 0), 40, 1.6); put('Lantern_01', None, (-.33, -.05, 0), 10, 2.0, center='floor')
    l = bpy.data.lights.new('c', 'POINT'); l.energy = 6; l.color = lin('#ff9c45')[:3]; l.shadow_soft_size = .025; link(bpy.data.objects.new('c', l)).location = (0, 0, .16)
    cam((0, -6, .5), (0, 0, .3), 170); return 1200, 850
def leafy():
    z = clay((0, 0, 0), 1.7); put('anthurium_botany_01', ['01_a'], z, 150, 1.15); cam((.03, -6, .6), (.03, 0, .42), 165); return 1200, 1000
def shrub():
    z = clay((0, 0, 0), 1.7, GREEN); put('shrub_04', None, z, 0, 2.7, center='floor'); cam((0, -6, .6), (0, 0, .5), 135); return 1000, 1100
def stack():
    put('planter_pot_clay', None, (0, 0, 0), 0, 1.5, tint=CORAL); put('planter_pot_clay', None, (.01, 0, .1), 40, 1.42); put('planter_pot_clay', None, (0, 0, .2), 80, 1.34, tint=WHITE)
    z = clay((-.4, -.08, 0), 1.3)
    for ro, s in ((0, 1.2), (120, 1.1), (240, 1.15)): put('periwinkle_plant', [f'0{1+ro%2}_LOD0'], (-.4, -.08, z[2]), ro, s)
    cam((-.17, -6, .6), (-.17, 0, .3), 200); return 1000, 900
def near1(): put('pachira_aquatica_01', ['leaves_d', 'bark_d'], (1.75, 0, 0), 0, 1.15, (0, -83)); cam((0, -2.7, .05), (0, 0, .05), 45, .9, focus=1.9); return 1400, 1100
def near2(): put('calathea_orbifolia_01', ['_a'], (1.0, 0, -.1), 20, 2.35, (0, -68)); cam((0, -2.3, .1), (0, 0, .1), 45, 1.3, focus=1.75); return 1300, 1100
n, sc, spp, out = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
reset(); w, h = globals()[n]()
if not n.startswith('near') and n != 'hang': f = slab((-6, -6, 0), (12, 0, 0), (0, 12, 0), flat('bounce', '#f3ddd4', .9), 1); f.visible_camera = False
sky('kloofendal_48d_partly_cloudy_puresky', '4k', 235, .9); setup(int(w*sc), int(h*sc), spp, .35); r = bpy.context.scene.render; r.film_transparent = True; r.image_settings.color_mode = 'RGBA'; shot(out)
