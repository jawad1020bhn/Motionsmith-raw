# device-card-entrance: Device/card entrance: rise, bloom, whip-in

category: **ui** · cost: **medium** · seen in: r02 r05 r06 r12 r13 r14 r16 r18 r19 r20 r22 r27 · impl: none planned (build inline from the notes)

Merged from per-reel ids: app-window-bloom, window-fan-3d, card-bloom-fan, card-in, phone-rise, phone-whip-in, phone-rise-flip, collage-in.

## What it looks like (frame by frame)
1. A phone, window or card grows from a slot next to the copy (or from below), blurred and tilted at first, sharp and flat at the end.
2. Overshoot 2-13%, then settles; windows behind fan in staggered ~120 ms (r06).

## When to use
Introducing the product UI for the first time in a chapter.

## When not to
Devices with tiny unreadable screens; the same rise for every device.

## Numbers (measured in the refs)
- phone rise 767 ms, size 23% -> 80% (r14)
- card in 467 ms, 2% overshoot, width 60 -> 96% (r13)
- window bloom ~640 ms, 31 -> 68%, overshoot ~13% (r06)
- window fan 667 ms, stagger ~120 ms (r06)
- phone rise-flip 1333 ms, -50 deg -> 0, two-stage (r02)
- phone whip-in 300 ms (r16)
- collage thrown in 433 ms, 8 -> 3.6 deg (r14)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r14 phone-rise | 767 | cubic-bezier(0.21, 1.01, 0.0, 0.99) | 0.0, 0.56, 0.86, 0.94, 0.97, 0.98, 0.99, 1.0, 1.0, 1.0, 1.0 | size 22.6% -> 79.9%, area 5% -> 64%, centre moves left 17% |
| r13 card-in | 467 | cubic-bezier(0.12, 1.29, 0.69, 1.0) | 0.0, 0.53, 0.77, 0.87, 0.98, 1.02, 1.02, 1.02, 1.02, 1.01, 1.0 | width 60% -> 96% |
| r02 phone-rise-flip | 1333 | cubic-bezier(0.49, 0.93, 0.59, 0.03) | 0.0, 0.19, 0.32, 0.4, 0.45, 0.48, 0.51, 0.54, 0.6, 0.82, 1.0 | size 13%->92% of frame, angle -50deg->0deg |
| r14 collage-in | 433 | cubic-bezier(0.47, 1.03, 0.75, 0.95) | -0.0, 0.23, 0.39, 0.54, 0.69, 0.8, 0.88, 0.93, 0.96, 0.99, 1.0 | width 93% -> 74%, rotation 8deg -> 3.6deg |

## Variations
- two-stage grow with a mid plateau (r02)
- card bloom into a fan (r05)
- phone covers the copy as it grows (r14)

## Combines with
pull-back-to-device, camera-ride, card-stack-fan

## Sound (see sound.md)
- `whoosh_mini` at -12 dB, peak lands 130 ms before the event: peak 130 ms before settle
- `whoosh_bright` at -10 dB, peak lands 130 ms before the event: phone whip-in, peak at frame fill (r16)

## Build notes
Scale + rotate a pre-rendered device image (prompts.md) with seg(t,t0,0.767,[0.21,1.01,0,0.99]); blur from 12 px to 0 over the first 40%.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
