"""See-through plant groups that stand on the page itself. python cutouts.py NAME SCALE SPP OUT.png"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from scenes import GREEN, WHITE, CORAL
def shelf():
    z = clay((.62, 0, 0), 1.45, CORAL); put('calathea_orbifolia_01', ['_a'], z, 40, 1.1)
    put('watering_can_metal_01', None, (.17, -.05, 0), 70, 1.05)
    put('wicker_basket_02', ['base'], (-.3, 0, 0), 0, 1.6); put('fern_02', ['_c'], (-.3, 0, .26), 30, .78)
    cam((.16, -6, .3), (.16, 0, .3), 100); return 1500, 800
def corner():
    put('potted_plant_01', None, (-.62, .1, 0), 60, 1.08); z = clay((.02, .1, 0), 1.9, GREEN); put('othonna_cerarioides', ['c_LOD0'], z, 0, .8)
    put('wooden_lantern_01', None, (.42, -.25, 0), 28, 1.0); z = clay((.86, .05, 0), 1.5, WHITE); put('anthurium_botany_01', ['01_a'], z, 70, .95)
    cam((.1, -7, .5), (.1, 0, .56), 88); return 1500, 1000
n, sc, spp, out = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
reset(); w, h = dict(shelf=shelf, corner=corner)[n]()
f = slab((-6, -6, 0), (12, 0, 0), (0, 12, 0), flat('bounce', '#f3ddd4', .9), 1); f.visible_camera = False
sky('kloofendal_48d_partly_cloudy_puresky', '4k', 235, .9); setup(int(w*sc), int(h*sc), spp, .35); r = bpy.context.scene.render; r.film_transparent = True; r.image_settings.color_mode = 'RGBA'; shot(out)
