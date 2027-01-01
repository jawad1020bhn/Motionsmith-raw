# Motionsmith-raw

The owner's raw **MotionSmith** extract (`motion-video-director v3.8.1`) — one creative engine,
its guides, 4 style packs, 46 effects, 149 asset packs, 69 CC0 starter SFX and the offline
`local/ms.py` shim. `motionsmith-extract/` is untouched vendor code.

Nothing else is added as a creative engine or skill. Additions are limited to the sandbox
bootstrap (`bootstrap.sh`), one OFL Arabic font in `library/`, and the organization files.

## Layout

```
AGENTS.md                  rules 1–10 + design law
README.md                  this file
bootstrap.sh               one-command sandbox runtime bootstrap (no sudo)
install-report.md          raw doctor output + proven sandbox routes
inputs/                    reference-videos/ provided-audio/ footage/ images/ briefs/
videos/YYYY/YYYY-MM-DD_slug_NNN/
  00-admin/                brief.md, sources.json, status.md
  01-inputs/               copies of everything used (originals never edited)
  02-research/             teardown.md, frames/, contact-sheets/
  03-script/               script.md (exact on-screen text, timed beats)
  04-design/               TASTE.md, style-frames/, approval.md, style/
  05-assets/               used/ + ledger.json
  06-code/                 exact project code that rendered the video
  07-renders/              drafts/, proxy/, final/
  08-qa/                   contact-sheet, critic-raw/, qa.md
  09-publish/              final.mp4, cover.jpg, captions, metadata.md
outputs/                   approved publish packages only (one folder per video)
library/                   sfx/ music/ assets/ + ledger.json (curated, reused)
knowledge/                 style notes, lessons, TASTE-PROFILE.md
archive/  temp/            temp is scratch, never committed
motionsmith-extract/       vendor — do not modify
```

## Fresh-checkout bootstrap (sandbox, no sudo)

```bash
./bootstrap.sh                 # installs into ~/.framewright (documented cache), prints doctor
source ~/.framewright/env.sh   # PATH + MVD_TOOLKIT / MVD_FFMPEG / MVD_CHROMIUM
python3 motionsmith-extract/local/ms.py doctor
```

`bootstrap.sh` was proven on 2027-01-01; `install-report.md` has the raw output and the exact
sandbox errors that ruled out the Playwright CDN, GitHub release assets and system apt routes.

## How to make a video

1. Read `motionsmith-extract/engine/SKILL.md`, then only the guides it names at each step.
2. Create `videos/YYYY/YYYY-MM-DD_slug_NNN/` with the folders above; write `00-admin/brief.md`,
   `sources.json`, `03-script/script.md`.
3. Pick ONE style pack; copy it into `04-design/style/`; write `04-design/TASTE.md` from
   `style.json`, `DIRECTION.md` and taste frames.
4. Copy `motionsmith-extract/engine/bundle/templates/render/` into `06-code/src/`; add
   `.mvd/config.json` pointing to `~/.framewright/node` and `~/.framewright/bin/ffmpeg`, and
   `"type":"module"` in `package.json`; symlink `node_modules` to the shared libraries.
   Render with `source ~/.framewright/env.sh && node 06-code/src/render.js --from … --to …`.
5. Follow the two human-approval stops in `AGENTS.md` rule 6 before full build and full render.
6. Ledger every used effect / pack / SFX / font (`05-assets/ledger.json`); proxy stills →
   critic (`08-qa/qa.md`) → chunked final render → loudnorm −14 LUFS, AAC 48 kHz, timed
   Arabic captions, cover → human approval → copy to `outputs/`.
