# Publish package — 2027-01-01_posture-12-week_001 (v003)

## Deliverable
- **Video:** `posture-12-week_001_v003.mp4`
  - sha256 `44974c677a8645dcda5664a62a3416b519bf57467eaf1455816510e8b75be675`
  - 1080×1920 · 30 fps · 45.5 s · h264 + **stereo AAC 48 kHz** · ~28 MB · faststart
- **QA:** `qa-v003.md` (v003 build + audio evidence)
- **Source:** `videos/2027/2027-01-01_posture-12-week_001/06-code-v003/`

## Spec compliance
- 40–50 s: **45.5 s** ✓
- 1080×1920, 30 fps ✓
- Arabic dumbbell posture plan reel ✓ (exact 12-scene script, no invented claims)
- NO music, NO voice ✓ (SFX only, from starter-sounds ledger)
- SFX only from starter sounds / library ledger ✓ (7 roles, 31 events, CC0)
- Style: **pictogram-motion** (owner-approved via A/B test) ✓
- v002 defects fixed: hook clipping, pillars overlap, daily-dose overlap ✓

## Audio
- Stereo 48 kHz AAC; whooshes panned L/R on montage cuts, impacts centered.
- 31 SFX events at script timings; compressed (ratio 8) + limited to tame transient crest.
- Integrated loudness **-14.0 LUFS**, true peak **-1.1 dBFS** (≤ -1 dBTP).

## v003 build summary
- **Harness:** `06-code-v003/` — MotionSmith engine verbatim; `src/{style-choice.js,style.js,data.js,lib/art.js,scenes/s01-s12.js}`.
- **Images:** 8 generated PNGs (hook hero, problem world, 5 exercise plates, CTA) — all ledgered, no text in images.
- **Render:** 4 chunks (341 frames each) at 30 fps; concatenated → silent master (1364 frames); muxed with SFX.
- **Render engine:** SwiftShader WebGL / CPU libx264 (Tier C chunked sandbox render — draft label applies to the render route, not the deliverable quality).
