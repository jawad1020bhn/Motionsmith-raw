# vo-word-reveal: Word-by-word VO text (the narrator's words appear as they are spoken)

category: **text** · cost: **low** · seen in: r01 r02 r03 r04 r06 r07 r10 r17 r22 (5/6) · impl: lib/techniques/vo-word-reveal.js

Merged from per-reel ids: karaoke-word-reveal, one-word-caption-table, spotlight-word-swap, staircase-words, pen-frame-type-stack (word stack), photo-gold-caption, clipboard grey->colour words.

## What it looks like (frame by frame)
1. Karaoke: each word appears light grey and turns black when the voice says it (r01 quote card, 150-330 ms per word; r03 clipboard grey -> colour).
2. One word at a time: small italic serif words hard-swap under top-down hands doing the action described (r02, 250-400 ms per word), or in a triangle of window light, each slightly rotated differently (r03, 350-450 ms).
3. Staircase: each new word sits lower-right of the last, building a diagonal sentence on paper (r02, ~250 ms per word).
4. Stack: white heavy caps stack word by word, centred, inside a frame of pens (r06, ~450 ms per word, each word whole).
5. Caption pairs: gold heavy caps arrive in word pairs on a real photo (r06, ~250 ms per pair, 938 ms total).

## When to use
All narration on screen. The VO is the clock: every word appears on its spoken syllable.

## When not to
Full-sentence subtitles at the bottom; TikTok auto-caption bounce. Per-word sounds: the voice carries the type (r02, r04).

## Numbers (measured in the refs)
- 150-330 ms per word (r01)
- 250-400 ms per word, hard swaps (r02)
- 350-450 ms per word in the light (r03)
- ~450 ms per word stack (r06)
- ~250 ms per pair (r06)
- connector words vs key word size ~1:3 (r02, r04)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r06 photo-gold-caption | 938 | cubic-bezier(0.0, 0.69, 1.0, 1.05) | 0.0, 0.38, 0.52, 0.59, 0.68, 0.77, 0.85, 0.91, 0.95, 0.98, 1.0 | caption area 0% -> 100% in word pairs | wipe mode, rmse 0.019 |

## Variations
- grey -> ink karaoke
- single-word swap in a light beam
- staircase diagonal
- stack inside a prop frame
- gold caption pairs on a photo

## Combines with
highlighter-marks, mixed-type-stack, paper-desk-stage, live-insert

## Sound (see sound.md)
- `first_word_thump` at -10 dB, lead 0 ms: low thump on the FIRST word of a new text layout only (r02 33.8)
- `caption_tick` at -16 dB, lead 0 ms: short transient on a photo caption (r06 8.94, unclear)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Input: word timings from the VO (forced alignment or the ElevenLabs timestamps). For word i: appear at t_i - 0.05 s with a 120-180 ms fade/blur-up (blur 8->0 px, y +6%->0 of cap height); karaoke colour lerp grey->ink over 100 ms at t_i. Layout once with measureText; never re-layout per frame (no jitter).
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Words drifting off the VO by > 2 frames feel wrong; align from timestamps, not guesses.
- Tiny type: narration under ~3.2% of frame height (9:16) is unreadable on phones (choice).
