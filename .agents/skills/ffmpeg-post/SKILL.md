# SKILL: FFmpeg Post

## Scope

Encoding, compression, audio muxing, chunk concatenation, and loudness normalization.
Use for **all** final MP4/WebM encoding and post-processing. Requires **FFmpeg 7+**
(Ubuntu 24.04 ships 6.1 — install a static 7+ build).

## Ownership

Primary owner for **encoding, compression, audio muxing, and chunk concat**.
**Never compress inside browser capture** — encode once at the end. Never ask
composition skills (Remotion, HyperFrames, Three.js, Manim) to handle codec tuning,
audio loudness normalization, or web compression.

## Rules (must)

- **Resolution**: match the spec (e.g., 1080×1920 vertical or 1920×1080 landscape).
- **Frame rate**: constant 24, 30, or 60 fps.
- **Video codec**: H.264 (`libx264`), pixel format `yuv420p` for maximum mobile/social compatibility.
- **Audio codec**: 48 kHz stereo AAC (when audio is present).
- **Web optimization**: `-movflags +faststart`.
- **Audio loudness**: normalize to **-14 LUFS** integrated, true peak ≤ **-1.0 dBFS**.
  Use linear gain + limiter; do not use dynamic loudnorm on sparse SFX mixes.

## Bans (never)

- **No encoding inside browser capture** — capture raw frames, encode once at the end.
- **No codec tuning by composition skills** — route everything to FFmpeg.
- **No `linear` pixel format** — always `yuv420p` for H.264 delivery.
- **No `-shortest` when muxing** if the audio is longer than video — trim explicitly
  with `-t` to match the video duration.

## Minimal working pattern

```bash
# Final encode: H.264 + AAC, faststart
ffmpeg -i silent_master.mp4 -i sfx.m4a \
  -map 0:v:0 -map 1:a:0 \
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -ar 48000 -ac 2 \
  -movflags +faststart \
  -t <video_duration> \
  final.mp4
```

## Loudness normalization (linear gain approach)

```bash
# Measure first
ffmpeg -i mix.wav -af ebur128=peak=true -f null -

# Apply linear gain to hit -14 LUFS, then limiter for peak safety
ffmpeg -i mix.wav -af "volume=<gain>dB,alimiter=limit=0.668:level=false:attack=0.1:release=20" \
  -c:a aac -b:a 192k final_audio.m4a
```

## Quality gates

- Output decodes cleanly with `ffprobe`.
- Exact resolution, constant frame rate, exact frame count match spec.
- Pixel format is `yuv420p`, `-movflags +faststart` set.
- Audio is 48 kHz stereo AAC, no clipping, loudness -14 LUFS, peak ≤ -1.0 dBFS.
