# SKILL: Remotion Best Practices

## Scope

React/TypeScript video composition for UI/SaaS demos, data reveals, and
data-driven motion graphics. Use **only** when the scene spec declares
`engine: remotion` or the `skills` array includes `remotion-best-practices`.

## Rules (must)

- Use Remotion's native **`interpolate()`** and **`spring()`** APIs for all
  deterministic animation. These are frame-locked and reproducible.
- Use `Sequence` from `@remotion/studio` for time-based sequencing.
- Define all compositions with explicit `durationInFrames`, `fps`, and `width`/`height`.
- Keep all timing derived from the spec's `total_frames` / `fps` — never hardcode
  arbitrary durations inside components.
- Use `@gsap/react` `useGSAP()` for cleanup if combining with GSAP plugins.
- Export stills via `npx remotion still <composition-id> --frame=<N>` for contact sheets.

## Bans (never)

- **No wall-clock `requestAnimationFrame` loops** inside deterministic renders.
  Remotion drives frames; do not bypass it with real-time timers.
- **No raw GSAP timelines** inside Remotion scenes. GSAP runs on wall-clock time and
  breaks frame-locking. Use Remotion's `interpolate()` / `spring()` instead, or switch
  the scene to the HyperFrames engine.
- **No `let`/`const`/arrow functions in After Effects ExtendScript ES3** (legacy
  context — not applicable to Remotion, but do not mix AE script patterns here).
- **No animating layout-heavy properties** (`top`, `left`, `width`, `height`).
  Animate only transforms (`x`, `y`, `scale`, `rotation`, `skewX`) and `opacity`.

## Minimal working pattern

```tsx
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const MyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ transform: `scale(${scale})`, opacity: interpolate(frame, [0, 10], [0, 1]) }}>
        Hello
      </div>
    </AbsoluteFill>
  );
};
```

## Quality gates

- Composition `durationInFrames` matches spec `total_frames`.
- All animation uses `interpolate()` / `spring()` (no wall-clock timers).
- No GSAP timelines inside Remotion.
