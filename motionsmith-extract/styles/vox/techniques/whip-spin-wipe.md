# whip-spin-wipe: Whip, spin and tilt-away (fast moves that jump worlds)

category: **transition** · cost: **low** · seen in: r02 r06 (2/6) · impl: lib/techniques/whip-spin-wipe.js

Merged from per-reel ids: whip-blur, spin-wipe, bill-fan-rotate, screen-tilt-away.

## What it looks like (frame by frame)
1. Whip-blur: heavy directional blur over ~8 frames carries the eye from one world to a very different one (r02 warm lab -> cold prison, 267 ms).
2. Spin wipe: the frame whips around and the next scene is already rotating, so the rotation carries over the cut (r06 tunnel -> fanned $100 bills, ~1 frame of the old scene at the edge, then ~50 deg over 1.25 s).
3. Tilt-away: an object (r02 neon screen) rotates -21 deg, shrinks to 0.59 and drops 36% while accelerating into darkness (733 ms).

## When to use
Contrast cuts: 'labs... but this one came from a prison', 'and then...'. Leaving a set piece. Rotation carry-over when the next shot has a rotating subject.

## When not to
Inside a chapter (use shape-chain). More than 2 whips per video turns it into a meme edit.

## Numbers (measured in the refs)
- whip-blur 267 ms (r02)
- spin wipe: old scene ~1 frame at the edge; new scene rotates ~50 deg over 1.25 s, ~40 deg/s, near-linear (r06; fit rejected rmse 0.052)
- tilt-away 733 ms: zoom 1.00->0.59, roll 0->-21 deg, pan 36% y, accelerating (r02)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r02 screen-tilt-away | 733 | cubic-bezier(0.69, 0.36, 0.46, 0.49) | 0.0, 0.04, 0.11, 0.18, 0.26, 0.36, 0.51, 0.65, 0.81, 0.87, 1.0 | zoom 1.00->0.59, rotate 0->-21 deg, pan 36% y | camera mode, rmse 0.015; accelerating exit into darkness |

## Variations
- whip direction follows the story (down into a cell, sideways to 'meanwhile')
- spin into a prop that keeps rotating (bills, coins, a globe)
- tilt-away + shrink into black (end of a set piece)

## Combines with
blur-rack-cut (land the whip on a soft frame and rack in), mood-flash-drain, world_hit sound

## Sound (see sound.md)
- `whip_boom` at -6 dB, lead 0 ms: low boom + short air, starts ~10 ms after the blur starts (r02 2.64, strongest in the reel)
- `spin_whoosh` at -10 dB, lead 140 ms: peak ~140 ms before the spin (r06 3.8)
- `detail_air` at -18 dB, lead 0 ms: paper flutter during the spin (r06, unclear)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Whip: over 8 frames, translate the outgoing layer by easeIn(p)*1.2W and the incoming from -1.2W by easeOut(p); blur = directional (draw the frame 8-12 times offset along the move vector at alpha 1/n). Spin: rotate the whole composite around frame centre: angle = 180*easeInOut(p) for 3-4 frames, swap scenes at the midpoint, then continue the new scene's own rotation at the same angular speed (no stop at the cut). Tilt-away: ease 'tilt_away' on scale/roll/y.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- The rotation must not stop at the cut; match angular speed or the carry-over reads as a glitch.
- Blur smear doubling readable text: clear text before the whip.
