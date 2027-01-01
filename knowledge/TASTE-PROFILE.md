# TASTE-PROFILE.md

Cross-video taste notes and sandbox lessons. Per-video locked tokens live in each
`videos/YYYY/<slug>/04-design/TASTE.md`.

## Sandbox lessons (2027-01-01)

- Chromium: `@sparticuz/chromium` ships `chromium.br`, `al2023.tar.br`, `swiftshader.tar.br`;
  `executablePath()` only unpacks `chromium.br` outside Amazon Linux, so `bootstrap.sh` must
  unpack all three and set `LD_LIBRARY_PATH`. WebGL renderer is SwiftShader (software CPU).
- FFmpeg from `@ffmpeg-installer/linux-x64` is a 2018 static build: `loudnorm`, `libx264`,
  `aac`, `tile`, `drawtext` available. Good enough for 1080x1920 30fps + −14 LUFS AAC 48kHz.
- Canvas2D `ctx.direction = 'rtl'` + `Noto Sans Arabic` variable TTF loaded via `@font-face`
  renders joined Arabic correctly; keep whole words/lines, never per-letter animation.
- Render throughput is software-only: plan chunked renders and proxy contact sheets.

## Design law (standing)

Full-bleed hero every scene; huge type readable at thumbnail size; text ≤40% of frame; one
accent = correction; locked style.json tokens; safe margins; no deck/page layout, no title-card
hook, no stick figures, no empty dark voids; pacing 1.8–3.2s per beat (montage excepted);
unique shot type per scene; cut on motion. No invented claims or medical promises.
