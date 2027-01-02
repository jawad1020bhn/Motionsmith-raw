#!/usr/bin/env python3
"""qa/contact_sheet.py — Builds keyframe contact sheets for LLM inspection.

Stitch 4–8 captured stills into a single contact sheet PNG for visual QA.
Reads the QA checkpoint timestamps from the scene spec.

Usage:
  python3 qa/contact_sheet.py --project rocket-launch-v001
  python3 qa/contact_sheet.py --project rocket-launch-v001 --cols 3 --out qa/reports/custom.png
"""

import argparse
import json
from pathlib import Path

from PIL import Image

HARNESS_ROOT = Path(__file__).resolve().parent.parent


def load_spec(project):
    spec_path = HARNESS_ROOT / "specs" / f"{project}.json"
    with open(spec_path) as f:
        return json.load(f)


def build_contact_sheet(project, cols, out_path):
    spec = load_spec(project)
    fmt = spec["format"]
    width = fmt["width"]
    height = fmt["height"]

    # Collect all QA checkpoints across scenes
    checkpoints = []
    for scene in spec.get("scenes", []):
        for t in scene.get("qa_checkpoints_sec", []):
            checkpoints.append(t)

    if not checkpoints:
        print(f"No QA checkpoints found for {project}")
        return False

    # Sort and limit to 8
    checkpoints = sorted(checkpoints)[:8]

    # Find still files
    stills_dir = HARNESS_ROOT / "qa" / "reports" / "stills"
    rows = (len(checkpoints) + cols - 1) // cols

    # Scale each still to fit the sheet
    thumb_w = 360
    thumb_h = int(height * thumb_w / width)
    pad = 10
    label_h = 30

    sheet_w = cols * thumb_w + (cols + 1) * pad
    sheet_h = rows * (thumb_h + label_h) + (rows + 1) * pad

    sheet = Image.new("RGB", (sheet_w, sheet_h), (20, 20, 20))

    from PIL import ImageDraw, ImageFont
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype("DejaVuSans.ttf", 18)
    except Exception:
        font = ImageFont.load_default()

    for i, t in enumerate(checkpoints):
        col = i % cols
        row = i // cols
        # Find the still file for this checkpoint
        still = stills_dir / f"checkpoint_{t:.2f}s_frame{int(t * fmt['fps'])}.png"
        if not still.exists():
            # Try alternate naming
            still = stills_dir / f"checkpoint_{t:.2f}s.png"

        x = pad + col * (thumb_w + pad)
        y = pad + row * (thumb_h + label_h + pad)

        if still.exists():
            img = Image.open(still)
            img.thumbnail((thumb_w, thumb_h))
            sheet.paste(img, (x, y))
        else:
            draw.rectangle([x, y, x + thumb_w, y + thumb_h], outline=(80, 80, 80), fill=(40, 40, 40))

        draw.text((x, y + thumb_h + 2), f"t={t:.2f}s", fill=(200, 200, 200), font=font)

    out_path = Path(out_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, "PNG")
    print(f"[contact sheet] {out_path} ({len(checkpoints)} stills, {cols} cols)")
    return True


def main():
    parser = argparse.ArgumentParser(description="Build contact sheet from QA stills")
    parser.add_argument("--project", required=True, help="Project ID")
    parser.add_argument("--cols", type=int, default=3, help="Number of columns")
    parser.add_argument("--out", default=None, help="Output PNG path")
    args = parser.parse_args()

    out = args.out or str(HARNESS_ROOT / "qa" / "reports" / f"{args.project}_contact_sheet.png")
    ok = build_contact_sheet(args.project, args.cols, out)
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    import sys
    main()
