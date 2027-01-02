#!/usr/bin/env bash
# render/encode_ffmpeg.sh — Final H.264/AAC encoding, audio mix, optimization
#
# Concatenates rendered chunks, muxes audio, and encodes the final MP4.
# Owns all encoding: never compress inside browser capture.
#
# Usage:
#   bash render/encode_ffmpeg.sh --project rocket-launch-v001
#   bash render/encode_ffmpeg.sh --project rocket-launch-v001 --audio sfx.m4a
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HARNESS_ROOT="$(dirname "$SCRIPT_DIR")"

PROJECT=""
AUDIO=""
FPS=30
WIDTH=1080
HEIGHT=1920

for arg in "$@"; do
  case "$arg" in
    --project) PROJECT="${2:?--project requires value}"; shift ;;
    --audio) AUDIO="${2:?--audio requires value}"; shift ;;
    --fps) FPS="${2:?--fps requires value}"; shift ;;
    --width) WIDTH="${2:?--width requires value}"; shift ;;
    --height) HEIGHT="${2:?--height requires value}"; shift ;;
    *) echo "Unknown flag: $arg" >&2; exit 1 ;;
  esac
done

if [ -z "$PROJECT" ]; then
  echo "Usage: bash render/encode_ffmpeg.sh --project <project-id> [--audio <file>]" >&2
  exit 1
fi

SPEC="$HARNESS_ROOT/specs/${PROJECT}.json"
RENDER_DIR="$HARNESS_ROOT/scenes/$PROJECT/renders"
OUT_DIR="$HARNESS_ROOT/out"
mkdir -p "$OUT_DIR"

# Read spec
read SPEC_FPS SPEC_W SPEC_H SPEC_DUR < <(python3 -c "
import json
s = json.load(open('$SPEC'))['format']
print(s['fps'], s['width'], s['height'], s['duration_seconds'])
")

FPS="${FPS:-$SPEC_FPS}"
WIDTH="${WIDTH:-$SPEC_W}"
HEIGHT="${HEIGHT:-$SPEC_H}"

echo "=== Encode: $PROJECT ==="
echo "Resolution: ${WIDTH}x${HEIGHT} @ ${FPS}fps"

# Build concat list from chunk directories
CONCAT_LIST="$RENDER_DIR/concat.txt"
: > "$CONCAT_LIST"
for chunk_dir in "$RENDER_DIR"/chunk_*/; do
  for png in "$chunk_dir"/*.png; do
    [ -f "$png" ] && echo "file '$(realpath "$png")'" >> "$CONCAT_LIST"
  done
done

FRAME_COUNT=$(wc -l < "$CONCAT_LIST")
echo "Total frames: $FRAME_COUNT"

SILENT_MASTER="$RENDER_DIR/${PROJECT}_master_silent.mp4"

# Encode silent video master (H.264, yuv420p)
echo "[encode] silent master"
ffmpeg -y -hide_banner -loglevel error \
  -f concat -safe 0 -i "$CONCAT_LIST" \
  -vf "scale=${WIDTH}:${HEIGHT}" \
  -r "$FPS" \
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p \
  -movflags +faststart \
  "$SILENT_MASTER"

FINAL_OUT="$OUT_DIR/${PROJECT}.mp4"

if [ -n "$AUDIO" ]; then
  echo "[mux] final with audio: $AUDIO"
  # Trim audio to match video duration, mux
  ffmpeg -y -hide_banner -loglevel error \
    -i "$SILENT_MASTER" \
    -i "$AUDIO" \
    -map 0:v:0 -map 1:a:0 \
    -c:v copy \
    -c:a aac -b:a 192k -ar 48000 -ac 2 \
    -t "${SPEC_DUR}" \
    -movflags +faststart \
    "$FINAL_OUT"
  echo "[loudness check]"
  ffmpeg -hide_banner -i "$FINAL_OUT" -map 0:a -af "ebur128=peak=true" -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
else
  cp "$SILENT_MASTER" "$FINAL_OUT"
fi

echo "=== Done ==="
echo "Final: $FINAL_OUT"
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels -show_entries format=duration,size -of default=noprint_wrappers=1 "$FINAL_OUT"
