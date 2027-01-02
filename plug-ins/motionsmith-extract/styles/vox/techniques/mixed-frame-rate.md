# mixed-frame-rate: Mixed frame rate (designed shots on 2s, live shots on 1s)

category: **effect** · cost: **low** · seen in: r02 r03 r05 r06 (4/6) · impl: lib/techniques/mixed-frame-rate.js

Merged from per-reel ids: mixed-frame-rate, sixteen-fps-texture, scribble boil on 2s/3s.

## What it looks like (frame by frame)
1. Designed/camera shots step on 2s (15 fps look at 30 fps): r02 lab pull-back, prison intro, tape, neon screen, fabric collage (~55% of moving shots).
2. Live-like shots stay on 1s: r02 polaroid fly, cell pan, wood-table hands, fisheye.
3. Whole reel at 16 fps, every frame unique: pushes, wipes and rotation all slightly stepped (r06).
4. Scribble outlines boil on 2s/3s (r05). The headline truck in r03 is on 2s while the rest is on 1s.

## When to use
Always pick one scheme per video: (a) 30 fps container, designed/graphic/camera moves on 2s, live inserts on 1s; or (b) whole reel at 16 fps.

## When not to
Smooth 60 fps everywhere (r01 is 60 fps and is the least 'Vox' ref). Never step the VO-synced word timing; step the motion, keep word appear times frame-accurate.

## Numbers (measured in the refs)
- r02 ~55% of moving shots on 2s (frame diffs alternate ~20 / ~0.3)
- r06 16 fps = 62.5 ms per frame
- r05 boil every 2-3 frames
- r01 60 fps smooth (the outlier)

No fitted curve in the refs for this family (marked unclear); use the timings above and the nearest easing token in style.json.

## Variations
- on 2s for graphics + on 1s for live
- 16 fps whole reel
- on 3s for boil/jitter textures only

## Combines with
every motion family

## Sound (see sound.md)
- no sound: sound stays frame-accurate on the unstepped timeline

## How to build (Canvas/SVG, deterministic drawFrame(t))
In drawFrame(t): const tq = shot.onTwos ? Math.floor(t * 15) / 15 : t; (or Math.floor(t*16)/16 for scheme b) and evaluate all motion with tq; text appear times use t. Motion blur on 2s: accumulate sub-frames across the 66 ms step, not 33 ms.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Stepping a fast camera move without blur strobes badly.
- Mixing schemes inside one shot.
