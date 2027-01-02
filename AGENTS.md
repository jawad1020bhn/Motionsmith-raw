# AGENTS.md — Master Routing Guide

This is the master routing guide for the AI Motion Graphics Harness. It tells the
coding agent **which skill or plugin owns what** so that only the skills needed
for the active task are loaded, and no two skills give conflicting instructions.

## How to use

1. Read `specs/<project>.json` to determine the active scene's engine and required skills.
2. Load **only** the SKILL.md files listed in the scene spec's `skills` array.
3. Follow the Topic Ownership Matrix below. Never let a tool override its owner domain.
4. Run the render-verify loop (Section 7 of the blueprint) before any full render.

## Topic Ownership Matrix

| Domain / Topic | Primary Owner | Do Not Let This Tool Override |
| --- | --- | --- |
| Film style, palette, mood, narrative direction | Lemo-Opuscar (STYLE.md) | Do not let Lemo override HyperFrames or Remotion rendering scripts. |
| Scene spec and beat timing | Harness specs/*.json | Never hardcode arbitrary durations inside shaders or sub-components. |
| React / SaaS / data-driven UI composition | Remotion | Do not drop raw wall-clock GSAP timelines inside Remotion. |
| HTML / CSS / GSAP motion graphics | HyperFrames + GSAP | Do not render GSAP with real-time wall-clock timers. |
| Existing reel scene templates (title-card, data-reveal, chart-bars, kinetic-quote) | MotionSmith Extract | Keep bundle verbatim; patch behavior in wrapper scripts instead. |
| Math, physics, LaTeX, STEM diagrams | Manim | Do not fake complex LaTeX equations in raw canvas text. |
| 3D materials, atmosphere, clouds, oceans, particles, tone mapping | Three.js Graphics Skills | Pick one skill per technique (no duplicate noise/lighting guides). |
| Custom procedural GLSL / SDF / raymarching | Shader Skills (shader-glsl) | Keep reusable GLSL helpers separate from Three.js scene logic. |
| High-poly subdivision, offline baking, raytraced motion blur | Blender Skills (optional) | Export finished glTF/GLB assets into Three.js; do not duplicate runtime shaders. |
| Headless frame capture & error logs | Playwright | Capture only after deterministic seek resolves. |
| Encoding, compression, audio muxing, chunk concat | FFmpeg 7+ | Never compress inside browser capture; encode once at the end. |
| Pre-render, visual QA, and publish checks | qa/check_gates.py + ffmpeg-skill (probe.py, check.py, look.py) | No final export passes unless gates return PASS. |

## Skill loading routing

Load the **minimum** set of skills for the active scene. The scene spec's `skills`
array is the authoritative list. Typical combinations:

| Scene type | Skills to load |
| --- | --- |
| React / SaaS / data-reveal UI | `remotion-best-practices` |
| HTML/CSS kinetic type, scroll, transitions | `hyperframes`, `gsap-skills` |
| 3D hero shot (PBR, atmosphere, particles) | `threejs-graphics`, `shader-glsl`, `hyperframes` |
| Custom GLSL shader / raymarching | `shader-glsl` |
| Math / LaTeX / physics diagram | `manim-explainer` |
| Offline baking / glTF export | `blender-3d`, `threejs-graphics` |
| Existing MotionSmith reel templates | `motionsmith-bridge` |
| Style direction / STYLE.md prompts | (Lemo-Opuscar docs in `plug-ins/lemo-opuscar/`) |
| Final encoding, audio mix, concat | `ffmpeg-post` |

## Skill conflict risks

- **GSAP inside Remotion**: Raw GSAP timelines run on wall-clock time, which breaks
  Remotion's deterministic frame-locking. Either use Remotion's native
  `interpolate()` / `spring()` APIs for Remotion scenes, or use HyperFrames (which
  pauses the GSAP timeline and seeks frame by frame).
- **Overlapping 3D skills**: Multiple Three.js or shader repos cover noise, lighting,
  and particles. Pick one primary owner per 3D technique. Do not load duplicate
  noise/lighting guides.
- **Lemo-Opuscar vs. HyperFrames**: Assign Lemo-Opuscar to style prompts and creative
  direction (STYLE.md library); assign HyperFrames to deterministic HTML/GSAP frame
  rendering.
- **Composition vs. FFmpeg**: Never ask composition skills to handle codec tuning,
  audio loudness normalization, or web compression. Route all encoding and
  post-processing strictly to FFmpeg.

## Pro-level motion design rules (mandatory)

These rules are injected into every scene. Violations must be fixed before a render
passes the pre-render gate.

- **Pin GSAP 3 syntax**: Use `gsap.to()`, `gsap.from()`, `gsap.fromTo()`,
  `gsap.timeline()`, and inline `stagger: 0.03`. Explicitly ban legacy GSAP 2 APIs
  (`TweenMax`, `TimelineLite`, `TimelineMax`, standalone stagger methods).
- **Free premium GSAP plugins**: Since April 2025, SplitText, MorphSVG, DrawSVG, and
  CustomEase are free for all use cases. Use them.
- **Easing over linear**: Never use `linear` easing for UI or kinetic motion unless
  intentionally mechanical. Use `power2.out` / `power3.out` for entries, `ease-in`
  for exits, `back.out(1.7)` for playful overshoot, and `CustomEase` for bespoke
  cubic-bezier curves.
- **Timing and motion budget**: Micro-interactions 100–200 ms; main transitions
  200–350 ms. Anything over 500 ms feels sluggish unless it is an intentional hero
  hold. Limit each scene to one hero motion plus 2–3 supporting transitions.
- **Choreography and staggering**: Stagger multi-part elements by 20–50 ms (0.02–0.05 s).
- **Anticipation and settle**: Include subtle anticipation before the main action and
  follow-through/settle at the end of the timeline.
- **Transforms and opacity only**: Animate only GPU-friendly transforms (`x`, `y`,
  `scale`, `rotation`, `skewX`) and `opacity` (prefer `autoAlpha`). Never animate
  layout-heavy properties (`top`, `left`, `width`, `height`).
- **Inline SVG and kinetic typography**: Group related text or shapes in `<g>` tags
  inside inline SVGs, target them by class or `data` attribute, and explicitly set
  `transformOrigin: "center center"` before rotating.
- **Cleanup and reduced motion**: Wrap React GSAP animations in `@gsap/react`
  `useGSAP()` for cleanup; guard interactive previews with `prefers-reduced-motion` /
  `gsap.matchMedia()`.
- **Separate geometry from motion**: For complex custom vectors, export clean static
  SVG XML first, then animate it step by step.

## Render-verify loop (Coder, Evaluator, Fixer)

Never run a full high-resolution render on unverified code. Every scene goes through:

1. **Plan from spec**: Load `specs/<project>.json` and only the relevant SKILL.md files.
2. **Code scene**: Generate scene source in `scenes/<project>/<scene_id>/` using
   deterministic frame/time inputs.
3. **Static pre-render check**: `python3 qa/check_gates.py --stage pre-render`.
4. **Capture stills & contact sheet**: Render 4–8 key timestamps via Playwright,
   `npx remotion still`, or `ffmpeg-skill` (look.py), then stitch into a contact sheet.
5. **Inspect & evaluate**: Check the contact sheet and console error log against the
   Quality Gate Checklist.
6. **Self-heal (bounded retries)**: If any check fails, patch the code and repeat
   steps 3–5. Cap retries at 3–5 loops before escalating to a human.
7. **Full chunked render**: Once the contact sheet passes, render all frames
   deterministically in resumable chunks.
8. **FFmpeg post-process & publish gate**: Mux audio, encode final MP4, run
   `qa/check_gates.py --stage publish`, save output + QA evidence.
