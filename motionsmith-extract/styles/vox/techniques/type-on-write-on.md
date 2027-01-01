# type-on-write-on: Typewriter, label type-on and script write-on

category: **text** · cost: **low** · seen in: r02 r03 r04 r06 (4/6) · impl: lib/techniques/type-on-write-on.js

Merged from per-reel ids: typewriter-chart-reveal (type), annotation-type-on, retro-screen-typeon, letter-fade-title, stacked-caps-reveal, script-write-on.

## What it looks like (frame by frame)
1. Typewriter caps type on ~50 ms per letter with a cursor dash, white line then the key line in green with an underline (r03).
2. Museum-label annotations: small lower-case words ('oil', 'pastel', 'paper') type on around the object, ~70 ms per letter, ~300 ms between labels, while the camera pulls back (r04).
3. Retro screen: inside a dashed-outline rounded screen, heavy caps type on at ~40-60 ms per letter, each line a new neon colour with glow, on 2s (r02 'BILLIONS').
4. Script write-on: yellow brush script writes itself left to right, 'Billion' fast, 'Dollars' slower (r06, 1062 ms).
5. Stacked caps: each word fades up letter-staggered left to right ~40 ms per letter (r03).

## When to use
Facts that should feel recorded (typewriter), annotations around a hero object, a handwritten flourish on the money/scale word.

## When not to
Typing long sentences (> ~6 words); the r02 neon multi-colour look more than once (it breaks the palette).

## Numbers (measured in the refs)
- typewriter ~50 ms/letter (r03)
- labels ~70 ms/letter, ~300 ms gap (r04)
- neon 40-60 ms/letter (r02)
- script 1062 ms, fast start (r06)
- letter fade ~40 ms/letter (r03, r04)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r04 annotation-type-on | 933 | cubic-bezier(0.72, 0.18, 0.29, 0.32) | 0.0, 0.03, 0.06, 0.1, 0.16, 0.31, 0.5, 0.66, 0.79, 0.9, 1.0 | 3 labels typed on around the frame, ~70 ms per letter, ~300 ms between labels | settle mode, rmse 0.002 (includes the slow pull-back) |
| r06 script-write-on | 1062 | cubic-bezier(0.32, 1.16, 0.83, 0.86) | 0.0, 0.29, 0.53, 0.68, 0.77, 0.84, 0.91, 0.94, 0.94, 0.96, 1.0 | 'Billion Dollars' 0% -> 100% written left to right | wipe mode, rmse 0.012; 'Billion' fast, 'Dollars' slower |

## Variations
- typewriter + underline draw
- labels with thin leader lines to the object (choice)
- brush script in highlighter yellow over a photo

## Combines with
chart-map-draw, photo-card-entrance (annotate the photo), highlighter-marks

## Sound (see sound.md)
- `type_keys` at -18 dB, lead 0 ms: typewriter keys: refs unclear (r03 pulls the bed down instead); choice: soft keys -18 dB, one take per burst
- `write_scratch` at -18 dB, lead 0 ms: pen/brush scratch at the write-on start (r06 2.9, unclear)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Type-on: n = floor((t - t0)/msPerChar); draw text.slice(0, n) + cursor (blink 530 ms). Script write-on: render the script text to an offscreen canvas, then reveal with a clip rect whose right edge x = lerp(x0, x1, ease(p,'write_on')) and a 20 px soft edge (gradient mask); for real stroke order use an SVG path with stroke-dashoffset.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Typos: r04 shipped 'paster' for 'pastel'. Spell-check every label.
- Uniform per-letter timing on long words looks robotic; add +-15% seeded jitter.
