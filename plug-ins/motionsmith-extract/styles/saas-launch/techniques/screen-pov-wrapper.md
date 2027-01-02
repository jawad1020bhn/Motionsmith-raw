# screen-pov-wrapper: Filmed screen POV wrapper (optional)

category: **composition** · cost: **high** · seen in: r01 r05 r06 r17 · impl: none planned (build inline from the notes)

Merged from per-reel ids: screen-pov-hook, pov-screen-film, handheld-reveal (filmed).

## What it looks like (frame by frame)
1. The finished promo plays on a laptop filmed by phone in a dim room, with a fixed caption box; the camera pushes in until the screen fills ~55% of the frame.

## When to use
Creator/organic social versions only (TikTok/Reels). Optional hook; the clean render stays the real deliverable.

## When not to
Copying the moire, glare, dock clutter into a native render (r01, r17 lessons); hiding the product at 4% text size.

## Numbers (measured in the refs)
- POV hook 3.83 s then 9.1 s clean render (r05)
- screen ~55% of frame after push-in, caption fixed for 54 s (r17)

## Variations
- POV only for the first 2-4 s, then cut to clean (r05)

## Combines with
any; needs a room/laptop plate from prompts.md or real footage

## Sound (see sound.md)
- `ui_click` at -10 dB, peak lands 0 ms before the event: real trackpad/keyboard clicks at the start (r06, r17)

## Build notes
Composite the rendered video into a laptop plate's screen with a perspective transform (corner pin) and slight handheld noise1() drift.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
