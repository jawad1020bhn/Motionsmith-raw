# SKILL: Three.js Graphics

## Scope

Primary 3D graphics skill pack: PBR materials, procedural fields, atmospheric
scattering, volumetric clouds, particles, and ACES tone mapping. Use when the scene
spec declares a Three.js engine or the `skills` array includes `threejs-graphics`.

## Ownership

This is the **primary owner** for all 3D visual quality layers except:
- Custom procedural GLSL / SDF / raymarching → `shader-glsl`
- High-poly subdivision / offline baking / raytraced motion blur → `blender-3d`
- Normal mapping, soft shadows, roughness → shared with `3d-world-skills` (keep one
  canonical guide; cherry-pick non-overlapping techniques only)

## Rules (must)

- Use **ACESFilmicToneMapping** before final sRGB output (renderer.toneMapping =
  `THREE.ACESFilmicToneMapping`, `toneMappingExposure` tuned per scene).
- Use **physically-based materials** (MeshStandardMaterial / MeshPhysicalMaterial)
  with correct albedo, metalness, roughness, and specular.
- Use **InstancedMesh** for instancing (hundreds of objects in one draw call).
- Use **bounded raymarching** for volumetric clouds / god-rays (avoid infinite loops).
- Drive all particles and motion by **deterministic time** (the seek clock), never
  wall-clock.
- Keep shadow camera bounds and bias tuned per scene scale for soft shadows.

## The 12 high-end 3D features — verification priority

| # | Technique | Owner | Check first |
| --- | --- | --- | --- |
| 1 | Subdivision Surface | Blender-3d or Three.js Loop | Most Three.js repos do NOT cover this deeply |
| 2 | PBR Materials | Three.js Graphics | Albedo, metalness, roughness, specular AA |
| 3 | Normal Mapping | 3d-world-skills / Three.js Graphics | One canonical guide (tangent + triplanar) |
| 4 | Procedural Noise | Shader-glsl / Three.js | fBm, ridged/billow, domain warping, curl |
| 5 | Atmospheric Scattering | Three.js Graphics | Rayleigh/Mie sky, planetary blue halo |
| 6 | Soft Shadows | 3d-world-skills / Three.js | Shadow camera bounds + bias |
| 7 | Instancing | Three.js InstancedMesh / Blender GeoNodes | One draw call for many objects |
| 8 | Emission | Three.js Graphics + selective bloom | Glow above bloom threshold |
| 9 | Particle System | Three.js / Shader-glsl | GPU points, deterministic time |
| 10 | Volumetric Light | Three.js / shader god-rays | Bounded raymarching or screen-space shafts |
| 11 | Motion Blur | Post shader / Blender Cycles | Verify real velocity-buffer blur, not fake ghosting |
| 12 | ACES Tone Mapping | Three.js Renderer | ACESFilmic before sRGB output |

## Bans (never)

- **No duplicate noise/lighting guides** — pick one owner per technique. If a
  second skill pack has overlapping instructions, remove the duplicate before building.
- **No wall-clock `Date.now()` / `performance.now()`** for animation timing inside
  renders. Use the seek-driven `localT` / `frame` input.

## Minimal working pattern

```javascript
import * as THREE from "three";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const material = new THREE.MeshPhysicalMaterial({
  color: 0xff6b2b, metalness: 0.3, roughness: 0.4,
  clearcoat: 0.8, clearcoatRoughness: 0.2,
});
```

## Quality gates

- ACESFilmic tone mapping enabled.
- PBR materials (not basic Lambert).
- Instancing used where many identical objects exist.
- Volumetric/noise techniques are bounded and deterministic.
