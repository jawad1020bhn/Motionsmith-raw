# word-blur-in: Word blur-in (focus pull)

category: **text** · cost: **low** · seen in: r01 r05 r06 r11 r12 r13 r15 r16 r17 r18 r19 r26 r27 · impl: lib/techniques/word-blur-in.js

Merged from per-reel ids: word-blur-in, words-blur-in, blur-type, blur-in-accent-word, title-blur-rise, many-blur, imagination-blur.

## What it looks like (frame by frame)
1. f0: line is invisible or a soft smear; each word starts at blur 13-45 px, scale ~1.08, slightly low.
2. Words resolve left to right, ~100 ms apart; each reaches 'readable' within ~20-40% of its time (r12 48% resolved at 20%).
3. Last frames: tiny settle of scale 1.08 -> 1.0; the line holds.
4. Exit (r13): gaps between words close and the line collapses in 267 ms ease-in.

## When to use
Default text entrance for statements and taglines on calm stages. Cheap, premium, readable.

## When not to
Every line in the same way for a whole video (alternate with type-on or hero-word-rise); blurring tiny body copy (< 4% height) - it smears.

## Numbers (measured in the refs)
- blur 13 px (r01), 16.5 px (r16), 32 px (r13), 40 px (r11, r12), 45 px (r15) -> 0; choose 16-40 px at 1080p
- per word 400-800 ms; stagger ~100 ms (r06, r16), 60-120 ms (r13)
- scale_from 1.08 (r16)
- r17 version: words arrive almost at once, slight overshoot, then settle

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r11 title-blur-rise | 400 | cubic-bezier(0.6, 0.01, 0.26, 0.85) | 0.0, 0.0, 0.05, 0.15, 0.33, 0.57, 0.75, 0.87, 0.93, 0.97, 1.0 | blur 40px -> 1.25px |
| r15 many-blur | 583 | cubic-bezier(0.0, 0.95, 0.38, 1.03) | -0.0, 0.64, 0.79, 0.88, 0.96, 0.99, 0.99, 1.0, 1.0, 1.0, 1.0 | blur 45 px -> 0 |
| r12 imagination-blur | 500 | cubic-bezier(0.31, 0.15, 0.0, 1.14) | 0.0, 0.07, 0.48, 0.81, 0.88, 0.93, 0.95, 0.96, 0.98, 1.0, 1.0 | blur 40px -> 0 |
| r17 word-blur-in | 733 | cubic-bezier(0.12, 1.64, 0.01, 0.64) | 0.0, 0.96, 0.95, 0.94, 0.95, 0.95, 0.95, 0.92, 0.9, 0.88, 1.0 | word box size 28% -> 35% with blur off |

## Variations
- rise 20-40 px while unblurring (r11)
- only the accent word blurs in, rest already sharp (r12)
- collapse exit: gaps close 267 ms ease-in (r13)

## Combines with
living-background, accent-word marks, camera-ride slow push during the hold

## Sound (see sound.md)
- `text_tick` at -16 dB, peak lands 0 ms before the event: one per word, on the frame the word is 50% sharp
- `sparkle` at -12 dB, peak lands 0 ms before the event: optional airy tail on the last word for taglines

## Build notes
layoutText() from lib/draw.js gives glyphs with .word; per word w: p = stagger(t, w, t0, 0.1, 0.5, 'blur_in'); drawGlyph(ctx, g, {blur: 32*(1-p), scale: 1.08-0.08*p, alpha: p, dy: 20*(1-p)}).
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
