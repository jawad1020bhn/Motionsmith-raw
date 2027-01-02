# MotionSmith MCP — complete extraction

Everything the MotionSmith MCP server hands an agent, pulled to disk on 2026-12-10, plus a local
shim so the archive can be used without the MCP.

- **Server:** `https://motionsmith.miftahul.com/api/mcp` (remote HTTP, OAuth, global in OpenCode)
- **Engine:** `motion-video-director` **v3.8.1**
- **Plan:** Pro, unlimited videos, period ends 2026-12-28
- **Tools:** 16, namespace `motionsmith`
- **Size:** 3,939 files, ~246.4 MB

> **Using it offline:** read **[`LOCAL.md`](LOCAL.md)**. Short version: the engine bundle is
> byte-identical to the server's, every style/effect/pack/sound is here, and rendering was always
> local — so `python local\ms.py doctor` + `install-bundle` + `install-style` gives the same results.

```
motionsmith-extract/
├── INDEX.md                    ← you are here
├── LOCAL.md                    ← tool → local path map and offline setup
├── local/
│   ├── ms.py                   ← offline shim for all 16 tools + installers
│   └── ms.cmd                  ← Windows one-word wrapper
├── engine/
│   ├── SKILL.md                ← engine instructions (same text as start_project)
│   ├── start_project.md        ← start_project() response, verbatim
│   ├── SKILL-guide.md          ← get_guide(SKILL.md), verbatim
│   ├── setup-checklist.md      ← get_setup(), verbatim
│   ├── guides-list.md          ← the guide map the instructions announce
│   └── bundle/                 ← runnable helper bundle (get_scripts), 31 files, byte-identical
├── guides/
│   ├── reference/              ← 18 reference guides (16 listed + sound + voice)
│   └── framewright/            ← 5 guides (4 listed + the unlisted sfx.md the SKILL requires)
├── styles/                     ← all 4 styles, as drop-in packs
│   ├── kinetic-edit/
│   ├── saas-launch/
│   ├── talking-head/
│   └── vox/
│       ├── style.json          ← exact palette, fonts, sizes, easing, timings, SFX per beat
│       ├── recipe.md           ← the short look description
│       ├── DIRECTION.md        ← the full direction note
│       ├── frames.jpg          ← contact sheet
│       ├── taste/              ← every taste frame + rebuilt index.csv
│       ├── techniques/         ← the style's technique notes
│       ├── cases/              ← measured case JSON + case notes
│       ├── fonts/  lib/  refs/ ← fonts + licences, runtime JS, reference sheets/strips/cuts
│       ├── _main.md            ← the whole get_style() payload (provenance)
│       └── _links.json         ← the signed-link manifest as issued (provenance)
├── effects/
│   ├── <id>.md                 ← 46 effect recipes, verbatim
│   ├── frames/                 ← 28 animated frame strips (12 frames each)
│   └── previews/               ← 46 still previews
├── assets/
│   ├── packs/                  ← all 149 asset packs: zips/ + unpacked vN folders
│   └── sfx/starter/            ← all 69 CC0 starter sounds + rebuilt sound_index.json
└── catalog/
    ├── tools-catalog.md        ← all 16 MCP tools, signatures
    ├── list-engines.md
    ├── list-styles.md
    ├── list-effects.md         ← 46 effect recipes, described
    ├── list-assets.md          ← 149 font/resource packs
    └── account-status.md
```

---

## 1. `engine/` — the framework itself

`SKILL.md` is the single most important file: the whole operating procedure for making a video —
which engine was picked and why, the required reading order, the gates (setup → project folder →
plan → taste → storyboard → build → render → check), the project layout, and the rules about never
skipping verification. `start_project.md` is the exact text `start_project()` returned;
`SKILL-guide.md` is the pure skill as `get_guide(SKILL.md)` serves it.

`guides-list.md` is the guide table out of that same payload: which file to read at which step.

`bundle/` is the engine's local helper code, the thing `get_scripts()` gives you a download link
for. It is the actual machinery, not documentation, and it is **byte-identical** to a fresh
`get_scripts` download (31 files, MD5-checked):

| Path | What it is |
|---|---|
| `scripts/preflight.py` | checks Node, FFmpeg, Chromium, Python, models before a build |
| `scripts/create_env.py`, `normalize_env.py` | build the per-project Python venv |
| `scripts/preview.mjs` | renders a single frame / short preview |
| `scripts/analyze_ref.py` | reference-video analysis (cuts, motion, strips) |
| `scripts/audio_tag.py`, `audio_inventory.py`, `setup_audio_models.py` | sound tagging and library inventory |
| `scripts/procedural_sfx.py`, `gen_sfx_elevenlabs.py`, `verify_sfx.py`, `safe_audio.py` | SFX generation, checking, loudness safety |
| `templates/render/` | the deterministic canvas renderer: `render.js`, `gpu.js`, `main.js`, `index.html`, `scenes/example.js` |
| `templates/TASTE.md` | the taste-lock template every project fills in |
| `framewright/fw-export.mjs`, `fw-sfx.mjs` | export and sound-mix helpers |
| `LICENSE.md`, `README.md` | engine licence and readme |

This is the part you can actually run. The guides explain it; the bundle is it.

## 2. `guides/` — 23 guides, verbatim

`reference/` (18):

| Guide | Covers |
|---|---|
| `planning-and-tracking.md` | project folder, PROGRESS.md/LOG.md, phases, gates (17.9 KB — the longest) |
| `local-sound-workflow.md` | the sound pipeline end to end: inventory, tagging, cues, mix, loudness |
| `visual-design.md` | composition, hierarchy, palette, type scale, stage design |
| `recipes.md` | scene recipes you can lift |
| `director-rules.md` | the non-negotiables of pacing and cuts |
| `reference-and-delivery.md` | how to read a reference and how to hand off a render |
| `cinematic-toolkit.md` | camera moves, depth, grade |
| `scene-flow-captions-qa.md` | scene order, caption timing, the QA pass |
| `voiceover.md` | narration writing and timing |
| `elevenlabs-sfx.md` | generating SFX with ElevenLabs |
| `sfx-catalog-format.md` | the `sfx-catalog.json` schema |
| `fonts.md` | font packs, licences, pairing |
| `asset-hunting.md` | finding footage/images legally |
| `inspiration.md` | where to look for references |
| `portability.md` | moving a project to another machine |
| `setup-and-integrations.md` | install paths, MCP wiring, connectors |
| `sound-guide.md` | `get_sound_guide()` — which sound fits which move, timing, levels, genre rules, starter-sound install |
| `voice-guide.md` | `get_voice()` — ElevenLabs narration rules and generation paths |

`framewright/` (5): `setup.md`, `export.md`, `voice.md`, `person-cutout.md`, and **`sfx.md`** —
which the SKILL requires before any sound work but which the server's guide list omits. It was found
by probing and saved; without it an offline run would be missing a mandatory read.

## 3. `styles/` — all four style packs, as drop-in folders

Each folder is exactly what belongs in `<project>/assets/style/<id>/`, which is where the engine
expects a style. `_main.md` and `_links.json` are the only extras (provenance), and
`local/ms.py install-style` leaves them out when copying.

- `style.json` — the machine-readable look: hex palette, fonts, sizes, easing curves, timings, SFX
  names per beat. Valid JSON for all four.
- `recipe.md`, `DIRECTION.md`, `prompts.md`, `review.md`, `sound.md`, `ASSETS.md` — split out of the
  payload into the files the engine expects to read.
- `techniques/` and `lib/techniques/` — the style's own technique notes and index.
- `cases/` — reference case JSON and case notes.
- `frames.jpg` — the contact sheet.
- `taste/` — every taste frame as an image, plus `index.csv` rebuilt from the taste library text
  (the server refuses that path directly).
- `fonts/`, `lib/`, `refs/` — fonts with licences, the style runtime JS, and the reference
  sheets/strips/cuts/motion/track data.

| Style | Main payload | File-map keys | Taste frames | Notes + derived md | Files | Size |
|---|---|---|---|---|---|---|
| `kinetic-edit` | 52 KB | 99 | 76 | 16 | 178 | 16.3 MB |
| `saas-launch` | 180 KB | 303 | 239 | 41 | 546 | 31.4 MB |
| `talking-head` | 57 KB | 118 | 43 | 19 | 164 | 13.4 MB |
| `vox` | 161 KB | 270 | 166 | 39 | 439 | 39.6 MB |

Every key in every embedded file map exists on disk, and every taste row has its image. The payloads were
re-checked against the server after extraction: all four are character-identical apart from the rotating signed
URLs in the file map.
Eight `refs/rNN/cuts.txt` files are zero bytes because the server serves them empty
(`Content-Length: 0`): `saas-launch` `r01, r04, r06, r08, r18`, `vox` `r12, r15, r20`.

## 4. `effects/` — 46 effect recipes, all images

One Markdown file per effect from `list_effects()`, written verbatim from `get_effect()`: what it
looks like, how to build it, frame-by-frame timing, and the sounds that go with it.

- `frames/` — the 28 animated effects that have a frame strip (`/effects/<id>-frames.webp`, 12 frames each).
- `previews/` — the 46 still previews used on the public effects page (`/effects/<id>.webp`).
- `catalog/list-effects.md` is the index.

Every recipe that names a frame strip has its strip; every effect has its preview.

## 5. `assets/` — every pack and sound on the plan

- `packs/zips/` — all **149** packs exactly as the server serves them (48.3 MB).
- `packs/<slug>/v<version>/` — the same packs unpacked (2,204 files, 90.3 MB), already in the
  `~/.framewright/assets/<slug>/v<version>/` layout, so they can be copied straight in.
- `packs/_manifest.json` — slug, name, category, version, size, folder and description for all 149.
- `sfx/starter/` — all **69** CC0 starter sounds across the 14 roles, plus `sound_index.json`
  rebuilt so every one of the 69 entries resolves (2.9 MB).

Breakdown: 128 font packs, 20 resource packs (textures, vintage maps/newspapers, archive photos, UI
kit, 1,400+ icons, overlays, paper, tape, marker marks, grids, light leaks, grain), 1 sound-design
pack.

## 6. `catalog/` — the API surface

`tools-catalog.md` is the contract: all 16 tools with their real signatures and the server's own
description of when to call each one. The `list-*.md` files are the raw listing responses, refreshed
2026-12-10, so you can see the exact vocabulary (style ids, effect ids, pack slugs) without calling
the server.

## 7. `local/` — the offline shim

`ms.py` reads this archive and answers the way the tools did: `start-project`, `guide`, `styles`,
`style`, `effects`, `effect`, `assets`, `get-assets`, `install-pack`, `bundle`, `install-bundle`,
`install-style`, `sfx`, `install-sfx`, `setup`, `sound-guide`, `voice`, `account`, `index`, `doctor`.
It never touches the network. Full mapping and the agent prompt block are in `LOCAL.md`.

---

## Completeness check

| Surface | Status |
|---|---|
| 16 MCP tools | All defined in `catalog/tools-catalog.md`; all called |
| Engine instructions, setup, guide map | Complete — `start_project`, `get_guide(SKILL.md)` and `get_setup` saved verbatim |
| 23 guides | Complete, including the unlisted `framewright/sfx.md` |
| 4 styles — text, notes, taste frames, contact sheets, refs, fonts, runtime | Complete (all file-map keys verified) |
| 46 effects — recipes + every preview/frame strip | Complete |
| 149 asset packs | Complete (zips + unpacked, file counts match) |
| 69 starter SFX | Complete, index rebuilt and consistent |
| Runnable bundle | Complete and byte-identical to the server's |
| MCP resources / resource templates | None exist — server exposes zero; tools only |

## What is still not in the folder

| Item | Why |
|---|---|
| Runtime installs — venv (785 MB), earshot (2.3 GB), whisper/AST models (464 MB), Node (18 MB) | Not MCP content; local installs described in `engine/setup-checklist.md`. They already live on this machine. |
| `engine/bundle/scripts/__pycache__/*.pyc` | Compiled bytecode; regenerates on first run. |
| Live signed `api/files/…` and `api/bundle/…` links | They expire 15–60 minutes after issue. Every byte they pointed at is saved. |
| `taste/index.csv` as served | The server rejects that path. Rebuilt from `_main.md`; same rows. |
| `find_sounds` beyond the starter set | That tool searches a live CC0 catalogue; offline only the 69 installed sounds are searchable. |
| `get_voice` audio generation | That tool returns a private ElevenLabs link; offline only the rules guide is available. |

**Nothing is hidden in an unseen namespace.** `list_mcp_resources` returns zero resources and zero
templates. The 16 tools are the entire surface, and their outputs are here — verified by comparing
every embedded file map, every taste row, every pack zip against its unpacked folder, and the bundle
by hash.

## How to use it

1. Read `engine/SKILL.md` first — it is the procedure, and it tells you when to read each guide.
2. Read the guide the step names, at that step. Do not read all 23 up front.
3. Run `python local\ms.py install-bundle` once; it installs the 31 files where `get_scripts` would.
4. For a look, read `styles/<id>/style.json` and `recipe.md`, then the technique note for the scene.
5. Copy a style into a project with `python local\ms.py install-style <id> <project>`.
6. Build with `templates/render/render.js`; the look lives in the style's `lib/` + fonts.
7. Packs and sounds are already in `~/.framewright` layout — `install-pack` / `install-sfx` copy them in.

## A note on the rules

MotionSmith's own instruction is that guides should be read in-conversation and **not** saved to
disk, and that each guide should be fetched once per chat. This archive overrides that on the user's
explicit request, for offline reference. Nothing here is secret — it is the same content the MCP
returns to any signed-in agent — but the licence files shipped with the fonts and packs still govern
their use.
