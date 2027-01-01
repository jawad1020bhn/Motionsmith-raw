# pill-toggle: Pill pop, split, toggle, slot roll

category: **ui** · cost: **low** · seen in: r01 r02 r06 r07 r08 r14 r16 r17 r19 r22 r23 · impl: lib/techniques/pill-toggle.js

Merged from per-reel ids: toggle-liquid-slide, toggle-reveal, pill-grow, pill-pop, pill-split, pill-word, home-pill-slide, icon-hub-pill, slot-roll, stagger-pop, emoji-tray-pop.

## What it looks like (frame by frame)
1. A pill (button, tag, toggle) pops in with overshoot; text inside appears ~130-200 ms after the line settles (r17).
2. Toggle: thumb stretches across the track then contracts (liquid), colour switches to accent; click on frame ~50 ms after start (r08).
3. Split: a bud pops off the top of a pill and becomes the next pill, old pill shrinks to a chip (r16).
4. Slot roll: words roll vertically inside a fixed pill, 15% overshoot (r02, r15).

## When to use
Every small UI moment; one pill per line on the payoff word (r17). Toggle as a reveal device ('turn it on', r14).

## When not to
Big springs (1.4-1.5) more than twice per video; pills with long text (> 3 words).

## Numbers (measured in the refs)
- toggle 267 ms, 4% overshoot (r08)
- toggle grow 833 ms; label pill-grow 433 ms (r14)
- pill pop 440 ms, peak 1.52, angle -30 -> -5 deg (r16)
- pill split 640 ms, peak 1.46 (r16)
- slot roll 292 ms, 15% overshoot (r02); list of 5 items in ~4.2 s, ~0.8 s each (r15)
- stagger pops ~55 ms apart, settled by +390 ms (r08); emoji tray ~80 ms stagger (r07)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r08 toggle-liquid-slide | 267 | cubic-bezier(0.64, 1.54, 0.2, 0.87) | 0.0, 0.28, 0.47, 0.76, 0.98, 1.04, 1.0, 0.98, 0.98, 1.0, 1.0 | thumb area 25.2%->45.3% of ROI (stretches across then contracts) |
| r14 pill-grow | 433 | cubic-bezier(0.8, 0.36, 0.0, 1.16) | 0.0, 0.07, 0.12, 0.24, 0.56, 0.92, 1.01, 1.01, 1.0, 1.0, 1.0 | toggle reveal area 1% -> 29% |
| r16 pill-split (snacks -> Drinks) | 640 | cubic-bezier(0.3, 2.04, 0.54, 1.38) | 0.0, 0.64, 0.98, 1.26, 1.46, 1.42, 1.34, 1.3, 1.18, 1.08, 1.0 | pill height 41.7%->52.8% of ROI; bud pops off top, old pill shrinks to a chip |
| r02 slot-roll | 292 | cubic-bezier(0.53, 1.41, 0.37, 1.22) | 0.0, 0.27, 0.54, 0.79, 1.03, 1.09, 1.15, 1.11, 1.08, 1.04, 1.0 | incoming line y 38%->55% of its crop |
| r01 home-pill-slide | 400 | cubic-bezier(0.29, 0.51, 0.0, 1.11) | 0.0, 0.22, 0.66, 0.87, 0.9, 0.97, 1.01, 1.01, 1.01, 1.0, 1.0 | x 60->49%, y 78->64%, rotation -6.2->-0.3 deg |

## Variations
- tilted pill pop (r16)
- pill becomes cursor name tag (r14)
- slot swap with grey history stack above (r15)

## Combines with
match-morph-chain (pill -> card), accent-word marks, type-on inside the pill

## Sound (see sound.md)
- `ui_pop` at -10 dB, peak lands 30 ms before the event: per pill, 30 ms early; stagger 55 ms
- `ui_click` at -10 dB, peak lands 0 ms before the event: toggle knob, on the frame
- `pop_big` at -8 dB, peak lands 30 ms before the event: pill split bud
- `list_tick` at -12 dB, peak lands 0 ms before the event: each slot swap

## Build notes
rrect(ctx, ...) with w = w1*seg(t,t0,0.44,'spring_big') (or 'pop_soft'); toggle thumb x = lerp(a,b,seg(t,t0,0.267,'toggle')), thumb width += 40%*sin(PI*u) for the liquid stretch.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
