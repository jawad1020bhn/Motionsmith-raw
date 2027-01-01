# Install report — sandbox bootstrap proof (2027-01-01)

`./bootstrap.sh` — one command sequence, no sudo, no writes outside repo except the documented
cache `~/.framewright` (override with `MVD_HOME`). Source `~/.framewright/env.sh` before running
any MotionSmith command (`PATH`, `MVD_TOOLKIT`, `MVD_FFMPEG`, `MVD_CHROMIUM`).

## Routes chosen after sandbox proof

| Need | Route | Why |
|---|---|---|
| Chromium | `@sparticuz/chromium` npm tarball → `~/.framewright/chromium/chromium` + `al2023.tar.br` (NSS/NSPR libs) + `swiftshader.tar.br`, launched via `chrome.sh` wrapper with `LD_LIBRARY_PATH` | Playwright CDN `cdn.playwright.dev` / `azureedge` HEAD returned empty; `chromium.br` alone failed with `/tmp/chromium: error while loading shared libraries: libnspr4.so: cannot open shared object file`. After manual extraction `ldd` reports 0 missing libs and Chromium 158.0.8127.0 runs under Playwright Canvas2D. |
| FFmpeg | `@ffmpeg-installer/linux-x64` npm package → `~/.framewright/bin/ffmpeg` | `apt ffmpeg`: `Installed (none) Candidate (none)`; GitHub release asset `BtbN/FFmpeg-Builds` redirected to `release-assets.githubusercontent.com` and `curl -sL` produced size 0 / no file. npm static ffmpeg 4.0.2 has `libx264`, `aac`, `loudnorm`, `tile`, `drawtext`. |
| FFprobe | `ffprobe-static` npm package → `~/.framewright/bin/ffprobe` | Same asset-download block; npm tarball works. |
| Python deps | `~/.framewright/venv` + `opencv-python-headless` | `opencv-python` failed on import: `ImportError: libGL.so.1: cannot open shared object file`; headless build imports cleanly. |
| Arabic font | `library/assets/fonts/NotoSansArabic/NotoSansArabic[wdth,wght].ttf` + `OFL.txt` | Sparse git clone of `github.com/google/fonts` (`--filter=blob:none --sparse`) works even though `raw.githubusercontent.com` returns empty. |

## Raw doctor output — before bootstrap

```
archive: /home/user/Motionsmith-raw/motionsmith-extract
python:  3.11.2
node: /usr/local/bin/node
ffmpeg MISSING
ffprobe MISSING
yt-dlp MISSING
~/.framewright/venv: MISSING
~/.framewright/node: MISSING
~/.framewright/sfx: MISSING
~/.framewright/earshot: MISSING
~/.framewright/models: MISSING
~/.framewright/engines: MISSING
setup.json: MISSING
styles 4 . effects 46 . packs 149 . starter sounds 69

verdict: runtime incomplete - read engine/setup-checklist.md
```

## Raw doctor output — after `./bootstrap.sh`

```
archive: /home/user/Motionsmith-raw/motionsmith-extract
python:  3.11.2
node: /usr/local/bin/node
ffmpeg: /home/user/.framewright/bin/ffmpeg
ffprobe: /home/user/.framewright/bin/ffprobe
yt-dlp: /home/user/.framewright/bin/yt-dlp
~/.framewright/venv: ok
~/.framewright/node: ok
~/.framewright/sfx: ok
~/.framewright/earshot: ok
~/.framewright/models: ok
~/.framewright/engines: ok
setup.json: version 3.8.1-sandbox-1
styles 4 . effects 46 . packs 149 . starter sounds 69

verdict: runtime looks ready
```

## Engine render proof

One frame rendered from the unmodified `motionsmith-extract/engine/bundle/templates/render/`
starter (`node src/render.js --from 0.5 --to 0.54 --fps 25 --scale 0.5 --jpg`), converted losslessly
to PNG: `knowledge/bootstrap-test-frame.png`
`sha256: c48bbc55bb264efd1ad70f3bbc68e19872381011c110c1b9fa44f2266eba64b1`

Engine log line: `Frames drawn by: software (CPU) (no usable GPU found)` — SwiftShader reports
ANGLE Vulkan software renderer; `gpu.js` correctly falls back to CPU `libx264`. Hardware used for
all renders: software CPU (SwiftShader + libx264).
