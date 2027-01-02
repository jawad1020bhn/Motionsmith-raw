# SKILL: Blender 3D

## Scope

Optional offline 3D: Subdivision Surface, UVs, PBR baking, Geometry Nodes, and
glTF/GLB export. Use for high-poly subdivision and raytraced motion blur that cannot
run efficiently in real-time Three.js. Requires **Blender 5.2 LTS+** (verified on 5.3).

## Ownership

Primary owner for **high-poly subdivision, offline baking, and raytraced motion blur**.
**Export finished glTF/GLB assets into Three.js** — do not duplicate runtime shaders
that `threejs-graphics` already owns.

## Rules (must)

- Use **headless Blender** (`blender --background --python <script>`) for all
  automated/CI baking and export — never launch the interactive GUI in a render pipeline.
- Use Subdivision Surface modifiers for high-poly smoothing; bake to normal maps for
  real-time Three.js use.
- Export finished assets as **glTF 2.0 / GLB** (binary) for Three.js import.
- Use Geometry Nodes for procedural instancing (leaves, debris, particles) that will
  be exported as instanced meshes.
- Use Cycles for raytraced motion blur baking when real-time velocity-buffer blur
  (feature #11) is not sufficient.

## Bans (never)

- **Do not duplicate runtime shaders** that `threejs-graphics` owns. Blender is for
  offline baking and export only.
- **No interactive GUI** in automated pipelines — always use `--background --python`.
- **No exporting Blender-specific materials** directly to Three.js — bake to PBR
  textures (albedo, normal, roughness, metalness, AO) first.

## Minimal working pattern

```python
# headless Blender: bake PBR + export GLB
import bpy

# Subdivision Surface
obj = bpy.context.active_object
mod = obj.modifiers.new(name="Subsurf", type='SUBSURF')
mod.levels = 4

# Export as GLB
bpy.ops.export_scene.gltf(filepath="asset.glb", export_format='GLB', use_selection=True)
```

## Quality gates

- All baking/export runs headless (`--background --python`).
- Subdivision Surface verified (most Three.js skill repos do NOT cover this — check first).
- Motion blur uses real raytraced baking (not fake ghosting).
- Exported glTF/GLB loads cleanly in Three.js.
