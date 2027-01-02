# SKILL: Blue Grid

## Scope

A clean, structured visual style built on a **blue monochrome palette** with a
disciplined grid system. Use for data-driven, analytical, or educational motion
graphics where clarity and precision are the priority.

## Style rules

- **Palette**: deep navy `#0B1A2B` background, mid-blue `#1E3A5F` panels, light blue
  `#4A90D9` accents, off-white `#E8EEF5` text. Single-hue (blue) with neutral text.
- **Grid**: strict 6-column grid (vertical) or 12-column grid (horizontal). All
  elements align to grid cells. 8% safe margin inset.
- **Typography**: clean sans-serif (Inter / system-ui). Display weight 800/900,
  body weight 500/600. Minimum 42px for display text at 1080-wide.
- **Motion**: structured, precise transitions. `power2.out` / `power3.out` entries,
  staggered grid reveals (0.03s). No playful overshoot — analytical tone.
- **Motion budget**: micro-interactions 100–150 ms, main transitions 200–300 ms.

## Bans (never)

- **No warm colors** — blue monochrome only.
- **No off-grid layouts** — all elements snap to the grid.
- **No playful easing** (`back.out`, bounce) — this style is analytical.
- **No linear easing** for UI motion.

## When to use

Data reveals, SaaS demos, analytical dashboards, technical explainers.
