# SKILL: Shader GLSL

## Scope

Custom procedural GLSL: noise, SDF, raymarching, patterns, and reusable shader
helpers. Use when the scene spec requires custom shaders or the `skills` array
includes `shader-glsl`. Pairs with `threejs-graphics` for Three.js scene logic.

## Ownership

Primary owner for **custom procedural GLSL / SDF / raymarching**. Keep reusable GLSL
helpers **separate** from Three.js scene logic — do not duplicate shader code that
already exists in `threejs-graphics`.

## Rules (must)

- Keep all reusable GLSL functions in a shared helpers module (noise, SDF primitives,
  pattern generators) — never inline-copy the same function across scenes.
- Use **bounded raymarching** (step count + distance limit) to avoid infinite loops
  and NaN on degenerate geometry.
- Drive all procedural fields by **deterministic time** (the seek clock), never
  wall-clock.
- Use fBm (fractal Brownian motion) for natural noise; combine with ridged/billow
  noise and domain warping for organic variation.
- Validate shader compilation errors before rendering — catch them in the pre-render gate.

## Bans (never)

- **No unbounded raymarching loops** — always cap step count and max distance.
- **No duplicate noise/SDF functions** across scenes — import from the shared helpers module.
- **No wall-clock time** in shaders — use the uniform passed from the seek clock.

## Minimal working pattern

```glsl
// Shared helper: fBm noise
float fbm(vec3 p) {
  float f = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    f += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return f;
}

// Bounded raymarching
float rayMarch(vec3 ro, vec3 rd) {
  float t = 0.0;
  for (int i = 0; i < 128; i++) {
    if (i >= 128) break;
    vec3 p = ro + rd * t;
    float d = sdSphere(p, 1.0);
    if (d < 0.001) return t;
    t += d;
    if (t > 50.0) break;
  }
  return -1.0;
}
```

## Quality gates

- Raymarching is bounded (step count + distance limit).
- No duplicate GLSL functions — use shared helpers.
- Shaders compile without errors (pre-render gate catches this).
- All time inputs are deterministic (seek clock).
