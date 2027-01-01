# TASTE.md — 12-week posture plan (Arabic)

*Status: **approved style (locked), human choice 2027-01-01**. Style pack: `vox` (installed in `04-design/style/vox/`).*

## 1. Concept & pipeline

- One sentence: a side-profile spine gets rebuilt over 12 weeks by progressive dumbbell strength —
  no belt, no stretching-only myth, honest degrees, hard save-the-plan CTA.
- Pipeline A · Code-drawn (`src/render.js`, Canvas2D, deterministic `draw(ctx, t, …)`).
- 1080×1920, 30 fps, 45.4 s, SFX only (no music, no voice).

## 2. Style choice (vox vs kinetic-edit) — justified from taste frames

**Chosen: `vox`**, home sub-look `paper-desk` + `flat-colour-3d` hero objects.

Evidence from the style packs' taste frames and `DIRECTION.md`:
- `vox/taste/v001.webp` (black poster + one red word + central hero object) is exactly the
  full-bleed single-hero hook the brief demands; `v009.webp` (red tape label on grid paper),
  `v014.webp` (chart card on grid mat), `v016.webp` (red highlighter on paper evidence) give a
  tactile, factual language for degrees, calendars and labels without a person on camera.
- `vox/DIRECTION.md` §1 explicitly fits "science and health facts", 9:16 first (6/6 refs), and
  §6 `paper-desk` is for "data, money, documents, science". Shot median 2.26 s (p75 3.22 s)
  matches our 1.8–3.2 s beat law. §8 bans music and subtitle bars — matches the audio constraint.
- **Alternate rejected: `kinetic-edit`.** `k001.webp` / `k013.webp` are creator/personal-story
  posters built around a filmed person and giant Latin caps bending around the body;
  `DIRECTION.md` §1 says 4:3 first, ~1 cut/s, §8 "no more than ~6 words on screen". Our film has
  no presenter/footage, no VO, and Arabic joined lines must stay whole and readable — bending
  them around a silhouette would break the Arabic/RTL rule and the ≤40% text law. Its red-poster
  stages also risk the "empty dark void" the brief forbids. Compare in `04-design/style-frames/`.

Taste ids to imitate (never copy text/people): **v001** (hero + one red word), **v009** (red tape
label + grid paper), **v014** (chart/gauge on grid mat), **v016** (red highlighter mark).

## 3. Locked design tokens (from `04-design/style/vox/style.json`)

| Token | Hex / value | Role |
|---|---|---|
| `paper` | `#e0e1df` | base grid-paper surface (never empty dark void) |
| `grid_paper` | `#b3b0aa` | graph lines, desk rulers |
| `ink` | `#161717` | figure, outlines, primary Arabic type |
| `ink_soft` | `#848a8b` | secondary labels, shadow grid |
| `accent_red` | `#b32529` | **the only accent**: corrected spine, cross-outs, key word / stamp |
| `red_paper` | `#700a11` | deep red tape / stamp backing |
| `highlighter` | `#e0a704` | marker sweep only (never a second competing accent) |
| `chalk_board` | `#1b1c19` | one dark anatomical plate (hook / scene 4), lit with window shadow |
| Easing | `pullback` `[0.15,0.49,0.1,0.93]`, `card_fly` `[0.39,0.47,0.45,0.86]`, `tag_slap` `[0.34,0.94,0.23,1.04]`, `curtain` `[0.4,0.33,0.48,0.91]` | move median 700 ms, signature 767 ms, designed shots on 2s |
| Transitions | hard-cut on motion, `whip-blur` 267 ms, `shape-iris` 567–800 ms, `white-bloom-flash` 350 ms | one chapter family: paper/tape wipe |

Type scale (fraction of 1920 px): Arabic display 0.095–0.12 H (182–230 px), hero number
0.20–0.28 H (384–538 px), statement 0.05–0.065 H (96–125 px), label 0.022–0.028 H (42–54 px).
Text ≤40% of frame. Safe margins: 72 px left/right, 96 px top/bottom.

Fonts: Arabic `Noto Sans Arabic` (variable, weights 700/900) from `library/assets/fonts/`
(OFL 1.1, ledger `font-noto-sans-arabic`) — whole lines, `ctx.direction='rtl'`, no per-letter
motion. English names & numerals `Anton` / `Archivo Black`, metadata `Courier Prime` / `Inter`
from `04-design/style/vox/fonts/` (OFL).

## 4. Motion language & techniques

Pick from `vox/techniques/INDEX.md`: `doc-camera` (every hold pushes/drifts 1.02–1.08×),
`pull-back-reveal` (hook), `paper-tags-stamps` (problem labels / calendar blocks),
`counter-digit-roll` (degrees, 8–12 weeks, 2:1 ratio), `highlighter-marks` (correction line),
`print-finish` (paper grain + window-light shadow on every frame), `mixed-frame-rate` (designed
moves on 2s at 15 fps inside 30 fps container), `chart-map-draw` (angle gauge, clock ring, scale).
Camera: front-loaded pull-back in hook; slow push on every hold; cut on motion, never on a dead
still. Arabic text enters as whole lines via `card_fly` / `tag_slap` — never letter-by-letter.

## 5. Sound identity

SFX only, from `motionsmith-extract/assets/sfx/starter/` (69 CC0, `sound_index.json`) copied to
`05-assets/used/` with ledger rows. Vox `style.json` `sfx.events`: `world_hit` / `twist_hit`
(gain −8 dB), `card_whoosh` (−10 dB), `paper_swish` (−14 dB), `tick` for label landings.
Designed silence between hits (no continuous bed — no music, no synthesized sound). Final mix
loudnorm −14 LUFS, AAC 48 kHz.

## 6. Do / Don't

Do: hero fills frame; huge Arabic type readable at thumbnail; one red accent = the correction;
performed anatomical diagrams (not stick figures); paper grain, tape, window light; honest numbers.
Don't: deck/page layouts, title-card hook, stick figures, empty dark voids, medical promises,
fake before/after, per-letter Arabic animation, English translation of exercise names, second
bright accent, subtitle-bar captions.

## 7. Feedback rules

- Two human approval gates only: style frames (scene 1 + 8, vox + kinetic-edit), then first frame
  of scene 1. Never self-approve.
- Critic after proxy: report defects found + fixes against taste frames and the 7-point rubric,
  no invented scores, max 2 fix loops.
