# QA — Banana Video

## Deliverable proof
- **File:** `banana_video.mp4`
- **sha256:** `5e1c384a6cc8c824d476de9461514bf4c9795369a21e52b5da59441668068d31`
- **Container:** 1280×720, 30 fps, 24.0 s, h264 + stereo AAC 48 kHz, faststart
- **Frame count:** 720

## Loudness (measured from muxed deliverable)
- Integrated: **-14.1 LUFS** ✓ (target -14)
- True peak: **-3.4 dBFS** ✓ (≤ -1.0 dBTP)
- Sample rate: 48000 Hz, 2 channels, AAC

## Reference match
- **Reference:** `inputs/reference-videos/4_5892196299725344006.mp4` (24.11s, 1280×720, 30fps, -14.1 LUFS)
- **Duration:** 24.0s ✓ (matches ~24s reference)
- **Resolution:** 1280×720 ✓
- **Frame rate:** 30fps ✓
- **Structure:** bright cream hook → dark red dramatic → bright content → dark red dramatic → bright CTA ✓
- **Palette:** cream #FAFAF5, dark #0D1306, red #871311/#660109 ✓

## Scene structure
1. **0–2s** — Hook: "BANANA / THE WORLD'S FAVORITE FRUIT" (bright cream, banana slides in)
2. **3–7s** — Dark red dramatic: "100+ COUNTRIES CULTIVATE BANANAS"
3. **8–15s** — Bright content: "WHY BANANAS?" with 3 feature cards (Potassium, Energy, Fiber)
4. **16–19s** — Dark red dramatic: "NATURE'S SNACK / NO COOKING. NO FUSS."
5. **20–23.5s** — CTA: "GRAB ONE / TRY IT TODAY" with button

## SFX (SFX-only, no music, no voice)
- 10 stereo events: impact, whoosh, snap, tick ×2, whoosh, hit, whoosh, pop, boom
- Timings aligned to scene transitions
- Mix chain: adelay per event → amix → volume +23.2 dB → alimiter (cap -3.5 dBFS)
- Source: FFmpeg audio synthesis (sine + noise generators)

## Evidence stills
- `scenes/banana/renders/evidence/banana_still_1.0s.jpg` (hook)
- `scenes/banana/renders/evidence/banana_still_5.0s.jpg` (dark dramatic)
- `scenes/banana/renders/evidence/banana_still_10.0s.jpg` (content cards)
- `scenes/banana/renders/evidence/banana_still_17.0s.jpg` (dark dramatic 2)
- `scenes/banana/renders/evidence/banana_still_21.0s.jpg` (CTA)
- All 1280×720, verified non-blank with content

## Render provenance
- Python/PIL frame generation (Chromium unavailable — Playwright CDN blocked)
- FFmpeg 9.0.2 (via imageio-ffmpeg) for encoding + audio
- Fonts: Archivo Black, Anton (from plug-ins/motionsmith-extract)
