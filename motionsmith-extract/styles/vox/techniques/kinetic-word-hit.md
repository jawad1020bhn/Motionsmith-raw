# kinetic-word-hit: Kinetic word hits (drop, slide, slam)

category: **text** · cost: **low** · seen in: r01 r02 r05 r14 (3/6) · impl: none planned (build from the notes below)

Merged from per-reel ids: drop-blur-word, headline-slide-blur, two-frame-word-flash (word part), extruded-word-slam (motion part).

## What it looks like (frame by frame)
1. A heavy number word falls from the upper third to centre with strong vertical blur and a 6% overshoot on a plain backdrop (r05 'TWENTY', 400 ms).
2. Words slide in from the left with motion blur, word-stepped (r01 'turn that attention.', 767 ms).
3. Letters pop letter by letter as 3D red caps (r02 'THIS ONE', ~60 ms per letter).

## When to use
The hook number or the twist word, once or twice per video.

## When not to
Every line. Big springs on narration.

## Numbers (measured in the refs)
- drop 400 ms, y 24% -> 50%, 6% overshoot (r05)
- slide 767 ms, text area 33%->56% (r01)
- letter pop ~60 ms per letter (r02)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r05 drop-blur-word | 400 | cubic-bezier(0.24, -0.02, 0.26, 1.38) | 0.0, 0.08, 0.34, 0.61, 0.78, 0.95, 1.05, 1.06, 1.04, 1.01, 1.0 | y 24% -> 50% of frame, 6% overshoot | enter mode (y_pct forced), rmse 0.017; strong vertical motion blur on the word |
| r01 headline-slide-blur | 767 | cubic-bezier(0.08, 0.0, 0.0, 0.64) | 0.0, 0.27, 0.45, 0.54, 0.68, 0.75, 0.81, 0.85, 0.91, 0.98, 1.0 | text area 33%->56% of ROI | enter mode, rmse 0.012; words slide in from left with motion blur, word-stepped |

## Variations
- drop with blur
- slide with blur
- letter pop

## Combines with
mixed-type-stack, mood-flash-drain, counter-digit-roll

## Sound (see sound.md)
- `drop_whoosh` at -12 dB, lead 0 ms: whoosh onset with the drop (r05 0.07)
- `first_word_thump` at -10 dB, lead 0 ms: low hit when a display word slams (r02)

## How to build (Canvas/SVG, deterministic drawFrame(t))
y = lerp(y0, y1, ease(p,'word_drop')); vertical motion blur by drawing 6-10 copies along the last frame's delta at alpha 1/n.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Overshoot > ~8% on a heavy word looks cartoonish.
- No blur on a 400 ms drop = teleport.
