# type-on: Type-on (letters, caret, glow)

category: **text** · cost: **low** · seen in: r02 r06 r08 r14 r15 r16 r17 r18 r23 r25 · impl: lib/techniques/type-on.js

Merged from per-reel ids: letter-type-glow, type-on-serif, type-on-glow, label-type-in, typewriter-caret, accent-word-type-on, text-break-scramble, letter-scramble-in.

## What it looks like (frame by frame)
1. Characters appear one by one from a caret; each new letter flashes brighter (glow cools over ~500-650 ms in r06) or fades in over ~50 ms (r08).
2. Variant 'label': each word sits in a small solid box that snaps on in 1-2 frames and the text types inside (r02).
3. Variant 'scramble': letters arrive out of order or flicker through wrong glyphs for 2-3 frames before settling (r14, r17).

## When to use
Anything that should feel written live: hooks, notes, AI output, labels. Pairs naturally with prompt UIs.

## When not to
Typing long sentences (> ~40 chars) at slow rates - it becomes a reading test; typos (r14 shipped 'seperates', 'Striaght').

## Numbers (measured in the refs)
- 18 ms/char with ~50 ms per-char fade (r08 serif notes)
- 60 ms/letter (r16), ~67 ms/char (r03), ~70 ms/char (r17), ~82 ms stagger with glow (r06)
- glow decay ~500-650 ms per letter (r06)
- label type-in ~0.3-0.5 s per word, box snap 1-2 frames (r02)
- scramble: ~10 letters over ~400 ms, lockup settles by ~900 ms (r14)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r14 logo-track | 500 | cubic-bezier(0.5, 0.57, 0.0, 0.93) | 0.0, 0.13, 0.3, 0.67, 0.86, 0.87, 0.91, 0.95, 0.98, 0.99, 1.0 | wordmark block width 23% -> 96% |

## Variations
- serif note text typed fast (r08)
- type -> break into glitch (r17)
- accent word typed last in the accent colour (r15)

## Combines with
prompt-macro-type, selection-frames (word boxes), glitch-flicker

## Sound (see sound.md)
- `type_run` at -11 dB, peak lands 0 ms before the event: one keyboard take per burst (pick the take nearest the on-screen keys/s); use `type_key` single keys only below ~6 chars/s (r08)
- `text_tick` at -16 dB, peak lands 0 ms before the event: per word for label boxes
- `shimmer` at -12 dB, peak lands 0 ms before the event: ~70 ms after the last letter of a glow type-on (r06)

## Build notes
n = floor((t - t0) / 0.06); draw text.slice(0, n); caret blinks 530 ms period (choice). Glow: per glyph age a = t - (t0 + i*0.082); glow(ctx, 20, accent, max(0, 1 - a/0.6), ...).
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
