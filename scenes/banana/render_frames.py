#!/usr/bin/env python3
"""
scenes/banana/render_frames.py

Generates all frames for the banana video, replicating the reference video's
structure and visual style:
  - 24s, 1280x720, 30fps (720 frames)
  - Bright cream hook → dark red dramatic → bright content → dark red dramatic → bright CTA
  - Palette: cream #FAFAF5, dark #0D1306, red #871311 / #660109, yellow #FFD23F
  - SFX-only audio track generated alongside

Renders PNG frames to scenes/banana/renders/, then encode with FFmpeg.
"""

import os
import math
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

# ─── Constants ────────────────────────────────────────────────
WIDTH, HEIGHT = 1280, 720
FPS = 30
DURATION = 24.0
TOTAL_FRAMES = 720

RENDER_DIR = Path(__file__).parent / "renders"
RENDER_DIR.mkdir(parents=True, exist_ok=True)

ASSET_DIR = Path(__file__).parent / "assets"
BANANA_IMG = ASSET_DIR / "banana-hero.png"

# Fonts
FONT_BLACK = "/home/user/Motionsmith-raw/plug-ins/motionsmith-extract/assets/packs/font-archivo-black/v2/Archivo Black/ArchivoBlack-Regular.ttf"
FONT_ANTON = "/home/user/Motionsmith-raw/plug-ins/motionsmith-extract/assets/packs/font-anton/v2/Anton/Anton-Regular.ttf"

# Palette (from reference analysis)
CREAM = (250, 250, 245)
CREAM_DARK = (241, 241, 232)
DARK = (13, 19, 6)
DARK_RED = (66, 1, 9)
RED = (135, 19, 17)
RED_BRIGHT = (165, 30, 28)
YELLOW = (255, 210, 63)
YELLOW_DEEP = (229, 168, 20)
WHITE = (255, 255, 255)
INK = (20, 20, 20)

# ─── Helpers ───────────────────────────────────────────────────

def ease_out(t):
    """Ease-out cubic: fast start, slow finish."""
    return 1 - (1 - t) ** 3

def ease_in_out(t):
    if t < 0.5:
        return 2 * t * t
    return 1 - (-2 * t + 2) ** 2 / 2

def lerp(a, b, t):
    return a + (b - a) * t

def lerp_color(c1, c2, t):
    return tuple(int(lerp(c1[i], c2[i], t)) for i in range(3))

def get_font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()

def draw_centered_text(draw, text, font, y, color, w=WIDTH):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    x = (w - tw) / 2
    draw.text((x, y), text, fill=color, font=font)

def draw_rounded_rect(draw, x, y, w, h, r, color):
    draw.rounded_rectangle([x, y, x + w, y + h], radius=r, fill=color)

def create_base(bg_color):
    """Create a blank canvas with the given background color."""
    return Image.new("RGB", (WIDTH, HEIGHT), bg_color)

def paste_banana(img, target_w, target_h, center_x, center_y, opacity=1.0, rotation=0):
    """Paste the banana image scaled and positioned."""
    if not BANANA_IMG.exists():
        return
    banana = Image.open(BANANA_IMG).convert("RGBA")
    # Scale to target
    ratio = target_w / banana.width
    new_w = target_w
    new_h = int(banana.height * ratio)
    if new_h > target_h:
        ratio = target_h / banana.height
        new_w = int(banana.width * ratio)
        new_h = target_h
    banana = banana.resize((new_w, new_h), Image.LANCZOS)
    if rotation:
        banana = banana.rotate(rotation, expand=True, resample=Image.BICUBIC)
    if opacity < 1.0:
        alpha = banana.split()[3]
        alpha = alpha.point(lambda p: int(p * opacity))
        banana.putalpha(alpha)
    x = int(center_x - new_w // 2)
    y = int(center_y - new_h // 2)
    img.paste(banana, (x, y), banana)

def add_grain(img, amount=3):
    """Add subtle film grain for texture."""
    import random
    random.seed(42)
    pixels = img.load()
    for _ in range(amount * 100):
        x = random.randint(0, WIDTH - 1)
        y = random.randint(0, HEIGHT - 1)
        r, g, b = pixels[x, y]
        v = random.randint(-amount, amount)
        pixels[x, y] = (max(0, min(255, r + v)), max(0, min(255, g + v)), max(0, min(255, b + v)))

def draw_progress_bar(draw, progress, color, bar_color):
    """Draw a thin progress bar at the bottom."""
    margin = 60
    bar_w = WIDTH - 2 * margin
    bar_h = 4
    y = HEIGHT - 30
    # Background
    draw.rectangle([margin, y, margin + bar_w, y + bar_h], fill=(60, 60, 60))
    # Fill
    fill_w = int(bar_w * progress)
    draw.rectangle([margin, y, margin + fill_w, y + bar_h], fill=color)


# ─── Scene definitions ────────────────────────────────────────
# Each scene: (start_frame, end_frame, draw_function)
# Scenes follow the reference structure:
#   0-2s   : Bright cream hook
#   3-7s   : Dark red dramatic
#   8-15s  : Bright content
#   16-19s : Dark red dramatic
#   20-23s : Bright CTA

def scene_hook(frame, local_t):
    """0-2s: Bright cream hook — title reveal with banana."""
    img = create_base(CREAM)
    draw = ImageDraw.Draw(img)

    # Title fade-in
    title_opacity = ease_out(min(1.0, local_t / 0.8))
    font_title = get_font(FONT_ANTON, 120)
    title_color = (20, 20, 20)
    alpha = title_opacity
    draw_centered_text(draw, "BANANA", font_title, 200, title_color)

    # Subtitle
    sub_opacity = ease_out(max(0, (local_t - 0.5) / 0.5))
    font_sub = get_font(FONT_BLACK, 32)
    if sub_opacity > 0:
        sub_color = lerp_color((250, 250, 245), INK, sub_opacity)
        draw_centered_text(draw, "THE WORLD'S FAVORITE FRUIT", font_sub, 340, sub_color)

    # Banana slides in from bottom
    banana_offset = lerp(200, 0, ease_out(min(1.0, local_t / 1.0)))
    paste_banana(img, 500, 320, WIDTH // 2, 480 + banana_offset, opacity=ease_out(min(1.0, local_t / 0.8)))

    add_grain(img, 2)
    draw_progress_bar(draw, frame / TOTAL_FRAMES, RED, (80, 80, 80))
    return img


def scene_dark_intro(frame, local_t):
    """3-7s: Dark red dramatic — banana fact highlight."""
    img = create_base(DARK)
    draw = ImageDraw.Draw(img)

    # Large number/text reveal
    text_opacity = ease_out(min(1.0, local_t / 0.6))
    font_big = get_font(FONT_ANTON, 90)
    color = lerp_color(DARK, YELLOW, text_opacity)
    draw_centered_text(draw, "100+", font_big, 220, color)

    font_label = get_font(FONT_BLACK, 36)
    label_opacity = ease_out(max(0, (local_t - 0.3) / 0.5))
    label_color = lerp_color(DARK, CREAM, label_opacity)
    draw_centered_text(draw, "COUNTRIES CULTIVATE BANANAS", font_label, 340, label_color)

    # Banana on the side, rotating slightly
    angle = math.sin(local_t * 0.5) * 5
    paste_banana(img, 380, 280, 900, 360, opacity=0.9, rotation=angle)

    # Glow effect — radial dark red vignette
    overlay = Image.new("RGB", (WIDTH, HEIGHT), DARK_RED)
    img = Image.blend(img, overlay, 0.15 * text_opacity)
    img = Image.blend(img, create_base(DARK), 0.3)
    draw = ImageDraw.Draw(img)

    add_grain(img, 4)
    draw_progress_bar(draw, frame / TOTAL_FRAMES, YELLOW, (60, 30, 30))
    return img


def scene_bright_content(frame, local_t):
    """8-15s: Bright content — benefits/features."""
    img = create_base(CREAM)
    draw = ImageDraw.Draw(img)

    # Section title
    title_opacity = ease_out(min(1.0, local_t / 0.5))
    font_title = get_font(FONT_BLACK, 48)
    title_color = lerp_color(CREAM, INK, title_opacity)
    draw_centered_text(draw, "WHY BANANAS?", font_title, 80, title_color)

    # Three feature cards stagger in
    features = [
        ("POTASSIUM", "Fuel for your\nmuscles and nerves", 0.0),
        ("ENERGY", "Quick natural\nfuel for your day", 0.2),
        ("FIBER", "Gentle support\nfor digestion", 0.4),
    ]
    card_y = 200
    card_w = 300
    card_h = 320
    gap = 40
    total_w = 3 * card_w + 2 * gap
    start_x = (WIDTH - total_w) // 2

    for i, (title, desc, delay) in enumerate(features):
        card_t = ease_out(max(0, (local_t - delay) / 0.5))
        if card_t <= 0:
            continue
        x = start_x + i * (card_w + gap)
        y = card_y + lerp(100, 0, card_t)
        # Card background
        draw_rounded_rect(draw, x, y, card_w, card_h, 20, WHITE)
        # Top accent bar
        accent_colors = [RED, YELLOW_DEEP, (52, 139, 74)]
        draw.rounded_rectangle([x, y, x + card_w, y + 8], radius=4, fill=accent_colors[i])
        # Title
        font_card = get_font(FONT_BLACK, 34)
        draw.text((x + 20, y + 30), title, fill=INK, font=font_card)
        # Description
        font_desc = get_font(FONT_ANTON, 28)
        lines = desc.split("\n")
        for j, line in enumerate(lines):
            draw.text((x + 20, y + 100 + j * 40), line, fill=(60, 60, 60), font=font_desc)

    add_grain(img, 2)
    draw_progress_bar(draw, frame / TOTAL_FRAMES, RED, (80, 80, 80))
    return img


def scene_dark_dramatic(frame, local_t):
    """16-19s: Dark red dramatic — key message."""
    img = create_base(DARK_RED)
    draw = ImageDraw.Draw(img)

    # Big message
    msg_opacity = ease_out(min(1.0, local_t / 0.5))
    font_big = get_font(FONT_ANTON, 100)
    color = lerp_color(DARK_RED, YELLOW, msg_opacity)
    draw_centered_text(draw, "NATURE'S\nSNACK", font_big, 220, color)

    font_sub = get_font(FONT_BLACK, 36)
    sub_opacity = ease_out(max(0, (local_t - 0.3) / 0.5))
    sub_color = lerp_color(DARK_RED, CREAM, sub_opacity)
    draw_centered_text(draw, "NO COOKING. NO FUSS.", font_sub, 420, sub_color)

    # Banana in corner with glow
    glow_t = math.sin(local_t * 0.8) * 0.1 + 0.9
    paste_banana(img, 300, 220, 1050, 200, opacity=glow_t, rotation=-10)

    add_grain(img, 4)
    draw_progress_bar(draw, frame / TOTAL_FRAMES, YELLOW, (60, 30, 30))
    return img


def scene_cta(frame, local_t):
    """20-23s: Bright CTA — call to action."""
    img = create_base(CREAM)
    draw = ImageDraw.Draw(img)

    # CTA title
    title_opacity = ease_out(min(1.0, local_t / 0.6))
    font_title = get_font(FONT_ANTON, 100)
    title_color = lerp_color(CREAM, INK, title_opacity)
    draw_centered_text(draw, "GRAB ONE", font_title, 180, title_color)

    # Banana
    banana_offset = lerp(-50, 0, ease_out(min(1.0, local_t / 0.8)))
    paste_banana(img, 450, 280, WIDTH // 2, 450 + banana_offset, opacity=title_opacity)

    # CTA button
    button_opacity = ease_out(max(0, (local_t - 0.5) / 0.4))
    if button_opacity > 0:
        bw, bh = 280, 70
        bx = (WIDTH - bw) // 2
        by = 580
        # Shadow
        draw.rounded_rectangle([bx + 4, by + 4, bx + bw + 4, by + bh + 4], radius=35, fill=(180, 180, 175))
        # Button
        btn_color = lerp_color(RED, (200, 30, 25), button_opacity)
        draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=35, fill=btn_color)
        font_btn = get_font(FONT_BLACK, 32)
        btn_text_color = lerp_color(CREAM, WHITE, button_opacity)
        draw_centered_text(draw, "TRY IT TODAY", font_btn, by + 18, btn_text_color)

    add_grain(img, 2)
    draw_progress_bar(draw, frame / TOTAL_FRAMES, RED, (80, 80, 80))
    return img


# ─── Scene timeline ────────────────────────────────────────────
# (start_sec, end_sec, draw_function)
SCENES = [
    (0.0, 2.0, scene_hook),
    (3.0, 7.0, scene_dark_intro),
    (8.0, 15.0, scene_bright_content),
    (16.0, 19.0, scene_dark_dramatic),
    (20.0, 23.5, scene_cta),
]


def get_scene(frame):
    """Return (draw_func, local_t) for the given frame."""
    t = frame / FPS
    for start, end, func in SCENES:
        if start <= t < end:
            return func, t - start
    # After all scenes — hold last CTA
    return scene_cta, t - SCENES[-1][0]


# ─── Main render ───────────────────────────────────────────────
def main():
    print(f"Rendering {TOTAL_FRAMES} frames at {FPS}fps ({DURATION}s)")
    for frame in range(TOTAL_FRAMES):
        func, local_t = get_scene(frame)
        img = func(frame, local_t)
        out_path = RENDER_DIR / f"{frame:05d}.png"
        img.save(out_path, "PNG", optimize=False)
        if frame % 60 == 0:
            print(f"  frame {frame}/{TOTAL_FRAMES} ({frame/FPS:.1f}s)")
    print(f"Done. {TOTAL_FRAMES} frames in {RENDER_DIR}")

if __name__ == "__main__":
    main()
