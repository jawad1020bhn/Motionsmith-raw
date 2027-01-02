# SKILL: Glow World

## Scope

A luminous, high-contrast visual style built on **dark backgrounds with vibrant
emissive accents and bloom**. Use for hero shots, product launches, and cinematic
motion graphics where atmosphere and visual impact are the priority.

## Style rules

- **Palette**: near-black `#0A0A12` background, with vibrant emissive accents
  (cyan `#00D4FF`, magenta `#FF2D95`, gold `#FFB800`). Use bloom to make accents glow.
- **Bloom**: enable selective bloom post-pass — emissive materials glow above the
  bloom threshold. Do not over-bloom (blown-out highlights fail the QA gate).
- **Typography**: bold display sans-serif. High contrast against dark background.
  Minimum 48px for hero text at 1080-wide.
- **Motion**: cinematic, with anticipation and settle. `power3.out` entries,
  `back.out(1.7)` for playful hero motions. Slow, deliberate camera moves.
- **Atmosphere**: use atmospheric scattering / volumetric light for depth
  (route to `threejs-graphics` or `shader-glsl`).

## Bans (never)

- **No blown-out highlights** — bloom must not clip to pure white (QA gate: balanced
  exposure under ACES tone mapping).
- **No flat, unlit backgrounds** — use emissive accents + bloom for depth.
- **No linear easing** for hero motion.

## When to use

Product launches, cinematic hero shots, atmospheric 3D scenes, emotional hooks.
