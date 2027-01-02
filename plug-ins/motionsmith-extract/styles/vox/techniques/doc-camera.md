# doc-camera: Documentary camera over flat layers (truck, push, drift)

category: **camera** · cost: **low** · seen in: r01 r02 r03 r04 r05 r06 r11 r16 r19 r22 (6/6) · impl: lib/techniques/doc-camera.js

Merged from per-reel ids: desk-tablet-push, headline-truck, side-scroll-walk, slow push during holds, layered parallax drift.

## What it looks like (frame by frame)
1. Slow push during every hold: r01 brain push, r03 chart push, r04 corridor push (~3%), r06 desk push 1.04 -> 1.40.
2. Truck along a long line of type laid out in space: the camera reads 'DISCOVERED A SIMPLE HABIT THAT COULD SAVE LIVES' as one line, 123% of frame width, words fading up as they enter, on 2s (r03).
3. Side-scroller: the camera trucks with a walking character at walking speed while labelled doors scroll past (r03, ~5 s, linear).
4. Layers move at different speeds (parallax): clouds, flag, person each with their own speed (r04, ~520 ms settle, layers offset ~100 ms).

## When to use
Always: holds are never dead (still ratio median 0.17 across refs). The truck is for a sentence that IS the beat; the push is the default for any hold.

## When not to
3D camera orbits; handheld shake on graphics (only on live inserts). Linear trucks except the side-scroller.

## Numbers (measured in the refs)
- push 1.04 -> 1.40 in 1188 ms near-linear (r06)
- corridor push ~3% over ~2 s (r04)
- truck 123% of frame width + pull 1.0->0.78 in 2233 ms (r03)
- side-scroll truck ~5 s linear (r03)
- parallax layers settle ~520 ms, offset ~100 ms (r04)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r03 headline-truck | 2233 | cubic-bezier(0.32, 0.33, 0.3, 0.88) | 0.0, 0.11, 0.29, 0.47, 0.64, 0.76, 0.85, 0.9, 0.95, 0.98, 1.0 | pan 0->-123% x, zoom 1.0->0.78 | camera mode, rmse 0.005; the camera reads a sentence laid out as one long line in 3D space; animated on 2s |
| r06 desk-tablet-push | 1188 | cubic-bezier(0.28, 0.71, 0.51, 0.43) | 0.0, 0.22, 0.36, 0.46, 0.54, 0.6, 0.66, 0.71, 0.79, 0.91, 1.0 | zoom 1.04 -> 1.40, pan ~-17% x / -17% y | camera mode, rmse 0.010; at 16 fps the push reads slightly stepped |

## Variations
- push-and-rotate 1-3 deg on a clipboard (r03)
- drift right-to-left ~10% of width over 2 s on paper panels (r01)
- planes and their shadows gliding over a still photo pile at ~1/3 frame per second (r04)

## Combines with
paper-desk-stage, type-in-scene, mixed-frame-rate, cutout-collage

## Sound (see sound.md)
- `push_end` at -14 dB, lead 260 ms: low-mid transient at the end of a push, ~260 ms before the cut (r06 0.86)
- no sound: slow pushes and drifts are silent

## How to build (Canvas/SVG, deterministic drawFrame(t))
One camera object {x, y, z, roll} per shot, keyed in seconds; layer k gets parallax factor f_k (background 0.3-0.6, desk 1.0, foreground 1.2-1.4): screen = (world - cam.xy*f_k) * cam.z. Truck: lay the sentence out once in world space with measureText; word alpha = clamp((camX + W*0.6 - wordX)/(W*0.15)). Push: z = lerp(z0, z1, ease(p,'desk_push')).
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Stops dead between moves: keep a 1-3%/s drift in holds.
- Parallax factors too large make paper look 3D-fake; keep them close to 1 for desk props.
