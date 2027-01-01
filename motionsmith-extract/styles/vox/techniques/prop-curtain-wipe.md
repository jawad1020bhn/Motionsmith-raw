# prop-curtain-wipe: Prop wipes (a curtain made of something in the story)

category: **transition** · cost: **medium** · seen in: r02 r03 r04 (3/6) · impl: none planned (build from the notes below)

Merged from per-reel ids: cloud-part-reveal, panel-wipe, paper-curl-reveal, clipboard drop-out.

## What it looks like (frame by frame)
1. Clouds part like a curtain: a full-frame cloud plate lifts upward to reveal the scene; the first words are already fading in at 0.4 s (r04, 667 ms).
2. Panel wipe: a flat coloured wall slides in from the right and its edge reads as a prison bar, so the wipe feels motivated (r02, ~830 ms, slight overshoot).
3. Paper curl: a sky circle appears at the top of the old scene, then a white paper-curl edge sweeps up to uncover the new one (r03, ~300 ms).
4. Drop-out: the clipboard falls out of frame downward with blur, revealing the red cloth below (r03 27.25).

## When to use
Cold opens (r04), and leaving a flat paper object to reveal the surface under it.

## When not to
When the wiping object is unrelated to the story; the motivation IS the technique.

## Numbers (measured in the refs)
- cloud curtain 667 ms, revealed area 0% -> 88% (r04)
- panel wipe ~830 ms, slight overshoot (r02, fit rejected rmse 0.076)
- paper curl ~300 ms (r03)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r04 cloud-part-reveal | 667 | cubic-bezier(0.4, 0.33, 0.48, 0.91) | 0.0, 0.11, 0.19, 0.36, 0.51, 0.64, 0.78, 0.87, 0.93, 0.97, 1.0 | revealed area 0% -> 88% of frame | wipe mode, rmse 0.014; cloud plate lifts upward like a curtain; first words already visible at 0.4 |

## Variations
- smoke, curtain fabric, a newspaper page turning, a map unfolding
- prop exits by gravity (drop-out) instead of a wipe

## Combines with
pull-back-reveal, paper-desk-stage, mixed-type-stack (title arrives before the curtain has gone)

## Sound (see sound.md)
- `world_hit` at -8 dB, lead 0 ms: soft low air boom on the cold open (r04 0.04)
- `swell` at -10 dB, lead -150 ms: big lift after a dip on the paper curl (r03 3.3, +14.2 dB)
- `paper_swish` at -14 dB, lead 0 ms: drop-outs and page turns

## How to build (Canvas/SVG, deterministic drawFrame(t))
Curtain = an alpha-masked plate translated by ease(p,'curtain')*1.1H with a 6-10 px soft bottom edge; draw next scene underneath. Paper curl: clip next scene with a polygon whose edge is a quadratic curve, draw a light gradient strip along the edge as the curl.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- The plate must be bigger than the frame plus travel.
- Text visible under the curtain must be timed to the reveal edge.
