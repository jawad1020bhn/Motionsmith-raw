# Publish package — 2027-01-01_posture-12-week_001 (v002)

## Deliverable
- **Video:** `posture-12-week_001_v002.mp4`
  - sha256 `169f7c7ffc7d5cc0568fb37b987df298db3d2e9cfc90000a0cb5137f6b021906`
  - 1080×1920 · 30 fps · 45.47 s · h264 + **stereo AAC 48 kHz** · ~33 MB · faststart
- **Cover:** `cover-v002.jpg`
  - sha256 `aa3a599c8a9b340417c4e0841e21abb03d18d4b9df60b771bef5d6294c5c5d7d`
  - 1080×1920 (frame at t=3.0 s — hook line-2 beat)
- **QA:** `qa.md` (defect-by-defect fix evidence + honest judgement)
- **Contact sheet:** `../07-renders/contact-sheet-final-v002.png`
  sha256 `1e6ed155d4b4caa18064def818cd8c2664f001b12fa6a15e11c3e249440208ba`

## Spec compliance
- 40–50 s: **45.47 s** ✓
- 1080×1920, 30 fps ✓
- Arabic dumbbell posture plan reel ✓ (exact 12-scene script, no invented claims)
- NO music, NO voice ✓ (SFX only, from starter-sounds ledger)
- SFX only from starter sounds / library ledger ✓ (7 roles, 32 events, CC0)
- Style: **vox** (human-approved at STOP 1) ✓
- Same script/style/structure as v001; v002 is a fix-list-only revision ✓

## Audio (fix 6)
- Stereo 48 kHz AAC; whooshes panned to cut direction, impacts centered.
- Integrated loudness **-14.0 LUFS**, true peak **-5.1 dBFS** (≤ -1 dBTP).

## v002 fixes (all 7 mandatory)
1. Hook contrast — dark ink + red on paper, ~1.5× type, thumbnail-legible. ✓
2. Invented numbers removed (+38°, 14°); honest gauge, no degree numbers. ✓
3. Frame filled — s07/s09/s11 heroes scaled up; microtext fixed. ✓
4. Balance scale literal redesign — 2 vs 1 dumbbells, large labels, hero 2:1. ✓
5. Montage figures — hook-quality filled silhouettes, fill card, 01/05–05/05. ✓
6. Stereo audio — 48 kHz stereo, panned, -14 LUFS, ≤-1 dBTP. ✓
7. Polish pass — texture, shadows, red-as-accent, margins, RTL, timed captions. ✓

## Render provenance
- 12 scenes (v002 source in `06-code/src/scenes/`); chunked render (4 × 341 frames) at 30 fps;
  concatenated; muxed with stereo SFX mix. SwiftShader WebGL / CPU libx264.
