# highlighter-marks: Highlighter marks (box, marker, bar, underline)

category: **text** · cost: **low** · seen in: r01 r03 r04 r07 r10 (3/6) · impl: lib/techniques/highlighter-marks.js

Merged from per-reel ids: black-highlighter, newspaper-highlighter, red-bar-label (wipe), typewriter underline, date red bar.

## What it looks like (frame by frame)
1. Black highlighter box: a solid box sweeps over the key phrase in word steps that follow the voice; text knocks out to cream (r01, two steps over ~550 ms with a hold between).
2. Yellow marker: on a newspaper headline, line by line, word-stepped, ~250 ms per step (r03, ~1 s for 3 lines).
3. Red bar label: a red rectangle grows left to right under a headline and small white caps reveal inside it word by word (r01, ~750 ms).
4. Underline: a coloured underline draws under the key line (r03 green under 'DROPPED DRAMATICALLY'); a short red bar under a date, ~40% of the numeral width (r04 1892).

## When to use
Whenever the VO says THE point of the beat. One mark per beat. It is the Vox signature for 'this is what matters'.

## When not to
Smooth eased sweeps that ignore the words (the refs step per word: r01 and r03 fits were rejected because the motion is stepped). Never highlight more than ~4 words.

## Numbers (measured in the refs)
- box ~550 ms in 2 word-steps with a hold (r01)
- marker ~250 ms per word-step, ~1 s for a 3-line headline (r03)
- bar label ~750 ms (r01)
- date bar ~40% of numeral width (r04)
- highlighter yellow #e0a704 (r03); box black #040201 on cream #f9eed7 (r01)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r01 black-highlighter | 567 | not fit (described from frames) | 0.0, 0.05, 0.28, 0.51, 0.57, 0.58, 0.6, 0.65, 0.71, 0.82, 1.0 | box covers 0%->100% of 'doesn't reach everyone' | fit rmse 0.044 (rejected); from frames: two steps, word 1 then words 2-3, with a hold between - the box follows the voice, not an ease |
| r03 newspaper-highlighter | 1000 | not fit (described from frames) | 0.0, 0.79, 0.83, 0.78, 0.81, 0.83, 0.85, 0.97, 1.0, 0.99, 1.0 | yellow covers 0%->100% of the 3-line headline | wipe fit rmse 0.042 (rejected; the push-in pollutes the area); from frames: line by line, word-stepped, ~250 ms per step |
| r01 red-bar-label-wipe | 767 | not fit (described from frames) | 0.0, 0.53, 0.45, 0.56, 0.68, 0.79, 0.87, 0.91, 0.98, 0.99, 1.0 | bar/label area 5%->32% of ROI | fit rmse 0.066 (rejected); from frames: red bar grows left to right, text follows inside it word by word with the voice |

## Variations
- marker multiply-blended over newsprint (paper texture shows through)
- box that knocks text out (inverse)
- a pen circle / scribble around a word (hand-drawn)
- bar label with caps that reveal word by word

## Combines with
vo-word-reveal (mark the word as it is spoken), paper-desk-stage (newspaper, clippings), chart-map-draw (underline the result)

## Sound (see sound.md)
- `marker` at -16 dB, lead 200 ms: short marker scratch, starts ~200 ms early (r03 28.22, unclear)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Per word i, store its box (x,w) from measureText. coverage(t) = sum over steps: step k reveals words [a..b] with a fast ease (~120 ms) at the VO time of word a. Draw: ctx.globalCompositeOperation='multiply'; fill a rect with slightly ragged ends (2-3 px noise on the top/bottom edge, fixed seed) from x0 to x0+coverage. For the knock-out box: draw box, then redraw the covered text in the paper colour clipped to the box.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Marker edges too perfect = vector slop; add 1-2 px wobble and 85-90% opacity.
- Out of sync with the VO word: the step must land on the spoken word, not on an ease.
