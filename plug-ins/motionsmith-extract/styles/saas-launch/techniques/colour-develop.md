# colour-develop: Colour develop: gradient map / duotone to real

category: **effect** · cost: **medium** · seen in: r03 r09 r12 · impl: none planned (build inline from the notes)

Merged from per-reel ids: grade-reveal, text-colour-sweep, whip-to-white-develop (develop part), day->night grade (r09).

## What it looks like (frame by frame)
1. An image starts as a gradient map / accent duotone ('imagined') and develops to its natural colour ('real').

## When to use
'Imagine -> real', AI image/video generation results.

## When not to
Using it on UI (only on photos/renders).

## Numbers (measured in the refs)
- grade change ~1.4 s inside a 2.2 s shot (r03)
- develop ~400 ms after a ~200 ms whip (r12)
- day -> night linear 1033 ms during a pull-back (r09)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r03 text-colour-sweep | 1000 | cubic-bezier(0.83, -0.49, 0.32, -0.15) | 0.0, -0.07, -0.09, -0.16, -0.23, -0.2, 0.02, 0.37, 0.63, 0.79, 1.0 | closeness to end frame -0.01->0.94 |

## Variations
- develop while cards fan (r12)
- night falls on the room during pull-back (r09)

## Combines with
pixel-dot-resolve (resolve then develop), card-stack-fan

## Sound (see sound.md)
- `sparkle` at -12 dB, peak lands 0 ms before the event: airy swell through the develop

## Build notes
Draw the image, then a duotone version on top (ctx.globalCompositeOperation = 'color' with an accent gradient) at alpha 1 - seg(t,t0,0.4,'out_settle').
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
