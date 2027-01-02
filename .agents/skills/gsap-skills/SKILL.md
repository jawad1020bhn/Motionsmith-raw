# SKILL: GSAP Skills

## Scope

GSAP 3 core API, timelines, ScrollTrigger, and plugins for HTML/CSS motion graphics.
Use **only** when the scene spec declares the HyperFrames engine (which pauses the
GSAP timeline and seeks frame by frame) or when explicitly combining with HyperFrames.

## Rules (must)

- **Pin GSAP 3 syntax only**: use `gsap.to()`, `gsap.from()`, `gsap.fromTo()`,
  `gsap.timeline()`, and inline `stagger: 0.03`.
- **Use free premium plugins**: Since April 2025, **SplitText, MorphSVG, DrawSVG,
  and CustomEase** are free for all use cases. Use them — do not avoid them.
- **Easing**: Use `power2.out` / `power3.out` for entries (fast start, slow finish),
  `ease-in` for exits, `back.out(1.7)` for playful overshoot, and `CustomEase` for
  bespoke cubic-bezier curves.
- **Timing budget**: Micro-interactions 100–200 ms; main transitions 200–350 ms.
  Anything over 500 ms feels sluggish unless it is an intentional hero hold.
- **Choreography**: Stagger multi-part elements by 20–50 ms (0.02–0.05 s).
- **Anticipation and settle**: Include subtle wind-up before the main action and
  follow-through/settle at the end.
- **Transforms and opacity only**: Animate `x`, `y`, `scale`, `rotation`, `skewX`,
  and `opacity` (prefer `autoAlpha`). Never animate `top`, `left`, `width`, `height`.
- **Inline SVG**: Group related text/shapes in `<g>` tags, target by class or
  `data` attribute, set `transformOrigin: "center center"` before rotating.
- **Cleanup**: Wrap React GSAP animations in `@gsap/react` `useGSAP()`.
  Guard interactive previews with `prefers-reduced-motion` / `gsap.matchMedia()`.
- **Separate geometry from motion**: Export clean static SVG XML first, then animate.

## Bans (never)

- **No legacy GSAP 2 APIs**: `TweenMax`, `TimelineLite`, `TimelineMax`, standalone
  stagger methods. These are deprecated and may not exist in GSAP 3.
- **No `linear` easing** for UI or kinetic motion unless intentionally mechanical.
- **No wall-clock timelines** inside Remotion scenes. GSAP timelines run on
  wall-clock time — use them only inside HyperFrames, which pauses and seeks frame by frame.

## Minimal working pattern

```javascript
import { gsap } from "gsap";

const tl = gsap.timeline();
tl.fromTo(".title", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" })
  .fromTo(".card", { y: 30, opacity: 0, stagger: 0.03 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }, "-=0.2");
```

## Quality gates

- Only GSAP 3 syntax (no legacy APIs).
- Easing is never `linear` for UI motion.
- Transforms/opacity only (no layout properties).
- Timeline uses HyperFrames' paused seek (no real-time wall-clock).
