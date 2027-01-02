# checklist-agent: Agent checklist and list swap

category: **ui** · cost: **low** · seen in: r03 r08 r09 r10 r15 r23 · impl: none planned (build inline from the notes)

Merged from per-reel ids: checklist-stagger, task-wheel, list-highlight-swap, enhance-scan, dashed-diagram, slot-list-swap.

## What it looks like (frame by frame)
1. Rows appear one by one (~0.5 s apart) with a spinner -> check, while the camera pushes slowly; or a scan bar passes over rough notes and they resolve structured (r08).

## When to use
'AI working' / 'autopilot' beat; feature list with one live card on the right (r09).

## When not to
More than 4-5 rows; a plain spinner (r03 lesson: checklist + one generative visual).

## Numbers (measured in the refs)
- 4 rows ~450-500 ms apart; push 1.00 -> 1.21 over 2.5 s (r10)
- task wheel steps 100-200 ms (r09)
- list highlight ~1.5 s per item, card swap 400-700 ms (r09)
- enhance scan ~900 ms, reveal 270 ms (r08)
- slot list 5 items in ~4.2 s (r15)

## Variations
- feature list left + live card right (r09)
- dashed box diagram (r15)

## Combines with
pixel-dot-resolve, camera-ride, pill-toggle

## Sound (see sound.md)
- `list_tick` at -12 dB, peak lands 0 ms before the event: per row
- `approve` at -10 dB, peak lands 0 ms before the event: on the last check
- `granular` at -12 dB, peak lands 0 ms before the event: under a scan (r08)

## Build notes
rows.forEach((r,i) => { const p = stagger(t, i, t0, 0.475, 0.4, 'out_settle'); ... }); check stroke drawn with setLineDash progress.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
