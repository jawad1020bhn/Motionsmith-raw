# qa.md — v002 defect-by-defect fix evidence

Video: `posture-12-week_001_v002.mp4` · style vox · same script/structure as v001.

## Fix 1 — Hook contrast (frame 1, worst defect)
- **Before (v001):** «ظهرك منحني؟» rendered `P.cream` (white) on the light `P.paper`
  background via `bg(...,'chalk')` which falls through to paper — white-on-light, unreadable.
- **After (v002):** hook text is `P.ink` (dark) + `P.accent` (red) on paper. Type scaled
  118→175 px (~1.5×), hero `sideFigure` scale 1.02→1.32, plate/ring enlarged, less empty paper.
- **Evidence:** hook frame `07-renders/v002/posture-12-week_s01_hook_v002.png`
  (sha256 `33ae5af2...270e49c`). Programmatic check: hook band has dark-ink pixels (min RGB ~12)
  + light paper (max ~255). **270px thumbnail legibility OK**
  (`07-renders/v002/hook-thumb-270.png`, dark-ink pixels survive downsampling).
- **Every-scene contrast audit:** no white/light text on light background anywhere. Small grey
  meta-labels (POSTURE CHECKLIST, NO BELT, NO STRETCHING ALONE, REAL FIX…, START TODAY…)
  converted from `P.inkSoft` to `P.ink` for readability.

## Fix 2 — Remove invented numbers
- **s04:** deleted `+${counter}°` hero counter and the `i*12` degree tick numbers along the spine.
  Now shows honest progressive-strength labels («تقوية تدريجية» / «العمود يعود تدريجياً») + tick
  marks with no numbers.
- **s05:** deleted `${Math.round(deg)}°` (the «14°»). Gauge needle now ramps a small honest
  fraction (10%→20% of a 40° scale) with no number; labels only «درجات قليلة… لكن حقيقية» +
  «8–12 أسبوعاً».
- **Full number audit:** every remaining number traces to `script.md`/`sources.json`
  (12, 4, 5–8, 30–45, 2:1, 1–3 / 4–8 / 9–11 / 12, 8–12). No degree numbers anywhere.

## Fix 3 — Fill the frame (scenes 7, 9, 11)
- **s07:** balance scale scaled to fill the frame (beam ±W·0.34, pans r=W·0.15).
- **s09:** clock ring r W·0.27→W·0.36; dose chips W·0.40→W·0.52 wide, labels 30→40 px Arabic.
- **s11:** card W·0.62×H·0.34 → W·0.80×H·0.56; medical cross cs 46→64; question line 60→78 px.
  Micro-labels cut; secondary labels raised to readable sizes.

## Fix 4 — Balance scale redesign (scene 7)
- **Before:** abstract lines + square weights, didn't read as سحب:دفع = 2:1.
- **After:** literal — two hanging pans on a tilting beam; **pull side = 2 stacked dumbbells**,
  **push side = 1 dumbbell**; large «سحب» (red) / «دفع» (ink) labels under each pan; hero «2:1»
  tape stamp at the base; per-pan ratio chips «2»/«1». Readable in 1 s without the title.

## Fix 5 — Montage figures (scene 8)
- **Before:** crude stick shapes in white cards.
- **After:** `exerciseFigure` rewritten with hook-quality filled silhouettes — filled tapered
  torso volume, articulated limbs (capsules), head, dumbbell where used (Row, RDL, Thrust), and a
  red working-muscle highlight arc per pose. Figure scaled 1.55× to fill the card. English name
  large (88–104 px), counter `01/05`…`05/05`.

## Fix 6 — Stereo audio
- v001 was mono. v002 is **stereo 48 kHz AAC**.
- Whooshes panned to match cut direction: montage whooshes alternate L/R by cut index
  (24.8→R, 26.0→L, 27.2→R, 28.4→L, 29.6→R); myth whoosh (9.0) slight R. Impacts, ticks, pops,
  riser, paper, sub-boom centered.
- **Loudness:** WAV master / AAC deliverable integrated **-14.0 LUFS**, true peak **-5.1 dBFS**
  (≤ -1 dBTP requirement met with margin). 32 SFX events, 7 roles, all CC0 starter sounds
  (ledger unchanged; no new SFX added).

## Fix 7 — Polish pass
- Paper texture + grain retained (`printFinish`); card shadows deepened on s02/s03/s06/s08.
- Red used only as accent/correction (hook word, spine, ticks, myth slash, weights, ratio, CTA).
- Consistent margins: hero/labels kept within safe area; no clipped labels at edges.
- Arabic whole lines RTL (`ctx.direction='rtl'`) — verified on all Arabic text.
- Captions timed to beats (in-scene type appears on the scripted SFX cue times).
- English micro-labels kept only where legible; sub-labels bumped to ink and ≥30 px.

## Remaining known weaknesses
- Software-rendered (SwiftShader WebGL / CPU libx264) — motion is clean but not GPU-smooth.
- Audio is SFX-only over designed silence (per spec: no music, no voice); the sparse mix has a
  wide loudness range (LRA ~20 LU), which is expected for an SFX-only reel.
- Exercise pictograms are stylised diagrams, not photoreal; poses are clear but simplified.

## Honest judgement
**Good reel, not a moving PDF.** Every beat is a performed, readable diagram with hard SFX
punctuation and a resolved ending; the worst defect (hook contrast) is fixed and verified at
thumbnail size; invented numbers are gone; the balance scale now reads instantly; the montage
figures are proper silhouettes. It is on-script, on-style, and consistent. The main caveats are
the CPU-rendered motion and the SFX-only audio, both inherent to the constraints.
