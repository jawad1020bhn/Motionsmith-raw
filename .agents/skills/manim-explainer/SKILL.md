# SKILL: Manim Explainer

## Scope

Python mathematical, physics, and STEM animation engine. Use for equations, LaTeX,
and vector morphs. Requires an **isolated Python venv** (`.venv-manim`).

## Ownership

Primary owner for **math, physics, LaTeX, STEM diagrams**. Do not fake complex
LaTeX equations in raw canvas text — use Manim.

## Rules (must)

- Run Manim inside an **isolated Python venv** (`python3 -m venv .venv-manim && source .venv-manim/bin/activate && pip install manim`).
- Use `Scene` subclasses with explicit `construct()` methods.
- Use `self.play(...)` for all animations — never use wall-clock time.
- Use LaTeX (`MathTex`, `Tex`) for equations; align with `aligned_environment`.
- Set `camera.background_color` explicitly.
- Render with `manim -ql` (low quality) for contact sheets, `manim -qh` (high quality)
  for final delivery.

## Bans (never)

- **No faking LaTeX in raw canvas/DOM text** — if it's an equation, use Manim.
- **No mixing Manim with Remotion/HyperFrames in the same scene** — pick one engine
  per scene (never mix engines blindly).
- **No system-wide pip install** — always use the isolated venv.

## Minimal working pattern

```python
from manim import *

class DerivativeScene(Scene):
    def construct(self):
        eq = MathTex(r"\frac{d}{dt} x(t) = v(t)")
        self.play(Write(eq), run_time=1.5)
        self.wait(0.5)
```

## Quality gates

- Runs in isolated venv (`.venv-manim`).
- Equations use LaTeX (`MathTex`/`Tex`), not DOM text.
- Background color set explicitly.
- Low-quality render for contact sheets passes before high-quality final.
