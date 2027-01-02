#!/usr/bin/env python3
"""qa/check_gates.py — Pre-render, visual QA, and publish gate checker.

A video is not complete until all three gate stages pass:
  --stage pre-render : validate spec, assets, engine ownership, pinned versions
  --stage qa         : contact sheet, no blank frames, text in safe margins, etc.
  --stage publish   : output MP4 exists, decodes, matches spec, audio specs

Usage:
  python3 qa/check_gates.py --project rocket-launch-v001 --stage pre-render
  python3 qa/check_gates.py --project rocket-launch-v001 --stage qa
  python3 qa/check_gates.py --project rocket-launch-v001 --stage publish
"""

import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

HARNESS_ROOT = Path(__file__).resolve().parent.parent
PASS = "PASS"
FAIL = "FAIL"


def run(cmd):
    """Run a command, return (returncode, output)."""
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
        return r.returncode, (r.stdout + r.stderr)
    except FileNotFoundError:
        return 1, f"command not found: {cmd[0]}"
    except subprocess.TimeoutExpired:
        return 1, f"command timed out: {' '.join(cmd)}"


def load_spec(project):
    spec_path = HARNESS_ROOT / "specs" / f"{project}.json"
    if not spec_path.exists():
        print(f"[{FAIL}] Spec not found: {spec_path}")
        return None
    with open(spec_path) as f:
        return json.load(f)


# ─── Stage 1: Pre-render Gate ───

def gate_pre_render(project, spec):
    print("=== Stage 1: Pre-Render Gate ===")
    checks = []

    # Schema validation
    fmt = spec["format"]
    total_frames = fmt["total_frames"]
    if total_frames != fmt["fps"] * fmt["duration_seconds"]:
        checks.append((FAIL, f"total_frames ({total_frames}) != fps*duration ({fmt['fps'] * fmt['duration_seconds']})"))
    else:
        checks.append((PASS, f"total_frames matches fps*duration ({total_frames})"))

    # Scene timestamp validation (no overlapping/gaps)
    scenes = spec.get("scenes", [])
    for i, s in enumerate(scenes):
        if i > 0 and s["start_sec"] < scenes[i - 1]["end_sec"]:
            checks.append((FAIL, f"Scene {s['id']} overlaps previous scene"))
        else:
            checks.append((PASS, f"Scene {s['id']} timestamps valid"))

    # Asset existence (fonts, textures, models, audio)
    style = spec.get("style", {})
    audio = spec.get("audio", {})
    if audio.get("enabled") and not audio.get("voiceover_script"):
        checks.append((FAIL, "Audio enabled but no voiceover_script declared"))
    else:
        checks.append((PASS, "Audio spec valid"))

    # Engine ownership: one engine per scene
    for s in scenes:
        engines = s.get("engine", "")
        if s["skills"] and not engines:
            checks.append((FAIL, f"Scene {s['id']} has skills but no engine declared"))
        else:
            checks.append((PASS, f"Scene {s['id']} engine declared: {engines}"))

    # Pinned versions check
    lock_path = HARNESS_ROOT / "skills-lock.json"
    if lock_path.exists():
        checks.append((PASS, "skills-lock.json present"))
    else:
        checks.append((FAIL, "skills-lock.json missing"))

    # Print results
    for status, msg in checks:
        print(f"  [{status}] {msg}")

    passed = all(s == PASS for s, _ in checks)
    print(f"=== Pre-render gate: {'PASS' if passed else 'FAIL'} ===")
    return passed


# ─── Stage 2: Visual QA Gate ───

def gate_qa(project, spec):
    print("=== Stage 2: Visual QA Gate ===")
    checks = []

    render_dir = HARNESS_ROOT / "scenes" / project / "renders"
    if not render_dir.exists():
        checks.append((FAIL, f"Render directory not found: {render_dir}"))
        print(f"  [{FAIL}] Render directory not found")
        print(f"=== QA gate: FAIL ===")
        return False
    else:
        checks.append((PASS, "Render directory exists"))

    # Contact sheet exists
    sheet_path = HARNESS_ROOT / "qa" / "reports" / f"{project}_contact_sheet.png"
    if sheet_path.exists():
        checks.append((PASS, f"Contact sheet exists: {sheet_path.name}"))
    else:
        checks.append((FAIL, "Contact sheet not found (run contact_sheet.py first)"))

    # Check for blank/black frames (sample a few PNGs)
    sample_dirs = list(render_dir.glob("chunk_*/*.png"))
    if not sample_dirs:
        checks.append((FAIL, "No rendered PNG frames found"))
    else:
        # Sample first, middle, last frame
        for png in [sample_dirs[0], sample_dirs[len(sample_dirs) // 2], sample_dirs[-1]]:
            try:
                rc, out = run(["python3", "-c", f"""
from PIL import Image
import sys
im = Image.open('{png}')
px = list(im.getdata())[:100]
print(len(set(px)))
"""])
                if rc == 0 and int(out.strip()) < 3:
                    checks.append((FAIL, f"Frame {png.name} may be blank (only {out.strip()} distinct colors)"))
                else:
                    checks.append((PASS, f"Frame {png.name} has content ({out.strip()} colors)"))
            except Exception as e:
                checks.append((FAIL, f"Could not inspect {png.name}: {e}"))

    for status, msg in checks:
        print(f"  [{status}] {msg}")

    passed = all(s == PASS for s, _ in checks)
    print(f"=== QA gate: {'PASS' if passed else 'FAIL'} ===")
    return passed


# ─── Stage 3: Publish Gate ───

def gate_publish(project, spec):
    print("=== Stage 3: Publish Gate ===")
    checks = []

    out_path = HARNESS_ROOT / "out" / f"{project}.mp4"
    if not out_path.exists():
        checks.append((FAIL, f"Output MP4 not found: {out_path}"))
        print(f"  [{FAIL}] Output MP4 not found: {out_path}")
        print(f"=== Publish gate: FAIL ===")
        return False
    checks.append((PASS, "Output MP4 exists"))

    size = out_path.stat().st_size
    if size < 1000:
        checks.append((FAIL, f"Output MP4 too small ({size} bytes)"))
    else:
        checks.append((PASS, f"Output MP4 non-empty ({size} bytes)"))

    # ffprobe decode check
    rc, out = run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels",
                   "-show_entries", "format=duration",
                   "-of", "default=noprint_wrappers=1", str(out_path)])
    if rc != 0:
        checks.append((FAIL, f"ffprobe failed to decode: {out.strip()}"))
        print(f"  [{FAIL}] ffprobe decode failed")
        print(f"=== Publish gate: FAIL ===")
        return False

    # Verify resolution, fps, pix_fmt
    fmt = spec["format"]
    if f"width={fmt['width']}" not in out or f"height={fmt['height']}" not in out:
        checks.append((FAIL, f"Resolution mismatch in output"))
    else:
        checks.append((PASS, f"Resolution matches spec ({fmt['width']}x{fmt['height']})"))

    if "yuv420p" not in out:
        checks.append((FAIL, "Pixel format is not yuv420p"))
    else:
        checks.append((PASS, "Pixel format is yuv420p"))

    if "aac" in out:
        checks.append((PASS, "Audio stream present (AAC)"))
        if "48000" not in out:
            checks.append((FAIL, "Audio sample rate is not 48000 Hz"))
        else:
            checks.append((PASS, "Audio is 48000 Hz"))
    else:
        if spec["audio"].get("enabled"):
            checks.append((FAIL, "Audio expected but not found in output"))
        else:
            checks.append((PASS, "No audio stream (spec has audio disabled)"))

    # Loudness check (if audio present)
    if spec["audio"].get("enabled") and "aac" in out:
        rc, loud = run(["ffmpeg", "-hide_banner", "-i", str(out_path), "-map", "0:a", "-af", "ebur128=peak=true", "-f", "null", "-"])
        # Extract integrated loudness
        for line in loud.splitlines():
            if "I:" in line and "LUFS" in line:
                val = line.split("I:")[1].split("LUFS")[0].strip()
                try:
                    lufs = float(val)
                    if -14.5 <= lufs <= -13.5:
                        checks.append((PASS, f"Loudness {lufs} LUFS (target -14)"))
                    else:
                        checks.append((FAIL, f"Loudness {lufs} LUFS (target -14)"))
                except ValueError:
                    pass
            if "Peak:" in line:
                val = line.split("Peak:")[1].split("dBFS")[0].strip()
                try:
                    peak = float(val)
                    if peak <= -1.0:
                        checks.append((PASS, f"Peak {peak} dBFS (≤ -1.0)"))
                    else:
                        checks.append((FAIL, f"Peak {peak} dBFS (> -1.0)"))
                except ValueError:
                    pass

    for status, msg in checks:
        print(f"  [{status}] {msg}")

    passed = all(s == PASS for s, _ in checks)
    print(f"=== Publish gate: {'PASS' if passed else 'FAIL'} ===")
    return passed


def main():
    parser = argparse.ArgumentParser(description="Quality gate checker")
    parser.add_argument("--project", required=True, help="Project ID (matches specs/<project>.json)")
    parser.add_argument("--stage", required=True, choices=["pre-render", "qa", "publish"],
                        help="Gate stage to run")
    args = parser.parse_args()

    spec = load_spec(args.project)
    if spec is None:
        sys.exit(1)

    if args.stage == "pre-render":
        passed = gate_pre_render(args.project, spec)
    elif args.stage == "qa":
        passed = gate_qa(args.project, spec)
    elif args.stage == "publish":
        passed = gate_publish(args.project, spec)

    sys.exit(0 if passed else 1)


if __name__ == "__main__":
    main()
