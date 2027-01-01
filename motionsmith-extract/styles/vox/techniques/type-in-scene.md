# type-in-scene: Type that lives in the scene (lit, extruded, laid out in space)

category: **text** · cost: **medium** · seen in: r02 r03 r04 r06 r16 r09 (4/6) · impl: none planned (build from the notes below)

Merged from per-reel ids: lit-wall-date (type in light), extruded-word-slam, headline-truck (line in space), floating-depth-words, letter-fade-title glow, pen-framed type.

## What it looks like (frame by frame)
1. A big year sits on the end wall of a symmetric corridor inside the light cone of one lamp, red bar under it, so it looks painted on the wall (r04 '1892').
2. Red extruded 3D caps pop letter by letter on a textured prison wall with a cast shadow (r02 'THIS ONE', ~60 ms per letter).
3. A long 3D headline line floats over a sky and field; the camera trucks along it (r03).
4. A two-line heavy title fades up under the hanging painting with a soft glow (r04 'THE SCREAM', ~40 ms per letter).

## When to use
Dates, titles and the hook's loud word, when the scene has a surface or light to hold them.

## When not to
Floating overlays with no relation to the plate's light. Long text (max ~6 words in scene).

## Numbers (measured in the refs)
- extruded letters ~60 ms each (r02)
- title letters ~40 ms each, ~800 ms total (r04)
- date bar ~40% of numeral width (r04)
- truck 123% width in 2233 ms (r03)

No fitted curve in the refs for this family (marked unclear); use the timings above and the nearest easing token in style.json.

## Variations
- text inside a light cone (multiply the type by the light falloff)
- 3D extrusion with cast shadow on a wall
- text sharing the plate's perspective (corner pin)

## Combines with
blur-rack-cut, doc-camera, mixed-type-stack

## Sound (see sound.md)
- `first_word_thump` at -10 dB, lead 0 ms: low hit when the display word lands (r02 3.48, unclear)
- `world_hit` at -8 dB, lead 0 ms: date cuts land on the dip-then-hit (r04 2.45)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Draw text to an offscreen canvas, multiply by a radial light gradient centred on the lamp (falloff 0.4-1.0), then composite with 'overlay' or 'soft-light' at 85-95%. Extrusion: draw the text 10-16 times offset (dx,dy)=(1,1)*k in a darker red, then the face; cast shadow = blurred offset copy at 30%.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Light on the type not matching the plate's light direction.
- Perspective mismatch: corner-pin from the plate's vanishing lines.
