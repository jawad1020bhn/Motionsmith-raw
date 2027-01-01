# orb-ring-bloom: Orb, ring and glow bloom

category: **effect** · cost: **low** · seen in: r04 r06 r10 r16 r17 r24 r26 r27 · impl: none planned (build inline from the notes)

Merged from per-reel ids: orb-rise, word-to-orb, lock-bloom-shockwave, ring-loader, planet-rim arcs (r06).

## What it looks like (frame by frame)
1. A soft accent orb rises and grows (2% -> 54% of frame) as the emotional centre; or a ring loader arcs; or a blurred shockwave ring expands at the climax with the only alert colour.

## When to use
The 'result' or climax beat, and as a seed that later becomes the logo.

## When not to
Glow on everything (keep bloom for live/active elements, r08); more than one shockwave.

## Numbers (measured in the refs)
- orb 667 ms ease-out to 54% of frame (r10)
- ring spin 900 ms with overshoot (r17)
- ring loader arc 500 ms, stroke 10% of diameter (r16)
- lock shockwave ~400 ms, ~15 px blur annulus, 0.9 s hold after (r04)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r10 orb-rise | 667 | cubic-bezier(0.18, 0.18, 0.25, 0.88) | 0.0, 0.16, 0.37, 0.54, 0.67, 0.77, 0.85, 0.91, 0.95, 0.98, 1.0 | orb area 2% -> 54% of frame |

## Variations
- orb becomes logo sun (r10)
- word collapses to orb (r17)
- rim-light arcs on dark keynote (r06)

## Combines with
logo-resolve, accent-flood, counter-data

## Sound (see sound.md)
- `riser` at -12 dB, peak lands 60 ms before the event: into the orb, soft impact on full size (r10)
- `climax_hit` at -3 dB, peak lands 45 ms before the event: shockwave; cut the tail, ~150 ms silence after (r04)
- `shimmer` at -12 dB, peak lands 0 ms before the event: ring loader

## Build notes
radialGrad(ctx, x, y, r, [[0, accent], [0.6, accent+'66'], [1, accent+'00']]) with r = R*seg(t,t0,0.667,'out_settle').
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
