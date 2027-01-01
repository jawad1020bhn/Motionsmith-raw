# Image prompts — posture hook A/B test (v003 direction)

Topic: posture-correction lesson. This file is the image-brief stage for the A/B test
(pictogram-motion vs flat-space-explainer, each 10 s hook with a generated hero image,
vs the v002 vox hook). Arabic/English text is NEVER generated inside images; all type is
MotionSmith. Images are cutouts/plates used inside MotionSmith scenes with camera moves.

## Route used

- **Route:** agent image tool in its environment (Arena image generation).
- **Tool:** generate_image (text-to-image).
- **Owner approval:** owner-approved generated images (Part 3). Character sheet + hook image
  approved before remaining generation.
- **Date:** 2027-01-01

## Character / world consistency sheet

Recurring posture character: a clean, neutral side-profile figure used across the posture
videos. Same character, outfit, palette, lighting, rendering style in every prompt. Stored in
`library/character/` after approval; reused and versioned.

- **Character sheet reference (verbatim, copy into every later prompt):**
  "A clean flat illustration of a neutral adult side-profile posture figure, simple rounded
  silhouette, neutral fitted athletic wear, single consistent teal-and-cream palette, soft
  studio lighting, minimal flat shading, no facial features, no text, no watermark, vertical
  composition with empty negative space."

## Prompt 1 — posture hero cutout (hook hero, both A/B packs)

- **Purpose / scene:** hook hero for the 10 s A/B hook in BOTH pictogram-motion and
  flat-space-explainer. The figure is the hero object the camera pushes into / frames.
- **Subject:** a side-profile posture figure — two poses composited side by side on one
  transparent-feeling field: LEFT a slouched back (rounded spine, forward head), RIGHT the
  same figure standing tall with a straight spine. Same character, same outfit.
- **Style pack match:** flat illustration, clean geometric silhouette, two-tone shading —
  works under both pictogram-motion (pictogram stage) and flat-space-explainer (subject
  shape). Palette must sit on the style tokens.
- **Palette hexes:** teal base #19a39a / shade #0f6b66; cream #f4ede0; correction red
  #e0201a only on the slouched spine line (the wrong state).
- **Composition (vertical 9:16):** figure centered, negative space TOP third for Arabic
  hook type, negative space BOTTOM for the HUD/label. No type baked in.
- **Lighting / camera:** flat, even, no gradients beyond the two-tone shading.
- **Negative prompt:** no text, no letters, no numbers, no watermark, no extra limbs,
  no distorted hands or face, no photorealism, no 3D, no depth of field, no background scene.

## Prompt 2 — spine/anatomy plate (problem world, flat-space-explainer level)

- **Purpose / scene:** the "problem world" scale level in flat-space-explainer — a spine
  shown at a few scales. Used as a plate behind a ring dive, with a camera move + drawn overlay.
- **Subject:** a clean flat anatomical side-view of a human spine, neutral teal palette,
  vertebrae as simple rounded segments, one red disc highlight on the slouched lower disc.
- **Style pack match:** flat-space-explainer (solid flat shapes, one shade step, two hard
  rings reserved for the MotionSmith overlay).
- **Palette hexes:** teal base #19a39a / shade #0f6b66; cream #f4ede0; red #e0201a on the
  highlighted disc.
- **Composition (vertical 9:16):** spine centered vertically, negative space for labels.
- **Negative prompt:** no text, no letters, no watermark, no photorealism, no 3D, no gradients,
  no depth of field.

## Discipline

- Count: 2 images for this A/B test (hero + spine plate). Diagram/data stays drawn in MotionSmith.
- Every generated image gets a ledger row in `05-assets/ledger.json` (prompt, tool, date,
  sha256, rights note, scenes used) and a per-video copy.
