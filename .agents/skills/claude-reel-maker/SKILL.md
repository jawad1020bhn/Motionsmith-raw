# SKILL: Claude Reel Maker

## Scope

End-to-end reel orchestration: assembling scenes, pacing, transitions, and final
delivery for short-form vertical motion graphics reels. Use for multi-scene reel
projects that need coordinated hook, body, montage, and CTA structure.

## Rules (must)

- Follow the **render-verify loop** (Coder, Evaluator, Fixer) for every scene —
  never run a full render on unverified code.
- Respect the scene spec's `engine` and `skills` array — do not mix engines blindly.
- Keep the reel's narrative arc: **hook → problems → solution → evidence → CTA**.
- Apply the pro-level motion design rules (see `AGENTS.md`): easing, timing budget,
  staggering, anticipation, transforms-only.
- Route final encoding strictly to `ffmpeg-post`.
- Verify with the **Quality Gate Checklist** (pre-render → visual QA → publish)
  before any output is considered final.

## Bans (never)

- **No full-resolution renders before contact sheet passes** — verify stills first.
- **No engine mixing within a scene** — one engine per scene.
- **No unverified publish** — all three gate stages must return PASS.

## Minimal working pattern

```
specs/<project>.json  →  scenes/<project>/s1_hook/ … sN_cta/
  → qa/check_gates.py --stage pre-render
  → capture contact sheets (render/render_all.sh --draft)
  → self-heal (patch + re-check, max 3-5 loops)
  → render/render_all.sh --final (chunked)
  → render/encode_ffmpeg.sh
  → qa/check_gates.py --stage publish
  → out/<project>.mp4
```

## Quality gates

- All three gate stages PASS (pre-render, visual QA, publish).
- Reel narrative arc present (hook → body → CTA).
- Each scene uses one engine only.
- Final MP4 matches spec (resolution, fps, frame count, audio loudness).
