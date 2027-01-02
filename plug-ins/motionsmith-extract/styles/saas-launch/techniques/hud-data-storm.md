# hud-data-storm

category: **effect** · cost: **low** · seen in: r18 · impl: -

Merged from per-reel ids: hud-data-storm, alert-accent, dot-to-prompt-bar.

## What it looks like (frame by frame)
1. Dozens of tiny monospace panels (tables, timers, coordinates, crosshairs) fill a black frame in 3-4 parallax layers and drift toward camera.
2. Labels flicker/scramble in; counters tick.
3. After ~4 s a few cells light up in one alert colour (red in r18) and pulse.
4. Everything collapses to one dot, which stretches into the prompt bar of the next scene.

## When to use
Hooks for security, data, infra and developer products: shows "serious technical power" before any copy.

## When not to
Friendly consumer apps; anything over ~4 s (it turns into noise). Never with a second accent colour.

## Numbers (read from the refs' sheets and strips)
- 20-40 panels, each < 6% of frame width; 3-4 depth layers
- slow push-in ~4 s; alert colour on 3-5 cells only
- collapse to a dot ~1.5% of frame, then grows into a bar ~60% wide in ~0.6 s

## Combines with
prompt-macro-type, glitch-flicker, pixel-dot-resolve

## Sound (see sound.md)
- soft data ticks and a low hum under the push; one swell into the collapse; click when the prompt bar lands
