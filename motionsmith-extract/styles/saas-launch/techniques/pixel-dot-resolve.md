# pixel-dot-resolve: Collapse to dot, dot-grid / pixel resolve

category: **effect** · cost: **medium** · seen in: r01 r03 r06 r09 r10 r12 r22 r25 · impl: lib/techniques/pixel-dot-resolve.js

Merged from per-reel ids: collapse-to-dot, dot-grid-resolve, dot-grid-fill, pixel-assemble, led-dot-dissolve, pixel-dissolve, pixel-wipe, pixel-orbit-ring.

## What it looks like (frame by frame)
1. UI collapses into one accent dot (433 ms) and holds ~400 ms - the breath before the magic.
2. The dot multiplies into a grid (600 ms, ease-in, back-loaded) covering ~25% of the frame.
3. Dots resolve into the result image (433 ms near-linear); LED variant goes sparkle -> full LED grid -> mosaic -> sharp, 90% of the resolve in the last 20% (r06).
4. Wipe variant: square blocks ~2.5% of frame form a stair-step edge; leftover blocks sink and clear (r10).

## When to use
The 'AI is generating' moment, right after the prompt is sent. Best visual answer to 'show the AI working without a spinner' (r03, r10).

## When not to
Using it more than once per video; blocks so small (< 1% frame) they read as noise at phone size.

## Numbers (measured in the refs)
- collapse 433 ms, hold 400, grid fill 600 (ease-in), resolve 433 (r10)
- dot-grid-resolve 1040 ms ease-in (r03)
- LED dissolve 1567 ms, ~55 columns (estimate), 90% in last 20% (r06)
- pixel-wipe 567 ms, blocks ~2.5% of frame (r10)
- pixel-dissolve 1040 ms, 2% -> 96% revealed, stair-step edge (r03)
- pixel-assemble ~500 ms, dots ~1% of frame (r09)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r10 collapse-to-dot | 433 | cubic-bezier(0.74, 0.24, 0.57, 1.03) | 0.0, 0.04, 0.09, 0.16, 0.26, 0.39, 0.57, 0.77, 0.92, 0.98, 1.0 | full UI -> one orange dot |
| r10 dot-grid-fill | 600 | cubic-bezier(1.0, -0.01, 0.91, 0.9) | 0.0, 0.0, 0.01, 0.03, 0.05, 0.1, 0.16, 0.26, 0.39, 0.62, 1.0 | 1 dot -> dot grid covering 25% frame |
| r03 dot-grid-resolve | 1040 | cubic-bezier(0.4, -0.13, 1.0, 0.36) | 0.0, 0.0, 0.0, 0.0, 0.02, 0.07, 0.17, 0.3, 0.41, 0.52, 1.0 | closeness to final image 0->0.73 |
| r03 pixel-dissolve | 1040 | cubic-bezier(0.35, 0.27, 0.0, 1.15) | 0.0, 0.1, 0.45, 0.77, 0.92, 0.95, 0.98, 1.0, 1.0, 1.0, 1.0 | grey canvas revealed 2%->96% |
| r10 pixel-wipe | 567 | cubic-bezier(0.59, -0.01, 0.35, 1.0) | 0.0, 0.02, 0.05, 0.13, 0.32, 0.55, 0.76, 0.9, 0.96, 0.98, 1.0 | revealed area 0 -> 80% of frame |

## Variations
- pixels orbit in a ring before assembling (r12, ring ~55% canvas)
- accent duotone develop to full colour after resolve (r12)
- pixel stair-step as the video's single transition motif (r10)

## Combines with
prompt-macro-type before, colour-develop after, checklist-agent alongside

## Sound (see sound.md)
- `ui_pop` at -10 dB, peak lands 30 ms before the event: on the dot
- `granular` at -12 dB, peak lands 0 ms before the event: through the grid build, every ~350 ms (r06)
- `impact_low` at -9 dB, peak lands 45 ms before the event: soft hit on the resolve

## Build notes
Grid of cells (cols ~40-55); per cell delay d = hash(i)*0.6 back-loaded via pow(.,2); cell alpha = seg(t, t0+d, 0.15). Sample the target image colour per cell (drawImage to a tiny offscreen canvas, read pixels once in setup).
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
