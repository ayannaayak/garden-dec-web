"""Photo-real scene kit. Models, materials and skies are CC0 scans from polyhaven.com; set ASSETS to the folder holding them."""
import bpy, os, math, random
from mathutils import Vector as V, Matrix, Euler
A = os.environ.get('ASSETS', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets'))
C, _m = {}, {}
LIFT = {'pachira_aquatica_01_leaves': 2.3, 'anthurium_botany_01': 1.7, 'calathea_orbifolia_01': 1.5, 'fern_02': 1.6, 'quiver_tree_02': 1.35, 'periwinkle_plant': 1.3}

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); C.clear(); _m.clear(); bpy.context.preferences.filepaths.use_scripts_auto_execute = False
def link(o): bpy.context.scene.collection.objects.link(o); return o
def src(name):
    if name not in C:
        with bpy.data.libraries.load(f'{A}/{name}/{name}.blend', link=False) as (s, d): d.objects = s.objects; d.materials = s.materials
        C[name] = {o.name.split('.')[0]: o for o in d.objects if o}
        for m in d.materials:
            if m: m.displacement_method = 'BUMP'; _m[m.name] = m; lift(m)
    return C[name]
def lift(m):
    v = LIFT.get(m.name.split('.')[0])
    if not v: return
    nt = m.node_tree
    for b in [n for n in nt.nodes if n.type in ('BSDF_PRINCIPLED', 'BSDF_TRANSLUCENT')]:
        i = b.inputs.get('Base Color') or b.inputs.get('Color')
        if i.links: h = nt.nodes.new('ShaderNodeHueSaturation'); h.inputs['Value'].default_value = v; nt.links.new(i.links[0].from_socket, h.inputs['Color']); nt.links.new(h.outputs[0], i)
def put(name, parts=None, loc=(0, 0, 0), rot=0, s=1.0, tilt=(0, 0), tint=None, key=None, center=False):
    """Place a copy of a scanned model. parts: name fragments to use; the copy's origin sits at loc."""
    e = link(bpy.data.objects.new(key or name, None)); out = []
    for n, o in src(name).items():
        if o.type != 'MESH' or (parts and not any(n.endswith(p) for p in parts)): continue
        c = link(o.copy()); c.parent = None
        if parts: c.location = (0, 0, 0)
        c.hide_render = False; c.parent = e; out.append(c)
        if center: b = [V(q) for q in o.bound_box]; m = sum(b, V())/8; c.location = (-m.x, -m.y, -min(q.z for q in b) if center == 'floor' else 0)
        if tint: retint(c, tint)
    e.location = loc; e.rotation_euler = (math.radians(tilt[0]), math.radians(tilt[1]), math.radians(rot)); e.scale = (s,)*3 if not isinstance(s, tuple) else s
    return e, out
def lin(h): h = h.lstrip('#'); return tuple(((c/12.92) if c <= .04045 else ((c+.055)/1.055)**2.4) for c in (int(h[i:i+2], 16)/255 for i in (0, 2, 4)))+(1,)
def bsdf(m): return next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
def tinted(base, col, name, amount=1.0, sat=0.0, val=1.6, contrast=.0, rough=None):
    """Repaint a scanned material: keep its stains and grain, change its colour."""
    if name in _m: return _m[name]
    m = base.copy(); m.name = name; _m[name] = m; nt = m.node_tree; b = bsdf(m); inp = b.inputs['Base Color']; l = inp.links[0] if inp.links else None
    hs = nt.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = sat; hs.inputs['Value'].default_value = val
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = amount
    if l: nt.links.new(l.from_socket, hs.inputs['Color'])
    nt.links.new(hs.outputs[0], mx.inputs[6]); mx.inputs[7].default_value = lin(col); nt.links.new(mx.outputs[2], inp)
    if rough is not None:
        for k in list(b.inputs['Roughness'].links): nt.links.remove(k)
        b.inputs['Roughness'].default_value = rough
    return m
def retint(o, t):
    for sl in o.material_slots:
        if sl.material: sl.link = 'OBJECT'; sl.material = tinted(sl.material if sl.material else o.data.materials[0], *t)
def flat(name, col, rough=.6, metal=0, emit=0, bump=0, bscale=60, trans=0):
    if name in _m: return _m[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = bsdf(m); _m[name] = m
    b.inputs['Base Color'].default_value = lin(col); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = lin(col); b.inputs['Emission Strength'].default_value = emit
    if trans: b.inputs['Transmission Weight'].default_value = trans
    if bump:
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = bscale; n.inputs['Detail'].default_value = 8; k = nt.nodes.new('ShaderNodeBump'); k.inputs['Strength'].default_value = bump; k.inputs['Distance'].default_value = .01
        nt.links.new(n.outputs[0], k.inputs['Height']); nt.links.new(k.outputs[0], b.inputs['Normal'])
    return m
def tex(name): src(name); return _m[name]
def slab(p, ux, uy, m, size, off=(0, 0), name='slab'):
    """Flat quad from corner p along ux, uy, with real-world texture size in metres."""
    p, ux, uy = V(p), V(ux), V(uy); me = bpy.data.meshes.new(name); me.from_pydata([p, p+ux, p+ux+uy, p+uy], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new().data
    for i, (a, b) in enumerate([(0, 0), (ux.length, 0), (ux.length, uy.length), (0, uy.length)]): uv[i].uv = (a/size+off[0], b/size+off[1])
    me.materials.append(m); return link(bpy.data.objects.new(name, me))
def box(c, d, m, bevel=.006, size=1.0, name='box'):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c); o = bpy.context.object; o.scale = d; bpy.ops.object.transform_apply(scale=True, location=False); o.name = name; me = o.data; me.materials.append(m); uv = me.uv_layers[0].data
    for f in me.polygons:
        ax = max(range(3), key=lambda i: abs(f.normal[i])); i, j = [(1, 2), (0, 2), (0, 1)][ax]
        for li in f.loop_indices: co = me.vertices[me.loops[li].vertex_index].co; uv[li].uv = ((co[i]+c[i])/size, (co[j]+c[j])/size)
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 3
    return o
def soil(loc, r):
    bpy.ops.mesh.primitive_circle_add(vertices=48, radius=r, fill_type='NGON', location=loc); o = bpy.context.object; o.data.materials.append(flat('soil', '#3a2a20', .95, bump=1.0, bscale=45)); return o
def clay(loc, s=1.0, tint=None, rot=0, sz=None):
    """Clay pot, returns the planting point."""
    e, _ = put('planter_pot_clay', None, loc, rot, (s, s, sz or s), tint=tint); z = loc[2]+.22*(sz or s)*.86; soil((loc[0], loc[1], z), .118*s); return (loc[0], loc[1], z)
def sky(name, res, sun_to=None, strength=1.0, low=None, rot=None):
    """Light the scene with a real sky. sun_to: compass angle in degrees the sun should shine from (0 = +x, 90 = +y)."""
    import numpy as np
    im = bpy.data.images.load(f'{A}/{name}/{name}_{res}.hdr'); w, h = im.size
    if sun_to is not None:
        a = np.empty(w*h*4, 'f'); im.pixels.foreach_get(a); lum = a.reshape(h, w, 4)[:, :, :3].sum(2); y, x = np.unravel_index(lum[h//2:].argmax(), lum[h//2:].shape); az = 180-(x+.5)/w*360; print('SUN elevation', round((y+.5)/h*180, 1)); rot = az-sun_to
    wd = bpy.data.worlds.new('sky'); bpy.context.scene.world = wd; wd.use_nodes = True; nt = wd.node_tree; bg = nt.nodes['Background']; e = nt.nodes.new('ShaderNodeTexEnvironment'); e.image = im
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0, 0, math.radians(rot or 0)); nt.links.new(tc.outputs['Generated'], mp.inputs[0]); nt.links.new(mp.outputs[0], e.inputs[0]); nt.links.new(e.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = strength
    wd.cycles.sampling_method = 'MANUAL'; wd.cycles.sample_map_resolution = 2048; return wd
def cam(loc, to, lens=35, fstop=None, shift=(0, 0), focus=None):
    c = bpy.data.cameras.new('c'); c.lens = lens; c.shift_x, c.shift_y = shift; o = link(bpy.data.objects.new('c', c)); o.location = loc; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (V(to)-V(loc)).to_track_quat('-Z', 'Y'); bpy.context.scene.camera = o
    if fstop: c.dof.use_dof = True; c.dof.aperture_fstop = fstop; c.dof.focus_distance = focus or (V(to)-V(loc)).length
    return o
def area(loc, to, size, e, col='#ffffff'):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.size = size; l.color = lin(col)[:3]; o = link(bpy.data.objects.new('a', l)); o.location = loc; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (V(to)-V(loc)).to_track_quat('-Z', 'Y'); return o
def setup(w, h, spp, exposure=0, look='AgX - Medium High Contrast', anim=False):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .035; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    c.max_bounces = 6; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transmission_bounces = 5; c.transparent_max_bounces = 16; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 6
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = w, h, 100; s.render.threads_mode = 'AUTO'; s.render.use_persistent_data = anim
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = look; s.view_settings.exposure = exposure; s.render.image_settings.file_format = 'PNG'
def shot(path): bpy.context.scene.render.filepath = path; bpy.ops.render.render(write_still=True)

def rod(a, b, r, m):
    a, b = V(a), V(b); bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=(b-a).length, location=(a+b)/2, vertices=20); o = bpy.context.object; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (b-a).to_track_quat('Z', 'Y'); o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o
def bulbs(a, b, n, sag, watts=5, col='#ffb765', r=.028, on=True, tag=''):
    """A string of warm bulbs hung between two points."""
    a, b = V(a), V(b); f = lambda t: a.lerp(b, t)-V((0, 0, sag*4*t*(1-t))); cv = bpy.data.curves.new('wire', 'CURVE'); cv.dimensions = '3D'; cv.bevel_depth = .004; sp = cv.splines.new('POLY'); sp.points.add(40)
    for i in range(41): sp.points[i].co = (*f(i/40), 1)
    link(bpy.data.objects.new('wire', cv)).data.materials.append(flat('cable', '#1a1613', .6))
    for i in range(n):
        p = f((i+.5)/n)-V((0, 0, .05)); rod(p+V((0, 0, .055)), p+V((0, 0, .02)), .013, flat('cable', '#1a1613', .6))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=p, segments=20, ring_count=12); o = bpy.context.object; bpy.ops.object.shade_smooth(); o.data.materials.append(flat('bulb'+tag, col, emit=9*on or 1e-6)); o.visible_shadow = False
        l = bpy.data.lights.new('b', 'POINT'); l.energy = watts*on; l.color = lin(col)[:3]; l.shadow_soft_size = .03; link(bpy.data.objects.new('b', l)).location = p
