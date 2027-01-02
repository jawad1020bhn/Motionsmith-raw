# SKILL: MotionSmith Bridge

## Scope

Bridges the harness to the vendored MotionSmith Extract bundle at
`plug-ins/motionsmith-extract/`. Use when the scene spec declares the MotionSmith
engine or the `skills` array includes `motionsmith-bridge`.

## Ownership

Primary owner for **existing reel scene templates** (title-card, data-reveal,
chart-bars, kinetic-quote) from the MotionSmith bundle. **Keep the bundle verbatim** —
patch behavior in wrapper scripts instead of modifying the bundle directly.

## Rules (must)

- The MotionSmith bundle at `plug-ins/motionsmith-extract/` is **UNTOUCHABLE** —
  keep original license and notices intact.
- Load MotionSmith scene modules via the wrapper in `render/render_stream.mjs` —
  never modify bundle source files.
- Scene contract: each scene module exports `init?.({W,H,scale})` and
  `draw(ctx, localT, {W,H,scale,dur,t})`.
- The render harness exposes `window.renderFrame(t)` + `window.grab(type)` and gates
  on `window.__ready=true`.
- Fonts are loaded via `@font-face` in `index.html`.
- Capture via Chromium/SwiftShader (software) or GPU when available.

## Bans (never)

- **No modifying the MotionSmith bundle** — patch in wrapper scripts only.
- **No removing or renaming bundle license/notice files**.
- **No mixing MotionSmith with Remotion/HyperFrames in the same scene** — one engine
  per scene.

## Minimal working pattern

```javascript
// Wrapper: load a MotionSmith scene module without touching the bundle
import * as Scene from "../plug-ins/motionsmith-extract/engine/scenes/s01.js";

Scene.init({ W: 1080, H: 1920, scale: 1 });
// In the render loop:
Scene.draw(ctx, localT, { W: 1080, H: 1920, scale: 1, dur: 45.4, t: globalT });
```

## Quality gates

- Bundle is verbatim (license/notices intact).
- Scene modules load via the wrapper, not direct bundle modification.
- Frame capture is deterministic (seek-driven, not wall-clock).
- Render chunks are resumable (checksum/frame-count checks).
