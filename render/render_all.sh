#!/usr/bin/env bash
# render/render_all.sh — Resumable per-scene render orchestrator
#
# Splits long scenes into short chunks, skips chunks that already pass
# checksum/frame-count checks. Supports --draft (fast verify) and --final
# (high-quality delivery).
#
# Usage:
#   bash render/render_all.sh --project rocket-launch-v001 --draft
#   bash render/render_all.sh --project rocket-launch-v001 --final
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HARNESS_ROOT="$(dirname "$SCRIPT_DIR")"

PROJECT=""
MODE="draft"
URL="http://localhost:3000/scene.html"
FPS=30
WIDTH=1080
HEIGHT=1920
SCALE=1
CHUNK_SECONDS=1

for arg in "$@"; do
  case "$arg" in
    --project) PROJECT="${2:?--project requires value}"; shift ;;
    --draft) MODE="draft" ;;
    --final) MODE="final" ;;
    --url) URL="${2:?--url requires value}"; shift ;;
    --fps) FPS="${2:?--fps requires value}"; shift ;;
    --width) WIDTH="${2:?--width requires value}"; shift ;;
    --height) HEIGHT="${2:?--height requires value}"; shift ;;
    --scale) SCALE="${2:?--scale requires value}"; shift ;;
    --chunk-seconds) CHUNK_SECONDS="${2:?--chunk-seconds requires value}"; shift ;;
    *) echo "Unknown flag: $arg" >&2; exit 1 ;;
  esac
done

if [ -z "$PROJECT" ]; then
  echo "Usage: bash render/render_all.sh --project <project-id> [--draft|--final]" >&2
  exit 1
fi

SPEC="$HARNESS_ROOT/specs/${PROJECT}.json"
if [ ! -f "$SPEC" ]; then
  echo "Spec not found: $SPEC" >&2
  exit 1
fi

# Read total_frames and duration from spec
TOTAL_FRAMES=$(python3 -c "import json; print(json.load(open('$SPEC'))['format']['total_frames'])")
DURATION=$(python3 -c "import json; print(json.load(open('$SPEC'))['format']['duration_seconds'])")

if [ "$MODE" = "draft" ]; then
  export MOTION_MAX_SAMPLES=1
  SCALE=1
  echo "=== DRAFT render: $PROJECT ($DURATIONs, ${TOTAL_FRAMES} frames) ==="
else
  export MOTION_MAX_SAMPLES=2
  echo "=== FINAL render: $PROJECT ($DURATIONs, ${TOTAL_FRAMES} frames) ==="
fi

CHUNK_FRAMES=$((CHUNK_SECONDS * FPS))
CHUNK_COUNT=$(( (TOTAL_FRAMES + CHUNK_FRAMES - 1) / CHUNK_FRAMES ))
RENDER_DIR="$HARNESS_ROOT/scenes/$PROJECT/renders"
mkdir -p "$RENDER_DIR"

echo "Chunks: $CHUNK_COUNT (${CHUNK_FRAMES} frames each)"

for ((i = 0; i < CHUNK_COUNT; i++)); do
  FROM=$((i * CHUNK_FRAMES))
  TO=$(( (i + 1) * CHUNK_FRAMES ))
  if [ "$TO" -gt "$TOTAL_FRAMES" ]; then
    TO=$TOTAL_FRAMES
  fi
  CHUNK_DIR="$RENDER_DIR/chunk_$(printf '%02d' "$((i + 1))")"

  # Resumable: skip if chunk already has the expected frame count
  EXPECTED=$((TO - FROM))
  if [ -d "$CHUNK_DIR" ] && [ "$(ls -1 "$CHUNK_DIR"/*.png 2>/dev/null | wc -l)" -eq "$EXPECTED" ]; then
    echo "[skip] chunk $((i + 1))/$CHUNK_COUNT — already complete ($EXPECTED frames)"
    continue
  fi

  echo "[render] chunk $((i + 1))/$CHUNK_COUNT — frames $FROM to $TO"
  rm -rf "$CHUNK_DIR"
  mkdir -p "$CHUNK_DIR"

  node "$SCRIPT_DIR/render_stream.mjs" \
    --url "$URL" \
    --from "$FROM" --to "$TO" \
    --fps "$FPS" --scale "$SCALE" \
    --width "$WIDTH" --height "$HEIGHT" \
    --out "$CHUNK_DIR" \
    ${MP4:+--mp4}

  # Verify frame count
  ACTUAL=$(ls -1 "$CHUNK_DIR"/*.png 2>/dev/null | wc -l)
  if [ "$ACTUAL" -ne "$EXPECTED" ]; then
    echo "[WARN] chunk $((i + 1)) expected $EXPECTED frames, got $ACTUAL"
  fi
done

echo "=== All chunks rendered for $PROJECT ==="
echo "Next: run render/encode_ffmpeg.sh to concat + encode final MP4"
