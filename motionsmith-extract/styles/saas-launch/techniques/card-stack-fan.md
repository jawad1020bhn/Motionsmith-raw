# card-stack-fan: Card stack, fan, flock, flip-book

category: **composition** · cost: **medium** · seen in: r01 r02 r03 r05 r10 r11 r12 r20 r22 · impl: none planned (build inline from the notes)

Merged from per-reel ids: card-flipbook-stack, card-vortex, card-flock-3d, card-ribbon-flow, carousel-spin, card-fan-develop, card-bloom-fan.

## What it looks like (frame by frame)
1. Many output cards at once: a flip-book swapping every 2-4 frames with a visible edge stack (r03), a vortex whipping out (r02), a fan spreading (r12), or a 3D flock arriving (r11).

## When to use
Proof of volume ('lots of output', portfolio, templates) in 1-2 s.

## When not to
Slow portfolio scrolls (r02 lesson: one big proof moment instead); cards so small nothing is legible.

## Numbers (measured in the refs)
- flip-book 67-130 ms per card, ~5.6 s run (r03)
- vortex 1292 ms, coverage 2% -> 59% (r02)
- flock arrival 500 ms, ~6 cards (r11)
- fan 467 ms, width 58 -> 87%, tilt ~+-15 deg (r12)
- carousel 1233 ms, -109% pan, roll -10.8 deg (r01)
- ribbon ~2.5 s, near cards heavily blurred (r10)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r02 card-vortex | 1292 | cubic-bezier(0.39, 0.25, 0.0, 1.09) | 0.0, 0.1, 0.34, 0.72, 0.85, 0.91, 0.99, 1.01, 0.99, 0.99, 1.0 | cards cover 2%->59% of frame |
| r11 card-flock-enter | 500 | cubic-bezier(0.34, 0.82, 0.0, 0.92) | 0.0, 0.26, 0.63, 0.84, 0.91, 0.93, 0.93, 0.95, 0.99, 1.0, 1.0 | cluster size 14% -> 57% |
| r12 card-fan | 467 | cubic-bezier(0.56, 0.1, 0.14, 1.09) | 0.0, 0.06, 0.11, 0.29, 0.6, 0.82, 0.92, 0.98, 1.0, 1.0, 1.0 | group width 58% -> 87% of canvas |
| r01 carousel-spin | 1233 | cubic-bezier(0.46, -0.06, 0.35, 0.87) | 0.0, 0.0, 0.05, 0.16, 0.37, 0.57, 0.74, 0.84, 0.92, 0.96, 1.0 | pan_x 0->-109%, roll 0->-10.8 deg |

## Variations
- develop cards from duotone to colour while fanning (r12)
- near cards blurred for depth (r10)

## Combines with
colour-develop, logo-resolve (squash cards into the logo, r12)

## Sound (see sound.md)
- `list_tick` at -12 dB, peak lands 0 ms before the event: per flip-book swap (thin it: every 2nd)
- `whoosh_mini` at -12 dB, peak lands 130 ms before the event: vortex/fan
- `ui_pop` at -10 dB, peak lands 30 ms before the event: soft pops on flock landing

## Build notes
Array of card images; per card i: angle/offset from stagger(t, i, t0, 0.04, 0.5, 'out_settle'); draw back to front; blur far/near cards.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
