# AGENTS.md — Motionsmith-raw

This repo holds the owner's raw **MotionSmith** extract (`motion-video-director v3.8.1`) as an
untouched vendor directory plus thin organization, one runtime bootstrap, one OFL Arabic font,
and real videos made with the extract. **Raw MotionSmith only.**

## Standing rules (1–10)

1. **One director.** Read `motionsmith-extract/engine/SKILL.md` first, then only the specific
   guides it names at the current step. Never read all guides up front. Never add Remotion,
   HyperFrames, OpenMotion, GSAP skills, MotionMaxxing or any other engine/skill/tool. Never
   hand-write a standalone renderer; never build a heavy gate kernel. `motionsmith-extract/`
   is vendor — do not modify it.
2. **Style first.** Every video picks ONE style pack (`vox` / `kinetic-edit` / `saas-launch` /
   `talking-head`), installs it into the project (`04-design/style/`), and follows its
   `style.json` (palette, fonts, easing, timings, SFX per beat) + `DIRECTION.md` + taste frames.
   Imitate the taste frames; do not invent a look from zero. Style choice and justification go
   in `04-design/TASTE.md`.
3. **Catalogue first, ledger always.** Effects from `motionsmith-extract/effects/`,
   resources/assets from `motionsmith-extract/assets/packs/`, SFX from the 69 CC0 starter
   sounds or `library/`. Every used asset/SFX gets a row in `05-assets/ledger.json` (and in
   `library/ledger.json` for reusable library items): `id`, `path`, `source`, `licence`, `sha256`.
4. **Audio.** NO generated voice. NO synthesized music/SFX. Music/SFX only from
   `library/ledger` or user-provided files in `inputs/provided-audio/`. Voice only if the user
   supplies a ready audio file; then that file is the clock.
5. **Arabic / RTL.** Whole words and lines only — never per-letter animation of joined script.
   Exercise and product names in English stay English.
6. **Human approval, two stops only.** (a) Style frames before full build, (b) first frame
   before full render. Report PNG links + `sha256`, wait for a human reply naming the choice.
   Never self-approve. A third optional stop is the final package before copying to `outputs/`.
7. **Critic.** After the proxy, write a structured self-review in `08-qa/qa.md` against the
   style taste frames and the rubric: hook, hierarchy, type scale, spacing, motion, sound,
   captions. No external critic tool. No invented scores — report defects found + fixes, with a
   contact sheet. Max 2 fix loops, then stop-and-ask.
8. **Render.** Proxy stills first, then chunked render within sandbox time limits, commit per
   scene, resume-safe. Report `ffprobe` of the final (duration, fps, resolution, audio).
   No bypass renderers (no PIL/canvas slideshow). Use the MotionSmith `src/render.js` template.
9. **Naming & versions.** Video folders `videos/YYYY/YYYY-MM-DD_slug_NNN`; files
   `slug_stage_v001.ext`; never overwrite a version. `outputs/` receives approved publish
   packages only, one folder per video, only after human approval.
10. **Bootstrap.** One script/command sequence (`./bootstrap.sh`) makes a fresh checkout work
    in this sandbox: runtime deps, Chromium route, doctor check with raw output committed to
    `install-report.md`. No sudo, no global writes outside the repo except the documented cache
    `~/.framewright`. If a step cannot work in the sandbox, prove it with the exact error and
    stop-and-ask with options.

## Phase-2 design law (per-video, enforced unless the human says otherwise)

- Hero fills the frame every scene; huge type readable at thumbnail size; text ≤40% of frame.
- One accent colour = correction; locked tokens from the chosen `style.json`; safe margins.
- No deck/page layouts, no title-card hook, no stick figures, no empty dark voids — use style
  textures/assets/effects. Variable pacing 1.8–3.2 s per beat (montage excepted); unique shot
  type per scene; cut on motion.
- No invented claims, no medical promises, no fake before/after.

## Layout

See `README.md`. `temp/` is scratch and never committed; `videos/`, `outputs/`, `library/` are
tracked.
