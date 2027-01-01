# Scale Zoom Explainer — DIRECTION (the brain)

Distilled from lemo-opuscar `flat-space-explainer/STYLE.md` for a weak model. Read this before
building. Tokens in `style.json` are locked. Lemo is a style catalogue only — never a second engine.

## 1. Essence (cannot change)

**Solid flat shapes on a deep night-blue ground**, each with one shade step and hard-edged ring
"glows", drawn to **true scale inside each frame**, guided by a small character whose single eye
is a **zoom lens**. A **continuous change of scale** carries the viewer through orders of magnitude
while a **scale ribbon** in the corner reads the field of view. Flat and opaque — no gradients,
blur, transparency, outlines or drop shadows. Mood: mid-century educational poster / flat science
illustration; calm, precise, a guide who points.

Not isometric, not data storytelling, not a 3D soft-body render, not a sci-fi HUD, not a keynote.

## 2. Signature moves (use these, concrete)

1. **One shade step** — draw the whole shape in the shade colour, then the base colour on a copy
   shifted toward the light (upper left) and clipped to the shape; the lower-right crescent is the
   shade. Land/clouds/spheres follow the terminator (`twoTone`).
2. **Two hard rings (halo)** — anything bright sits on two concentric solid discs one and two
   steps lighter than the night ground, like a screen print. No soft glow.
3. **The guide (orbi) with a lens eye** — a round, friendly character whose single eye is a zoom
   lens. Where it looks, the camera goes. The iris bends into an upward arch for a smile (never a
   colour block over the lens). A dotted sight line fires from the lens to the next-stop ring.
4. **Next-stop ring** — a sun-yellow circle with a dashed outer ring, a leader and a two-line
   label marking the point the camera dives into.
5. **Log-space dolly** — a continuous change of scale; zooms interpolate in log space. Parallax
   layers take a fraction of the zoom (stars ~0.18, far ~0.4, subject ~0.75, guide 1.0).
6. **Scale ribbon** — a corner log track with stop icons; the field-of-view number comes from the
   same camera. The ribbon summary moves to centre stage with dots running along it.
7. **True size, at last** — the guide, always drawn at "guide size", is shown once at true scale
   next to an everyday object, then shrinks with us.
8. **Anticipation / action / overshoot / settle** — squash before a jump, stretch on release,
   panels flapping, the antenna bead lagging half a beat. Poses blend by easing, never by `if`.

## 3. Composition — vertical 9:16 re-layout (styles are landscape-native)

- The **night-blue ground fills the frame**. The guide and subject sit in the **vertical centre
  band**. Subject **≥ 1/3 of frame height** at key moments (≥ 60% for the hero reveal).
- **Titles/labels** in the free third (upper or lower); **subtitles bottom-left**; the **corner
  scale instrument** (field-of-view label + number + ribbon) **bottom-right**, kept clear of
  subjects. Sun-yellow pointer rings/leaders must not collide with type.
- On a light ground, subtitles and the instrument sit on an **opaque night plate**. Never enlarge a
  true-scale thing to fit the composition — change the level instead.

## 4. Camera grammar

One camera; screen = (p − C)·z + S0. Moves: **log-space dolly through a shape** (going down a level
of scale); **pull back from an extreme close-up** (revealing who and where); **slow push with a
2–5% creep** (attention/reading time); **tracking while pulling out** (travel/duration); **frame
within frame** (a detail too small for the scale); **shape match** (a small dot becomes the next
subject). Transitions are made from the medium (rings, lenses, concentric layers, a covering cloud
bank) — **no crossfades, no hard cuts inside a zoom**. At least four different moves; one
signature shot (a ring dive or the true-size reveal).

## 5. Pacing

24 fps native, 30 fps for our render; every frame on ones; the camera and guide move smoothly every
frame. Labels wipe left-to-right; big words rise from below their baseline through a clip (spring,
small overshoot); exits run the same moves backwards — **no fades**. One action, one sound, one
cut, but don't cut on every beat. Variable pacing 1.2–3.5 s per beat; give one breath (a held
half-beat before a release, a near-silence before the smallest reveal). Cut on motion; SFX hit on
reveal/impact; designed silence between hits.

## 6. Arabic / RTL type rules

- Arabic is **whole words and whole lines only** — never per-letter animation of joined script.
- Arabic (Noto Sans Arabic 700) sits in the second-language line, drawn **RTL**
  (`ctx.direction = 'rtl'`), ≥ 34 px, never inside a generated image. English names stay English.
- Subtitles: one Arabic line (cream) over one English line (mist), a 5 px sun bar at the left,
  rising in over 0.16 s. Never wrapped; a long sentence becomes two cues.

## 7. Image usage (Part 3 pipeline)

This style is **drawn** (shapes, guide, rings, ribbon all MotionSmith code). Generated images are
NOT the default. If a topic needs a real-looking plate at a scale level (e.g. a scene behind a
ring), a generated image may sit as a **plate** with a camera move (slow push/drift) and a drawn
overlay — never a static full-frame image + text. Arabic/English text is NEVER generated inside an
image. No clip-art substitute for a missing image (stop-and-ask with the prompt list).

## 8. Do / Don't

**Do:** flat opaque shapes + one shade step; two hard rings; the lens-eye guide; log-space zoom;
scale ribbon; sun-yellow pointer; anticipation/overshoot; medium-made transitions; one accent.
**Don't:** gradients/blur/transparency/outlines/shadows; soft glow; a colour block over the lens;
enlarging a true-scale thing to fit; shimmer from random per-frame twinkle; plain-capsule hands
(reads as extra fingers); static full-frame image + text; microtext.

## 9. Sound

SFX only (no music, no voice). Tuned percussion/pluck hits and small-machine foley (servo whirrs,
shutter clicks, ring-lock bells, dive whooshes, ribbon ticks). −14 LUFS, ≤ −1 dBTP.
See `style.json` `sfx.events`.
