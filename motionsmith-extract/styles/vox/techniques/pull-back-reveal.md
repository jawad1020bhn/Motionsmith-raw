# pull-back-reveal: Pull-back reveal (open tight, pull out to the whole picture)

category: **camera** · cost: **low** · seen in: r01 r02 r03 r05 (4/6) · impl: lib/techniques/pull-back-reveal.js

Merged from per-reel ids: blur-pullback-reveal, pullback-pan-reveal, rotate-pullback-reveal, poster-pullback, pull-back-backdrop-swap, pan-reveal-characters (cell-pan-overshoot).

## What it looks like (frame by frame)
1. Frame 0 is a tight, often soft detail: a giant headline out of focus (r01), an empty wall corner (r02), a glowing red cross (r03), a prop on flat colour (r05).
2. The camera pulls back fast and keeps settling: ~60% of the move is done by 20-30% of the time (r01 lands the whole poster in ~0.6 s of 1.2 s).
3. Pan and roll ride along: r02 pans 51% right, r03 rotates -23 deg, r01 pans 43% x / 7% y. The subject, the title and the setting arrive together.
4. Focus racks from soft to sharp during the pull (r01). The title words already sit on top (r02 blurs words in while the camera moves).

## When to use
The hook (3 of 4 core-look refs open on it), and the end of a beat to show 'the whole picture' (r01 poster-pullback). Any time the story is 'this detail belongs to something bigger'.

## When not to
Not twice in a row; not on a scene without a clear wide composition to land on. Never a slow linear zoom-out (reads as a template Ken Burns).

## Numbers (measured in the refs)
- zoom range 0.98->0.34 (r02), 0.99->0.42 (r01), 0.98->0.45 (r03), 1.00->0.84 end-of-beat (r01), 1.00->0.47 with overshoot (r02 cell)
- duration 1000-1833 ms for openers, 617 ms for end-of-beat pull-backs
- rotation: 0 to -23 deg (r03), -1.2 deg (r02); pan up to 51% of frame
- overshoot variant: 29% past target, then settle (r02 cell-pan-overshoot, 1433 ms)
- r02 opener animated on 2s (frame diffs alternate ~20 / ~0.3)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r01 blur-pullback-reveal | 1217 | cubic-bezier(0.15, 0.49, 0.1, 0.93) | 0.0, 0.37, 0.62, 0.76, 0.84, 0.89, 0.93, 0.95, 0.97, 0.99, 1.0 | zoom 0.99->0.42, pan 0.7%->42.6% x, -0.2%->6.7% y; focus soft->sharp | camera mode, rmse 0.002; opening frame is a blurred extreme close-up of the headline, the whole poster lands in ~0.6 s |
| r02 pullback-pan-reveal | 1833 | cubic-bezier(0.33, 0.78, 0.29, 0.87) | 0.0, 0.24, 0.45, 0.67, 0.8, 0.85, 0.89, 0.94, 0.96, 0.98, 1.0 | zoom 0.98->0.34, pan 1%->51% x, rotate 0->-1.2 deg | camera mode, rmse 0.015; animated on 2s (frame diffs alternate ~20 / ~0.3) |
| r03 rotate-pullback-reveal | 1000 | cubic-bezier(0.2, 0.28, 0.0, 0.95) | 0.0, 0.26, 0.58, 0.74, 0.83, 0.89, 0.93, 0.96, 0.98, 0.99, 1.0 | zoom 0.98->0.45, rotate -0.6->-23.3 deg, pan 18% x / 18% y | camera mode, rmse 0.002; opens on the red cross and spins out to the whole building |
| r01 poster-pullback | 617 | cubic-bezier(0.33, 0.42, 0.0, 1.02) | 0.0, 0.11, 0.57, 0.8, 0.87, 0.91, 0.94, 0.96, 0.98, 0.99, 1.0 | zoom 1.00->0.84, pan 8% x / 9% y | camera mode, rmse 0.032; motion-blurred, reveals the poster margins as the final frame |
| r02 cell-pan-overshoot | 1433 | cubic-bezier(0.33, 1.85, 0.39, 1.22) | 0.0, 0.55, 0.95, 1.18, 1.28, 1.29, 1.21, 1.13, 1.11, 1.05, 1.0 | pan -54% y, 35% x, zoom 1.00->0.47 | camera mode, rmse 0.021; ~29% overshoot then settle; characters enter at the end |

## Variations
- blur pull-back: start from ~soft focus on a giant word, rack sharp while pulling (r01)
- spin-out: add -15..-25 deg roll (r03)
- backdrop swap: while pulling back, the flat colour behind a prop becomes a whole set (r05: bag -> bag on a stool under sky)
- overshoot pull: pass the target by ~29% and settle while characters arrive (r02)
- end pull-back: reveal margins and print metadata so the frame reads as a printed poster (r01)

## Combines with
shape-chain (pull back, then zoom through a window: r03), mixed-type-stack (title already on screen), blur-rack-cut, mixed-frame-rate (on 2s)

## Sound (see sound.md)
- `world_hit` at -8 dB, lead 0 ms: on frame 0-8 of the cold open: low boom / air (r01 strongest transient at 0.13, r03 low boom on frame 2)
- `zoom_whoosh` at -10 dB, lead 0 ms: under a mid-video pull-back, peak on the fastest part

## How to build (Canvas/SVG, deterministic drawFrame(t))
drawFrame(t): p = ease(seg(t, t0, dur), 'pullback'); scale = lerp(z0, z1, p); camera.x = lerp(x0, x1, p); roll = lerp(r0, r1, p); blurPx = lerp(blur0, 0, ease(seg(t, t0, dur*0.5))). Draw the whole scene as layers at full res (2-3x frame size for z ~0.35), apply ctx.setTransform around the camera point, then ctx.filter = `blur(${blurPx}px)`. Render the scene once at the size the WIDEST frame needs; start zoomed in on that bitmap (never upscale a small image). Quantise t to 15 fps for the on-2s look (mixed-frame-rate).
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Low-res plates: a 0.34 pull-back means the frame-0 crop is ~3x enlarged. Generate/collect plates at >= 3x the output width.
- Linear zoom: must be front-loaded (60-75% by 30% of the time).
- Title fighting the move: put the title in screen space (not on the zooming layer) unless it is meant to be part of the scene.
