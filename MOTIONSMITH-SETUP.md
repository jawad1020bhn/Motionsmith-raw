# MotionSmith extraction & local render runtime

The split archive `motionsmith-extract (2).zip.001`–`.008` was reassembled, extracted into
`motionsmith-extract/`, and removed (along with the redundant per-pack zip copies under
`assets/packs/zips`). All 149 packs remain unpacked under `assets/packs/<slug>/v<n>/`.

## Extracted archive
- `motionsmith-extract/` — `motion-video-director` v3.8.1: engine bundle, 23 guides,
  4 style packs, 46 effects, 149 asset packs, 69 starter sounds, and `local/ms.py`
  (offline shim for all 16 MotionSmith MCP tools). See `motionsmith-extract/LOCAL.md`.

## Shared runtime (`~/.framewright/`)
- `engines/motion-video-director/3.8.1/motion-video-director` — installed engine bundle
- `venv/` — Python 3.11 with numpy, opencv, scipy, pillow, librosa, soundfile, scenedetect, yt-dlp, av
- `node/` — Playwright + shared render libraries
- `chromium/` — Chromium 158 headless shell (with SwiftShader WebGL and fontconfig)
- `bin/` — FFmpeg 9 (libx264 / libvpx-vp9 / prores_ks / drawtext) and a PyAV-backed `ffprobe`
- `sfx/` (69 sounds), `assets/` (149 packs), `earshot/` (sound checker), `models/`, `config.json`, `setup.json`

## Verify / start a video
```bash
cd motionsmith-extract && python3 local/ms.py doctor   # "runtime looks ready"
python3 local/ms.py start-project
python3 local/ms.py install-style vox <project-folder>
```

Offline limitations: Hugging Face model weights (faster-whisper, earshot CLAP/AST) and
ElevenLabs voice-over require the live services; rendering, previews, sound mixing and
procedural SFX all work locally. Verified end-to-end with a smoke video in
`~/Videos/MotionSmith/smoke-test`.
