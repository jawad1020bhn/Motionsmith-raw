# glitch-flicker: Glitch flicker burst

category: **effect** · cost: **low** · seen in: r02 r07 r13 r15 r17 · impl: none planned (build inline from the notes)

Merged from per-reel ids: frame-flip-glitch, text-break-scramble, invert-flash-word, squiggle-draw (LED buzz), glass-grid-shatter.

## What it looks like (frame by frame)
1. A short burst of 1-frame light/dark flips, broken letters or a grid shatter, then calm returns.

## When to use
The 'turn' in a problem -> solution story (r15 'Not any more'). One burst per video is enough.

## When not to
Long or repeated glitching; glitch on premium dark keynote looks unless the product is about breaking something.

## Numbers (measured in the refs)
- 6 cuts x 42 ms at 24 fps, total ~0.45 s (r15)
- glitch 2-3 frames on broken type (r17)
- grid shatter ~170 ms break, ~630 ms total (r02)
- squiggle draw 433 ms ease-in into an iris cut (r13)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r13 squiggle-draw | 433 | cubic-bezier(0.43, 0.08, 0.57, 0.1) | 0.0, 0.02, 0.04, 0.07, 0.12, 0.19, 0.3, 0.44, 0.6, 0.8, 1.0 | stroke area 1% -> 34% of frame |

## Variations
- glass grid shatter (r02)
- LED buzz on a drawn stroke (r13)

## Combines with
accent-flood after the burst, type-on (break the typed line)

## Sound (see sound.md)
- `glitch` at -12 dB, peak lands 0 ms before the event: on the burst
- `ui_click` at -10 dB, peak lands 0 ms before the event: single click to end it (r15)

## Build notes
For frames in the burst: if (hash(frame) > 0.5) invert (ctx.filter = 'invert(1)') or offset RGB copies by 4-8 px.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
