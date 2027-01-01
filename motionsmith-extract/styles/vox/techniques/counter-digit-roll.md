# counter-digit-roll: Counters, dates and digit rolls

category: **text** · cost: **low** · seen in: r02 r03 r04 r05 r06 r15 r18 (5/6) · impl: lib/techniques/counter-digit-roll.js

Merged from per-reel ids: digit-roll, tag-slap-counter, date displays (1780 glitch-in, 1840s rack, 1892), retro-screen 'BILLIONS'.

## What it looks like (frame by frame)
1. Year rolls in digit by digit left to right, each digit rolling up from blur ~150 ms after the previous (r05 '2008', ~733 ms).
2. Counter corrected by a slapped paper tag: '300' -> red '81' tag over '00' -> '381' (r06).
3. Dates as the 'when' beat in 4 of 6 refs: '1780' glitches in (~200 ms, r02), '1840s' racks from blur (~300 ms, r03), '1892' lit on a wall (r04), '2008' rolls (r05).

## When to use
Every 'when' and 'how much' beat. A date or a number is often the whole beat.

## When not to
Slot-machine counting through hundreds of values with a ticking bed (that is SaaS dashboard language, not Vox).

## Numbers (measured in the refs)
- digit roll ~150 ms per digit, ~733 ms total (r05; fit rejected rmse 0.036)
- tag slap lands in ~340 ms (r06)
- glitch-in ~200 ms (r02)
- rack-in ~300 ms (r03)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r05 digit-roll | 733 | not fit (described from frames) | 0.0, 0.44, 0.68, 0.75, 0.83, 0.91, 1.02, 1.02, 1.02, 1.02, 1.0 | '2008' revealed digit by digit L->R | wipe fit rmse 0.036 (just over the limit, rejected); from frames each digit rolls up from blur ~150 ms after the previous |
| r06 tag-slap-counter | 562 | cubic-bezier(0.34, 0.94, 0.23, 1.04) | 0.0, 0.29, 0.57, 0.8, 0.91, 0.97, 1.0, 1.0, 1.0, 1.0, 1.0 | changed area 37% -> 75% (red '81' tag lands over '00') | enter mode, rmse 0.001; done in ~340 ms |

## Variations
- digit roll from blur
- tag slap correction
- date on a wall with a red bar
- glitch-in (2-3 offset frames)

## Combines with
paper-tags-stamps, type-in-scene, blur-rack-cut, mood-flash-drain

## Sound (see sound.md)
- `digit_tick` at -14 dB, lead 140 ms: mid transient ~140 ms before the digits start (r05 4.61)
- `tag_tick` at -16 dB, lead 0 ms: tag landing (r06, unclear)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Each digit d_i in its own clip box; y offset = (1 - ease(seg(t, t0 + i*0.15, 0.35),'tag_slap')) * 1.0 cap height, blur 12->0 px on the same p. Use tabular figures so digit boxes don't jump.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Proportional digits jitter while rolling; use tabular numerals.
- Rolling too slowly (>200 ms/digit) reads as a slot machine.
