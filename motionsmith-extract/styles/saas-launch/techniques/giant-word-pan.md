# giant-word-pan: Giant word: scale-cut, pan, whip

category: **camera** · cost: **low** · seen in: r06 r07 r13 r14 r15 r19 r25 · impl: lib/techniques/giant-word-pan.js

Merged from per-reel ids: scale-cut-pan, giant-word-pan, whip-type-pan, reimagined-scroll, word-whip-in, word-scale-stutter, hours-pullback.

## What it looks like (frame by frame)
1. A readable line is on screen; on the key word, hard scale-cut so that one word fills 60-70% of frame height (cropped).
2. Camera pans across the giant word (700 ms in r13; 2.5 s near-linear drift in r15) with motion blur at both ends.
3. Cut back to the normal-size line, or whip out.
4. Stutter variant (r07): the word jumps through huge-crop / dashed-outline states, 2-5 frames each, ~400 ms cycle.

## When to use
Emphasis on ONE word per chapter (the promise, the pain, the product's verb). Strongest emphasis move in the set.

## When not to
More than ~2 per 20 s; on words longer than ~10 letters at 9:16; when the word itself isn't the point.

## Numbers (measured in the refs)
- r13: pan ~55% of frame in 700 ms across a word ~5x frame height
- r15: 165% in 2.54 s and 70% in 1.83 s, near-linear middle
- r14: 28% pan in 600 ms
- r06 word whip: width 57 -> 85% in ~50 ms (a blurred cut) then ~700 ms slow drift
- stutter states 2-5 frames at 30 fps (r07)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r13 anything-push | 700 | cubic-bezier(0.13, 0.12, 0.38, 1.0) | 0.0, 0.16, 0.35, 0.52, 0.66, 0.78, 0.86, 0.93, 0.97, 0.99, 1.0 | pan_x -2.6% -> -57.9% across a word ~5x frame height |
| r15 automate-pan | 2542 | cubic-bezier(0.29, 0.7, 0.32, 0.04) | -0.0, 0.21, 0.32, 0.38, 0.43, 0.47, 0.53, 0.62, 0.74, 0.9, 1.0 | pan_x -4% -> -165% (giant word crosses frame) |
| r14 hours-pullback | 600 | cubic-bezier(0.35, 0.21, 0.43, 0.86) | -0.0, 0.1, 0.18, 0.34, 0.52, 0.63, 0.74, 0.88, 0.92, 0.96, 1.0 | camera pan_x 0 -> -28% of frame |
| r07 reimagined-scroll | 1267 | cubic-bezier(0.81, -0.2, 0.23, 0.94) | 0.0, 0.0, 0.0, 0.0, 0.04, 0.35, 0.72, 0.88, 0.95, 0.99, 1.0 | pan x 0 -> -22.5% |
| r06 word-whip-in | 50 | cubic-bezier(0.07, 1.56, 0.0, 0.85) | 0.0, 1.02, 1.01, 1.0, 0.99, 0.99, 0.99, 1.0, 1.0, 1.0, 1.0 | width 57->85% (blur-smeared), angle -4->0 deg |

## Variations
- giant word filled with gradient (r15 white-to-peach)
- outline/dashed selection state (r07)
- giant -> same line small for contrast (r14)

## Combines with
accent-flood (flood right after the pan), word-blur-in (the readable line)

## Sound (see sound.md)
- `whoosh_deep` at -10 dB, peak lands 130 ms before the event: pre-lapped ~190 ms before the scale cut (r13)
- `impact_low` at -9 dB, peak lands 45 ms before the event: on entry for slow drifts (r15)

## Build notes
Draw the word at scale s = (0.65*H)/capHeight; x = lerp(x0, x1, seg(t, t0, 0.7, 'pan_giant')); render with --blur 6 for the smeared ends.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
