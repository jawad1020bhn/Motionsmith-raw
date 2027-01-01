# match-morph-chain: Match-morph chain

category: **transition** · cost: **medium** · seen in: r04 r05 r07 r08 r09 r11 r12 r15 r16 r17 · impl: lib/techniques/match-morph-chain.js

Merged from per-reel ids: match-morph-chain, icon-to-pill, card-to-pill, card-to-button-morph, word-to-bubble, chip-to-check, letter-to-globe, card-to-dot, pill-shrink, letter-to-icon, word-to-orb, redact-bar (bar becomes logo dash).

## What it looks like (frame by frame)
1. f0: the hero element of scene A is held (icon, card, word box, bar).
2. ~1/3 of the move: it stretches toward the new shape's box; corner radius and colour interpolate; a short directional blur peaks here (r08).
3. ~2/3: the new scene's content (labels, buttons) fades/slides in INSIDE the morphing shape, staggered (r08 labels +133..+356 ms).
4. end: the shape is now scene B's hero element; nothing was cut. Next morph starts after a 0.6-1.5 s hold.

## When to use
Default way to change scene inside a chapter. Best when each scene has one clear hero shape (pill, card, button, dot). r08 does 8 scene changes in 9.25 s with 0 hard cuts.

## When not to
Two shapes morphing at once; morphing between shapes of very different aspect in < 250 ms (reads as a glitch); using it for chapter changes (use a flood or cut).

## Numbers (measured in the refs)
- morph 250-480 ms, blur peak at ~1/3 of the move (r08)
- icon-to-pill: ~87% of the area change happens in the first 90 ms of 467 ms (r08 raw samples)
- card-to-button 467 ms with a slow-start curve that lands hard on the sound (r04)
- chain length: refs hold each state 0.6-2 s between morphs (shot median 1.2 s)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r08 icon-to-pill | 467 | no fit (raw samples) | 0.0, 0.46, 0.87, 0.92, 0.91, 0.9, 0.92, 0.93, 0.96, 0.99, 1.0 | area 14.7%->59.3% of ROI |
| r04 card-to-button-morph | 467 | cubic-bezier(0.66, 0.01, 0.52, 0.21) | 0, 0.01, 0.02, 0.03, 0.06, 0.14, 0.27, 0.44, 0.64, 0.84, 1 | rules card ~35% wide -> Start pill ~82% wide, ~10% tall |
| r09 card-to-dot | 633 | cubic-bezier(0.73, 0.6, 0.11, 1.03) | 0.0, 0.07, 0.18, 0.35, 0.59, 0.89, 0.97, 0.96, 0.97, 1.0, 1.0 | area 64% -> 5% |
| r09 pill-shrink | 800 | cubic-bezier(0.1, 0.08, 0.61, -0.1) | 0.0, 0.03, 0.05, 0.08, 0.11, 0.17, 0.29, 0.43, 0.55, 0.73, 1.0 | area 45% -> 21% of ROI, ends as a dash |

## Variations
- word box -> chat bubble (r07)
- chip -> check -> iris open (r07)
- letter 'o' -> globe (r09)
- card -> dot -> list bullet (r09, r16)
- redaction bar -> logo dash (r15)
- word -> glowing orb -> logo (r17)

## Combines with
camera-ride (pan while morphing), pill-toggle, logo-resolve (last morph lands as the logo)

## Sound (see sound.md)
- `whoosh_mini` at -12 dB, peak lands 130 ms before the event: peak at the shape's widest/brightest frame, ~130 ms before the settle
- `transform` at -12 dB, peak lands 0 ms before the event: when the shape GROWS (word -> bubble, dot -> bar); use `collapse` when it shrinks
- `ui_pop` at -10 dB, peak lands 30 ms before the event: +30 ms on labels popping in

## Build notes
lib/draw.js morphBox(a, b, p) interpolates x/y/w/h/r; drive p with seg(t, t0, 0.467, EASE 'morph' bezier). Blur: ctx.filter = `blur(${4*Math.sin(Math.PI*min(1,u*1.5))}px)` so it peaks near 1/3. Colour: mix() on rgb arrays.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
