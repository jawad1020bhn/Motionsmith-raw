# blur-rack-cut: Blur cut and rack focus

category: **transition** · cost: **low** · seen in: r01 r02 r03 r04 (4/6) · impl: none planned (build from the notes below)

Merged from per-reel ids: lit-wall-date-rack (rack part), blur-cut-tilt-settle, focus-swap-headline, rack-focus-gate, floating-depth-words.

## What it looks like (frame by frame)
1. The cut lands fully blurred (~85 px at 1080 wide) and racks to sharp; the subject never moves (r04 1892 date, 567 ms).
2. Blur cut back to the hero object, starting rolled ~-35 deg, levelling to ~-8 deg with a long settle (r04 return, ~800 ms, most of it by +600 ms).
3. Focus swap: the front line drops back and blurs while a red serif line rises behind it (r01 'turn that attention' -> 'INTO ACTION', ~600 ms).
4. Words float at different depths with depth-of-field blur; the camera pulls through them (r02, ~1.3 s).

## When to use
Arriving on a date, a title or a hero object after a cut; switching emphasis between two lines; a 'return' to home base.

## When not to
Not as the only transition (it is soft; pair with hits). Not on every cut.

## Numbers (measured in the refs)
- rack 85 px -> 0 in 567 ms (r04)
- roll settle ~-35 -> ~-8 deg, ~800 ms, then 2.5 s drift hold (r04)
- focus swap ~600 ms (r01)
- '1840s' blur -> sharp ~300 ms (r03)
- depth words ~1.3 s (r02)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r04 lit-wall-date-rack | 567 | cubic-bezier(0.25, 0.35, 0.0, 0.32) | 0.0, 0.17, 0.36, 0.48, 0.56, 0.63, 0.7, 0.79, 0.88, 0.98, 1.0 | blur 85 px -> 0 | blur mode, rmse 0.019; whole frame racks in, the date never moves |
| r04 blur-cut-tilt-settle | 800 | not fit (described from frames) | 0.0, 0.3, 0.32, 0.39, 0.45, 0.51, 0.6, 0.58, 0.6, 0.69, 1.0 | camera roll ~-35 deg -> ~-8 deg, zoom slightly out | camera fit rejected (0.041); curve is pixel settle (0.032) and is not geometry; from strips: most of the roll is done by +600 ms |

## Variations
- rack + tiny push (2-3%)
- rolled return that does NOT fully level (handmade, r04)
- two-layer focus swap with a colour change (white sans -> red serif)

## Combines with
type-in-scene, home-base-return, whip-spin-wipe

## Sound (see sound.md)
- `world_hit` at -8 dB, lead 0 ms: low thump-whoosh on the blurred cut after a ~300 ms bed dip (r04 2.45, +9.1 dB after a dip to -26.7 dB)
- `air_whoosh` at -16 dB, lead 0 ms: soft whoosh on a blur cut back (r04 12.68, unclear)

## How to build (Canvas/SVG, deterministic drawFrame(t))
ctx.filter = `blur(${lerp(85,0,ease(p,'rack'))*W/1080}px)` on the whole scene layer; keep screen-space text either sharp or on the same layer (r04 racks the date with the wall). Focus swap: two text layers, front blur 0->12 px + scale 1->0.96 + alpha 1->0.5, back blur 12->0 + y +4%->0.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- ctx.filter blur is slow on big canvases: blur a half-res offscreen copy and upscale.
- A rack with no hit feels limp: pair with the dip-then-hit.
