# hero-word-rise: Hero word rise / pop

category: **text** · cost: **low** · seen in: r01 r05 r09 r12 r16 · impl: lib/techniques/hero-word-rise.js

Merged from per-reel ids: letter-rise-grow, use-rise, go-anywhere, condensed-letter-drop, highlight-jump.

## What it looks like (frame by frame)
1. Letters rise from a baseline mask one by one (~100 ms stagger) while the word grows to 45-65% of frame width.
2. Overshoot 7-8% (r05, r09) or a big spring 1.45x on a tiny single word (r12), then settle.
3. Highlight variant (r01): a solid box jumps from word to word in 200 ms, growing +35%.

## When to use
Hook words and one-word value statements ('You', 'Now', 'Go anywhere').

## When not to
Big springs (> 1.2) anywhere but the hook (r12 lesson); more than one hero word on screen.

## Numbers (measured in the refs)
- r09: 733 ms, ~100 ms letter stagger, 8% overshoot, word ~65% frame width
- r12: 633 ms, peak 1.45, tracking wide -> normal
- r05: 433 ms, 7% overshoot, text area 5% -> 17%
- r16: condensed letters drop, 50 ms stagger, 300 ms per letter, cap height 25% of frame
- r01 highlight box: 200 ms, +35% size

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r09 you-grow | 733 | cubic-bezier(0.17, -0.27, 0.86, 1.44) | 0.0, 0.0, 0.02, 0.27, 0.42, 0.53, 0.67, 0.85, 0.98, 1.08, 1.0 | word width 0 -> 65% frame |
| r12 use-rise | 633 | cubic-bezier(0.31, -0.07, 0.0, 2.36) | 0.0, 0.1, 0.71, 1.22, 1.4, 1.45, 1.4, 1.27, 1.26, 1.14, 1.0 | y 85.9% -> 65.2% of canvas, tracking wide -> normal |
| r05 go-anywhere | 433 | cubic-bezier(0.24, 1.17, 0.07, 1.09) | 0.0, 0.52, 0.89, 1.0, 1.05, 1.07, 1.05, 1.02, 1.01, 1.0, 1.0 | text area 5%->17% |
| r01 highlight-jump | 200 | cubic-bezier(0.5, 1.16, 0.11, 0.98) | 0.0, 0.26, 0.53, 0.73, 0.86, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0 | box size 32.4%->43.9% (word 'Ready' -> 'to') |

## Variations
- gradient-filled hero word (r09 iridescent)
- tracking tightens as it settles (r12, r14)
- highlight box jump instead of motion (r01)

## Combines with
living-background, accent-flood out, logo-resolve

## Sound (see sound.md)
- `text_tick` at -16 dB, peak lands 0 ms before the event: per letter group
- `impact_low` at -9 dB, peak lands 45 ms before the event: soft low hit on settle (r09)

## Build notes
Per glyph: p = stagger(t, i, t0, 0.1, 0.73, 'pop_soft'); drawGlyph(ctx, g, {dy: (1-p)*capH, alpha: min(1, p*3)}); clip to a rect at the baseline for the mask.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
