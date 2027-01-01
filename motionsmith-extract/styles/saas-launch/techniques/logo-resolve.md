# logo-resolve: Logo resolve and end card

category: **text** · cost: **medium** · seen in: r01 r02 r06 r07 r08 r10 r11 r12 r14 r15 r17 r18 r20 r22 r25 r27 · impl: lib/techniques/logo-resolve.js

Merged from per-reel ids: logo-blur-resolve, text-bloom-to-logo, logo-light-draw, squash-to-logo, cards-squash, avatars-to-logo-dots, orb-streak-logo, logo-type, letter-scramble-in, logo-track, logo-wipe, sun-rise-logo, blueprint-construct, logo-fill-flash, iris-close.

## What it looks like (frame by frame)
1. The logo grows OUT of the story's through-line: the accent dot/orb/bar/hero object from earlier scenes (r10 sun, r15 dash, r17 orb, r11 avatars-as-dots).
2. Bloom/blur resolve: 90 px blur -> 0 in 367 ms with a tiny dip and 6% overshoot (r08), or a light-trace draw (r07), or letters arriving out of order and tracking tightening (r14).
3. Hold ~0.5-1.3 s, sparkle tail decaying; CTA/URL appears small under it.

## When to use
Every video ends on the logo (17/17). Also a mid-video brand reveal in ~10/17.

## When not to
End-card holds over ~1.5 s with nothing moving (r01 1.4 s dead hold); fading the logo up from nothing with no link to the story.

## Numbers (measured in the refs)
- blur resolve 367 ms, 90 px -> 0, wordmark ~25% frame width, hold 500 ms (r08)
- text bloom -> logo spin 817 ms, then 1.3 s hold (r06)
- light draw 1133 ms, 11% overshoot (r07)
- squash into logo 300 ms pure ease-in, logo settle 500, ~1 s hold (r12)
- logo wipe from the dash 875 ms (r15)
- sun-rise logo 400 ms (r10)
- out-of-order letters, block settles 500 ms (r14)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r08 logo-blur-resolve | 367 | cubic-bezier(0.22, -0.05, 0.19, 1.06) | 0.0, 0.07, 0.32, 0.54, 0.71, 0.87, 0.92, 0.95, 0.97, 0.99, 1.0 | blur 90px -> 0, wordmark grows out of icon |
| r06 text-bloom-logo-spin | 817 | cubic-bezier(0.29, -0.22, 0.13, 1.07) | 0.0, -0.01, 0.21, 0.49, 0.67, 0.85, 0.93, 0.96, 0.97, 0.99, 1.0 | white-bloomed text -> teal X mark rotating ~90 deg into + glyph, glow decays |
| r07 logo-light-draw | 1133 | cubic-bezier(0.83, 1.37, 0.65, 1.18) | 0.0, 0.29, 0.32, 0.48, 0.64, 0.82, 1.01, 1.11, 1.11, 1.07, 1.0 | mark area 1% -> 10% |
| r12 cards-squash | 300 | cubic-bezier(0.95, 0.11, 0.61, 0.73) | 0.0, 0.01, 0.03, 0.07, 0.11, 0.16, 0.26, 0.45, 0.68, 0.9, 1.0 | width 82.6% -> 41.7% then -> logo |
| r15 logo-wipe | 875 | cubic-bezier(0.0, 0.29, 1.0, 1.05) | 0.0, 0.23, 0.34, 0.43, 0.56, 0.62, 0.67, 0.8, 0.88, 0.97, 1.0 | wordmark revealed right-to-left from the dash |
| r10 sun-rise-logo | 400 | cubic-bezier(0.25, -0.02, 0.3, 0.56) | 0.0, 0.03, 0.13, 0.28, 0.44, 0.56, 0.65, 0.77, 0.88, 0.95, 1.0 | mark height 7% -> 38% of crop |
| r14 logo-track | 500 | cubic-bezier(0.5, 0.57, 0.0, 0.93) | 0.0, 0.13, 0.3, 0.67, 0.86, 0.87, 0.91, 0.95, 0.98, 0.99, 1.0 | wordmark block width 23% -> 96% |

## Variations
- avatars merge into the logo dots (r11)
- blueprint construct lines then fill flash (r02)
- orb streak then letters type out (r17)

## Combines with
match-morph-chain (the last morph), accent-flood (logo on accent field), iris-mask close

## Sound (see sound.md)
- `impact` at -8 dB, peak lands 45 ms before the event: bright hit on bloom start (r08)
- `sparkle` at -12 dB, peak lands 0 ms before the event: tail on settle, then silence
- `riser` at -12 dB, peak lands 60 ms before the event: into the bloom, peak 60 ms early (r06)

## Build notes
Logo as SVG Path2D or image; blur via ctx.filter = `blur(${90*(1-p)}px)` with p = seg(t,t0,0.367,'logo_resolve'); scale 0.9 + 0.1*p.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
