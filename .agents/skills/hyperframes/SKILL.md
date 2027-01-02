# SKILL: HyperFrames

## Scope

HTML/CSS/GSAP deterministic MP4 renderer. HyperFrames **pauses the GSAP timeline and
seeks frame by frame**, solving the wall-clock clock problem for HTML/CSS/GSAP motion
graphics. Use when the scene spec declares the HyperFrames engine or the `skills`
array includes `hyperframes`.

## Ownership

Primary owner for **HTML / CSS / GSAP motion graphics** rendering. Do not render GSAP
with real-time wall-clock timers — HyperFrames seeks frame by frame.

## Rules (must)

- Expose a global seek function (e.g. `window.__seekToFrame(frameIndex, fps)`) that
  pauses all GSAP/CSS/WebGL clocks.
- HyperFrames advances **one frame at a time**, waits for `requestAnimationFrame` and
  WebGL flush, then captures the PNG/raw frame.
- Use GSAP 3 syntax (see `gsap-skills` SKILL.md for the full motion design rules).
- Pin HyperFrames to commit `15fdd42` (v0.10.10) in `plug-ins/hyperframes/`.

## The clock problem (solved)

Raw GSAP timelines run on wall-clock time, which breaks deterministic frame-locking.
**HyperFrames solves this** by pausing the GSAP timeline and seeking frame by frame.
Never bypass this with real-time `requestAnimationFrame` loops.

## Bans (never)

- **No wall-clock `requestAnimationFrame` loops** in HyperFrames scenes — let
  HyperFrames drive the seek.
- **No raw GSAP timelines inside Remotion** — use HyperFrames for GSAP, or Remotion's
  native `interpolate()`/`spring()` for Remotion.
- **No rendering GSAP with real-time timers** — always the paused seek.

## Minimal working pattern

```html
<!-- Expose seek hook for HyperFrames -->
<script>
  window.__seekToFrame = (frame, fps) => {
    gsap.globalTimeline.time(frame / fps);
  };
</script>

<div class="title">Hello</div>
<script>
  const tl = gsap.timeline({ paused: true });
  tl.fromTo(".title", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" });
  window.__timeline = tl;
</script>
```

## Quality gates

- Global seek function exposed (`window.__seekToFrame`).
- GSAP timeline is paused and seek-driven (no wall-clock).
- Pinned to HyperFrames commit `15fdd42` (v0.10.10).
- Frame capture is deterministic (Playwright advances one frame at a time).
