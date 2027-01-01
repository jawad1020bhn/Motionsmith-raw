# home-base-return: Home base and return (a place or object we come back to)

category: **composition** · cost: **medium** · seen in: r02 r04 (2/6) · impl: none planned (build from the notes below)

Merged from per-reel ids: r04 lit corridor structure, blur-cut-tilt-settle (return), polaroid callback (r02).

## What it looks like (frame by frame)
1. r04 visits one lit corridor three times (date, painting, return) and leaves it twice (collage, archive). The return starts rolled and levels out; it feels like resolution.
2. r02 brings the prison polaroid back at the lesson beat, on graph paper with fabric corners (callback).

## When to use
Stories over ~15 s: gives the video a shape (setup, excursions, resolution). Plan the home base before writing beats.

## When not to
Very short pieces (< 12 s) with one location.

## Numbers (measured in the refs)
- r04: home base at 2.47, 6.35, 12.55 s of 17 s
- return roll ~-35 -> ~-8 deg, ~800 ms (r04)
- r02 callback at 29.53 of 39.73 s

No fitted curve in the refs for this family (marked unclear); use the timings above and the nearest easing token in style.json.

## Variations
- a lit wall / corridor
- a desk we return to between archival excursions
- a single object (polaroid, painting) as the callback

## Combines with
blur-rack-cut, shape-chain (leave through the hero object), photo-card-entrance

## Sound (see sound.md)
- `world_hit` at -8 dB, lead 0 ms: leaving and returning both get the dip-then-hit
- `air_whoosh` at -16 dB, lead 0 ms: soft whoosh on the return (r04 12.68)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Composition rule, no special code: reuse the home-base scene function with different camera keys and one changed detail per visit (new type on the wall, the object now hangs crooked).
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Returning without a change (the second visit must add the payoff line).
- Ending on the return without a closing line (r04 ends on black; never).
