# Publish package — 2027-01-02_banana

## Deliverable
- **Video:** `banana_video.mp4`
  - sha256 `5e1c384a6cc8c824d476de9461514bf4c9795369a21e52b5da59441668068d31`
  - 1280×720 · 30 fps · 24.0 s · h264 + stereo AAC 48 kHz · faststart

## Reference
- Source reference: `inputs/reference-videos/4_5892196299725344006.mp4`
  - 24.11 s, 1280×720, 30 fps, h264+aac, −14.1 LUFS
  - Structure: bright cream hook → dark red dramatic → bright content → dark red dramatic → bright CTA
  - Palette: cream #FAFAF5, dark #0D1306, red #871311/#660109

## Build
- **Scene generator:** `scenes/banana/render_frames.py` (Python/PIL)
- **Frames:** 720 frames rendered at 30 fps, 1280×720
- **Image:** `scenes/banana/assets/banana-hero.png` (generated, no text)
- **SFX:** 10 stereo events (impact, whoosh, snap, tick, hit, pop, boom) at scene timings
  - Mixed at +23.2 dB gain with limiter, **−14.1 LUFS / −3.4 dBFS peak**
- **Fonts:** Archivo Black, Anton (from motionsmith-extract)

## Spec compliance
- 24s duration ✓ (matches reference ~24s)
- 1280×720, 30fps ✓
- h264 yuv420p + stereo AAC 48kHz ✓
- SFX-only audio (no music, no voice) ✓
- Loudness −14.1 LUFS, peak −3.4 dBFS (≤ −1.0 dBTP) ✓
- faststart ✓
