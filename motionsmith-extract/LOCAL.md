# Using this archive without the MotionSmith MCP

Short answer: **yes — the video-making part is fully local.** The engine bundle, every guide,
every style pack, all 46 effects, all 149 asset packs and all 69 starter sounds are on disk, and
the bundle is byte-identical to what `get_scripts` serves. Rendering never happened on MotionSmith's
server anyway: the MCP only handed files and text to an agent, and that agent ran Node + FFmpeg on
this computer. With this folder plus the already-installed runtime, the output is the same.

What you do **not** get offline is four server-side conveniences, listed honestly at the bottom.

---

## 1. Setup in five commands

Run these from this folder (`motionsmith-extract/`):

```powershell
python local\ms.py doctor            # checks node, ffmpeg, ~/.framewright, and archive counts
python local\ms.py install-bundle    # 31 files -> ~/.framewright/engines/motion-video-director/3.8.1
python local\ms.py install-sfx       # 69 starter sounds -> ~/.framewright/sfx
python local\ms.py install-pack --all   # optional: 149 packs -> ~/.framewright/assets (about 90 MB)
python local\ms.py style vox         # look at a style before using it
```

`doctor` prints `runtime looks ready` on this machine. If a piece is missing, read
`engine/setup-checklist.md` — that is the exact checklist `get_setup` returned.

## 2. Starting a video

```powershell
python local\ms.py install-style vox "$HOME\Videos\MotionSmith\my-video"
```

That copies the style pack to `<project>/assets/style/vox/`, which is the path the engine expects,
and leaves out the two archive bookkeeping files (`_main.md`, `_links.json`). A real project still
needs the rest of the layout and the shared `node_modules` link; follow `engine/SKILL.md` step 1 and
`guides/reference/planning-and-tracking.md` exactly as the MCP version told you to.

## 3. Tool → local equivalent

Every one of the 16 tools has a local answer. `local/ms.py` prints the same text the tool returned,
or a path to the same bytes.

| MCP tool | Local source | Shim command |
|---|---|---|
| `list_engines` | `catalog/list-engines.md` | `ms.py account` (bundled) |
| `start_project` | `engine/start_project.md` (verbatim) | `ms.py start-project` |
| `get_guide` | `guides/<path>` (also `engine/SKILL-guide.md` for `SKILL.md`) | `ms.py guide reference/director-rules.md` |
| `get_scripts` | `engine/bundle/` (byte-identical, 31 files) | `ms.py bundle`, `ms.py install-bundle` |
| `list_styles` | `catalog/list-styles.md` | `ms.py styles` |
| `get_style` | `styles/<id>/` — `style.json`, `recipe.md`, notes, `taste/`, `frames.jpg`, fonts, lib, cases, refs | `ms.py style <id> [--file P] [--taste ids]` |
| `list_assets` | `catalog/list-assets.md` | `ms.py assets [query]` |
| `get_assets` | `assets/packs/<slug>/v<n>/` (+ `_manifest.json`) | `ms.py get-assets <slug>`, `ms.py install-pack <slug>` |
| `get_sound_guide` | `guides/reference/sound-guide.md` | `ms.py sound-guide` |
| `find_sounds` | `assets/sfx/` + `sound_index.json` — **offline search only** | `ms.py sfx <word>` |
| `list_effects` | `catalog/list-effects.md` | `ms.py effects [query]` |
| `get_effect` | `effects/<id>.md` + `frames/` + `previews/` | `ms.py effect crt-graph` |
| `get_setup` | `engine/setup-checklist.md` (verbatim) | `ms.py setup` |
| `finish_setup` | not needed — `~/.framewright/setup.json` is already v3 on this machine | `ms.py doctor` |
| `get_voice` | `guides/reference/voice-guide.md` (verbatim) | `ms.py voice` |
| `account_status` | `catalog/account-status.md` | `ms.py account` |

## 4. Giving an agent these instructions instead of the MCP

Paste this block at the start of a session, alongside the project folder:

```text
You are running the motion-video-director v3.8.1 engine from a local archive, not the MotionSmith MCP.
Archive root: <absolute path to motionsmith-extract>

Substitute every MotionSmith tool call like this:
- start_project            -> read <root>/engine/start_project.md to the end
- get_guide(engine, path)  -> read <root>/guides/<path>
- get_style(id)            -> read <root>/styles/<id>/style.json and recipe.md
- get_style(id, file=P)    -> read <root>/styles/<id>/<P>
- get_style(id, taste=[x]) -> show the images <root>/styles/<id>/taste/<x>.webp
- list_styles/effects/assets -> read <root>/catalog/list-*.md
- get_effect(id)           -> read <root>/effects/<id>.md; frames in effects/frames, stills in effects/previews
- get_assets(slugs)        -> packs are already extracted under <root>/assets/packs; copy <slug>/v<n> to ~/.framewright/assets/
- get_scripts              -> the bundle is <root>/engine/bundle (already installed at ~/.framewright/engines/motion-video-director/3.8.1)
- get_setup                -> read <root>/engine/setup-checklist.md
- get_sound_guide          -> read <root>/guides/reference/sound-guide.md
- get_voice                -> read <root>/guides/reference/voice-guide.md
- find_sounds(query)       -> search <root>/assets/sfx/sound_index.json; only the 69 starter sounds exist offline

Keep every other rule in the engine instructions: read each guide once per chat when the step names it,
never skip the taste pick, the storyboard-frame gate, the preview, or the QA gate. Rendering is local
with the shared ~/.framewright runtime.
```

You can also let the shim do the reading: `python local\ms.py guide ...` prints the same text.

## 5. What is exactly the same, and what is not

| Item | Same as MCP? |
|---|---|
| Engine bundle (`scripts/`, `templates/`, `framewright/`) | **Byte-identical** — verified by MD5 against a fresh `get_scripts` download, and the installed copy matches too |
| All 23 guides + engine instructions | Same text, verbatim |
| 4 style packs | Every key in each style's embedded file map exists on disk (99 / 303 / 118 / 270 files), every taste row has its image |
| 46 effects | All recipes, all 46 previews, all 28 frame strips that exist |
| 149 asset packs | Zips and unpacked folders; unpacked file counts equal zip entry counts |
| 69 starter sounds | All present; index rebuilt so every entry resolves |
| Rendering result | Same — the renderer, fonts, styles and FFmpeg work are all local |
| `find_sounds` | **Narrower.** Offline it only searches the 69 starter sounds. New CC0 sounds need the live server. |
| `get_voice` | **Guide only.** No audio generation offline; generate narration at elevenlabs.io or through the live connector. |
| Signed links (`/api/files/…`, `/api/bundle/…`) | Gone by design, expire in 15–60 min. All bytes they pointed at are already saved. |
| Plan gating (`account_status`) | Irrelevant offline. The archive is the full Pro set captured 2026-12-10. |

## 6. Two rebuilt files, so you are not surprised

- `styles/<id>/taste/index.csv` — the server refuses to serve this path, so it was rebuilt from the
  taste library text in `_main.md`. Same rows, same columns, one header added.
- `assets/sfx/sound_index.json` — rebuilt from `get_sound_guide` so that all 69 entries point at files
  that actually exist. (The copy that shipped on this machine referenced a `.wav.mp3` name and missed
  one paper sound.)

## 7. Known-zero content

Eight `cuts.txt` files are 0 bytes: `saas-launch` `r01, r04, r06, r08, r18` and `vox` `r12, r15, r20`.
A fresh fetch returns `HTTP 200` with `Content-Length: 0`, so the server itself has no cut list there.
Everything else is non-empty.

## 8. Runtime the archive does not include

`~/.framewright/venv`, `node/`, `earshot/`, `models/` and `engines/` are machine installs, roughly
3.6 GB. They are described in `engine/setup-checklist.md` and already exist here, so no download is
needed to keep working on this computer. On a new machine, run the checklist once — that is the only
step that still benefits from having the live MCP.
