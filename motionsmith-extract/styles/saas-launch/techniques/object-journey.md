# object-journey: One hero object journey

category: **composition** · cost: **medium** · seen in: r05 r11 r12 · impl: none planned (build inline from the notes)

Merged from per-reel ids: carry-object, hero-object-through-ui, object-wipe, drop-into-field, squash-to-avatars.

## What it looks like (frame by frame)
1. One real object (a photo, a poster card, a plane) is followed through every scene: picked by a cursor, carried, dropped into a field, used as the wipe.

## When to use
Products whose flow is 'take this thing and do X with it' (upload, share, book). Explains the flow with no words.

## When not to
Switching objects mid-story; objects too small to follow at phone size.

## Numbers (measured in the refs)
- carry rise 733 ms, drop ~100 ms (r11)
- drop flash/tint ~250 ms, stars fill left to right (r11)
- 5 states over 7.5 s, 0 hard cuts (r12)
- plane wipe 467 ms (r05)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r11 card-rise-carry | 733 | cubic-bezier(0.08, 0.24, 0.57, 0.88) | 0.0, 0.2, 0.35, 0.45, 0.56, 0.68, 0.77, 0.84, 0.91, 0.96, 1.0 | card y 86% -> 41% |
| r05 plane-wipe | 467 | cubic-bezier(0.49, 0.2, 0.39, 0.98) | 0.0, 0.08, 0.14, 0.26, 0.47, 0.65, 0.79, 0.9, 0.96, 0.99, 1.0 | white revealed 4%->92% |

## Variations
- brand object as the final wipe, logo writes in behind (r05)
- object squashes into avatars (r11)

## Combines with
match-morph-chain, camera-ride, logo-resolve

## Sound (see sound.md)
- `whoosh_mini` at -12 dB, peak lands 130 ms before the event: lift
- `ui_pop` at -10 dB, peak lands 30 ms before the event: drop
- `approve` at -10 dB, peak lands 0 ms before the event: success on drop

## Build notes
Keep the object in world space; scenes change around it. Cursor stays glued to the object during carry (same transform).
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
