# print-finish: Print finish (paper grain, light, margins)

category: **effect** · cost: **low** · seen in: r01 r02 r03 r04 r06 (5/6) · impl: lib/techniques/print-finish.js

Merged from per-reel ids: margin metadata, paper grain, grunge caps texture, halftone smear, window-light shadows, lamp light cone.

## What it looks like (frame by frame)
1. Tiny print-style metadata columns and vertical side text in the margins sell 'printed editorial' without competing (r01, 4-6 px at 1080).
2. Window-frame shadows and triangles of light fall across paper (r03 grid desk, r03 moral spotlight; r02 a moving window shadow on an orange wall).
3. Grunge/print-wear texture inside heavy caps (r06); faint red halftone smear (r01); paper grain over everything.
4. Home base lit by one lamp; type inside the light cone (r04).

## When to use
Every frame gets grain + light; margins on poster-style frames.

## When not to
Heavy dust/scratch film overlays; vignettes so dark the edges die.

## Numbers (measured in the refs)
- margin text 4-6 px at 1080 wide (r01; decorative, not meant to be read)
- window shadow drifts slowly (r02, from frames)
- light: one source per scene (r04)

No fitted curve in the refs for this family (marked unclear); use the timings above and the nearest easing token in style.json.

## Variations
- moving window shadow (light as the motion in a still shot)
- halftone dots on photos
- paper fold/crease line

## Combines with
paper-desk-stage, type-in-scene, cutout-collage

## Sound (see sound.md)
- no sound: silent

## How to build (Canvas/SVG, deterministic drawFrame(t))
Grain: pre-generate 4 noise tiles (seeded), pick tile floor(tq*fps)%4, draw with 'overlay' at 6-10% alpha. Window shadow: polygon of 4 panes, ctx.filter blur 12-20 px, multiply rgba(30,20,10,0.25), translate slowly. Grunge type: destination-out a noise mask at 15-25%.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Grain that doesn't change per frame looks like dirt on the lens; animate on 2s.
- Grain above ~12% muddies small type.
