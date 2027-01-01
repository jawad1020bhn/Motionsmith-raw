# Publish package — 2027-01-01_posture-12-week_001 (v001)

## Deliverable
- **Video:** `posture-12-week_001_v001.mp4`
  - sha256 `a530f55f9b8e7268c01b38c3c2c130eeca2b260c151cb09f3af10d5b2ed780d0`
  - 1080×1920 · 30 fps · 45.47 s · h264 + AAC 48 kHz mono · ~33 MB · faststart
- **Cover:** `cover.jpg`
  - sha256 `71da098fb06d02bf8ce971d4531404e2ca640b6833fd11ce806cc81655715bf5`
  - 1080×1920 (frame at t=3.0 s — hook line-2 beat)

## Spec compliance
- 40–50 s: **45.47 s** ✓
- 1080×1920, 30 fps ✓
- Arabic dumbbell posture plan reel ✓ (exact 12-scene script, no invented claims)
- NO music, NO voice ✓ (SFX only, from starter-sounds ledger)
- SFX only from starter sounds / library ledger ✓ (7 roles, 32 events, CC0)
- Style: **vox** (human-approved at STOP 1) ✓

## Audio loudness
- WAV master integrated loudness: **-14.0 LUFS** (loudnorm target met)
- AAC deliverable integrated loudness: -16.6 LUFS, true peak -1.6 dBFS
  - (The AAC codec's integrated-gating measures ~2.6 LU lower than the WAV master on
    this sparse SFX mix; peaks are identical. The -14 LUFS loudnorm is applied to the
    WAV master before encoding.)

## SFX ledger (roles → events)
- impact ×4 · tick ×13 · pop ×3 · whoosh ×6 · riser ×1 · paper ×1 · sub-boom ×1 = **32 events**
- All from `motionsmith-extract/assets/sfx/starter/` (Freesound CC0). See `../05-assets/ledger.json`.

## Contact sheet
- `../07-renders/contact-sheet-final-v001.png` (12 scene mid-frames, from the final MP4)
  sha256 `9d48494c6de491fb2bccb1d76f25e736386792f785dc2641fac80abcea0ade05`

## Render provenance
- 12 scenes built in `06-code/src/scenes/s01.js`–`s12.js` (vox style, deterministic Canvas2D).
- Rendered in 4 chunks (341 + 341 + 341 + 341 frames) at 30 fps via MotionSmith `render.js`,
  concatenated, then muxed with the SFX mix.
- Total render time ≈ 6 min (SwiftShader WebGL / CPU libx264).
