import math
import os
import random
import bpy
import bmesh
from mathutils import Vector

PROJECT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT_DIR = os.path.join(PROJECT_DIR, "public", "assets", "models")
os.makedirs(OUT_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_vertex_color_material(name, roughness=0.82, metallic=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    attr = nt.nodes.new("ShaderNodeAttribute")
    attr.attribute_name = "Col"
    nt.links.new(attr.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_flat_pbr_material(name, rgba, roughness=0.8):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Roughness"].default_value = roughness
    return mat


def apply_cliff_vertex_colors(obj, seed=1, z_half=7.5, moss_thresh=0.25):
    rng = random.Random(seed)
    mesh = obj.data
    if not mesh.color_attributes:
        mesh.color_attributes.new(name="Col", type="BYTE_COLOR", domain="CORNER")
    col_layer = mesh.color_attributes["Col"]
    verts = mesh.vertices
    for poly in mesh.polygons:
        nz = poly.normal.z
        # Average height normalized [0..1] from bottom to top
        z_avg = sum(verts[mesh.loops[li].vertex_index].co.z for li in poly.loop_indices) / len(poly.loop_indices)
        x_avg = sum(verts[mesh.loops[li].vertex_index].co.x for li in poly.loop_indices) / len(poly.loop_indices)
        h = max(0.0, min(1.0, (z_avg + z_half) / (2.0 * z_half)))

        is_moss = nz > moss_thresh or (nz > 0.04 and h > 0.52 and rng.random() > 0.35)
        strata = 1.0 + 0.12 * math.sin(z_avg * 2.1 + x_avg * 0.45)
        jitter = rng.uniform(0.88, 1.12)

        for loop_idx in poly.loop_indices:
            vco = verts[mesh.loops[loop_idx].vertex_index].co
            vh = max(0.0, min(1.0, (vco.z + z_half) / (2.0 * z_half)))
            # Subtle ambient occlusion / wet darkening near base (keep rock natural, never black)
            ao = 0.76 + 0.28 * (vh ** 0.7)
            if is_moss:
                # Lush emerald-forest moss harmonizing with glossy emerald pipes
                r = 0.075 * jitter * ao
                g = 0.340 * jitter * ao
                b = 0.085 * jitter * ao
            else:
                # Natural medium canyon granite/slate with subtle strata
                r = 0.195 * strata * jitter * ao
                g = 0.205 * strata * jitter * ao
                b = 0.188 * strata * jitter * ao
            col_layer.data[loop_idx].color = (min(1.0, r), min(1.0, g), min(1.0, b), 1.0)


def apply_canopy_vertex_colors(obj, seed=1, center_z=4.4, radius=1.2):
    rng = random.Random(seed)
    mesh = obj.data
    if not mesh.color_attributes:
        mesh.color_attributes.new(name="Col", type="BYTE_COLOR", domain="CORNER")
    col_layer = mesh.color_attributes["Col"]
    verts = mesh.vertices
    hue_shift = rng.uniform(0.93, 1.07)
    for poly in mesh.polygons:
        face_shade = rng.uniform(0.92, 1.08)
        nz = poly.normal.z
        # Sunlit top faces vs softly shaded undersides
        sun = 0.84 + 0.22 * max(-0.3, min(1.0, nz))
        for loop_idx in poly.loop_indices:
            vco = verts[mesh.loops[loop_idx].vertex_index].co
            # Vertical AO inside puff
            rel_z = max(0.0, min(1.0, (vco.z - (center_z - radius)) / (2.0 * radius)))
            ao = 0.74 + 0.32 * rel_z
            r = 0.075 * sun * ao * face_shade * hue_shift
            g = 0.355 * sun * ao * face_shade
            b = 0.085 * sun * ao * face_shade
            col_layer.data[loop_idx].color = (min(1.0, r), min(1.0, g), min(1.0, b), 1.0)


def export_glb(filepath):
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format="GLB",
        use_selection=False,
        export_apply=True,
        export_materials="EXPORT",
    )
    print(f"EXPORTED_GLB={filepath} size={os.path.getsize(filepath)}")


def build_and_export_cliff():
    clear_scene()
    rng = random.Random(42)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1.0, location=(0, 0, 0))
    cliff = bpy.context.active_object
    cliff.name = "CliffBlock"
    cliff.scale = (3.8, 4.8, 7.5)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

    bm = bmesh.new()
    bm.from_mesh(cliff.data)
    for v in bm.verts:
        # Faceted canyon rock displacement
        v.co.x += rng.uniform(-0.45, 0.45)
        v.co.y += rng.uniform(-0.45, 0.45)
        v.co.z += rng.uniform(-0.35, 0.35)
    bm.to_mesh(cliff.data)
    bm.free()
    cliff.data.update()

    apply_cliff_vertex_colors(cliff, seed=42, z_half=7.5, moss_thresh=0.25)
    cliff.data.materials.append(make_vertex_color_material("CliffVCMat", roughness=0.86))
    export_glb(os.path.join(OUT_DIR, "cliff_wall.glb"))


def build_and_export_willow():
    clear_scene()
    bark_mat = make_flat_pbr_material("WillowBark", (0.13, 0.075, 0.038, 1.0), roughness=0.90)
    canopy_mat = make_vertex_color_material("WillowCanopyVC", roughness=0.78)
    tendril_mat = make_flat_pbr_material("WillowTendril", (0.055, 0.28, 0.068, 1.0), roughness=0.82)

    # Curved trunk
    bpy.ops.mesh.primitive_cylinder_add(vertices=10, radius=0.26, depth=4.2, location=(0, 0, 2.1))
    trunk = bpy.context.active_object
    trunk.rotation_euler = (0, 0.16, 0)
    trunk.data.materials.append(bark_mat)

    # Multi-puff faceted low-poly canopy with vertical AO + lush emerald foliage
    puffs = [
        (0.0, 0.0, 4.4, 1.45),
        (-0.85, 0.55, 4.0, 1.15),
        (0.85, -0.45, 4.1, 1.12),
        (-0.55, -0.75, 4.55, 1.05),
        (0.55, 0.65, 4.65, 1.02),
    ]
    for idx, (px, py, pz, rad) in enumerate(puffs):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=rad, location=(px, py, pz))
        puff = bpy.context.active_object
        puff.scale = (1.1, 1.1, 0.85)
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        apply_canopy_vertex_colors(puff, seed=10 + idx, center_z=pz, radius=rad * 0.9)
        puff.data.materials.append(canopy_mat)

    # Hanging willow tendrils
    for t in range(8):
        ang = (t / 8.0) * math.pi * 2
        tx = math.cos(ang) * 1.15
        ty = math.sin(ang) * 1.15
        bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.045, depth=2.3, location=(tx, ty, 2.85))
        tendril = bpy.context.active_object
        tendril.data.materials.append(tendril_mat)

    export_glb(os.path.join(OUT_DIR, "willow_tree.glb"))


def build_and_export_stone_arch():
    clear_scene()
    stone_mat = make_flat_pbr_material("ArchStone", (0.43, 0.46, 0.41, 1.0), roughness=0.9)
    moss_mat = make_flat_pbr_material("ArchMoss", (0.21, 0.44, 0.17, 1.0), roughness=0.88)

    # Top bridge deck
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 7.6))
    deck = bpy.context.active_object
    deck.scale = (22.0, 2.6, 1.1)
    deck.data.materials.append(stone_mat)

    # Arch ring
    bpy.ops.mesh.primitive_torus_add(
        major_segments=24,
        minor_segments=10,
        major_radius=6.4,
        minor_radius=0.95,
        location=(0, 0, 1.2),
        rotation=(math.radians(90), 0, 0),
    )
    arch = bpy.context.active_object
    arch.data.materials.append(stone_mat)

    # Moss strip on bridge parapet
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 8.2))
    moss_top = bpy.context.active_object
    moss_top.scale = (21.6, 2.2, 0.25)
    moss_top.data.materials.append(moss_mat)

    export_glb(os.path.join(OUT_DIR, "stone_arch.glb"))


def build_and_export_boulder():
    clear_scene()
    rng = random.Random(7)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1.0, location=(0, 0, 0))
    rk = bpy.context.active_object
    rk.scale = (1.35, 1.15, 0.65)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

    bm = bmesh.new()
    bm.from_mesh(rk.data)
    for v in bm.verts:
        v.co.x += rng.uniform(-0.12, 0.12)
        v.co.y += rng.uniform(-0.12, 0.12)
        v.co.z += rng.uniform(-0.06, 0.06)
    bm.to_mesh(rk.data)
    bm.free()
    rk.data.update()

    apply_cliff_vertex_colors(rk, seed=7, z_half=0.65, moss_thresh=0.35)
    rk.data.materials.append(make_vertex_color_material("BoulderVCMat", roughness=0.72))
    export_glb(os.path.join(OUT_DIR, "river_boulder.glb"))


def build_and_export_wildflowers():
    clear_scene()
    colors = [
        (0.95, 0.18, 0.14, 1.0),
        (0.98, 0.84, 0.14, 1.0),
        (0.28, 0.48, 0.96, 1.0),
        (0.98, 0.98, 0.95, 1.0),
    ]
    mats = [make_flat_pbr_material(f"Flower_{i}", c, roughness=0.65) for i, c in enumerate(colors)]
    rng = random.Random(19)
    for i in range(6):
        fx = rng.uniform(-0.8, 0.8)
        fy = rng.uniform(-0.8, 0.8)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.14, location=(fx, fy, 0.14))
        fl = bpy.context.active_object
        fl.data.materials.append(mats[i % len(mats)])
    export_glb(os.path.join(OUT_DIR, "wildflower_cluster.glb"))


if __name__ == "__main__":
    build_and_export_cliff()
    build_and_export_willow()
    build_and_export_boulder()
    build_and_export_wildflowers()
    print("ALL_ENV_GLB_EXPORTED")
