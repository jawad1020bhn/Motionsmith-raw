# living-background: Living background: blobs, glow, grid

category: **composition** · cost: **low** · seen in: r02 r03 r07 r09 r11 r13 r14 r15 r16 · impl: lib/techniques/living-background.js

Merged from per-reel ids: blob-gradient-bg, liquid-blob-stage, blob-melt, reeded-glass-blob, horizon-glow, bokeh-ui-shapes, faint grid (r07), dotted grid (r11).

## What it looks like (frame by frame)
1. Behind all copy: slowly drifting blurred blobs in the blob set, a horizon glow, faint grid lines or bokeh UI shapes. Nothing is ever fully still even during holds.

## When to use
Every video; it is what keeps a 0.35 still ratio from feeling dead (r02 reaches 0.08 still with drift alone).

## When not to
Drift fast enough to compete with type; busy textures behind small body copy.

## Numbers (measured in the refs)
- blob drift ~6 px/s (r02)
- blobs cover ~25-40% of frame (r13)
- horizon glow occupies bottom ~25% (r15)
- bokeh shapes blur ~20-40 px at 1080h, opacity 0.2-0.5, drift ~40 px/s (r16)
- reeded glass ~5 ribs across a blob ~35% frame width (r09)

## Variations
- reeded/fluted glass over the blob (r09)
- paint-smear blobs that melt to white between sections (r14)
- dotted grid on a pale stage (r11)

## Combines with
everything

## Sound (see sound.md)
- none; the background is silent (refs used none)

## Build notes
3-4 radialGrad blobs with centres moved by noise1(t*0.05 + i)*W*0.05; draw at reduced resolution then scale up for softness; grain(ctx, w, h, frame, 0.03) on top.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
