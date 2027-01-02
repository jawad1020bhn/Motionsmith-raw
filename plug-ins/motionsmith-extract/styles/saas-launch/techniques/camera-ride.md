# camera-ride: Camera ride: push, pan, whip in one space

category: **camera** · cost: **low** · seen in: r01 r02 r03 r04 r05 r08 r10 r11 r14 r17 r18 r19 r22 r23 · impl: lib/techniques/camera-ride.js

Merged from per-reel ids: camera-continuity, node-path-cards, funnel-chain, dash-pushin, list-push, dock-push, 3d-tilt-dashboard, bg-dolly, phone-push, whip-pan, scroll-whip, slot-scroll, menu-scroll, carousel-spin, viewer-push.

## What it looks like (frame by frame)
1. All scenes of a chapter live on one big canvas (a node path, a funnel, a dashboard).
2. Camera pans/pushes from subject to subject with eased S-curves and rests on each; during reading holds it keeps a slow push.
3. Whips are short and stop dead (92% in 130 ms); heavy motion blur in between.

## When to use
Features, process and proof chapters. Replace slide-like cuts with travel. 10 of 17 refs.

## When not to
Repeating the same push-in pattern for long stretches (r17 18-31 s lost energy); long eased pans between tiny UI controls (r11 lesson: whip instead).

## Numbers (measured in the refs)
- pan 900 ms between cards, roll -1.4 deg (r04)
- node pan 720 ms over 58% x / 84% y (r03)
- funnel ride 91% of frame in 1333 ms, slow start then fast (r17)
- slow push 1.00 -> 1.21 over 2.5 s while a list builds (r10)
- whip 433 ms, ~92% by 130 ms (r11); scroll-whip ~100 ms (r08)
- bg dolly 1833 ms with 9% overshoot (r05)
- 3D tilt dashboard: zoom 1.0 -> 1.78 in 1733 ms, roll 3.5 deg, ~40% of the zoom in the last 5 frames (r04)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r04 carousel-pan | 900 | cubic-bezier(0.52, 0.15, 0.31, 0.93) | 0, 0.04, 0.12, 0.25, 0.45, 0.66, 0.81, 0.9, 0.95, 0.98, 1 | pan x 0 -> -48% card, roll -1.4deg |
| r03 node-pan | 720 | cubic-bezier(0.28, 0.14, 0.07, 0.95) | 0.0, 0.11, 0.38, 0.62, 0.76, 0.85, 0.91, 0.95, 0.97, 0.99, 1.0 | pan x -1%->-58%, y 1.5%->84% |
| r17 funnel-chain | 1333 | cubic-bezier(0.86, -0.02, 0.44, 0.81) | -0.0, -0.0, 0.01, 0.04, 0.09, 0.18, 0.38, 0.69, 0.87, 0.95, 1.0 | pan_x 0 -> -91% |
| r10 list-push | 2533 | cubic-bezier(0.64, 0.23, 0.21, 1.08) | 0.0, 0.04, 0.13, 0.22, 0.48, 0.76, 0.91, 0.96, 1.01, 1.0, 1.0 | zoom 1.00 -> 1.21 |
| r11 whip-to-send | 433 | cubic-bezier(0.45, 0.99, 0.0, 1.07) | 0.0, 0.19, 0.56, 0.92, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0 | pan_x -1.6% -> -12.4% |
| r05 bg-dolly | 1833 | cubic-bezier(0.31, 1.62, 0.62, 0.95) | 0.0, 0.45, 0.76, 0.95, 1.05, 1.09, 1.09, 1.06, 1.02, 1.0, 1.0 | zoom 0.99->0.89, pan 6% x / 10% y |
| r14 viewer-push | 933 | cubic-bezier(0.83, 0.18, 0.02, 0.89) | -0.0, 0.03, 0.07, 0.13, 0.3, 0.76, 0.87, 0.92, 0.96, 0.98, 1.0 | pan_x -0.4% -> -73%, pan_y 0 -> +11% |
| r08 dock-push | 717 | cubic-bezier(0.23, 0.45, 0.39, 0.9) | 0.0, 0.2, 0.4, 0.56, 0.68, 0.78, 0.85, 0.91, 0.95, 0.98, 1.0 | pan_y 1.55%->52.35% of frame, zoom 1.00->0.93 |

## Variations
- 3D tilt that flattens while pushing (r04)
- carousel spin with roll -10.8 deg (r01)
- slot/menu scroll with fixed selection pill (r01)

## Combines with
everything; especially match-morph-chain, counter-data (ride the metrics chain), checklist-agent

## Sound (see sound.md)
- `whoosh_mini` at -12 dB, peak lands 130 ms before the event: whips and fast pans only; none on slow pans (r04)
- `list_tick` at -12 dB, peak lands 0 ms before the event: per node arrival on a chain (r17)

## Build notes
One world transform per frame: ctx.setTransform(z,0,0,z, W/2 - camX*z, H/2 - camY*z) with camX/Y/z from keys(t, [[t, [x,y,z], 'camera_s'], ...]). Render with --blur 6.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
