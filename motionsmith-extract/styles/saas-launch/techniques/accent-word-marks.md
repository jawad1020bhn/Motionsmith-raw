# accent-word-marks: Accent word, word boxes and selection marks

category: **composition** · cost: **low** · seen in: r01 r02 r03 r07 r10 r12 r14 r15 r17 r20 r21 · impl: none planned (build inline from the notes)

Merged from per-reel ids: one-word-accent, pill-word, corner-brackets, bracket-sentence, selection-outline-fill, label-type-in, cursor-name-pill, inline-image-in-text, highlight-jump.

## What it looks like (frame by frame)
1. One word per line carries the accent (colour, pill or box); thin corner brackets or a dashed selection frame wrap text like a design tool; a multiplayer cursor with a name pill points at it.

## When to use
Always: this is how copy gets hierarchy without size changes. Tool-like framing suits design/AI tools.

## When not to
Two accent words in one line; brackets so thin (< 0.5% frame) they shimmer.

## Numbers (measured in the refs)
- corner marks ~0.6% of frame, widen per word ~100-130 ms (r10)
- bracket sentence ~330-500 ms per word, corner squares jump in 1 frame (r03)
- cursor name pill ~3% of frame width (r14)
- inline thumbnail ~1.3x cap height, becomes the hero 0.9 s later (r12)
- selection scroll 22.5% in 1.27 s (r07)

## Variations
- curly braces + corner squares (r03)
- thumbnail inside the sentence (r12)
- pill appears 130-200 ms after the line settles (r17)

## Combines with
word-blur-in, type-on, pill-toggle

## Sound (see sound.md)
- `text_tick` at -16 dB, peak lands 0 ms before the event: tiny tick per word as the brackets widen

## Build notes
Measure the word box from layoutText glyphs; draw 4 L-shaped corners at box +- pad; animate pad and box with seg().
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
