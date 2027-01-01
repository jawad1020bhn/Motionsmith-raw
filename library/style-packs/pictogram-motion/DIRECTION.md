# Pictogram Motion — DIRECTION (the brain)

Distilled from lemo-opuscar `pictogram-motion/STYLE.md` for a weak model. Read this before
building. Tokens in `style.json` are locked. Lemo is a style catalogue only — never a second engine.

## 1. Essence (cannot change)

A **beat-locked** film of three things only: a **square-grid pattern** (discs, half-discs, tiny
patterned cells whose whole rows slide sideways), **geometric pictograms** (objects, signs,
weather, and a faceless disc-headed figure built from round-capped bars, discs, capsules), and
**bold type** that slides up out of masks. **Every cut lands on a drum hit.** Mood: premium
broadcast identity; flat colour, light grain, one soft light sweep as the only gradient.

Not isometric, not Swiss motion graphics, not a cartoon (figures never emote, no faces), not a
data film (numbers are labels, not charts).

## 2. Signature moves (use these, concrete)

1. **Grid pattern background** — one square grid (cell ≈ 1/6 of frame height); rows of discs
   and half-discs in five tones of one hue, a fraction of cells carrying a generic motif
   (quarter-disc, wave, sun wheel, crescent), rotated by 90°. Draw wider than the screen so any
   row can shift one cell. Under type: low contrast; on chapter cards: full contrast.
2. **Pictogram card** — one pictogram doing one action + a huge title + a second-language line
   + a mono index "07 / N". At most two tones per pictogram (a darker gore, a far side). Nothing
   unreadable at 60 px is kept.
3. **Type mask slide-up** — title enters first by sliding up out of a mask, second line ~0.08 s
   later, tag after; meta type-on without a caret.
4. **HUD** — every card: mono corner text + a progress bar of N ticks (current tall, done dimmed,
   rest faint), N from the item list.
5. **Row-shift transition** — transitions snap to the grid: sliding rows, dropping columns, a
   push, quarter-discs from cell corners, an iris from the last figure, a tile flip. Rotate them.
6. **Chapter = hue** — each chapter owns one hue; a chapter opens on a full-bleed pattern card.
7. **Figure on sun disc** — the hero pictogram/figure sits on a large sun disc in a neighbouring
   tone, crossed by one faint light sweep.
8. **Count-up slam / icon wall** — a big number rolls to its value on a bar; or all pictograms
   return as a grid and turn one colour.

## 3. Composition — vertical 9:16 re-layout (styles are landscape-native)

- Grid cell = **1/6 of frame height** (not width). The grid rules bands, transitions and walls.
- **Text column (upper-middle)** and **stage (lower third)** never overlap. The hero pictogram
  sits on its sun disc in the lower third; type occupies the upper-middle. HUD stays in the two
  top corners.
- Horizontal poses (lying, crawling) cross the title → move the stage outward and narrow the
  text column to ≤ 0.4 of frame width.
- Hero pictogram/figure **≥ 60% of frame height** at key moments. No empty voids.

## 4. Camera grammar (moves along the grid only)

Mostly a **locked flat frame**; energy from row shifts, transitions and figure actions. When the
camera moves it moves along the grid: lateral track with a one-screen whip per beat; slow drift
along a row; vertical scroll by grid rows; push into one motif cell until it becomes the next
frame; pull back to a tiled wall. **Never dissolves, 3D camera moves, handheld shake, depth of
field.** At least four different moves; one signature shot.

## 5. Pacing

One tempo for the film. Every shot starts on a beat; every key action (release, contact, landing)
lands on an integer beat. Normal cards last one bar; a sub-family can run at double speed
(pace-ladder) — divide the beat, never change tempo. Easing: exponential ease-out for entrances,
exponential in-out for whips/wipes; a back ease once at most. Variable pacing 1.2–3.5 s per beat;
give one breath (a long take or held pause). Cut on motion; SFX hit on every onset.

## 6. Arabic / RTL type rules

- Arabic is **whole words and whole lines only** — never per-letter animation of joined script.
- Arabic (Noto Sans Arabic 900) is the second-language line under the English title, drawn
  **RTL** (`ctx.direction = 'rtl'`), placed as a single stacked line, never inside a generated image.
- English exercise/product names stay English. Arabic and English never share one type run.
- Caption band (if used): second language in heavy face over English in mono, bottom-left, never
  over the title.

## 7. Image usage (Part 3 pipeline)

Pictogram-motion is **drawn**, not image-led: the grid, pictograms, figure and type are all
MotionSmith code. Generated images are NOT the hero here. If a topic needs a real-looking plate
(a scene behind a pictogram card), a generated image may sit as a **plate** behind the drawn
pictogram — with a camera move (slow push/drift) and a drawn overlay, never a static full-frame
image + text. Arabic/English text is NEVER generated inside an image.

## 8. Do / Don't

**Do:** beat-lock every cut; grid pattern background; one pictogram per card; huge title; mono
HUD index; row-shift transitions; chapter hues; figure on a sun disc; one accent (red = correction).
**Don't:** dissolves/3D/handheld; faces or emotion on figures; charts as data films; cream text on
light hues (use dark type + dark figures); the sun disc vanishing on dark neutral (use a lighter
tone); imitating a real identity's marks/colours; static full-frame image + text; microtext.

## 9. Sound

SFX only (no music, no voice). Percussion spine: a drum hit on every shot onset, foley matching
the chapter's matter (splash, pok, clank, crack, whoosh). One hit per beat. −14 LUFS, ≤ −1 dBTP.
See `style.json` `sfx.events`.
