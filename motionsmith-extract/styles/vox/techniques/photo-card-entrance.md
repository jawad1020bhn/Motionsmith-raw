# photo-card-entrance: Photo and card entrances (polaroids, frames, clippings arrive physically)

category: **composition** · cost: **medium** · seen in: r01 r02 r03 r04 r05 r11 r13 r17 r21 (5/6) · impl: lib/techniques/photo-card-entrance.js

Merged from per-reel ids: polaroid-fly-flip, frame-slam-settle, painting-swing-hang, portrait-rise, paper-flutter-card, prop-fly-in-blur, newspaper drop-in.

## What it looks like (frame by frame)
1. Polaroid fly-in: a captioned polaroid rises from below rotating (y 95%->53%, size 12%->34%), then ~0.5 s later spins ~1.5 turns and lands showing a DIFFERENT photo, then exits up (r02).
2. Frame slam: an ornate tilted picture frame flies in large and settles with strong ease-out (zoom 0.97->0.61, roll 0.7->12.6 deg, 967 ms) (r01).
3. Swing-hang: the artwork enters from the frame edge at ~+30 deg and is in place, crooked at ~-12 deg, by +330 ms; the crooked angle is kept (r04).
4. Paper flutter: a photo card flutters in like paper in wind (~600 ms) with a light glint sweeping across (r03).
5. Drop-in: a newspaper drops onto the cloth with a bounce (r03); a portrait rises from the bottom, overshoots and settles (~930 ms, r05).

## When to use
Introducing a person, a document or a piece of evidence. The flip variant = 'then this happened' (same person, new situation) in one move.

## When not to
Glass/UI cards (r02 glass-card-cta is off-style). Perfectly level cards; perfectly linear flights.

## Numbers (measured in the refs)
- polaroid fly-in 733 ms; spin ~800 ms; exit ~200 ms (r02)
- frame slam 967 ms, settles at 12.6 deg (r01)
- swing-hang in place by ~330 ms, final tilt ~-12 deg (r04, fit rejected)
- paper flutter ~600 ms (r03)
- portrait rise ~930 ms with overshoot (r05, fit rejected rmse 0.040)
- prop fly-in lands in ~250 ms (r05)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r02 polaroid-fly-in | 733 | cubic-bezier(0.39, 0.47, 0.45, 0.86) | 0.0, 0.14, 0.27, 0.41, 0.58, 0.7, 0.79, 0.87, 0.93, 0.97, 1.0 | y 95%->53%, size 12%->34%, rotating as it rises | enter mode on y, rmse 0.007; animated on 1s |
| r01 frame-slam-settle | 967 | cubic-bezier(0.14, 0.85, 0.42, 0.92) | 0.0, 0.42, 0.63, 0.76, 0.84, 0.89, 0.92, 0.95, 0.97, 0.99, 1.0 | pan 3%->55%, zoom 0.97->0.61, rotate 0.7->12.6 deg | camera mode, rmse 0.003; tilted gold frame flies in large and settles |
| r04 painting-swing-hang | 330 | not fit (described from frames) | 0.0, 0.03, 0.19, 0.34, 0.44, 0.51, 0.58, 0.65, 0.75, 0.85, 1.0 | frame enters from left edge at ~+30 deg, lands at ~-12 deg (crooked), size ~22% -> 79% of frame width area | enter fit rejected (rmse 0.104), curve shown is pixel settle (0.028) for the whole frame including the title; from strips the frame is in place by +330 ms and the title keeps filling until +770 ms |

## Variations
- flip to the 'after' photo (r02)
- callback: the same polaroid returns at the lesson beat (r02 29.53)
- crooked hang kept for the whole video (r04)
- light glint sweep on glossy photos (r03)

## Combines with
paper-desk-stage, paper-tags-stamps (name tag on the photo), shape-chain (iris from the photo into its world)

## Sound (see sound.md)
- `card_whoosh` at -10 dB, lead 250 ms: whoosh peaks ~250 ms before the card arrives (r02 6.18)
- `card_land` at -10 dB, lead 0 ms: soft paper/card thump on landing (r02 29.8)
- `air_whoosh` at -16 dB, lead 0 ms: airy whoosh on a swing-in (r04 6.41)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Card = image + white border (polaroid: 6% sides, 22% bottom with a caption) + shadow. pos/scale/rot from ease(p,'card_fly'). Flip: scaleX = cos(angle) over 2 x 180 deg, swap the photo when cos crosses 0 the second time. Flutter: rot = A*sin(2*pi*3*p)*(1-p) + settle. Glint: a 20 deg rotated white gradient band (alpha 0.35) moved across the card with globalCompositeOperation='screen', clipped to the card.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Spin with no blur strobes on 2s: add 3-4 sub-frame motion blur.
- Cards entering without shadow look pasted on.
