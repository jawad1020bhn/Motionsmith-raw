# shape-chain: Shape-chain transitions (the next scene lives inside a shape of this one)

category: **transition** · cost: **medium** · seen in: r02 r03 r04 r22 (3/6) · impl: lib/techniques/shape-chain.js

Merged from per-reel ids: dot-iris, hand-hole-iris, painting-to-photo-iris, window-zoom-through, microscope-ring-wipe (eyepiece wipe), bars-push-through.

## What it looks like (frame by frame)
1. A shape in the current scene becomes the door: a lit window (r03), the gap between hands (r03), the painting's centre (r04), a small dot (r03), a microscope eyepiece ring (r03), cell bars (r02).
2. Iris: a circle holding the NEXT scene grows from that shape, nearly done in ~250 ms, tiny 1-5% overshoot, then the edge leaves frame (r03 dot-iris, hand-hole-iris).
3. Zoom-through: the camera pushes ~7.6x into one window; the interior scene is waiting inside it with motion blur (r03, 1400 ms, ease-in-out).
4. Eyepiece wipe: a black ring slides in from the side (~270 ms) and frames the new image (r03 microscope).

## When to use
Default way to change scene inside a story chapter. r03 links most of its 14 shots this way; r04 has only two hard cuts in 17 s. Pick the door from the object the VO is talking about.

## When not to
When the shape has no meaning (a random circle is just a template wipe). Not for the twist: a twist wants a hard world-change (whip-spin-wipe, mood-flash-drain).

## Numbers (measured in the refs)
- dot-iris 800 ms, radius 0.18->0.84, 1% overshoot, nearly done in 250 ms (r03)
- hand-hole-iris 567 ms, radius 0.12->0.83 (r03)
- painting-to-photo-iris 733 ms, radius 0.08->0.63, quick first jump then steady growth (r04)
- window-zoom-through 1400 ms, zoom 1.0->7.6x, pan -113% x / -106% y (r03)
- eyepiece ring wipe ~270 ms, ease-out (r03, from frames)
- glowing white iris variant ~1.3 s (r03 chart -> clipboard)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r03 dot-iris | 800 | cubic-bezier(0.19, 1.15, 0.09, 1.01) | 0.0, 0.6, 0.91, 0.99, 1.0, 1.0, 1.01, 1.01, 1.01, 1.01, 1.0 | reveal radius 0.18->0.84 | iris mode, rmse 0.005; nearly done in 250 ms, tiny overshoot |
| r03 hand-hole-iris | 567 | cubic-bezier(0.28, 0.92, 0.07, 1.05) | 0.0, 0.38, 0.74, 0.91, 0.97, 1.0, 1.01, 1.01, 1.0, 1.0, 1.0 | reveal radius 0.12->0.83 | iris mode, rmse 0.004; black circle grows from between the hands into the chart |
| r04 painting-to-photo-iris | 733 | cubic-bezier(0.0, 0.45, 1.0, 1.01) | 0.0, 0.3, 0.42, 0.5, 0.56, 0.65, 0.76, 0.83, 0.89, 0.94, 1.0 | reveal radius 0.08 -> 0.63 (then the circle edge leaves frame) | iris mode, rmse 0.018; circle centred on the painting, a quick first jump then steady growth |
| r03 window-zoom-through | 1400 | cubic-bezier(0.05, -0.13, 0.72, 0.89) | 0.0, 0.03, 0.16, 0.28, 0.39, 0.51, 0.63, 0.75, 0.85, 0.94, 1.0 | zoom 1.0->7.6x, pan -113% x / -106% y | camera mode, rmse 0.007; one lit window becomes the next scene (the surgery inside) |

## Variations
- black hole iris (dark circle grows: hands -> chalk chart, r03)
- glowing white iris (light circle opens onto wood, r03)
- centre-of-object iris (r04 from the painting)
- eyepiece / lens / porthole ring slides in instead of growing
- push through bars or a doorway with a blur rack (r02 bars, 333 ms)

## Combines with
pull-back-reveal (pull back, then go through), doc-camera, paper-desk-stage (iris from a photo on the desk into the photo's world)

## Sound (see sound.md)
- `iris_tick` at -12 dB, lead 140 ms: short transient ~140 ms before the iris, or simply the bed dip (r03)
- `world_hit` at -8 dB, lead 0 ms: if the iris enters a new world: low hit right after a deep dip (r04 9.43, dip to -33 dB)
- `zoom_whoosh` at -10 dB, lead 0 ms: zoom-through: low air whoosh on the push (r03 1.6)
- `detail_air` at -18 dB, lead 0 ms: eyepiece: low thump before, bright fizz inside (r03, -14 dB)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Iris: ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R*ease(seg(t,t0,dur),'dot_iris'), 0, 2*Math.PI); ctx.clip(); drawNext(t); ctx.restore(); with R = hypot(W,H)/2 and (cx,cy) = the door shape's centre in screen space (follow the camera). Feather 2-4 px with a radial gradient mask on an offscreen canvas. Zoom-through: camera scale = z0 * pow(z1/z0, ease(p,'zoom_through')) (exponential zoom feels constant speed), centred on the window; at scale > ~5 crossfade the window's interior plate (pre-placed inside the window rect) to full frame over 2-3 frames; motion blur via 4-6 sub-frame accumulation.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Circle off the motivating object: the iris centre must track the object while the camera moves.
- Hard edges look cheap on cinematic plates: feather or add a thin glow ring (r03 glowing iris).
- Interior plate must match the window's perspective/light or the trick is visible.
