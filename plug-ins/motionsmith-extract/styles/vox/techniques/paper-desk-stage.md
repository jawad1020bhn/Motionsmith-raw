# paper-desk-stage: Paper desk stage (top-down surface with themed props)

category: **composition** · cost: **medium** · seen in: r02 r03 r04 r06 r13 r16 r22 (4/6) · impl: lib/techniques/paper-desk-stage.js

Merged from per-reel ids: taped-photo-desk (stage), desk-tablet-push (stage), pen-frame-type-stack (frame), fabric-corner-collage, clipboard-statement, archival-photo-pile (surface), grid-paper scenes.

## What it looks like (frame by frame)
1. Top-down surface: grid cutting mat or graph paper (r03, r06, r02), dark wood table (r02), grey table (r04), white clipboard on wood (r03).
2. The surface is themed by the subject: a Greek flag as tablecloth (r06), red medical cloth with stethoscope and thermometer (r03), red and navy fabric corners (r02).
3. Props sit at the corners and frame the centre: pens and pencils as a rectangle around a type block (r06), olives, coins, stamp (r06), map corner, passport, notebook, banknotes (r06).
4. Window-light shadows fall across the paper (r03 grid desk, r02 orange wall). The camera slow-pushes.

## When to use
Data, money, documents, 'here is the evidence' beats. The mid-video home of an explainer: every fact can become an object placed on the desk.

## When not to
Cramming more than ~5 props; props that are not about the subject. A caricature on a tablet (r06) reads as clip art.

## Numbers (measured in the refs)
- camera push 1.04 -> 1.40 with ~17% pan over 1188 ms, near-linear (r06)
- photos slide in ~600 ms each, rotated (r03)
- type block framed by pens ~45% of frame width (r06)
- grid paper #b3b0aa (r03), #e0e1df (r06); flag blue #133b6b

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r06 desk-tablet-push | 1188 | cubic-bezier(0.28, 0.71, 0.51, 0.43) | 0.0, 0.22, 0.36, 0.46, 0.54, 0.6, 0.66, 0.71, 0.79, 0.91, 1.0 | zoom 1.04 -> 1.40, pan ~-17% x / -17% y | camera mode, rmse 0.010; at 16 fps the push reads slightly stepped |

## Variations
- themed cloth (flag, medical, legal, kitchen)
- graph paper + tape strips
- clipboard statement on wood (heavy caps, one red word)
- newspaper laid on a themed cloth

## Combines with
photo-card-entrance, paper-tags-stamps, highlighter-marks, chart-map-draw, doc-camera, print-finish

## Sound (see sound.md)
- `paper_swish` at -14 dB, lead 0 ms: bright paper swish when photos/cards slide in (r03 11.0)
- `card_land` at -10 dB, lead 0 ms: soft paper thump when something lands (r02 29.8)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Layers in a scene graph: surface (tiling texture or plate) -> props (PNG cut-outs with a 6-12 px soft contact shadow, rgba(0,0,0,0.35), offset 4-8 px toward the light) -> cards -> type -> light (a multiply layer of window-frame shadow: a blurred polygon, 20-35% darkening). All props positioned in desk space; doc-camera moves the desk. Seed every random rotation (-8..+8 deg) so renders are deterministic.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Flat shadowless props = clip-art; every object needs a contact shadow and slight rotation.
- Inconsistent light direction between props and the window shadow.
- Props crowding the text block: keep the centre ~45% clear.
