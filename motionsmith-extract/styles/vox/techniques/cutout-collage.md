# cutout-collage: Cut-out collage (people and props as paper cut-outs)

category: **composition** · cost: **medium** · seen in: r01 r04 r05 r06 (4/6) · impl: lib/techniques/cutout-collage.js (drawCutout, layerSlide); pictures come from ASSETS.md + lib/layerize.py

Merged from per-reel ids: layered-collage-slide-in, scribble-outline-cutouts, paper-cut-tunnel-bloom, peek-through-gap, archival cut-outs (planes).

## What it looks like (frame by frame)
1. Sepia collage built from sliding layers: clouds rise from below, a flag waves in from the left, the person slides in from the right, each at its own speed (r04, ~520 ms).
2. Cut-out hands holding a logo and a cash stack come in from both sides, each with 2-3 loose white scribble outlines that redraw every 2-3 frames (r05).
3. Paper-cut tunnel: concentric wobbly red and white paper rings bloom outward behind a sticker-bordered cut-out after a ~200 ms hold on white, and keep boiling (r06, 688 ms).
4. Peek-through: a face peeks through a vertical gap in grey paper panels, hands gripping the edges, soft cut-out shadow (r01).

## When to use
Introducing a person or a power ('who', 'how much'), when a photo alone is too static.

## When not to
Clip-art caricatures (r06 tablet caricature) and big-head meme cut-outs. Real people: use real (licensed/public-domain) photos, never AI-faked likenesses presented as real.

## Numbers (measured in the refs)
- layer slide settle ~520 ms, offsets ~100 ms (r04)
- scribble boil every 2-3 frames (r05)
- tunnel bloom 688 ms after a ~200 ms hold (r06)
- sticker border: white/red 8-14 px (r06, from frames)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r06 paper-cut-tunnel-bloom | 688 | cubic-bezier(0.61, -0.51, 0.18, 0.61) | 0.0, -0.08, -0.12, -0.11, 0.09, 0.41, 0.66, 0.79, 0.85, 0.92, 1.0 | plain white -> full red/white ring tunnel behind the cut-out | settle mode, rmse 0.013; first ~200 ms the cut-out and '300' are alone on white, then the rings bloom outward |

## Variations
- sticker border + drop shadow
- op-art ring tunnel in the accent red
- peek-through gap in paper
- halftone print on the cut-out

## Combines with
doc-camera (parallax), mixed-frame-rate (boil on 2s), paper-tags-stamps

## Sound (see sound.md)
- `swell` at -10 dB, lead -150 ms: swell/lift on the cut into a new collage world, ~150 ms after the cut (r06 1.28)
- no sound: layer slides are carried by the VO (r04)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Cut-out = alpha PNG + stroke via shadowBlur trick or dilate (draw 16 offsets in white). Scribble boil: 3 seeded noisy outline paths; choose path index floor(t*fps/2.5)%3. Tunnel: N rings radius r_i = r0*1.35^i*ease(p,'tunnel'), each ring a closed path with seeded noise wobble updated on 2s.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Boil every frame looks like jitter; boil on 2s-3s.
- Cut-out edges with halo from bad masks; erode 1 px.
