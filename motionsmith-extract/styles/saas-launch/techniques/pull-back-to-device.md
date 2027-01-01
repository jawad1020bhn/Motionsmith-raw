# pull-back-to-device: Zoom-through / pull back to device

category: **camera** · cost: **medium** · seen in: r04 r05 r06 r07 r09 r11 r13 r16 · impl: lib/techniques/pull-back-to-device.js

Merged from per-reel ids: handheld-reveal, zoom-out-to-device, screen-pullback, card-to-device-pullback, frame-to-ticket, frame-shrink-to-card, sorted-shrink, chat-pullback, logo-pullback, logo-pull-back, pull-back-reveal, zoom-out-reveal, phone-perspective-push.

## What it looks like (frame by frame)
1. Starts with a full-frame graphic or UI.
2. Camera pulls back fast (a big snap in the 3rd-4th tenth in r09), revealing the frame is a card, a ticket, a phone, a monitor on a desk.
3. Long settle; the new context (room, device, ticket) now holds the old scene as its content.
4. Reverse (push-through): fly into a screen until it fills the frame and becomes the next scene.

## When to use
'It runs on its own / it lives on your device' moments, and to change scale between chapters without a cut. 8 of 17 refs.

## When not to
Pulling back to a device the viewer can't read (keep screen >= 50% frame after the move); generic stock-desk plates that clash with the flat palette.

## Numbers (measured in the refs)
- r09: zoom 0.99 -> 0.24 in 1000 ms (full-screen collage -> monitor in a room)
- r05: 0.98 -> 0.30 in 800 ms (scene -> ticket image)
- r16: 0.96 -> 0.57 in 280 ms, two-stage (fast to 0.61 in ~85 ms, hold ~100 ms, finish)
- r07: 1.00 -> 0.48 in 1500 ms ease-in-out
- r06: 1.0 -> 0.39 in 1967 ms, 5% overshoot (filmed)
- r16 push 1.0 -> 1.66 in 920 ms

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r09 autopilot-pullback | 1000 | cubic-bezier(0.44, 0.11, 0.0, 1.12) | 0.0, 0.05, 0.17, 0.67, 0.86, 0.92, 0.95, 0.97, 0.98, 0.99, 1.0 | zoom 0.99 -> 0.24 (full-screen collage becomes monitor on desk) |
| r05 frame-to-ticket | 800 | cubic-bezier(0.49, 0.71, 0.38, 0.96) | 0.0, 0.15, 0.32, 0.5, 0.67, 0.81, 0.9, 0.95, 0.97, 0.99, 1.0 | zoom 0.98->0.30, pan 1%->58% |
| r16 card-to-device-pullback | 280 | cubic-bezier(0.52, 1.24, 0.15, 0.16) | -0.0, 0.22, 0.46, 0.61, 0.65, 0.66, 0.67, 0.72, 0.84, 0.94, 1.0 | zoom 0.96 -> 0.57, pan to the phone's centre; bg blue -> white over the last 80ms |
| r07 chat-pullback | 1500 | cubic-bezier(0.63, 0.21, 0.16, 0.86) | 0.0, 0.04, 0.1, 0.22, 0.46, 0.71, 0.83, 0.9, 0.95, 0.98, 1.0 | zoom 1.00 -> 0.48, pan x 29%, y -15% |
| r06 handheld-pullback-reveal | 1967 | cubic-bezier(0.43, 0.8, 0.16, 1.16) | 0.0, 0.19, 0.47, 0.75, 0.93, 1.03, 1.05, 1.03, 1.02, 1.01, 1.0 | zoom 1.0->0.39, pan_x 0->82.7%, pan_y 0->68%, rot <1 deg |
| r04 pull-back-reveal | 600 | cubic-bezier(0.37, 0.2, 0.44, 0.82) | 0, 0.07, 0.18, 0.31, 0.46, 0.61, 0.73, 0.83, 0.9, 0.96, 1 | zoom 0.99 -> 0.68, pan +9% x, +22% y |

## Variations
- day -> night grade on the room while pulling back (r09, linear 1033 ms)
- pull back into a ticket/card UI (r05)
- card lands in a phone slot (r16)

## Combines with
match-morph-chain, camera-ride; needs a device or room plate from prompts.md

## Sound (see sound.md)
- `whoosh_mini` at -12 dB, peak lands 130 ms before the event: short pull-backs (< 400 ms)
- `impact_low` at -9 dB, peak lands 45 ms before the event: on the snap/landing of long ones (r09)
- `riser` at -12 dB, peak lands 60 ms before the event: peak ~160 ms before a fast zoom-out (r06)

## Build notes
Render scene A to an offscreen canvas; draw it into the device screen rect transformed by z = lerp(1, zEnd, seg(t, t0, 1.0, 'out_front')); the device/room plate scales with 1/z so the screen stays registered.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
