# counter-data: Counters, rings, bars, funnel

category: **ui** · cost: **medium** · seen in: r04 r09 r16 r17 r23 r25 r27 · impl: lib/techniques/counter-data.js

Merged from per-reel ids: ring-stroke-count, counter-roll, number-ticker, bars-rise, connector-bracket-merge, funnel-chain.

## What it looks like (frame by frame)
1. Ring strokes draw to ~70-75% while the centre number counts up; label appears +120 ms after.
2. Bracket connects several rings and sums them into one score (r04).
3. Bars rise with the chart while a counter rolls (r09); a camera rides a metrics chain to the logo (r17).

## When to use
Proof/ROI beats and data products. Numbers tell the story with no copy.

## When not to
One tick sound per digit (use a bed); numbers too thin to read (weight light at 10% height is the minimum seen, r16).

## Numbers (measured in the refs)
- ring stroke ~500 ms ease-out to ~70-75%; counter ~70 numbers/s; label +120 ms, 120 ms fade (r04)
- counter roll 800 ms, cubic-bezier(0.21,0.65,0.24,0.90), digits ~12% of frame height (r09)
- ticker 22 values/s, light/regular weight, 10% of frame height (r16)
- bracket merge ~450 ms; score 64 -> 69 in 400 ms (r04)
- bars: chart 23% -> 68% in 800 ms (r09)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r09 bars-rise | 800 | cubic-bezier(0.21, 0.65, 0.24, 0.9) | 0.0, 0.32, 0.56, 0.71, 0.81, 0.87, 0.91, 0.94, 0.97, 0.99, 1.0 | chart size 23% -> 68% |

## Variations
- tabular digits rolling vertically (r09)
- 3D tilted dashboard push (r04)
- funnel chain clicks -> leads -> customers (r17)

## Combines with
camera-ride, orb-ring-bloom, accent-word marks

## Sound (see sound.md)
- `count_bed` at -15 dB, peak lands 0 ms before the event: steady bed under the count (r04 ~77 ms tick interval)
- `ui_pop` at -10 dB, peak lands 30 ms before the event: one pop on the final value (r09)
- `transform` at -12 dB, peak lands 0 ms before the event: bracket join (r04 granular tonal sweep)

## Build notes
value = round(lerp(a, b, seg(t,t0,0.8,[0.21,0.65,0.24,0.9]))); ctx.font with font-variant-numeric tabular (or fixed-width layout); ring: ctx.arc(cx,cy,r,-PI/2,-PI/2+2PI*0.72*p).
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
