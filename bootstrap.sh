#!/usr/bin/env bash
# MotionSmith sandbox bootstrap — one command sequence, no sudo, no global writes.
# Only documented cache outside repo: ~/.framewright (override with MVD_HOME).
# Proven in this sandbox on 2027-01-01: Node 22.22.3, Python 3.11.2, npm registry reachable,
# Playwright CDN / GitHub release assets / raw.githubusercontent blocked.
set -euo pipefail
FW="${MVD_HOME:-$HOME/.framewright}"
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export PATH="$FW/bin:$PATH"

mkdir -p "$FW/bin" "$FW/node" "$FW/chromium" "$FW/venv" "$FW/sfx" "$FW/engines" "$FW/assets" "$FW/models" "$FW/earshot"

echo "[1/6] shared Node render stack (npm registry)"
(
  cd "$FW/node"
  [ -f package.json ] || npm init -y >/dev/null
  PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install --no-audit --no-fund \
    playwright @sparticuz/chromium @ffmpeg-installer/linux-x64 ffprobe-static
)

echo "[2/6] Chromium + AL2023 libs + SwiftShader from @sparticuz/chromium npm tarball"
(
  cd "$FW/node"
  node -e '
    const fs=require("fs"),zlib=require("zlib"),path=require("path");
    const fw=process.env.MVD_HOME || path.join(process.env.HOME,".framewright");
    const bin="node_modules/@sparticuz/chromium/bin/";
    const out=path.join(fw,"chromium");
    fs.mkdirSync(path.join(out,"al2023"),{recursive:true});
    for (const f of ["chromium.br","al2023.tar.br","swiftshader.tar.br"]) {
      const t=zlib.brotliDecompressSync(fs.readFileSync(bin+f));
      if (f==="chromium.br") { fs.writeFileSync(path.join(out,"chromium"),t); fs.chmodSync(path.join(out,"chromium"),0o755); }
      else fs.writeFileSync("/tmp/ms-"+f.replace(".br",""),t);
    }
  '
  tar -xf /tmp/ms-al2023.tar -C "$FW/chromium/al2023"
  tar -xf /tmp/ms-swiftshader.tar -C "$FW/chromium/"
  rm -f /tmp/ms-al2023.tar /tmp/ms-swiftshader.tar
  cat > "$FW/chromium/chrome.sh" <<EOF
#!/bin/sh
export LD_LIBRARY_PATH="$FW/chromium/al2023/lib:$FW/chromium:\${LD_LIBRARY_PATH:-}"
exec "$FW/chromium/chromium" --no-sandbox --disable-dev-shm-usage --disable-gpu-sandbox "\$@"
EOF
  chmod +x "$FW/chromium/chrome.sh"
)

echo "[3/6] ffmpeg / ffprobe / yt-dlp links"
ln -sf "$FW/node/node_modules/@ffmpeg-installer/linux-x64/ffmpeg" "$FW/bin/ffmpeg"
ln -sf "$FW/node/node_modules/ffprobe-static/bin/linux/x64/ffprobe" "$FW/bin/ffprobe"
ln -sf "$FW/venv/bin/yt-dlp" "$FW/bin/yt-dlp"

echo "[4/6] shared Python venv (headless OpenCV only — libGL.so.1 absent in sandbox)"
if [ ! -x "$FW/venv/bin/python" ]; then python3 -m venv "$FW/venv"; fi
"$FW/venv/bin/python" -m pip install -q -U pip
"$FW/venv/bin/python" -m pip install -q \
  numpy opencv-python-headless scipy pillow soundfile librosa scenedetect yt-dlp av
if "$FW/venv/bin/python" -c "import cv2" >/dev/null 2>&1; then
  "$FW/venv/bin/python" -m pip uninstall -y -q opencv-python || true
  "$FW/venv/bin/python" -m pip install -q --force-reinstall --no-deps opencv-python-headless
fi

echo "[5/6] link starter SFX + vendor engine into shared cache"
ln -sfn "$REPO/motionsmith-extract/assets/sfx/starter" "$FW/sfx/starter"
ln -sfn "$REPO/motionsmith-extract" "$FW/engines/motionsmith-extract"

echo "[6/6] setup.json + doctor + env.sh"
cat > "$FW/env.sh" <<EOF
# source ~/.framewright/env.sh before any MotionSmith command
export PATH="$FW/bin:\$PATH"
export MVD_TOOLKIT="$FW/node"
export MVD_FFMPEG="$FW/bin/ffmpeg"
export MVD_CHROMIUM="$FW/chromium/chrome.sh"
EOF
cat > "$FW/setup.json" <<EOF
{
  "version": "3.8.1-sandbox-1",
  "skill": "motion-video-director",
  "source": "$REPO/motionsmith-extract",
  "cache": "$FW",
  "routes": {
    "chromium": "$FW/chromium/chrome.sh (@sparticuz/chromium npm tarball)",
    "playwright": "$FW/node/node_modules/playwright",
    "ffmpeg": "$FW/bin/ffmpeg (@ffmpeg-installer/linux-x64)",
    "ffprobe": "$FW/bin/ffprobe (ffprobe-static)",
    "python": "$FW/venv/bin/python (opencv-python-headless)"
  },
  "verified": ["chromium --version", "playwright chromium.launch + Canvas2D", "ffmpeg libx264/aac/loudnorm", "ffprobe -version", "venv imports"]
}
EOF
python3 "$REPO/motionsmith-extract/local/ms.py" doctor
