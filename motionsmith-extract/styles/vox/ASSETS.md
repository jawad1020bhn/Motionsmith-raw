# Assets: you write the prompts, the user generates, you layer and animate

A Vox explainer is a collage of real-looking things (places, objects, photos, paper) moved by a documentary camera.
Code draws all type, tags, tape, stamps, marks, charts, grain and shadows (lib/techniques). Everything else is made per
topic: **you write the image prompts, the user generates them with an AI image tool (ChatGPT images, Gemini / Nano
Banana or similar) and sends the files back, then you cut them into layers and animate them in this style.**
Never skip this step by drawing clip-art in code instead of the real-looking pictures the beat needs.

## 1. When (after the beat plan, before building)

Do it after DIRECTION.md section 9 steps 1-8 (script, word timings, sub-look, one hero object per beat, techniques).
Only then do you know which pictures the video needs. One request to the user, not a drip of single prompts.

## 2. Build the asset sheet

From the beat plan, list every picture. Each row is ONE element on its own image, because anything that moves on its
own, or that the camera passes at a different depth, must be its own layer:

| file | beat | role | what | used by | aspect / size | background |
|---|---|---|---|---|---|---|
| b1_plate_paris_1889.png | hook | plate | wide street, empty centre | pull-back-reveal | 9:16, 3x | full scene |
| b1_cut_tower.png | hook | cut | the tower alone | cutout-collage, doc-camera parallax | 9:16 | flat #00FF00 |
| b3_prop_permit.png | mechanism | prop | old paper permit, no text | photo-card-entrance, highlighter | 3:4 | flat #00FF00 |
| b3_photo_crowd.png | context | photo | anonymous crowd, B&W | drawCard drawPhoto | 4:5 | full scene |

Roles (the file name must start with `<beat>_<role>_`, because lib/layerize.py reads it):
- `plate`: a full background scene or surface (desk, wall, sky, street). Kept opaque. If the camera pulls back or zooms
  through it, ask for 3-4x the output size, or ask for the widest view and the highest resolution the tool gives.
- `mid`: a scene layer between plate and subject (clouds, a skyline, a crowd far away). Cut out.
- `cut`: the hero subject (a building, a figure, a machine, a painting). Cut out, gets the sticker border.
- `prop`: desk objects (banknotes, coins, a pen, a passport, a newspaper with no text). Cut out, gets a contact shadow.
- `photo`: a picture that sits inside a code-drawn polaroid, print or frame. Kept opaque.

Sizes: a 1080x1920 video needs cut-outs about 1.5x the size they appear on screen (zoom and push-ins enlarge them).
Typical counts: 8-20 images for 15-40 s. Re-use one plate across beats with different crops before asking for another.

## 3. Write the prompts

Every prompt = **subject line + the STYLE LOCK + the background line + the negatives.** Templates per kind are in
prompts.md; adapt them to the topic.

**STYLE LOCK** (write it once per video from style.json -> palette of the chosen sub-look, then paste it unchanged
into every prompt so all images match):
> Documentary archival look, <ERA> period accuracy, soft light from the upper left, warm <PALETTE: e.g. sepia, cream
> and charcoal> grade with muted colours, fine film grain, realistic photographic detail, no modern objects.

**Background line:**
- plate / photo: `full scene, nothing cropped at the edges, 9:16` (or the aspect from the sheet).
- cut / prop / mid: `isolated on a plain flat pure green #00FF00 background, the whole object visible with a margin,
  no shadow on the background, even light`. For hair, fur, smoke, glass or anything green, use `plain flat white
  background` instead (layerize uses the AI cutter for those).

**Negatives (always):** `no text, no letters, no numbers, no logos, no watermark, no frame, no border`. Code draws all
text so it is sharp and spelled right.

**Consistency:** tell the user to make the first plate, then attach it as a reference image to every later prompt
("match the light, grade and grain of the attached image"). Same camera angle within a beat: top-down for desk props,
eye level for scenes, front view for cut-outs.

**Real people:** never prompt a real person's likeness. Use public-domain or licensed photos (the user finds them,
e.g. on Wikimedia Commons, and checks the licence) as `photo` or `cut`, or show the person as an anonymous figure
(back view, silhouette, hands, a hat on a desk). Never present an AI image as a real archival photo of a real event.

## 4. The message to the user (one block, ready to copy)

Write it like this, in plain words:

> I need **N pictures** for this video. For each one, copy the prompt into ChatGPT or Gemini, download the image and
> save it with the exact file name shown into `assets/ai/` in the project folder. Make picture 1 first, then attach it
> to every other prompt as a reference so they all match.
>
> **1. b1_plate_paris_1889.png** (portrait 9:16, highest size)
> ```
> <full prompt>
> ```
> **2. b1_cut_tower.png** (portrait 9:16, green background)
> ```
> <full prompt>
> ```
> ...
> Tell me when they are all in the folder. If a picture comes out with text or letters in it, generate it again.

## 5. Check what comes back

Before layering, look at every file (small previews, contact sheet):
- right subject, era and angle; matches the STYLE LOCK; no text or letters anywhere; no extra fingers or melted
  detail on anything that will be seen large.
- cut / prop: the background is one flat colour all round, with nothing touching the edge.
- size: plates big enough for their pull-back or zoom.
Ask again only for the failing files, saying exactly what to fix ("the tower is cropped at the top: same prompt, add
'the whole tower visible with space above'").

## 6. Layer them

```
python <style>/lib/layerize.py assets/ai assets/layers
```
- plates and photos are copied as opaque PNGs (downscaled to max 4096 px).
- cut / mid / prop: the flat background is keyed out (soft edge, green spill removed, 1 px edge eroded, trimmed to the
  object); on a busy or white background it uses the AI cutter (`pip install rembg`, small model, CPU is fine).
- writes `assets/layers/layers.json`: file, role, size, and the bottom-centre anchor (where the object stands).
Look at a few layers on a dark and a light fill: no halo, no holes, no leftover background. Re-key or re-generate the
bad ones. Never ship a layer with a green fringe.

Split one picture into depth layers only when you must: cutting the subject out of a plate leaves a hole behind it once
the camera moves. Prefer a clean plate (same prompt plus `empty, without the <subject>`) plus the subject as its own `cut`.

## 7. Make it Vox (what code adds on top of the pictures)

Load layers with `loadImages` (lib/draw.js), then build every shot from the techniques; the pictures are material, the
style is in how they are treated and moved:
- **Paper cut-out treatment** (lib/techniques/cutout-collage.js `drawCutout`): sticker border 8-14 px in paper white or
  the accent red, contact shadow, optional duotone tint to the sub-look palette, optional halftone over it
  (print-finish), boil on 2s for a hand-made feel.
- **Depth**: plate, mid, cut, prop at parallax 0.3 / 0.6 / 1.0 / 1.3 under doc-camera `withCam(..., parallax)`. A push
  or truck over 3-4 layers is the core Vox camera; a flat image with a zoom is not.
- **Arrivals**: `layerSlide` (each layer from its own side, ~520 ms, ~100 ms apart, r04), photo-card-entrance for
  photos and frames, paper-desk-stage for props on a desk, pull-back-reveal from a detail of a big plate,
  shape-chain to go through a window, a dot or an eyepiece into the next plate.
- **On top**: paper tags, stamps, tape, highlighter, labels, charts and the narration type (all code), then
  print-finish grain and window shadow over the whole frame.
- **Mood**: mood-flash-drain on the twist (the picture drains to grey, the red code marks stay).

## 8. Log

Add every generated file to the project's manifest/LOG: file, prompt, tool, date, "AI-generated, illustrative". Photos
of real people: source page, author, licence.
