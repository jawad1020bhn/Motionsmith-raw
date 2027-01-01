# paper-tags-stamps: Paper tags, tape and stamps (labels as physical objects)

category: **composition** · cost: **low** · seen in: r01 r02 r03 r04 r06 (5/6) · impl: lib/techniques/paper-tags-stamps.js

Merged from per-reel ids: torn-name-tag, tag-slap-counter, tape-ticker-label, brush-stamp (archival-photo-pile 'WWII'), tag-pop.

## What it looks like (frame by frame)
1. Torn-paper name tag: a black torn strip with a small red serif name pops onto the character at waist height (~200 ms) (r03 'Ignaz Semmelweis').
2. Tag slap: a number on a white paper label ('300') is corrected by a red paper tag ('81') slapped over its last digits; done in ~340 ms (r06).
3. Tape ticker: a red tape strip slides in from the right (off-screen for the first ~350 ms, then fast) to 62% of the frame width; its italic sentence then scrolls like a news ticker in sync with the voice (r02).
4. Brush stamp: red distressed ink caps 'WWII' pop in (~100 ms) over a pile of black-and-white photos at ~85% opacity (r04).
5. Dark UI-like word tags pop around a hero object (r01 ATTENTION / CURIOSITY / RETENTION).

## When to use
Names, dates, places, corrections ('actually it's more'), categories. Any label that would otherwise be a lower-third caption.

## When not to
Clean digital lower thirds. More than one stamp per scene.

## Numbers (measured in the refs)
- name tag pop ~200 ms (r03)
- tag slap 562 ms active, lands in ~340 ms (r06)
- tape 700 ms, first ~350 ms off-screen (r02)
- stamp pop ~100 ms, ~85% opacity (r04)
- tape red #c13437 (r02), tag red #700a11 (r06)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r02 tape-ticker-label | 700 | cubic-bezier(0.89, -0.02, 0.11, 0.01) | 0.0, 0.0, 0.0, 0.0, 0.0, 0.15, 0.44, 0.61, 0.75, 0.88, 1.0 | tape width 0%->62% of frame (from the right) | enter mode, rmse 0.005; first ~350 ms off-screen, then a fast slide; on 2s |
| r06 tag-slap-counter | 562 | cubic-bezier(0.34, 0.94, 0.23, 1.04) | 0.0, 0.29, 0.57, 0.8, 0.91, 0.97, 1.0, 1.0, 1.0, 1.0, 1.0 | changed area 37% -> 75% (red '81' tag lands over '00') | enter mode, rmse 0.001; done in ~340 ms |

## Variations
- masking-tape strips holding photos (r03)
- price-tag / luggage-tag string label
- stamp with ink spread (scale 1.08->1.0, ink alpha 0.6->0.85)

## Combines with
photo-card-entrance, counter-digit-roll (tag slap as the counter), paper-desk-stage

## Sound (see sound.md)
- `tag_tick` at -16 dB, lead 0 ms: bright tick when a tag pops (r03 8.6)
- `stamp_thud` at -12 dB, lead 0 ms: stamp: no clear sound in r04 (unclear); choice: short low thud
- `flash_hit` at -8 dB, lead 0 ms: the tape ticker in r02 arrives on a flash hit

## How to build (Canvas/SVG, deterministic drawFrame(t))
Torn edge: polygon with seeded jagged edge (step 6-10 px, amplitude 3-6 px). Tag slap: scale 1.25->1.0 and rot 8->-3 deg with ease 'tag_slap', plus a 1-frame shadow offset jump. Tape: rect with 2 serrated ends, 92% opacity, multiply; text clipped to the tape, x = x0 - speed*(t - t0) synced so each word passes centre on its VO time. Stamp: text drawn into an offscreen canvas, then destination-out with a grunge noise mask.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Perfect straight tape edges and pure-vector stamps read digital; always a texture mask.
- Ticker speed unrelated to the VO.
