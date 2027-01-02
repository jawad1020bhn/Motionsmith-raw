# Asset prompts (for what code can't draw)

Code draws type, UI, pills, cards, dots, blobs, rings and charts. Generate only these: devices, room plates, 3D objects,
gradient plates. Use ChatGPT image generation or Gemini (Nano Banana) for stills; Google Flow (Veo) only if a moving
plate is really needed. Always ask for a plain or green background for easy cutout, and the exact aspect ratio.
Replace `<ACCENT>` with the video's accent hex and `<STAGE>` with the sub-look's stage colour (style.json -> palette).

## Devices (screen left empty; we composite our UI into it)

1. Phone, front view
   > Product render of a modern smartphone, straight-on front view, thin uniform bezels, rounded corners, screen pure
   > flat #00FF00 green with no reflections, matte graphite frame, soft studio light from above, subtle contact shadow,
   > plain <STAGE> background, centred, 4:5, high detail, no logos, no text.
2. Phone, 3/4 tilted (for rise / flip entrances)
   > Same smartphone, three-quarter view rotated 25 degrees left and tilted back 10 degrees, screen flat #00FF00,
   > plain <STAGE> background, soft shadow, no logos, no text, 1:1.
3. Laptop, front (for pull-back-to-device)
   > Thin modern laptop, front view, lid open 110 degrees, screen flat #00FF00, aluminium in light grey, plain <STAGE>
   > background, soft top light, no logos, no keyboard text, 16:9.
4. Monitor on a desk (room reveal, r09 style)
   > Minimal desk with a single large monitor, screen flat #00FF00, warm daylight from a window on the left, plant and
   > ceramic mug out of focus, calm Scandinavian interior, muted colours with a hint of <ACCENT>, eye-level camera,
   > monitor fills the centre third, 16:9 (also make a 9:16 version).
   Optional night variant: "same scene at night, lamp light, deep blue window" for a day -> night pull-back.

## Room plates (screen-pov-wrapper, optional)

5. Dark room laptop POV
   > Handheld phone photo POV of a laptop on a wooden desk in a dark room, screen flat #00FF00 and the only light source,
   > cool cyan spill on the keyboard, shallow depth of field, slight tilt, realistic, 9:16.

## 3D objects (hero objects, through-line objects)

6. Glass accent orb
   > Single glossy glass sphere with an inner glow in <ACCENT>, soft caustics, floating, plain flat #00FF00 background,
   > studio light, 1:1, no text.
7. 3D app icon / brand object
   > Rounded-square 3D app icon, soft clay material in <ACCENT> with a simple white glyph of <GLYPH>, gentle bevel,
   > soft shadow below, plain #00FF00 background, 1:1.
8. Floating UI card (3D)
   > Floating white UI card with rounded corners, tilted 20 degrees, soft drop shadow, blank surface (no text),
   > plain #00FF00 background, 4:3. (Code draws the card content.)

## Gradient plates (gradient-blob sub-look; code blobs are usually enough)

9. Blob gradient
   > Abstract soft gradient of three blurred blobs in <C1>, <C2>, <C3> on <STAGE>, very smooth, no grain, no shapes,
   > 16:9 (and 9:16), 4K.
10. Reeded glass over blob (r09 look)
   > Vertical reeded fluted glass panel in front of a blurred <C1>/<C2> gradient blob on white, light refraction in the
   > ribs, minimal, 1:1.

## Rules

- Never generate text, logos or UI inside images; code draws them so they stay sharp and editable.
- Keep plates free of a second accent colour.
- Log every generated file (prompt, tool, date) in the project's LOG.md.
