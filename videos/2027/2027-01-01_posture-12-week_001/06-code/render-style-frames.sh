#!/usr/bin/env bash
# Renders the 4 style-comparison PNGs (scene 1 + scene 8, vox + kinetic-edit).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
OUT="$(dirname "$ROOT")/04-design/style-frames"
source ~/.framewright/env.sh
cd "$ROOT"

render() {
  local style="$1" scene="$2" time="$3" tag="$4"
  printf "export const STYLE_ID = '%s';\n" "$style" > src/style-choice.js
  local cache="cache/style-$style-$scene"
  rm -rf "$cache"
  node src/render.js --from "$time" --to "$(python3 -c "print($time+0.04)")" \
    --fps 25 --scale 1 --jpg --out "$cache" >/dev/null
  ffmpeg -y -hide_banner -loglevel error -i "$cache/00000.jpg" \
    -frames:v 1 "$OUT/posture-12-week_style-${style}_${scene}_v001.png"
}

render vox      s01 1.40 hook
render vox      s08 25.40 montage
render kinetic-edit s01 1.40 hook
render kinetic-edit s08 25.40 montage
printf "export const STYLE_ID = 'vox';\n" > src/style-choice.js
echo "Style frames written to $OUT"
