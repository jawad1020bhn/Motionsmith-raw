#!/usr/bin/env bash
#
# plug-ins/install.sh — Bootstraps pinned upstream plugins and the render runtime.
#
# Usage:
#   bash plug-ins/install.sh            # Install pinned submodules only
#   bash plug-ins/install.sh --runtime  # Also install Node toolkit + FFmpeg check
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HARNESS_ROOT="$(dirname "$SCRIPT_DIR")"
RUNTIME=0

for arg in "$@"; do
  case "$arg" in
    --runtime) RUNTIME=1 ;;
    *) echo "Unknown flag: $arg" >&2; exit 1 ;;
  esac
done

echo "=== AI Motion Graphics Harness — plugin installer ==="
echo "Harness root: $HARNESS_ROOT"

# Pinned commits (mirror skills-lock.json)
HYPERFRAMES_PIN="15fdd42"
MOTIONMAXXING_PIN="8c8ec0f"
LEMO_PIN="439b98af08b04400f8fd8a8dd19cd773c0c96532"

# --- 1. MotionSmith Extract (vendored, already present) ---
if [ -d "$SCRIPT_DIR/motionsmith-extract" ]; then
  echo "[OK] MotionSmith Extract: present at plug-ins/motionsmith-extract/"
else
  echo "[WARN] MotionSmith Extract not found at plug-ins/motionsmith-extract/"
fi

# --- 2. HyperFrames (pinned submodule) ---
if [ -d "$SCRIPT_DIR/hyperframes/.git" ]; then
  echo "[OK] HyperFrames: already cloned (fetching pin $HYPERFRAMES_PIN)"
  git -C "$SCRIPT_DIR/hyperframes" fetch --depth 1 origin "$HYPERFRAMES_PIN" 2>/dev/null || true
  git -C "$SCRIPT_DIR/hyperframes" checkout "$HYPERFRAMES_PIN" 2>/dev/null || \
    echo "[WARN] Could not checkout HyperFrames at $HYPERFRAMES_PIN"
else
  echo "[..] Cloning HyperFrames (pin $HYPERFRAMES_PIN)"
  GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/heygen-com/hyperframes.git "$SCRIPT_DIR/hyperframes" 2>&1
  git -C "$SCRIPT_DIR/hyperframes" fetch --depth 1 origin "$HYPERFRAMES_PIN" 2>/dev/null || true
  git -C "$SCRIPT_DIR/hyperframes" checkout "$HYPERFRAMES_PIN" 2>/dev/null || true
fi

# --- 3. MotionMaxxing (pinned submodule) ---
if [ -d "$SCRIPT_DIR/motionmaxxing/.git" ]; then
  echo "[OK] MotionMaxxing: already cloned"
else
  echo "[..] Cloning MotionMaxxing (pin $MOTIONMAXXING_PIN)"
  git clone https://github.com/Tejashmakwana/motionmaxxing.git "$SCRIPT_DIR/motionmaxxing" 2>&1
  git -C "$SCRIPT_DIR/motionmaxxing" fetch --depth 1 origin "$MOTIONMAXXING_PIN" 2>/dev/null || true
  git -C "$SCRIPT_DIR/motionmaxxing" checkout "$MOTIONMAXXING_PIN" 2>/dev/null || true
  if [ -f "$SCRIPT_DIR/motionmaxxing/install.sh" ]; then
    echo "[..] Running MotionMaxxing install.sh"
    bash "$SCRIPT_DIR/motionmaxxing/install.sh" 2>&1 || echo "[WARN] MotionMaxxing install.sh failed"
  fi
fi

# --- 4. Lemo-Opuscar (pinned submodule) ---
if [ -d "$SCRIPT_DIR/lemo-opuscar/.git" ]; then
  echo "[OK] Lemo-Opuscar: already cloned"
else
  echo "[..] Cloning Lemo-Opuscar (pin $LEMO_PIN)"
  git clone https://github.com/lemomo-ai/lemo-opuscar.git "$SCRIPT_DIR/lemo-opuscar" 2>&1
  git -C "$SCRIPT_DIR/lemo-opuscar" fetch --depth 1 origin "$LEMO_PIN" 2>/dev/null || true
  git -C "$SCRIPT_DIR/lemo-opuscar" checkout "$LEMO_PIN" 2>/dev/null || true
fi

# --- 5. Node toolkit (pinned manifest) ---
if [ "$RUNTIME" -eq 1 ]; then
  echo "=== Runtime install ==="

  # Node version check
  if command -v node &>/dev/null; then
    NODE_VER=$(node --version)
    echo "[OK] Node: $NODE_VER"
    if node -e "process.exit(parseInt(process.versions.node.split('.')[0]) < 20 ? 1 : 0)" 2>/dev/null; then
      echo "[WARN] Node 20+ required (found $NODE_VER)"
    else
      echo "[OK] Node 20+ satisfied"
    fi
  else
    echo "[WARN] Node not found. Install Node.js 20+."
  fi

  # FFmpeg check
  if command -v ffmpeg &>/dev/null; then
    FF_VER=$(ffmpeg -version 2>&1 | head -1)
    echo "[OK] FFmpeg: $FF_VER"
  else
    echo "[WARN] FFmpeg not found. Install a static FFmpeg 7+ build."
  fi

  # Python check
  if command -v python3 &>/dev/null; then
    PY_VER=$(python3 --version)
    echo "[OK] Python: $PY_VER"
  else
    echo "[WARN] Python 3 not found. Install Python 3.11+."
  fi

  # Install toolkit dependencies
  if [ -f "$SCRIPT_DIR/toolkit/package.json" ]; then
    echo "[..] Installing Node toolkit dependencies"
    cd "$SCRIPT_DIR/toolkit"
    npm install --no-audit --no-fund 2>&1 || echo "[WARN] npm install failed"
    cd "$HARNESS_ROOT"
  fi

  # Install Playwright browser
  if [ -d "$SCRIPT_DIR/toolkit/node_modules/playwright" ]; then
    echo "[..] Installing Playwright Chromium"
    npx playwright install chromium 2>&1 || echo "[WARN] Playwright install failed"
  fi
fi

echo "=== Install complete ==="
echo "Review skills-lock.json for pinned versions."
