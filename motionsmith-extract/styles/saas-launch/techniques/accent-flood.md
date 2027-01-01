# accent-flood: Accent flood / flash / invert

category: **transition** · cost: **low** · seen in: r05 r07 r08 r12 r13 r14 r15 r16 r17 · impl: lib/techniques/accent-flood.js

Merged from per-reel ids: colour-flood, green-flood, colour-flash-dissolve, x-glyph-zoom-through, invert-flash-word, invert-flash-settle, bloom-flash, whip-to-white-develop, blob-iris-reveal, blob-reveal.

## What it looks like (frame by frame)
1. The accent colour takes the whole frame almost instantly (67% in the first 40 ms in r13), then settles.
2. On bright looks the change passes a tint step: bg -> 40-60% tint -> full, 40-250 ms (r16).
3. Zoom-through variant: a glyph (X, dot) grows past the frame while the bg goes white -> pink -> red; nothing moves for ~90 ms, then both accelerate (r16).
4. Flash variant: 1-2 frames inverted/white, then a ~1 s colour-negative settle (r05, r07).

## When to use
Chapter changes, switching worlds (light <-> dark), and 'And many more' / proof resets. 9 of 17 refs use a flood or flash.

## When not to
More than ~1 flood per 6-8 s; flashing full white on dark looks more than once (eye strain); floods with a different colour than the accent.

## Numbers (measured in the refs)
- r13 flood 400 ms, 67% in 40 ms
- r17 green gradient wipe 833 ms, 1% overshoot
- r16 tint step 40-250 ms; x-glyph zoom-through 340 ms (exit 200 ms)
- r08 bloom flash ~110 ms to white, 317 ms total
- r07 invert flash 2 frames
- r15 organic blob reveal 1500 ms with halftone edge

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r13 colour-flood | 400 | cubic-bezier(0.21, 1.43, 0.0, 0.78) | 0.0, 0.67, 0.95, 0.95, 0.95, 0.95, 0.96, 0.96, 0.97, 0.98, 1.0 | frame -> full lime |
| r17 green-flood | 833 | cubic-bezier(0.43, 0.64, 0.0, 1.05) | 0.0, 0.18, 0.43, 0.83, 0.92, 0.94, 0.97, 1.0, 1.01, 1.0, 1.0 | green gradient wipe area 0 -> 1 |
| r16 x-glyph-zoom-through (Place x -> red) | 340 | cubic-bezier(0.19, 0.01, 0.32, -0.23) | 0.0, -0.0, -0.0, 0.01, 0.11, 0.22, 0.36, 0.53, 0.62, 0.79, 1.0 | bg colour closeness 0 -> 0.92 (white -> pink -> red) while the x grows to frame size |
| r15 blob-reveal | 1500 | cubic-bezier(0.0, 0.35, 1.0, 1.07) | 0.0, 0.3, 0.39, 0.46, 0.53, 0.61, 0.69, 0.82, 0.96, 1.0, 1.0 | dark blob radius from bar size to full frame |

## Variations
- organic blob edge with halftone dots (r15)
- glyph zoom-through (r16)
- whip-to-white then develop images from duotone (r12)

## Combines with
giant-word-pan (flood after the pan), iris-mask, logo-resolve on the accent field

## Sound (see sound.md)
- `impact` at -8 dB, peak lands 45 ms before the event: low thump, 45 ms before full colour
- `power_up` at -10 dB, peak lands 0 ms before the event: for bloom flashes (r08)
- `glitch` at -12 dB, peak lands 0 ms before the event: for 1-2 frame invert flashes

## Build notes
ctx.fillStyle = accent; ctx.globalAlpha = seg(t, t0, 0.4, 'flood'); fillRect. Tint step: draw mix(bg, accent, 0.5) for 3-6 frames first. Zoom-through: scale glyph by exp(lerp(0, ln(40), seg(t,t0,0.34,'slam_in'))).
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
