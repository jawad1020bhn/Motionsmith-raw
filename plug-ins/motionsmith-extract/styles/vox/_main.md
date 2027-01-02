# Style: Vox Explainer (vox, v2)
Voice-led editorial explainers: paper and print collage, archival photos, charts and tags as physical objects on a desk, highlighter marks on the point, shape-chained transitions and a documentary camera over flat layers, animated partly on 2s. Sound effects only (no music). Built from 22 analysed reference reels (AI-scene history stories, news-documentaries and flat-colour list promos added in v2.2.0).

Build every scene in exactly this look: follow recipe.md's rules, take colours, fonts, sizes, easing, timings and SFX names from style.json, and match the contact sheet. Where the engine's own design guidance disagrees, the style wins.
Read everything below before building. style.json, recipe.md, DIRECTION.md, lib/techniques/INDEX.md, techniques/INDEX.md, ASSETS.md, prompts.md are included here in full, so don't download them even where the recipe says to; read the other notes with get_style(file) as the map at the end says, and download only the files listed under "Files".

## style.json
```json
{
  "id": "vox",
  "sfx": {
    "bed": {
      "note": "refs dip the bed ~300 ms before scene hits (r03 to -27..-29 dB at 3.3/15.4/20.5/25.1/32.5; r04 to -26.7/-33 dB); the -12 dB dip depth is a choice",
      "what": "optional quiet ambience/room-tone texture (paper, room air), NOT music",
      "dip_db": -12,
      "dip_ms": 300
    },
    "files": "No sound files belong to this style. Pick any sound of the right kind for each event id (see sound.md).",
    "music": "forbidden",
    "voice": "VO-led: words on screen carry no per-word sounds (r02, r04)",
    "events": [
      {
        "id": "world_hit",
        "sync": "attack",
        "when": "new world after a cut, iris or blur cut: low thump/boom right after a ~300 ms bed dip (r03 x5, r04 2.45 / 9.43; r04 sits 0-30 ms after the cut)",
        "lead_s": 0,
        "gain_db": -8
      },
      {
        "id": "whip_boom",
        "sync": "attack",
        "when": "whip-blur world change: low boom + short air, ~10 ms after the blur starts (r02 2.64, strongest in that reel)",
        "lead_s": 0,
        "gain_db": -6
      },
      {
        "id": "flash_hit",
        "sync": "attack",
        "when": "white bloom / flash frame into a new paper scene: hit with a bright top (r02 17.83, +9.2 dB)",
        "lead_s": 0,
        "gain_db": -8
      },
      {
        "id": "invert_boom",
        "sync": "attack",
        "when": "one-frame invert flash mood change: low boom (r05 3.07, 8.97)",
        "lead_s": 0,
        "gain_db": -6
      },
      {
        "id": "twist_hit",
        "sync": "attack",
        "when": "the turn: bright hit after a dip, on the twist word / colour-drain start (r05 2.05). The loudest hit of the video",
        "lead_s": 0.05,
        "gain_db": -8
      },
      {
        "id": "card_whoosh",
        "sync": "peak",
        "when": "photo/polaroid/card flying in: whoosh peaks ~250 ms before arrival (r02 6.18)",
        "lead_s": 0.25,
        "gain_db": -10
      },
      {
        "id": "card_land",
        "sync": "attack",
        "when": "paper or card lands on the desk: soft paper thump (r02 29.8, +10 dB)",
        "lead_s": 0,
        "gain_db": -10
      },
      {
        "id": "paper_swish",
        "sync": "peak",
        "when": "photo slides across the desk, page turns, drop-outs: bright paper swish (r03 11.0)",
        "lead_s": 0,
        "gain_db": -14
      },
      {
        "id": "air_whoosh",
        "sync": "peak",
        "when": "object swings or slides into place: short airy whoosh (r04 6.41)",
        "lead_s": 0,
        "gain_db": -16
      },
      {
        "id": "zoom_whoosh",
        "sync": "peak",
        "when": "zoom-through, push-through, mid-video pull-back: low air whoosh (r03 1.6)",
        "lead_s": 0,
        "gain_db": -10
      },
      {
        "id": "spin_whoosh",
        "sync": "peak",
        "when": "spin wipe: whoosh peaks ~140 ms before the spin (r06 3.8)",
        "lead_s": 0.14,
        "gain_db": -10
      },
      {
        "id": "drop_whoosh",
        "sync": "attack",
        "when": "word or prop drop: whoosh onset with the drop (r05 0.07, 0.72)",
        "lead_s": 0,
        "gain_db": -12
      },
      {
        "id": "iris_tick",
        "sync": "attack",
        "when": "iris transition: short transient ~140 ms before, or only the bed dip (r03)",
        "lead_s": 0.14,
        "gain_db": -12
      },
      {
        "id": "push_end",
        "sync": "attack",
        "when": "end of a camera push before the cut: low-mid transient (r06 0.86)",
        "lead_s": 0.26,
        "gain_db": -14
      },
      {
        "id": "marker",
        "sync": "attack",
        "when": "highlighter / marker swipe: short marker scratch, starts ~200 ms early (r03 28.22, unclear)",
        "lead_s": 0.2,
        "gain_db": -16
      },
      {
        "id": "tag_tick",
        "sync": "attack",
        "when": "name tag / paper tag pops, chart line starts: bright tick (r03 8.6, 12.48)",
        "lead_s": 0,
        "gain_db": -16
      },
      {
        "id": "stamp_thud",
        "sync": "attack",
        "when": "ink stamp lands: unclear in refs (r04 had no clear sound); choice",
        "lead_s": 0,
        "gain_db": -12
      },
      {
        "id": "digit_tick",
        "sync": "attack",
        "when": "number/date rolls in: mid transient ~140 ms before the digits start (r05 4.61)",
        "lead_s": 0.14,
        "gain_db": -14
      },
      {
        "id": "word_flip_tick",
        "sync": "attack",
        "when": "split-flap word flip: tiny tick / paper flick (r01, unclear)",
        "lead_s": 0.03,
        "gain_db": -18
      },
      {
        "id": "first_word_thump",
        "sync": "attack",
        "when": "first word of a NEW text layout or a display word slam: low thump (r02 33.8, 3.48). Never per word",
        "lead_s": 0,
        "gain_db": -10
      },
      {
        "id": "caption_tick",
        "sync": "attack",
        "when": "caption arrives on a photo: short transient (r06 8.94, unclear)",
        "lead_s": 0,
        "gain_db": -16
      },
      {
        "id": "write_scratch",
        "sync": "attack",
        "when": "script / pen write-on starts: soft scratch (r06 2.9, unclear)",
        "lead_s": 0,
        "gain_db": -18
      },
      {
        "id": "type_keys",
        "sync": "first key",
        "when": "typewriter type-on: unclear in refs (r03 drops the bed instead); choice: one soft key take per burst",
        "lead_s": 0,
        "gain_db": -18
      },
      {
        "id": "detail_air",
        "sync": "peak",
        "when": "scene detail moving: planes passing, microbe fizz, paper flutter (r04 11.39, r03 31.65 at -14, r06 4.18; unclear)",
        "lead_s": 0,
        "gain_db": -18
      },
      {
        "id": "swell",
        "sync": "peak",
        "when": "cut into a new collage world: swell/lift landing ~150 ms AFTER the cut (r06 1.28); big swell after a dip (r03 3.3, +14.2 dB)",
        "lead_s": -0.15,
        "gain_db": -10
      },
      {
        "id": "live_foley",
        "sync": "attack",
        "when": "the live insert's own sound on the cut (r03 water splash 20.51)",
        "lead_s": 0,
        "gain_db": -12
      }
    ],
    "lead_rule": "lead_s = how much earlier than the picture event the sound's sync point lands; negative = after. Most hits sit ON the cut (0-30 ms, r04); flying objects lead ~250 ms (r02); spin/digits/iris ~140 ms (r05, r06, r03)",
    "true_peak_db": -1.5,
    "loudness_lufs": -16
  },
  "name": "Vox Explainer",
  "tags": [
    "explainer",
    "editorial",
    "collage",
    "paper",
    "archival",
    "history",
    "data-story",
    "voice-led",
    "no-music",
    "sfx-only"
  ],
  "type": {
    "case": "display caps; narration lower/sentence case",
    "voices": "two jobs: a quiet narrator (small italic serif, one word at a time) and ONE loud display word per scene (heavy caps / heavy italic serif, red) (r02, r03, r04)",
    "spelling": "r04 shipped 'paster' for 'pastel': spell-check every string",
    "accent_word": "one red word per line; never two loud words in one scene",
    "key_word_scale": "key word ~3x connector size (r02, r04)"
  },
  "files": {
    "sound.md": "SFX-only sound rules: event map, leads, dip-then-hit, density",
    "ASSETS.md": "asset workflow: write image prompts for the topic, the user generates them, layer them (layerize.py), animate them as Vox collage",
    "recipe.md": "short summary for the website and where to start",
    "review.md": "self-review checklist with measurable targets, anti-slop list, scoring rubric",
    "frames.jpg": "contact sheet: 20 settled frames from the reference reels, labelled reel / time / technique family (the quality bar, not content to copy)",
    "prompts.md": "image/video prompts for plates, archival-look photos, props, cut-outs, inserts",
    "style.json": "machine-readable tokens",
    "lib/core.js": "runtime: lib/core.js",
    "lib/draw.js": "runtime: lib/draw.js",
    "DIRECTION.md": "the brain: genre fit, feeling, principles, per-beat guide with frequencies, twist menu, never-list, planning steps",
    "cases/r02.md": "case breakdown r02 (full write-up)",
    "cases/r04.md": "case breakdown r04 (full write-up)",
    "cases/r01.json": "case breakdown r01 (data)",
    "cases/r02.json": "case breakdown r02 (data)",
    "cases/r03.json": "case breakdown r03 (data)",
    "cases/r04.json": "case breakdown r04 (data)",
    "cases/r05.json": "case breakdown r05 (data)",
    "cases/r06.json": "case breakdown r06 (data)",
    "cases/r07.json": "reference breakdown r07.json",
    "cases/r08.json": "reference breakdown r08.json",
    "cases/r09.json": "reference breakdown r09.json",
    "cases/r10.json": "reference breakdown r10.json",
    "cases/r11.json": "reference breakdown r11.json",
    "cases/r12.json": "reference breakdown r12.json",
    "cases/r13.json": "reference breakdown r13.json",
    "cases/r14.json": "reference breakdown r14.json",
    "cases/r15.json": "reference breakdown r15.json",
    "cases/r16.json": "reference breakdown r16.json",
    "cases/r17.json": "reference breakdown r17.json",
    "cases/r18.json": "reference breakdown r18.json",
    "cases/r19.json": "reference breakdown r19.json",
    "cases/r20.json": "reference breakdown r20.json",
    "cases/r21.json": "reference breakdown r21.json",
    "cases/r22.json": "reference breakdown r22.json",
    "lib/render.mjs": "runtime: lib/render.mjs",
    "lib/review.mjs": "runtime: lib/review.mjs",
    "lib/layerize.py": "cuts the user's AI pictures into layers (keys flat backgrounds, or rembg), writes layers.json",
    "lib/sfx_mix.mjs": "runtime: lib/sfx_mix.mjs",
    "lib/package.json": "runtime: lib/package.json",
    "refs/r01/cuts.txt": "r01 cut times (s)",
    "refs/r02/cuts.txt": "r02 cut times (s)",
    "refs/r03/cuts.txt": "r03 cut times (s)",
    "refs/r04/cuts.txt": "r04 cut times (s)",
    "refs/r05/cuts.txt": "r05 cut times (s)",
    "refs/r06/cuts.txt": "r06 cut times (s)",
    "refs/r07/cuts.txt": "r07 cut times (s)",
    "refs/r08/cuts.txt": "r08 cut times (s)",
    "refs/r09/cuts.txt": "r09 cut times (s)",
    "refs/r10/cuts.txt": "r10 cut times (s)",
    "refs/r11/cuts.txt": "r11 cut times (s)",
    "refs/r12/cuts.txt": "r12 cut times (s)",
    "refs/r13/cuts.txt": "r13 cut times (s)",
    "refs/r14/cuts.txt": "r14 cut times (s)",
    "refs/r15/cuts.txt": "r15 cut times (s)",
    "refs/r16/cuts.txt": "r16 cut times (s)",
    "refs/r17/cuts.txt": "r17 cut times (s)",
    "refs/r18/cuts.txt": "r18 cut times (s)",
    "refs/r19/cuts.txt": "r19 cut times (s)",
    "refs/r20/cuts.txt": "r20 cut times (s)",
    "refs/r21/cuts.txt": "r21 cut times (s)",
    "refs/r22/cuts.txt": "r22 cut times (s)",
    "refs/r01/info.json": "r01 format, fps, length",
    "refs/r01/sheet.jpg": "r01 contact sheet, 4 frames per second (read with cases/r01.json)",
    "refs/r02/info.json": "r02 format, fps, length",
    "refs/r02/sheet.jpg": "r02 contact sheet, 4 frames per second (read with cases/r02.json)",
    "refs/r03/info.json": "r03 format, fps, length",
    "refs/r03/sheet.jpg": "r03 contact sheet, 4 frames per second (read with cases/r03.json)",
    "refs/r04/info.json": "r04 format, fps, length",
    "refs/r04/sheet.jpg": "r04 contact sheet, 4 frames per second (read with cases/r04.json)",
    "refs/r05/info.json": "r05 format, fps, length",
    "refs/r05/sheet.jpg": "r05 contact sheet, 4 frames per second (read with cases/r05.json)",
    "refs/r06/info.json": "r06 format, fps, length",
    "refs/r06/sheet.jpg": "r06 contact sheet, 4 frames per second (read with cases/r06.json)",
    "refs/r07/info.json": "r07 format, fps, length",
    "refs/r07/sheet.jpg": "r07 contact sheet, 4 frames per second (read with cases/r07.json; grey tiles are hidden on purpose)",
    "refs/r08/info.json": "r08 format, fps, length",
    "refs/r08/sheet.jpg": "r08 contact sheet, 4 frames per second (read with cases/r08.json; grey tiles are hidden on purpose)",
    "refs/r09/info.json": "r09 format, fps, length",
    "refs/r09/sheet.jpg": "r09 contact sheet, 4 frames per second (read with cases/r09.json; grey tiles are hidden on purpose)",
    "refs/r10/info.json": "r10 format, fps, length",
    "refs/r10/sheet.jpg": "r10 contact sheet, 4 frames per second (read with cases/r10.json; grey tiles are hidden on purpose)",
    "refs/r11/info.json": "r11 format, fps, length",
    "refs/r11/sheet.jpg": "r11 contact sheet, 4 frames per second (read with cases/r11.json; grey tiles are hidden on purpose)",
    "refs/r12/info.json": "r12 format, fps, length",
    "refs/r12/sheet.jpg": "r12 contact sheet, 4 frames per second (read with cases/r12.json; grey tiles are hidden on purpose)",
    "refs/r13/info.json": "r13 format, fps, length",
    "refs/r13/sheet.jpg": "r13 contact sheet, 4 frames per second (read with cases/r13.json; grey tiles are hidden on purpose)",
    "refs/r14/info.json": "r14 format, fps, length",
    "refs/r14/sheet.jpg": "r14 contact sheet, 4 frames per second (read with cases/r14.json; grey tiles are hidden on purpose)",
    "refs/r15/info.json": "r15 format, fps, length",
    "refs/r15/sheet.jpg": "r15 contact sheet, 4 frames per second (read with cases/r15.json; grey tiles are hidden on purpose)",
    "refs/r16/info.json": "r16 format, fps, length",
    "refs/r16/sheet.jpg": "r16 contact sheet, 4 frames per second (read with cases/r16.json; grey tiles are hidden on purpose)",
    "refs/r17/info.json": "r17 format, fps, length",
    "refs/r17/sheet.jpg": "r17 contact sheet, 4 frames per second (read with cases/r17.json; grey tiles are hidden on purpose)",
    "refs/r18/info.json": "r18 format, fps, length",
    "refs/r18/sheet.jpg": "r18 contact sheet, 4 frames per second (read with cases/r18.json; grey tiles are hidden on purpose)",
    "refs/r19/info.json": "r19 format, fps, length",
    "refs/r19/sheet.jpg": "r19 contact sheet, 4 frames per second (read with cases/r19.json; grey tiles are hidden on purpose)",
    "refs/r20/info.json": "r20 format, fps, length",
    "refs/r20/sheet.jpg": "r20 contact sheet, 4 frames per second (read with cases/r20.json; grey tiles are hidden on purpose)",
    "refs/r21/info.json": "r21 format, fps, length",
    "refs/r21/sheet.jpg": "r21 contact sheet, 4 frames per second (read with cases/r21.json; grey tiles are hidden on purpose)",
    "refs/r22/info.json": "r22 format, fps, length",
    "refs/r22/sheet.jpg": "r22 contact sheet, 4 frames per second (read with cases/r22.json; grey tiles are hidden on purpose)",
    "fonts/OFL-Anton.txt": "SIL Open Font License",
    "fonts/OFL-Inter.txt": "SIL Open Font License",
    "refs/r01/track.json": "r01 motion strip / tracked curve for a signature move (data)",
    "refs/r02/track.json": "r02 motion strip / tracked curve for a signature move (data)",
    "refs/r03/track.json": "r03 motion strip / tracked curve for a signature move (data)",
    "refs/r04/strips.jpg": "r04 motion strip / tracked curve for a signature move (image)",
    "refs/r04/track.json": "r04 motion strip / tracked curve for a signature move (data)",
    "refs/r05/track.json": "r05 motion strip / tracked curve for a signature move (data)",
    "refs/r06/track.json": "r06 motion strip / tracked curve for a signature move (data)",
    "refs/r07/strips.jpg": "r07 motion strip for a signature move (image)",
    "refs/r07/track.json": "r07 tracked curves of the signature moves (data)",
    "refs/r08/strips.jpg": "r08 motion strip for a signature move (image)",
    "refs/r08/track.json": "r08 tracked curves of the signature moves (data)",
    "refs/r09/strips.jpg": "r09 motion strip for a signature move (image)",
    "refs/r09/track.json": "r09 tracked curves of the signature moves (data)",
    "refs/r10/strips.jpg": "r10 motion strip for a signature move (image)",
    "refs/r10/track.json": "r10 tracked curves of the signature moves (data)",
    "refs/r11/strips.jpg": "r11 motion strip for a signature move (image)",
    "refs/r11/track.json": "r11 tracked curves of the signature moves (data)",
    "refs/r12/strips.jpg": "r12 motion strip for a signature move (image)",
    "refs/r12/track.json": "r12 tracked curves of the signature moves (data)",
    "refs/r13/strips.jpg": "r13 motion strip for a signature move (image)",
    "refs/r13/track.json": "r13 tracked curves of the signature moves (data)",
    "refs/r14/strips.jpg": "r14 motion strip for a signature move (image)",
    "refs/r14/track.json": "r14 tracked curves of the signature moves (data)",
    "refs/r15/strips.jpg": "r15 motion strip for a signature move (image)",
    "refs/r15/track.json": "r15 tracked curves of the signature moves (data)",
    "refs/r16/strips.jpg": "r16 motion strip for a signature move (image)",
    "refs/r16/track.json": "r16 tracked curves of the signature moves (data)",
    "refs/r17/strips.jpg": "r17 motion strip for a signature move (image)",
    "refs/r17/track.json": "r17 tracked curves of the signature moves (data)",
    "refs/r18/strips.jpg": "r18 motion strip for a signature move (image)",
    "refs/r18/track.json": "r18 tracked curves of the signature moves (data)",
    "refs/r19/strips.jpg": "r19 motion strip for a signature move (image)",
    "refs/r19/track.json": "r19 tracked curves of the signature moves (data)",
    "refs/r20/strips.jpg": "r20 motion strip for a signature move (image)",
    "refs/r20/track.json": "r20 tracked curves of the signature moves (data)",
    "refs/r21/strips.jpg": "r21 motion strip for a signature move (image)",
    "refs/r21/track.json": "r21 tracked curves of the signature moves (data)",
    "refs/r22/strips.jpg": "r22 motion strip for a signature move (image)",
    "refs/r22/track.json": "r22 tracked curves of the signature moves (data)",
    "techniques/INDEX.md": "technique families table",
    "cases/aggregate.json": "cross-reference statistics from all 22 cases",
    "refs/r01/motion.json": "r01 measured motion per frame (moves, stills)",
    "refs/r02/motion.json": "r02 measured motion per frame (moves, stills)",
    "refs/r02/track2.json": "r02 motion strip / tracked curve for a signature move (data)",
    "refs/r03/motion.json": "r03 measured motion per frame (moves, stills)",
    "refs/r04/motion.json": "r04 measured motion per frame (moves, stills)",
    "refs/r04/strips.json": "r04 motion strip / tracked curve for a signature move (data)",
    "refs/r04/track2.json": "r04 motion strip / tracked curve for a signature move (data)",
    "refs/r05/motion.json": "r05 measured motion per frame (moves, stills)",
    "refs/r05/track2.json": "r05 motion strip / tracked curve for a signature move (data)",
    "refs/r06/motion.json": "r06 measured motion per frame (moves, stills)",
    "refs/r07/motion.json": "r07 measured motion per frame (moves, stills)",
    "refs/r07/strips.json": "r07 motion strip for a signature move (data)",
    "refs/r08/motion.json": "r08 measured motion per frame (moves, stills)",
    "refs/r08/strips.json": "r08 motion strip for a signature move (data)",
    "refs/r09/motion.json": "r09 measured motion per frame (moves, stills)",
    "refs/r09/strips.json": "r09 motion strip for a signature move (data)",
    "refs/r10/motion.json": "r10 measured motion per frame (moves, stills)",
    "refs/r10/strips.json": "r10 motion strip for a signature move (data)",
    "refs/r11/motion.json": "r11 measured motion per frame (moves, stills)",
    "refs/r11/strips.json": "r11 motion strip for a signature move (data)",
    "refs/r12/motion.json": "r12 measured motion per frame (moves, stills)",
    "refs/r12/strips.json": "r12 motion strip for a signature move (data)",
    "refs/r13/motion.json": "r13 measured motion per frame (moves, stills)",
    "refs/r13/strips.json": "r13 motion strip for a signature move (data)",
    "refs/r14/motion.json": "r14 measured motion per frame (moves, stills)",
    "refs/r14/strips.json": "r14 motion strip for a signature move (data)",
    "refs/r15/motion.json": "r15 measured motion per frame (moves, stills)",
    "refs/r15/strips.json": "r15 motion strip for a signature move (data)",
    "refs/r16/motion.json": "r16 measured motion per frame (moves, stills)",
    "refs/r16/strips.json": "r16 motion strip for a signature move (data)",
    "refs/r17/motion.json": "r17 measured motion per frame (moves, stills)",
    "refs/r17/strips.json": "r17 motion strip for a signature move (data)",
    "refs/r18/motion.json": "r18 measured motion per frame (moves, stills)",
    "refs/r18/strips.json": "r18 motion strip for a signature move (data)",
    "refs/r19/motion.json": "r19 measured motion per frame (moves, stills)",
    "refs/r19/strips.json": "r19 motion strip for a signature move (data)",
    "refs/r20/motion.json": "r20 measured motion per frame (moves, stills)",
    "refs/r20/strips.json": "r20 motion strip for a signature move (data)",
    "refs/r21/motion.json": "r21 measured motion per frame (moves, stills)",
    "refs/r21/strips.json": "r21 motion strip for a signature move (data)",
    "refs/r22/motion.json": "r22 measured motion per frame (moves, stills)",
    "refs/r22/strips.json": "r22 motion strip for a signature move (data)",
    "fonts/Anton-Regular.ttf": "font (OFL): Anton-Regular.ttf",
    "fonts/OFL-RubikDirt.txt": "SIL Open Font License",
    "lib/techniques/INDEX.md": "runtime: lib/techniques",
    "fonts/Inter-Variable.ttf": "font (OFL): Inter-Variable.ttf",
    "lib/techniques/check.mjs": "runtime: lib/techniques",
    "lib/techniques/tokens.js": "runtime: lib/techniques",
    "refs/r04/strips_full.jpg": "r04 motion strip / tracked curve for a signature move (image)",
    "refs/r07/strips_only.jpg": "r07 motion strip for a signature move (image)",
    "refs/r08/strips_only.jpg": "r08 motion strip for a signature move (image)",
    "refs/r09/strips_only.jpg": "r09 motion strip for a signature move (image)",
    "refs/r10/strips_only.jpg": "r10 motion strip for a signature move (image)",
    "refs/r11/strips_only.jpg": "r11 motion strip for a signature move (image)",
    "refs/r12/strips_only.jpg": "r12 motion strip for a signature move (image)",
    "refs/r13/strips_only.jpg": "r13 motion strip for a signature move (image)",
    "refs/r14/strips_only.jpg": "r14 motion strip for a signature move (image)",
    "refs/r15/strips_only.jpg": "r15 motion strip for a signature move (image)",
    "refs/r16/strips_only.jpg": "r16 motion strip for a signature move (image)",
    "refs/r17/strips_only.jpg": "r17 motion strip for a signature move (image)",
    "refs/r18/strips_only.jpg": "r18 motion strip for a signature move (image)",
    "refs/r19/strips_only.jpg": "r19 motion strip for a signature move (image)",
    "refs/r20/strips_only.jpg": "r20 motion strip for a signature move (image)",
    "refs/r21/strips_only.jpg": "r21 motion strip for a signature move (image)",
    "refs/r22/strips_only.jpg": "r22 motion strip for a signature move (image)",
    "techniques/doc-camera.md": "technique: Documentary camera over flat layers (truck, push, drift)",
    "techniques/live-insert.md": "technique: Live inserts (hands, actions, cutaways)",
    "techniques/shape-chain.md": "technique: Shape-chain transitions (the next scene lives inside a shape of this one)",
    "fonts/OFL-ArchivoBlack.txt": "SIL Open Font License",
    "fonts/OFL-CourierPrime.txt": "SIL Open Font License",
    "techniques/print-finish.md": "technique: Print finish (paper grain, light, margins)",
    "fonts/CourierPrime-Bold.ttf": "font (OFL): CourierPrime-Bold.ttf",
    "fonts/OFL-KaushanScript.txt": "SIL Open Font License",
    "fonts/RubikDirt-Regular.ttf": "font (OFL): RubikDirt-Regular.ttf",
    "techniques/blur-rack-cut.md": "technique: Blur cut and rack focus",
    "techniques/type-in-scene.md": "technique: Type that lives in the scene (lit, extruded, laid out in space)",
    "lib/techniques/doc-camera.js": "runtime: lib/techniques",
    "techniques/chart-map-draw.md": "technique: Charts and maps as objects that draw on",
    "techniques/cutout-collage.md": "technique: Cut-out collage (people and props as paper cut-outs)",
    "techniques/vo-word-reveal.md": "technique: Word-by-word VO text (the narrator's words appear as they are spoken)",
    "techniques/whip-spin-wipe.md": "technique: Whip, spin and tilt-away (fast moves that jump worlds)",
    "fonts/OFL-PlayfairDisplay.txt": "SIL Open Font License",
    "lib/techniques/shape-chain.js": "runtime: lib/techniques",
    "techniques/ai-period-scene.md": "technique: ai-period-scene",
    "techniques/triptych-panels.md": "technique: triptych-panels",
    "fonts/ArchivoBlack-Regular.ttf": "font (OFL): ArchivoBlack-Regular.ttf",
    "fonts/CourierPrime-Regular.ttf": "font (OFL): CourierPrime-Regular.ttf",
    "lib/techniques/print-finish.js": "runtime: lib/techniques",
    "techniques/home-base-return.md": "technique: Home base and return (a place or object we come back to)",
    "techniques/kinetic-word-hit.md": "technique: Kinetic word hits (drop, slide, slam)",
    "techniques/mixed-frame-rate.md": "technique: Mixed frame rate (designed shots on 2s, live shots on 1s)",
    "techniques/mixed-type-stack.md": "technique: Mixed-type stack with one red key word",
    "techniques/mood-flash-drain.md": "technique: Mood flashes and colour drain",
    "techniques/paper-desk-stage.md": "technique: Paper desk stage (top-down surface with themed props)",
    "techniques/pull-back-reveal.md": "technique: Pull-back reveal (open tight, pull out to the whole picture)",
    "techniques/type-on-write-on.md": "technique: Typewriter, label type-on and script write-on",
    "fonts/KaushanScript-Regular.ttf": "font (OFL): KaushanScript-Regular.ttf",
    "techniques/article-highlight.md": "technique: article-highlight",
    "techniques/highlighter-marks.md": "technique: Highlighter marks (box, marker, bar, underline)",
    "techniques/paper-cut-diorama.md": "technique: paper-cut-diorama",
    "techniques/paper-tags-stamps.md": "technique: Paper tags, tape and stamps (labels as physical objects)",
    "techniques/prop-curtain-wipe.md": "technique: Prop wipes (a curtain made of something in the story)",
    "lib/techniques/chart-map-draw.js": "runtime: lib/techniques",
    "lib/techniques/cutout-collage.js": "draws layered pictures as paper cut-outs: sticker border, shadow, duotone tint, boil, layer slide-in",
    "lib/techniques/vo-word-reveal.js": "runtime: lib/techniques",
    "lib/techniques/whip-spin-wipe.js": "runtime: lib/techniques",
    "techniques/counter-digit-roll.md": "technique: Counters, dates and digit rolls",
    "techniques/photo-card-entrance.md": "technique: Photo and card entrances (polaroids, frames, clippings arrive physically)",
    "fonts/PlayfairDisplay-Variable.ttf": "font (OFL): PlayfairDisplay-Variable.ttf",
    "lib/techniques/mixed-frame-rate.js": "runtime: lib/techniques",
    "lib/techniques/mixed-type-stack.js": "runtime: lib/techniques",
    "lib/techniques/mood-flash-drain.js": "runtime: lib/techniques",
    "lib/techniques/paper-desk-stage.js": "runtime: lib/techniques",
    "lib/techniques/pull-back-reveal.js": "runtime: lib/techniques",
    "lib/techniques/type-on-write-on.js": "runtime: lib/techniques",
    "lib/techniques/highlighter-marks.js": "runtime: lib/techniques",
    "lib/techniques/paper-tags-stamps.js": "runtime: lib/techniques",
    "techniques/block-caps-over-scene.md": "technique: block-caps-over-scene",
    "lib/techniques/counter-digit-roll.js": "runtime: lib/techniques",
    "lib/techniques/photo-card-entrance.js": "runtime: lib/techniques",
    "techniques/flat-colour-hero-object.md": "technique: flat-colour-hero-object",
    "fonts/PlayfairDisplay-Italic-Variable.ttf": "font (OFL): PlayfairDisplay-Italic-Variable.ttf"
  },
  "fonts": [
    {
      "use": "statements in caps, dates, counters, titles (r03 r04 r05 r06)",
      "file": "fonts/ArchivoBlack-Regular.ttf",
      "role": "display_heavy",
      "family": "Archivo Black",
      "licence": "OFL",
      "weights": [
        400
      ],
      "tracking": -0.01
    },
    {
      "use": "condensed caps headlines and word stacks with grunge (r01 r02 r06)",
      "file": "fonts/Anton-Regular.ttf",
      "role": "display_condensed",
      "family": "Anton",
      "licence": "OFL",
      "weights": [
        400
      ],
      "tracking": 0
    },
    {
      "use": "narration words in italic, emotional key words in bold/black italic red (r01 r02 r03 r04)",
      "file": [
        "fonts/PlayfairDisplay-Variable.ttf",
        "fonts/PlayfairDisplay-Italic-Variable.ttf"
      ],
      "role": "serif_voice",
      "family": "Playfair Display",
      "licence": "OFL",
      "weights": [
        400,
        700,
        900
      ],
      "tracking": 0
    },
    {
      "use": "connector words, labels, annotations, margin metadata (r01 r04)",
      "file": "fonts/Inter-Variable.ttf",
      "role": "body",
      "family": "Inter",
      "licence": "OFL",
      "weights": [
        400,
        600
      ],
      "tracking": 0
    },
    {
      "use": "typewriter facts over charts (r03 looked like Special Elite; Courier Prime is the OFL pick)",
      "file": [
        "fonts/CourierPrime-Regular.ttf",
        "fonts/CourierPrime-Bold.ttf"
      ],
      "role": "typewriter",
      "family": "Courier Prime",
      "licence": "OFL",
      "weights": [
        400,
        700
      ],
      "tracking": 0
    },
    {
      "use": "one handwritten flourish on the money/scale word (r06)",
      "file": "fonts/KaushanScript-Regular.ttf",
      "role": "script",
      "family": "Kaushan Script",
      "licence": "OFL",
      "weights": [
        400
      ],
      "tracking": 0
    },
    {
      "use": "distressed ink stamps (r04 'WWII'), at ~85% opacity",
      "file": "fonts/RubikDirt-Regular.ttf",
      "role": "stamp",
      "family": "Rubik Dirt",
      "licence": "OFL",
      "weights": [
        400
      ],
      "tracking": 0.02
    }
  ],
  "camera": {
    "rules": [
      "every hold has a slow push or drift (r01 r03 r04 r06)",
      "open on a pull-back from a tight detail in most hooks (r01 r02 r03), front-loaded ease",
      "go through shapes to change scene inside a chapter (r03 window, hands, dot; r04 painting)",
      "truck along type laid out in space; side-scroll with a walking character (r03)",
      "parallax: collage layers move at their own speeds (r04)",
      "rolls are allowed and left slightly off level (r04 painting -12 deg, return settles at ~-8 deg)",
      "designed camera moves on 2s; motion blur on every fast move"
    ],
    "push_zoom": {
      "refs": "r04 ~1.03 hold push, r06 1.04->1.40, r03 window zoom-through 7.6x",
      "range": [
        1.03,
        7.6
      ]
    },
    "pullback_zoom": {
      "refs": "r02 0.98->0.34, r01 0.99->0.42, r03 0.98->0.45, r02 cell 1.00->0.47, r01 end 1.00->0.84",
      "range": [
        0.34,
        0.84
      ]
    }
  },
  "easing": {
    "rack": {
      "use": "blur rack to sharp",
      "from": "r04 lit-wall-date-rack",
      "bezier": [
        0.25,
        0.35,
        0,
        0.32
      ],
      "samples": [
        0,
        0.17,
        0.36,
        0.48,
        0.56,
        0.63,
        0.7,
        0.79,
        0.88,
        0.98,
        1
      ],
      "rmse_note": "blur mode, rmse 0.019",
      "measured_ms": 567
    },
    "drain": {
      "use": "colour drain: hang, then fall with the word",
      "from": "r05 colour-drain",
      "bezier": [
        0.52,
        0.43,
        0.67,
        -0.13
      ],
      "samples": [
        0,
        0.06,
        0.16,
        0.16,
        0.18,
        0.21,
        0.26,
        0.34,
        0.42,
        0.72,
        1
      ],
      "rmse_note": "settle mode, rmse 0.026",
      "measured_ms": 833
    },
    "truck": {
      "use": "camera reading a line of type; chart line draw",
      "from": "r03 headline-truck",
      "bezier": [
        0.32,
        0.33,
        0.3,
        0.88
      ],
      "samples": [
        0,
        0.11,
        0.29,
        0.47,
        0.64,
        0.76,
        0.85,
        0.9,
        0.95,
        0.98,
        1
      ],
      "rmse_note": "camera mode, rmse 0.005",
      "measured_ms": 2233
    },
    "tunnel": {
      "use": "anticipation then bloom (dips negative first)",
      "from": "r06 paper-cut-tunnel-bloom",
      "bezier": [
        0.61,
        -0.51,
        0.18,
        0.61
      ],
      "samples": [
        0,
        -0.08,
        -0.12,
        -0.11,
        0.09,
        0.41,
        0.66,
        0.79,
        0.85,
        0.92,
        1
      ],
      "rmse_note": "settle mode, rmse 0.013",
      "measured_ms": 688
    },
    "curtain": {
      "use": "prop curtain wipes",
      "from": "r04 cloud-part-reveal",
      "bezier": [
        0.4,
        0.33,
        0.48,
        0.91
      ],
      "samples": [
        0,
        0.11,
        0.19,
        0.36,
        0.51,
        0.64,
        0.78,
        0.87,
        0.93,
        0.97,
        1
      ],
      "rmse_note": "wipe mode, rmse 0.014",
      "measured_ms": 667
    },
    "card_fly": {
      "use": "photo/polaroid rise; word entrances",
      "from": "r02 polaroid-fly-in",
      "bezier": [
        0.39,
        0.47,
        0.45,
        0.86
      ],
      "samples": [
        0,
        0.14,
        0.27,
        0.41,
        0.58,
        0.7,
        0.79,
        0.87,
        0.93,
        0.97,
        1
      ],
      "rmse_note": "enter mode on y, rmse 0.007",
      "measured_ms": 733
    },
    "dot_iris": {
      "use": "iris from a dot",
      "from": "r03 dot-iris",
      "bezier": [
        0.19,
        1.15,
        0.09,
        1.01
      ],
      "samples": [
        0,
        0.6,
        0.91,
        0.99,
        1,
        1,
        1.01,
        1.01,
        1.01,
        1.01,
        1
      ],
      "rmse_note": "iris mode, rmse 0.005",
      "measured_ms": 800
    },
    "pullback": {
      "use": "default pull-back / any front-loaded camera settle",
      "from": "r01 blur-pullback-reveal",
      "bezier": [
        0.15,
        0.49,
        0.1,
        0.93
      ],
      "samples": [
        0,
        0.37,
        0.62,
        0.76,
        0.84,
        0.89,
        0.93,
        0.95,
        0.97,
        0.99,
        1
      ],
      "rmse_note": "camera mode, rmse 0.002",
      "measured_ms": 1217
    },
    "tag_slap": {
      "use": "tags, stamps, digits landing",
      "from": "r06 tag-slap-counter",
      "bezier": [
        0.34,
        0.94,
        0.23,
        1.04
      ],
      "samples": [
        0,
        0.29,
        0.57,
        0.8,
        0.91,
        0.97,
        1,
        1,
        1,
        1,
        1
      ],
      "rmse_note": "enter mode, rmse 0.001",
      "measured_ms": 562
    },
    "write_on": {
      "use": "script write-on (fast start)",
      "from": "r06 script-write-on",
      "bezier": [
        0.32,
        1.16,
        0.83,
        0.86
      ],
      "samples": [
        0,
        0.29,
        0.53,
        0.68,
        0.77,
        0.84,
        0.91,
        0.94,
        0.94,
        0.96,
        1
      ],
      "rmse_note": "wipe mode, rmse 0.012",
      "measured_ms": 1062
    },
    "desk_push": {
      "use": "near-linear desk push",
      "from": "r06 desk-tablet-push",
      "bezier": [
        0.28,
        0.71,
        0.51,
        0.43
      ],
      "samples": [
        0,
        0.22,
        0.36,
        0.46,
        0.54,
        0.6,
        0.66,
        0.71,
        0.79,
        0.91,
        1
      ],
      "rmse_note": "camera mode, rmse 0.010",
      "measured_ms": 1188
    },
    "hole_iris": {
      "use": "fast iris from an object gap",
      "from": "r03 hand-hole-iris",
      "bezier": [
        0.28,
        0.92,
        0.07,
        1.05
      ],
      "samples": [
        0,
        0.38,
        0.74,
        0.91,
        0.97,
        1,
        1.01,
        1.01,
        1,
        1,
        1
      ],
      "rmse_note": "iris mode, rmse 0.004",
      "measured_ms": 567
    },
    "tilt_away": {
      "use": "accelerating exits",
      "from": "r02 screen-tilt-away",
      "bezier": [
        0.69,
        0.36,
        0.46,
        0.49
      ],
      "samples": [
        0,
        0.04,
        0.11,
        0.18,
        0.26,
        0.36,
        0.51,
        0.65,
        0.81,
        0.87,
        1
      ],
      "rmse_note": "camera mode, rmse 0.015",
      "measured_ms": 733
    },
    "word_drop": {
      "use": "heavy word drop with 6% overshoot",
      "from": "r05 drop-blur-word",
      "bezier": [
        0.24,
        -0.02,
        0.26,
        1.38
      ],
      "samples": [
        0,
        0.08,
        0.34,
        0.61,
        0.78,
        0.95,
        1.05,
        1.06,
        1.04,
        1.01,
        1
      ],
      "rmse_note": "enter mode (y_pct forced), rmse 0.017",
      "measured_ms": 400
    },
    "frame_slam": {
      "use": "picture frames and big cards flying in",
      "from": "r01 frame-slam-settle",
      "bezier": [
        0.14,
        0.85,
        0.42,
        0.92
      ],
      "samples": [
        0,
        0.42,
        0.63,
        0.76,
        0.84,
        0.89,
        0.92,
        0.95,
        0.97,
        0.99,
        1
      ],
      "rmse_note": "camera mode, rmse 0.003",
      "measured_ms": 967
    },
    "tape_slide": {
      "use": "late, fast slide (tape strips)",
      "from": "r02 tape-ticker-label",
      "bezier": [
        0.89,
        -0.02,
        0.11,
        0.01
      ],
      "samples": [
        0,
        0,
        0,
        0,
        0,
        0.15,
        0.44,
        0.61,
        0.75,
        0.88,
        1
      ],
      "rmse_note": "enter mode, rmse 0.005",
      "measured_ms": 700
    },
    "object_iris": {
      "use": "iris from the centre of a hero object (jump then steady)",
      "from": "r04 painting-to-photo-iris",
      "bezier": [
        0,
        0.45,
        1,
        1.01
      ],
      "samples": [
        0,
        0.3,
        0.42,
        0.5,
        0.56,
        0.65,
        0.76,
        0.83,
        0.89,
        0.94,
        1
      ],
      "rmse_note": "iris mode, rmse 0.018",
      "measured_ms": 733
    },
    "label_settle": {
      "use": "annotations typing on during a pull-back (pixel settle)",
      "from": "r04 annotation-type-on",
      "bezier": [
        0.72,
        0.18,
        0.29,
        0.32
      ],
      "samples": [
        0,
        0.03,
        0.06,
        0.1,
        0.16,
        0.31,
        0.5,
        0.66,
        0.79,
        0.9,
        1
      ],
      "rmse_note": "settle mode, rmse 0.002 (includes the slow pull-back)",
      "measured_ms": 933
    },
    "zoom_through": {
      "use": "push through a window/door",
      "from": "r03 window-zoom-through",
      "bezier": [
        0.05,
        -0.13,
        0.72,
        0.89
      ],
      "samples": [
        0,
        0.03,
        0.16,
        0.28,
        0.39,
        0.51,
        0.63,
        0.75,
        0.85,
        0.94,
        1
      ],
      "rmse_note": "camera mode, rmse 0.007",
      "measured_ms": 1400
    },
    "caption_pairs": {
      "use": "caption reveal in word pairs",
      "from": "r06 photo-gold-caption",
      "bezier": [
        0,
        0.69,
        1,
        1.05
      ],
      "samples": [
        0,
        0.38,
        0.52,
        0.59,
        0.68,
        0.77,
        0.85,
        0.91,
        0.95,
        0.98,
        1
      ],
      "rmse_note": "wipe mode, rmse 0.019",
      "measured_ms": 938
    },
    "overshoot_pan": {
      "use": "pan/pull that passes ~29% and settles; once per video",
      "from": "r02 cell-pan-overshoot",
      "bezier": [
        0.33,
        1.85,
        0.39,
        1.22
      ],
      "samples": [
        0,
        0.55,
        0.95,
        1.18,
        1.28,
        1.29,
        1.21,
        1.13,
        1.11,
        1.05,
        1
      ],
      "rmse_note": "camera mode, rmse 0.021",
      "measured_ms": 1433
    },
    "pullback_slow": {
      "use": "long opener pull-back + pan (on 2s)",
      "from": "r02 pullback-pan-reveal",
      "bezier": [
        0.33,
        0.78,
        0.29,
        0.87
      ],
      "samples": [
        0,
        0.24,
        0.45,
        0.67,
        0.8,
        0.85,
        0.89,
        0.94,
        0.96,
        0.98,
        1
      ],
      "rmse_note": "camera mode, rmse 0.015",
      "measured_ms": 1833
    },
    "spin_pullback": {
      "use": "pull-back with roll",
      "from": "r03 rotate-pullback-reveal",
      "bezier": [
        0.2,
        0.28,
        0,
        0.95
      ],
      "samples": [
        0,
        0.26,
        0.58,
        0.74,
        0.83,
        0.89,
        0.93,
        0.96,
        0.98,
        0.99,
        1
      ],
      "rmse_note": "camera mode, rmse 0.002",
      "measured_ms": 1000
    },
    "headline_slide": {
      "use": "word-stepped headline slide",
      "from": "r01 headline-slide-blur",
      "bezier": [
        0.08,
        0,
        0,
        0.64
      ],
      "samples": [
        0,
        0.27,
        0.45,
        0.54,
        0.68,
        0.75,
        0.81,
        0.85,
        0.91,
        0.98,
        1
      ],
      "rmse_note": "enter mode, rmse 0.012",
      "measured_ms": 767
    },
    "poster_pullback": {
      "use": "short end-of-beat pull-back, tiny overshoot",
      "from": "r01 poster-pullback",
      "bezier": [
        0.33,
        0.42,
        0,
        1.02
      ],
      "samples": [
        0,
        0.11,
        0.57,
        0.8,
        0.87,
        0.91,
        0.94,
        0.96,
        0.98,
        0.99,
        1
      ],
      "rmse_note": "camera mode, rmse 0.032",
      "measured_ms": 617
    }
  },
  "format": {
    "fps": 30,
    "sizes": {
      "vertical": [
        1080,
        1920
      ],
      "landscape": [
        1920,
        1080
      ]
    },
    "default": "vertical",
    "anim_fps": {
      "live_shots": 30,
      "alt_whole_reel": 16,
      "designed_shots": 15
    },
    "fps_note": "containers: 30 fps in 4/6 (r02 r03 r04 r05), 60 in r01, 16 in r06. Designed/camera shots on 2s in r02 (~55% of moving shots) and the r03 truck; r06 is 16 fps throughout; r01's smooth 60 fps is the least Vox-like. Choice: 30 fps container, designed shots on 2s, live inserts on 1s (or the whole reel at 16 fps).",
    "duration_s": {
      "note": "r05 counted once (11.63 s; the file plays it twice; aggregate.json's 20.18 median counts 23.29). r06 (10 s) and r04 end unresolved; r02/r03 at ~40 s hold up because each beat has a new world. Target is a choice.",
      "target": [
        15,
        40
      ],
      "refs_max": 40.87,
      "refs_min": 10.01,
      "refs_p25": 12.31,
      "refs_p75": 34.07,
      "sweet_spot": [
        20,
        30
      ],
      "refs_median": 15.71
    },
    "aspect_counts": {
      "9:16": 6
    }
  },
  "rhythm": {
    "shot_ms": {
      "max": 5670,
      "p25": 1710,
      "p75": 3220,
      "refs": "n=53 shots, excluding r05's repeated copy and r04's black tail; longest 5.67 s (r03 desk + chart, kept alive by the push)",
      "median": 2260
    },
    "hard_cuts": "allowed and normal between worlds (r01 5, r02 9 incl. 2 flash frames, r03 5, r04 2); inside a chapter chain shapes instead",
    "hits_per_s": {
      "refs": "median 0.435, p25 0.4, p75 0.69, max 0.8 (n=6, all with VO + bed); the no-VO target is a choice (r02 case: add soft paper/air sounds when there is no voice)",
      "target_no_vo": 0.9,
      "target_with_vo": 0.5,
      "tolerance_with_vo": [
        0.4,
        0.8
      ]
    },
    "shots_per_s": {
      "refs": "median 0.42 (r05 counted once)",
      "target": 0.42,
      "tolerance": [
        0.34,
        0.5
      ]
    },
    "still_ratio": {
      "refs": "median 0.174, p25 0.08, p75 0.398 (n=6); r06 0.006 (16 fps, always moving), r01 0.45 (poster holds)",
      "target": 0.17,
      "tolerance": [
        0.06,
        0.4
      ]
    },
    "first_move_s": {
      "max": 0.3,
      "refs": "6/6 refs are moving by 0.3 s (r04 0.05, r05 0.05, r06 0, r01 0.2, r02 0.3, r03 0.3)"
    },
    "move_median_ms": {
      "refs": "median 700, p25 630, p75 933 (n=6)",
      "target": 700,
      "tolerance": [
        600,
        950
      ]
    }
  },
  "palette": {
    "news-doc": {
      "refs": [
        "r07",
        "r10",
        "r15",
        "r18"
      ],
      "rule": "dark footage + white article cards; yellow marker only for highlights",
      "black": "#050505",
      "paper": "#ffffff",
      "marker": "#ffe14a",
      "data_red": "#d10f1c",
      "serif_ink": "#111111",
      "accent_orange": "#ff6a13"
    },
    "paper-desk": {
      "ink": "#161717",
      "blue": "#133b6b",
      "gold": "#af7c00",
      "refs": [
        "r03",
        "r06",
        "r02"
      ],
      "rule": "light paper surface, black ink, ONE red accent for the key word/tag/line; highlighter yellow only for marks; themed cloth/flag colours may enter as props",
      "paper": "#e0e1df",
      "ink_soft": "#848a8b",
      "red_paper": "#700a11",
      "accent_red": "#b32529",
      "data_green": "#004b00",
      "grid_paper": "#b3b0aa",
      "chalk_board": "#1b1c19",
      "highlighter": "#e0a704"
    },
    "photo_rule": "real photos and AI period plates bring their own colour; graphics stay in the palette",
    "accent_rule": "red is the accent in 6/6 refs (r01 #8a2e1b, r02 #b91617/#c13437, r03 #b32529, r04 #e43f16, r05 #850000, r06 #700a11). One red thing per screen. Highlighter yellow (r03 #e0a704) / gold caption (r06 #af7c00) is the only second colour and only for marks.",
    "flat-colour-3d": {
      "refs": [
        "r08",
        "r09",
        "r14",
        "r20"
      ],
      "rule": "one saturated field per idea, one hero object, one italic word",
      "white": "#ffffff",
      "sky_blue": "#2f6bd8",
      "field_red": "#e0201a",
      "field_blue": "#1a5cff",
      "field_yellow": "#f2b818"
    },
    "editorial-poster": {
      "grey": "#a99d90",
      "refs": [
        "r01"
      ],
      "rule": "alternate dark cinematic posters and cream paper posters (switch with a white bloom flash); black highlighter box; red serif for the emotional word",
      "rust": "#cb6944",
      "black": "#040201",
      "brown": "#33221b",
      "cream": "#f9eed7",
      "stone": "#d3c8b8",
      "grey_dark": "#716a5f",
      "accent_red": "#8a2e1b"
    },
    "cinematic-archive": {
      "lamp": "#d5854a",
      "refs": [
        "r02",
        "r04",
        "r03"
      ],
      "rule": "warm browns and sepia, black-and-white archive photos, one hot red accent per screen; type lit by the scene's light",
      "brown": "#5a4439",
      "cream": "#e9e5df",
      "sepia": "#88583f",
      "stone": "#b9aea4",
      "stamp_red": "#c15749",
      "wood_dark": "#382720",
      "accent_red": "#e43f16",
      "near_black": "#110c0b",
      "archive_grey": "#716f6e"
    },
    "ai-cinematic-story": {
      "refs": [
        "r11",
        "r16",
        "r17",
        "r19",
        "r21",
        "r22"
      ],
      "rule": "muted cinematic plates, ONE accent pops (red robe, green money), block caps yellow or white with black shadow",
      "amber": "#c98a3a",
      "shadow": "#160c10",
      "parchment": "#e8d3a6",
      "accent_red": "#c8141e",
      "caps_yellow": "#ffd21a"
    }
  },
  "version": "2.2.0",
  "sub_looks": [
    "paper-desk",
    "cinematic-archive",
    "editorial-poster",
    "ai-cinematic-story",
    "news-doc",
    "flat-colour-3d"
  ],
  "timing_ms": {
    "iris": [
      567,
      800
    ],
    "rack": 567,
    "tape": 700,
    "whip": 267,
    "drain": 833,
    "truck": 2233,
    "source": "per-reel cases r01-r06; move median = median of per-reel move medians (630-933); sig move stats n=33",
    "word_vo": [
      150,
      450
    ],
    "card_fly": 733,
    "tag_land": 340,
    "tag_slap": 562,
    "bar_label": 750,
    "stamp_pop": 100,
    "word_pair": 250,
    "flash_wash": [
      250,
      350
    ],
    "frame_slam": 967,
    "word_stack": 450,
    "letter_fade": 40,
    "move_median": 700,
    "letter_label": 70,
    "name_tag_pop": 200,
    "pullback_end": 617,
    "script_write": 1062,
    "sig_move_p25": 667,
    "sig_move_p75": 1000,
    "zoom_through": 1400,
    "highlight_box": 550,
    "invert_frames": 1,
    "pullback_open": [
      1000,
      1833
    ],
    "highlight_step": 250,
    "chart_line_draw": 2000,
    "flash_spike_gap": 167,
    "sig_move_median": 767,
    "letter_typewriter": 50,
    "bed_dip_before_hit": 300,
    "swing_hang_in_place": 330,
    "digit_roll_per_digit": 150,
    "spin_carry_deg_per_s": 40
  },
  "techniques": [
    "pull-back-reveal",
    "shape-chain",
    "whip-spin-wipe",
    "blur-rack-cut",
    "mood-flash-drain",
    "prop-curtain-wipe",
    "highlighter-marks",
    "paper-desk-stage",
    "photo-card-entrance",
    "paper-tags-stamps",
    "chart-map-draw",
    "doc-camera",
    "cutout-collage",
    "vo-word-reveal",
    "mixed-type-stack",
    "type-in-scene",
    "type-on-write-on",
    "counter-digit-roll",
    "kinetic-word-hit",
    "mixed-frame-rate",
    "print-finish",
    "live-insert",
    "home-base-return",
    "ai-period-scene",
    "block-caps-over-scene",
    "article-highlight",
    "flat-colour-hero-object",
    "triptych-panels",
    "paper-cut-diorama"
  ],
  "type_scale": {
    "note": "measured: hook headline ~70% of frame width (r01), question/type blocks ~45% of width (r04, r06), key word ~3x connectors. Heights are a choice: the refs' narration words were not measured; 0.032 is our phone-readability minimum. Margin metadata (r01, 4-6 px) is decorative and exempt.",
    "unit": "fraction of frame height (9:16)",
    "vertical": {
      "label": 0.022,
      "display": 0.09,
      "narration": 0.032,
      "statement": 0.05,
      "hero_block_width_frac": [
        0.45,
        0.7
      ]
    },
    "landscape": {
      "label": 0.03,
      "display": 0.13,
      "narration": 0.045,
      "statement": 0.07
    }
  },
  "description": "Voice-led editorial explainers: paper and print collage, archival photos, charts and tags as physical objects on a desk, highlighter marks on the point, shape-chained transitions and a documentary camera over flat layers, animated partly on 2s. Sound effects only (no music). Built from 22 analysed reference reels (AI-scene history stories, news-documentaries and flat-colour list promos added in v2.2.0).",
  "transitions": {
    "hard-cut": {
      "ms": 0,
      "how": "between worlds, on a dip-then-hit"
    },
    "spin-wipe": {
      "ms": 1250,
      "how": "rotation carries across the cut into a rotating prop (r06)"
    },
    "whip-blur": {
      "ms": 267,
      "how": "directional blur ~8 frames between two worlds (r02)"
    },
    "shape-iris": {
      "ms": [
        567,
        800
      ],
      "how": "circle from a meaningful shape (dot, hands, painting centre), nearly done by 250 ms (r03, r04)"
    },
    "invert-flash": {
      "ms": 33,
      "how": "one negative frame for a mood change (r05)"
    },
    "prop-curtain": {
      "ms": [
        300,
        830
      ],
      "how": "clouds/panel/paper curl wipe (r02 r03 r04)"
    },
    "zoom-through": {
      "ms": 1400,
      "how": "push ~7.6x into a window; interior scene waits inside (r03)"
    },
    "blur-cut-rack": {
      "ms": 567,
      "how": "land blurred 85 px and rack sharp (r04)"
    },
    "eyepiece-wipe": {
      "ms": 270,
      "how": "ring slides in and frames the new image (r03)"
    },
    "white-bloom-flash": {
      "ms": 350,
      "how": "two 1-frame spikes 167 ms apart + wash (r01, r02)"
    }
  },
  "techniques_planned_code": [
    "pull-back-reveal",
    "shape-chain",
    "whip-spin-wipe",
    "mood-flash-drain",
    "highlighter-marks",
    "paper-desk-stage",
    "photo-card-entrance",
    "paper-tags-stamps",
    "chart-map-draw",
    "doc-camera",
    "vo-word-reveal",
    "mixed-type-stack",
    "type-on-write-on",
    "counter-digit-roll",
    "mixed-frame-rate",
    "print-finish",
    "cutout-collage"
  ]
}
```

## recipe.md
# Vox Explainer

Voice-led explainers of 15-40 s, vertical first. The story is told with paper and print: archival photos and
polaroids that fly onto a desk, numbers on paper labels, torn name tags, chart cards that draw themselves, a
highlighter on the key words, and one red word per line. Scenes pass through each other (a window, a dot, a
painting), the camera always leans in, and designed shots move on 2s for a handmade feel. Sound is effects only (no
music): low hits on new worlds, paper and air for objects, nothing under the words.

## Taste library (show it first)
`taste/` holds small stills of the strongest shots from this style's reference reels; `taste/index.csv` lists each one
(id, category, reel, time, what it shows). Categories: 3d-camera, data, logo-end, map-archive, other, transition, type, ui
(v001-v035) and, from v2.2.0 (v036+, picked by eye), hook-title, ai-scene, paper-desk, news-doc, flat-colour, data, end.
1. Before planning, pick 3–5 frames whose category and look fit the user's brief, show them (full paths, numbered, one
   line each on why) and ask which one is the main look. Wait for the pick.
2. Write the picked ids in TASTE.md §2 with what to take from each: light, colour, type, density, camera, transition.
3. When building, open the picked frames again and compare the storyboard frames against them.
They are taste targets only: never copy their text, people, logos, products or topics.

Built from 22 analysed reference explainers (history and origin stories, art backstories, money stories, news-documentaries, AI-scene and flat-colour list promos; r07-r22 added in v2.2.0).

## The contact sheet (frames.jpg)
20 settled frames from the reference reels, each labelled with reel, time and the technique family it shows. It is
the quality bar: match its picture richness (real-looking period pictures, depth, light, one red accent, type set in
the scene). Never copy its topics, people, compositions or text; make your own for the user's topic. Some refs show
real people; that is not a licence to generate a real person's likeness (ASSETS.md). For motion, read the family's
technique file and `refs/rNN/` (full 4 fps sheets, strips, tracked curves).

## Looks
- **paper-desk**: top-down grid paper or themed cloth, props, window light.
- **cinematic-archive**: period scenes, a lit wood corridor, sepia and black-and-white archive photos.
- **editorial-poster**: dark posters and cream paper posters, condensed caps, red serif.

## Typical story
hook -> who/when -> context -> mechanism -> scale/data -> twist -> payoff line.

## Where to start (for the AI)
1. Read `DIRECTION.md` fully (principles, beat guide with frequencies, twist menu, never-list, planning steps).
2. Write the voice-over first; its word timings drive everything.
3. Open `techniques/INDEX.md`, pick 6-9 techniques, read their files.
4. Use the numbers in `style.json` (palette, fonts, easing, timing, rhythm, sfx events).
5. Plan the pictures with `ASSETS.md`: write the prompts, the user generates them, cut them into layers with
   `lib/layerize.py`. Plan sound with `sound.md`; build with `lib/`.
6. Check the result with `review.md` before showing anything. `cases/` has the 22 reference breakdowns.


## DIRECTION.md
# Vox Explainer: direction (the brain)

Read this before planning any video in this style. Numbers come from 6 analysed reference reels (cases/r01-r06.json; r07-r22 were added in v2.2.0, see section 10,
r02.md, r04.md; summary stats in style.json). r02, r03 (same creator), r04 and r06 are the core look. r01 (quote poster)
and r05 (meme hook) only lend transferable moves. Where a number is my choice rather than a measurement it says "choice";
where the cases could not measure it, it says "unclear".

## 1. Genre fit

Use it for: voice-led explainers of 15-40 s. History stories ("this invention came from a prison"), "why does X
happen", money and scale stories ("one man vs a whole country"), art/culture backstories, science and health facts,
business stories with a twist. Vertical 9:16 first (6/6 refs), 16:9 works with the same rules.

Don't use it for: product launches and UI demos (use saas-launch), talking-head edits, anything without a script that
says something specific (this style is a picture of the voice-over), pure mood pieces.

## 2. The feeling

A smart friend's research desk come to life. Evidence on paper, a camera that is always leaning in, one red word that
tells you what to feel, a twist that changes the colour of the world. Handmade and printed, not rendered.

Mood words: curious, tactile, archival, confident, a little theatrical at the twist.
Must NOT feel like: a slideshow of AI images with captions, a TikTok meme edit, a corporate infographic, a news ticker.

## 3. Principles and why

1. **The voice is the clock.** Words appear when they are spoken (150-450 ms per word: r01, r02, r03, r06); scenes
   change on sentence boundaries. Why: the viewer reads and hears the same thing, so dense facts feel easy.
2. **One hero object and one loud word per beat.** r02 puts at most one display word on each scene ("Inventions/Labs",
   "THIS ONE", "BILLIONS"); r06 makes each beat one object (tablet, label, bill fan, flag desk, photo). Why: a 40 s
   story never feels crowded when each beat has one thing to look at.
3. **Red is the only accent.** 6/6 refs use a red for the key word, tag, line or stamp (r04 #e43f16, r03 #b32529...);
   a highlighter yellow/gold appears only as marks (r03, r06). Why: the red word is the emotion of the sentence; a
   second accent would split it.
4. **Facts are objects.** Numbers are paper labels corrected by a slapped tag (r06), charts are cards on a desk (r03),
   names are torn-paper tags (r03), dates sit on a lit wall (r04), headlines get a highlighter (r01, r03). Why:
   physical things feel like evidence; floating text feels like opinion.
5. **Scenes go through each other.** Inside a chapter the next scene lives inside a shape of this one: window, hands,
   dot, painting, eyepiece (r03, r04). Hard cuts are kept for world changes, always on a dip-then-hit. Why: continuity
   makes a list of facts feel like one story; the hard cut then means "something changed".
6. **The camera never stops.** Still ratio median 0.17 (p25 0.08, p75 0.40); r06 is at 0.006, r03 at 0.08. Every hold
   gets a slow push or drift; hooks open on a front-loaded pull-back (r01, r02, r03). Why: a documentary camera leaning
   in keeps tension in long holds that a still frame loses.
7. **Handmade texture on purpose.** Designed shots on 2s (r02, ~55% of moving shots), or the whole reel at 16 fps (r06);
   paintings hang crooked (r04 -12 deg); tape, grain, window shadows. Why: the stepping and imperfection read as
   crafted paper collage, not stock motion graphics.
8. **Sound marks worlds, the voice carries words.** Low hits only for new worlds, after a ~300 ms dip (r03 x5, r04 x2);
   whooshes for objects that fly; nothing under each word (r02, r04). Why: sparse, placed hits make each cut feel like
   a page turning; ticks under every word would fight the voice.

## 4. Beat skeleton (frequencies across the 6 refs)

Typical order: **hook -> who/when -> context -> mechanism -> scale/data -> twist -> payoff/close**. Counts are refs
that contain the beat (my classification of each case's beat list).

| beat | refs with it | typical length | notes |
|---|---|---|---|
| hook | 6/6 | 1.6-4.0 s (r03 3.5, r02 4.0, r04 2.5, r01 1.9, r06 1.1, r05 3.1 incl. twist) | moving by 0.3 s in 6/6 |
| who / when (name, face, date) | 5/6 (r02 r03 r04 r05 r06) | 1.9-5.2 s | a date is shown as display type in 4/6 (1780, 1840s, 1892, 2008) |
| context / problem | 4/6 (r01 r02 r03 r04) | 2-6 s | where and why it mattered |
| mechanism / how | 4/6 (r01 r02 r03 r04) | 2.3-6 s | hands, documents, a walk from door to door |
| scale / data | 4/6 (r02 r03 r05 r06) | 1.9-4.7 s | number on paper, chart card, money fan, comparison |
| twist / turn | 5/6 (r02 r03 r04 r05 r06) | 1.5-7 s | "but", "rejected", "he said no", archive jump |
| payoff / close line | 3/6 (r01 r02 r03) | 3-6 s | r04 ends on black, r06 mid-sentence, r05 loops: all three are flagged in their cases |
| product plug | 2/6 (r02 r03) | 4-5 s | off-style in both; never in this style (section 8) |

Duration: refs 10-41 s, median 15.7 s (r05 counted once). Choice: 15-40 s, sweet spot 20-30 s; over 30 s every beat
needs a new world (r02/r03 hold 40 s that way). Shot median 2.26 s (p25 1.71, p75 3.22, n=53).

## 5. Per-beat decision guide

For each beat: options with the refs that used them. Pick one, then check the twist menu.

### Hook (6/6)
- **Pull-back reveal from a tight detail** (r01 blurred headline, r02 empty wall corner, r03 red cross; 3/6): the best
  default. 1.0-1.8 s, zoom to 0.34-0.45, front-loaded. Title words already on top. See pull-back-reveal.
- **Contrast line** (r02 "labs... THIS ONE", r05 "twenty billion... he said NO"; 2/6): two worlds in 4 s, whip between
  them with a boom.
- **Question stack with one red word** (r04 "What if Fear could be turned into a Painting?"; 1/6) over a prop curtain
  (clouds part, 667 ms).
- **Push into the subject on the desk** (r06; 1/6): only if the subject object is strong (not a caricature).
- Rule: moving by 0.3 s, the loud word inside 2.5 s, the twist promised before 4 s (r02, r05).

### Who / when (5/6)
- **Date as an object**: digit roll (r05), lit on a wall with a red bar + blur rack (r04), rack from blur (r03),
  glitch-in (r02). See counter-digit-roll, type-in-scene.
- **Face as a card**: polaroid fly-in that flips to the "after" photo (r02), torn-paper name tag on the person (r03),
  portrait rising from the bottom (r05), cut-out with layers sliding in (r04).
- Use real, licensed/public-domain photos of real people; AI period plates only for scenes, never as fake portraits.

### Context / problem (4/6)
- A cinematic plate with a slow push and one display word (r02 prison cell, overshoot pan).
- Taped photos sliding onto grid paper, then a chart card (r03 1840s).
- Cut-out collage with parallax layers (r04 Norway sky).

### Mechanism / how (4/6)
- **Top-down live hands** with one italic serif word at a time (r02, r03); end with a shape-chain door (hands -> hole).
- **Side-scroller** walk past labelled doors (r03 autopsy room -> patient room).
- **Annotated object**: museum labels typed on around it while the camera pulls back (r04).

### Scale / data (4/6)
- **Number on paper corrected by a slapped tag** (r06 300 -> 381) + one script flourish ("Billion Dollars").
- **Chart card drawing on** while the camera pushes (r03 line, r03 falling area chart with typewriter caps).
- **Comparison set**: the other side of the comparison as a themed desk (r06 Greek flag with pens framing the words).
- **Spin into a rotating prop** for "lots of money" (r06 bill fan); the r02 neon screen only once, if at all.

### Twist / turn (5/6)
- **Colour drain** with only the red words left in colour (r05, 833 ms) + twist_hit after a dip.
- **Hard world change**: whip-blur + boom (r02), iris from the hero object into an archive pile with a red stamp (r04),
  invert or white flash (r05, r01).
- **Highlighter on the newspaper** that proves it (r03 vindication).
- The twist is the loudest sound of the video.

### Payoff / close (3/6 have it; required here)
- Callback: the hero object returns (r02 polaroid; r04 painting) with the closing line on it.
- Quote card with karaoke words + black highlighter box on the point, then an end pull-back to the whole poster (r01).
- One closing sentence in italic serif words in a beam of light (r03 moral).
- Hold the final card with text 1.5-2.5 s with a drift. Never black, never mid-sentence, never a product card.

## 6. Sub-looks (pick one home look per video; style.json -> palette)

| sub-look | refs | stage | use |
|---|---|---|---|
| paper-desk | r03, r06, r02 (graph paper scenes) | grid mat / graph paper / themed cloth, top-down, window light | data, money, documents, science |
| cinematic-archive | r02, r04, r03 | AI period plates, lit wood corridor, sepia, B&W archive photo piles | history and art stories |
| editorial-poster | r01 | dark poster <-> cream paper poster, condensed caps, red serif, margin metadata | quotes, ideas, lessons |

The core refs MIX looks: cinematic scenes for "where", the paper desk for "evidence". Choose a home look and visit the
other one for at most 1-2 beats.

Type: two voices. Narrator = small italic serif (Playfair Display Italic), one word at a time. Loud = heavy caps
(Archivo Black / Anton) or heavy italic serif, key word red, ~3x connector size. Labels/connectors in Inter. Typewriter
(Courier Prime) for recorded facts, one script (Kaushan Script) flourish max.

## 7. Twist menu (be creative, don't copy)

Pick 1-2 per video. Each changes the idea, not just the colours.
- **Home base and excursions**: one lit place you leave twice and return to with the payoff (r04 corridor).
- **Callback object**: the hook's object returns at the end, changed (r02 polaroid).
- **The surface is the subject**: the desk cloth is the country's flag, the medical cloth, the court paper (r06, r03).
- **Correction as drama**: the number is wrong first and gets a slapped tag (r06 300 -> 381).
- **Drain the world on the turn**: only the red words keep their colour (r05).
- **Every transition through an object**: plan the whole reel as a chain of doors (r03).
- **A sentence as a road**: lay the key sentence as one line in space and truck along it (r03).
- **Before/after flip**: a polaroid spins and lands on the "after" photo (r02).
- **Annotated like a museum**: tiny labels around the hero object (r04).
- **Crooked on purpose**: hang the hero object off level and keep it (r04).
- **16 fps everything**: the whole reel stepped like stop-motion (r06).
- **Scale by comparison**: show the other side as its own themed set (r06 Buffett vs Greece).

## 8. Never

- **No music.** Sound effects (and an optional quiet non-music ambience bed) only; see sound.md.
- No product plugs in another look: charcoal glass cards, laptop + search pill (r02, r03 endings), subscribe/like
  buttons (r05).
- No glowing eyes or meme menace effects (r05), no clip-art caricatures (r06 tablet), no big-head meme cut-outs.
- No misspelled labels (r04 "paster" for "pastel"): spell-check every string, including tiny annotations.
- No ending on black or mid-sentence with no closing line (r04, r06). End on a held card with the payoff line.
- No sound with no picture event (r04 14.35 bed accent); no ticks under every word (the voice carries the words).
- No second accent colour; no multi-colour neon type more than once (r02's neon screen is the exception, not the rule).
- No more than one loud display word per scene.
- No smooth 60 fps graphics everywhere (r01 is the least Vox-like); no linear zooms; no dead holds without drift.
- No fisheye or other foreign camera language more than once (r02).
- No AI-generated fake photos of real people presented as real; no copied artwork, logos or copy from refs.
- No caption-bar subtitles; no tiny narration (< ~3.2% of frame height in 9:16, choice).

## 9. How to plan a video in this style (step by step)

1. **Script first (VO-led).** One line: the story, the twist, the one thing the viewer should remember. Write the VO
   in 5-7 beats (section 4 order), 15-40 s at ~2.5-3 words/s (choice). Mark ONE accent word per sentence.
2. **Get word timings.** Generate the VO, get per-word timestamps; they drive every text and scene change.
3. **Pick the home sub-look** (section 6) and the home base / callback object (twist menu).
4. **One hero object per beat.** For each beat write: object, where it lives (desk, wall, plate), how it arrives
   (technique id), the accent word, and the door to the next beat (shape-chain object or a world cut).
5. **Pick 1-2 twists** (section 7). Plan the twist beat's colour/sound change.
6. **Choose techniques** (techniques/INDEX.md): 6-9 families; always doc-camera, vo-word-reveal, print-finish, one
   highlighter mark; add mixed-frame-rate scheme (on 2s, or 16 fps).
7. **Timing pass**: signature moves 667-1000 ms (median 767), moves median ~700 ms, shots ~1.7-3.2 s, every hold with
   a push/drift. Text on the VO timestamps, motion quantised for on-2s shots.
8. **Sound pass** (sound.md): mark every world change (dip-then-hit), flying objects, tags/marks; 0.4-0.8 hits/s with
   VO; the twist is the loudest hit.
9. **Assets** (ASSETS.md, required): build the asset sheet from the beat plan, write one prompt per layer with the
   STYLE LOCK (templates in prompts.md), send the user one copy-ready block, check what comes back, cut it into layers
   with lib/layerize.py, then treat and move the layers in code (cutout-collage, doc-camera parallax). Real people from
   public-domain / licensed photos only.
10. **Build** with lib/ as deterministic drawFrame(t); render previews; contact sheets.
11. **Review** with review.md; score >= 80 before showing the owner.

## 10. Added in v2.2.0 (r07-r22)

Sixteen more refs (cases/r07-r22.json). Sections 4-5 still count r01-r06; the new refs confirm the beat order (hook in
16/16, a who/when card in 10/16, evidence on a desk or paper in 9/16) and add three sub-looks:

| sub-look | refs | what |
|---|---|---|
| ai-cinematic-story | r11 r12 r13 r16 r17 r19 r21 r22 | AI period scenes per beat + block caps hooks + desk/paper evidence; one accent colour pops |
| news-doc | r07 r10 r15 r18 | footage, article screenshots with yellow marker, black serif word cards, giant dates/numbers, red data panels |
| flat-colour-3d | r08 r09 r14 (r20 paper diorama) | one hero object per idea on a flat saturated field or its own small world; list videos and promos |

What they add (techniques/INDEX.md, last 6 rows):
- **ai-period-scene** + **block-caps-over-scene**: the hook is the strangest image + 3-5 words of block caps (r11, r16).
  Keep figures small or stylised (r19's character), never photoreal real people; avoid crowd scenes.
- **article-highlight**: news-doc proof = an article card with a marker sweep, between black word cards (r07, r10).
- **flat-colour-hero-object**: 5-9 ideas in 15 s, one object + one italic word each, field colour changes per idea (r14).
- **triptych-panels**: three stacked red panels cycling data for a 10-15 s loop (r15).
- **paper-cut-diorama**: torn paper layers for gentle tragic history (r20); torn red band for the twist (r13).
- **One transition family per video** confirmed again: clouds (r16), iris/circle (r11, r22), paper (r20).
- **Comic pattern break** inside a serious story works once (r21 fisheye face brushing teeth).
- **Never** (new): creator self-promo tails ("Comment X", editor-pack ads: 8 of 16 refs end with one); article cards that
  imitate a real outlet; real public figures' likeness; crowd scenes; women or female characters in generated plates for
  this library's examples; 40+ s cuts of a 20 s story (median of the new refs 39.6 s, all with a slow middle).

## lib/techniques/INDEX.md
# lib/techniques: exports

Pure functions of time `t` (seconds) that draw on a Canvas 2D `ctx` (1080x1920 pixels unless noted). Import with RELATIVE
paths from your composition (`../vox/lib/techniques/x.js`); absolute `/D:/...` imports fail in render.mjs. Easing names
are style.json tokens (`tokens.js` mirrors beziers and measured samples; `'name~'` = the samples curve). Call
`await loadFonts()` in `setup()`. Evaluate motion on `stepTime(t)` (on 2s) and words on `t`. Everything is procedural:
paper, grain, halftone, torn edges and shadows come from print-finish.js, no image files.

| file | exports | notes |
|---|---|---|
| tokens.js | `EZ`, `EZS`, `ez(name)`, `ezf(name)`, `PAL`, `TYPE`, `size(H, role)`, `MS`, `mixColor`, `alpha`, `FONT`, `loadFonts()` | 7 OFL families from fonts/ |
| print-finish.js | `grain(ctx,W,H,tq,{amount})`, `paper(w,h,{base,seed})`, `halftone(ctx,{x,y,w,h,value})`, `tornRect(ctx,x,y,w,h,{sides})`, `withShadow(ctx,o,draw)`, `windowShadow(ctx,t,{W,H,...})`, `grunge(ctx,x,y,w,h)`, `marginMeta(ctx,{W,H,lines})`, `wobble(u,seed,amp)` | grain last, every frame |
| cutout-collage.js | `drawCutout(ctx,img,pose,{anchor,border,borderColor,shadow,tint,tintAmount,boil,t,seed})`, `layerSlide(t,{t0,i,gap,dur,from,to,rot})` | AI picture layers from lib/layerize.py (ASSETS.md) |
| mixed-frame-rate.js | `stepTime(t,fps=15)`, `shotTime(t,shot)`, `SCHEME` | on 2s or 16 fps |
| doc-camera.js | `camAt(t,keys)`, `withCam(ctx,cam,W,H,draw,parallax)`, `holdDrift(t,t0,o)`, `deskPush(t,t0,o)`, `truckAlpha(camX,wordX,W)` | keys `[time,[x,y,z,rollDeg],ease]` |
| pull-back-reveal.js | `pullBack(t,{t0,kind,from,at})`, `PULLBACK` | kinds blur / slow / spin / poster / overshoot; returns a cam with `blur` |
| shape-chain.js | `iris(ctx,t,{t0,cx,cy,W,H,kind},drawNext)`, `zoomThrough(t,o)`, `eyepiece(ctx,t,o,drawNext)`, `IRIS` | kinds dot / hole / object |
| whip-spin-wipe.js | `whip(ctx,t,{t0,W,H,dir},drawOut,drawIn)`, `spinCarry(t,o)`, `tiltAway(t,o)` | whip on 1s (fast move) |
| mood-flash-drain.js | `drain(ctx,t,{t0,W,H},drawScene,drawProtected)`, `bloomFlash(ctx,t,o)`, `flashBrightness(t,t0)`, `invertFrame(t,o)` | protected layer keeps its red |
| highlighter-marks.js | `wordBoxes(ctx,text,{x,font})`, `marker(ctx,t,{boxes,y,h,steps})`, `box(...)`, `underline(...)`, `barLabel(...)` | steps on VO times |
| paper-desk-stage.js | `desk(ctx,{w,h,kind})`, `prop(ctx,{x,y,rot},draw)`, `seededRot(i)`, `pencil(...)`, `coin(...)` | grid / paper / cloth / wood |
| photo-card-entrance.js | `cardFly(t,o)`, `frameSlam(t,o)`, `swingHang(t,o)`, `flipX(t,o)`, `drawCard(ctx,pose,o)`, `glint(ctx,t,o)` | poses `{x,y,s,rot}` |
| paper-tags-stamps.js | `tornTag(ctx,t,o)`, `tagSlap(ctx,t,o)`, `tape(ctx,t,o)`, `stamp(ctx,t,o)` | stamp = offscreen ink + grunge |
| chart-map-draw.js | `lineChart(ctx,t,o)`, `axes(ctx,o)`, `route(ctx,t,o)` | route/pin is a choice (no ref) |
| vo-word-reveal.js | `voWords(ctx,t,words,{mode})`, `layoutWords(ctx,words,o)` | karaoke / build / swap / stair / pairs |
| mixed-type-stack.js | `typeStack(ctx,t,parts,o)`, `wordFlip(ctx,t,o)`, `stackFonts(H)` | one red key word |
| type-on-write-on.js | `typewriter(ctx,t,text,o)`, `labels(ctx,t,items,o)`, `scriptWriteOn(ctx,t,text,o)`, `typeTimes(t0,text,rate)` | |
| counter-digit-roll.js | `digitRoll(ctx,t,text,o)`, `countTo(t,o)`, `rollTimes(t0,text)` | corrections: `tagSlap` |

`node lib/techniques/check.mjs` asserts easing/palette/font files match style.json, the file list matches
`techniques_planned_code`, and every drawing export runs (mock canvas) before, during and after its move.
`node lib/review.mjs stats video.mp4 2` measures still ratio, first move and cuts the same way the refs were measured
(plus an on-2s aware ratio). Worked example: the acceptance demo ("The tower with an expiry date", 18.4 s) uses every file
except whip `spinCarry`/`tiltAway`, `eyepiece`, `zoomThrough`, `route`, `wordFlip`, `labels`, `scriptWriteOn`, `bloomFlash`.

## techniques/INDEX.md
# Techniques index

29 families merged from the per-reel technique ids of the 22 refs (r07-r22 added in v2.2.0; the 6 new families are at the end of the table). Cost = build effort (low: < 30 lines of code; medium: layout, masks or offscreen canvas; high: needs footage). Marked **code** = implemented in lib/techniques/<id>.js (17 families; exports in lib/techniques/INDEX.md).

| id | category | when to use | cost | refs | code |
|---|---|---|---|---|---|
| [doc-camera](doc-camera.md) | camera | Always: holds are never dead (still ratio median 0.17 across refs) | low | 10/22 (r01 r02 r03 r04 r05 r06 r11 r16 r19 r22) | code |
| [photo-card-entrance](photo-card-entrance.md) | composition | Introducing a person, a document or a piece of evidence | medium | 9/22 (r01 r02 r03 r04 r05 r11 r13 r17 r21) | code |
| [paper-tags-stamps](paper-tags-stamps.md) | composition | Names, dates, places, corrections ('actually it's more'), categories | low | 5/22 (r01 r02 r03 r04 r06) | code |
| [vo-word-reveal](vo-word-reveal.md) | text | All narration on screen | low | 9/22 (r01 r02 r03 r04 r06 r07 r10 r17 r22) | code |
| [counter-digit-roll](counter-digit-roll.md) | text | Every 'when' and 'how much' beat | low | 7/22 (r02 r03 r04 r05 r06 r15 r18) | code |
| [print-finish](print-finish.md) | effect | Every frame gets grain + light; margins on poster-style frames | low | 5/22 (r01 r02 r03 r04 r06) | code |
| [pull-back-reveal](pull-back-reveal.md) | camera | The hook (3 of 4 core-look refs open on it), and the end of a beat to show 'the whole picture' (r01 poster-pullback) | low | 4/22 (r01 r02 r03 r05) | code |
| [blur-rack-cut](blur-rack-cut.md) | transition | Arriving on a date, a title or a hero object after a cut; switching emphasis between two lines; a 'return' to home base | low | 4/22 (r01 r02 r03 r04) | - |
| [paper-desk-stage](paper-desk-stage.md) | composition | Data, money, documents, 'here is the evidence' beats | medium | 7/22 (r02 r03 r04 r06 r13 r16 r22) | code |
| [cutout-collage](cutout-collage.md) | composition | Introducing a person or a power ('who', 'how much'), when a photo alone is too static | medium | 4/22 (r01 r04 r05 r06) | code |
| [mixed-type-stack](mixed-type-stack.md) | text | Hook lines and the claim of each beat | low | 4/22 (r01 r02 r03 r04) | code |
| [type-in-scene](type-in-scene.md) | text | Dates, titles and the hook's loud word, when the scene has a surface or light to hold them | medium | 6/22 (r02 r03 r04 r06 r16 r09) | - |
| [type-on-write-on](type-on-write-on.md) | text | Facts that should feel recorded (typewriter), annotations around a hero object, a handwritten flourish on the money/scale word | low | 4/22 (r02 r03 r04 r06) | code |
| [mixed-frame-rate](mixed-frame-rate.md) | effect | Always pick one scheme per video: (a) 30 fps container, designed/graphic/camera moves on 2s, live inserts on 1s; or (b) whole reel at 16 fps | low | 4/22 (r02 r03 r05 r06) | code |
| [shape-chain](shape-chain.md) | transition | Default way to change scene inside a story chapter | medium | 4/22 (r02 r03 r04 r22) | code |
| [mood-flash-drain](mood-flash-drain.md) | effect | The twist / turn ('but...', 'he said no', 'rejected'), switching between dark and paper worlds, and the moment bad news lands | low | 4/22 (r01 r02 r05 r11) | code |
| [prop-curtain-wipe](prop-curtain-wipe.md) | transition | Cold opens (r04), and leaving a flat paper object to reveal the surface under it | medium | 3/22 (r02 r03 r04) | - |
| [highlighter-marks](highlighter-marks.md) | text | Whenever the VO says THE point of the beat | low | 5/22 (r01 r03 r04 r07 r10) | code |
| [kinetic-word-hit](kinetic-word-hit.md) | text | The hook number or the twist word, once or twice per video | low | 4/22 (r01 r02 r05 r14) | - |
| [whip-spin-wipe](whip-spin-wipe.md) | transition | Contrast cuts: 'labs | low | 2/22 (r02 r06) | code |
| [chart-map-draw](chart-map-draw.md) | effect | The scale/data beat: one chart, one claim | medium | 4/22 (r03 r06 r10 r22) | code |
| [live-insert](live-insert.md) | composition | The mechanism beat ('how he did it'), and one 'today' cutaway if the story needs it | high | 5/22 (r02 r03 r07 r10 r18) | - |
| [home-base-return](home-base-return.md) | composition | Stories over ~15 s: gives the video a shape (setup, excursions, resolution) | medium | 2/22 (r02 r04) | - |

## Rejected per-reel ids (never use)

| id | ref | why |
|---|---|---|
| glass-card-cta | r02 | charcoal glass product card + timeline: off-style product plug |
| laptop-search-cta | r03 | laptop on a box + search pill: off-style product plug |
| subscribe-button-pop | r05 | subscribe/like button: meme-edit language |
| red-eye-glow | r05 | glowing red eyes: meme menace effect |
| black-tail | r04 | ~1 s black ending with no closing line |
| double-play-loop | r05 | the file contains the piece twice |
| fisheye-today-cutaway | r02 | allowed once at most (see live-insert); otherwise avoid |
| desk-tablet caricature | r06 | clip-art caricature on a tablet; keep the push, drop the caricature |
| [ai-period-scene](ai-period-scene.md) | composition | History, crime and origin stories with no archive footage | medium | 7/22 (r11 r12 r16 r17 r19 r21 r22) | - |
| [block-caps-over-scene](block-caps-over-scene.md) | text | Hooks and chapter heads of AI-scene stories | low | 8/22 (r11 r12 r13 r16 r17 r19 r21 r22) | - |
| [article-highlight](article-highlight.md) | composition | News-documentary explainers about companies and current events | low | 3/22 (r07 r10 r18) | - |
| [flat-colour-hero-object](flat-colour-hero-object.md) | composition | List videos and promos: 5-9 ideas in 15-20 s | medium | 4/22 (r08 r09 r14 r13) | - |
| [triptych-panels](triptych-panels.md) | composition | Data-heavy current affairs in 10-15 s loops | medium | 1/22 (r15) | - |
| [paper-cut-diorama](paper-cut-diorama.md) | composition | Gentle or tragic history; children-friendly topics | medium | 2/22 (r20 r13) | - |

Most used: doc-camera (6/6), photo-card-entrance, paper-tags-stamps, vo-word-reveal, counter-digit-roll, print-finish (5/6).
Pick 6-9 families per video from DIRECTION.md's beat guide; always include doc-camera, vo-word-reveal, print-finish and one highlighter mark.

## ASSETS.md
# Assets: you write the prompts, the user generates, you layer and animate

A Vox explainer is a collage of real-looking things (places, objects, photos, paper) moved by a documentary camera.
Code draws all type, tags, tape, stamps, marks, charts, grain and shadows (lib/techniques). Everything else is made per
topic: **you write the image prompts, the user generates them with an AI image tool (ChatGPT images, Gemini / Nano
Banana or similar) and sends the files back, then you cut them into layers and animate them in this style.**
Never skip this step by drawing clip-art in code instead of the real-looking pictures the beat needs.

## 1. When (after the beat plan, before building)

Do it after DIRECTION.md section 9 steps 1-8 (script, word timings, sub-look, one hero object per beat, techniques).
Only then do you know which pictures the video needs. One request to the user, not a drip of single prompts.

## 2. Build the asset sheet

From the beat plan, list every picture. Each row is ONE element on its own image, because anything that moves on its
own, or that the camera passes at a different depth, must be its own layer:

| file | beat | role | what | used by | aspect / size | background |
|---|---|---|---|---|---|---|
| b1_plate_paris_1889.png | hook | plate | wide street, empty centre | pull-back-reveal | 9:16, 3x | full scene |
| b1_cut_tower.png | hook | cut | the tower alone | cutout-collage, doc-camera parallax | 9:16 | flat #00FF00 |
| b3_prop_permit.png | mechanism | prop | old paper permit, no text | photo-card-entrance, highlighter | 3:4 | flat #00FF00 |
| b3_photo_crowd.png | context | photo | anonymous crowd, B&W | drawCard drawPhoto | 4:5 | full scene |

Roles (the file name must start with `<beat>_<role>_`, because lib/layerize.py reads it):
- `plate`: a full background scene or surface (desk, wall, sky, street). Kept opaque. If the camera pulls back or zooms
  through it, ask for 3-4x the output size, or ask for the widest view and the highest resolution the tool gives.
- `mid`: a scene layer between plate and subject (clouds, a skyline, a crowd far away). Cut out.
- `cut`: the hero subject (a building, a figure, a machine, a painting). Cut out, gets the sticker border.
- `prop`: desk objects (banknotes, coins, a pen, a passport, a newspaper with no text). Cut out, gets a contact shadow.
- `photo`: a picture that sits inside a code-drawn polaroid, print or frame. Kept opaque.

Sizes: a 1080x1920 video needs cut-outs about 1.5x the size they appear on screen (zoom and push-ins enlarge them).
Typical counts: 8-20 images for 15-40 s. Re-use one plate across beats with different crops before asking for another.

## 3. Write the prompts

Every prompt = **subject line + the STYLE LOCK + the background line + the negatives.** Templates per kind are in
prompts.md; adapt them to the topic.

**STYLE LOCK** (write it once per video from style.json -> palette of the chosen sub-look, then paste it unchanged
into every prompt so all images match):
> Documentary archival look, <ERA> period accuracy, soft light from the upper left, warm <PALETTE: e.g. sepia, cream
> and charcoal> grade with muted colours, fine film grain, realistic photographic detail, no modern objects.

**Background line:**
- plate / photo: `full scene, nothing cropped at the edges, 9:16` (or the aspect from the sheet).
- cut / prop / mid: `isolated on a plain flat pure green #00FF00 background, the whole object visible with a margin,
  no shadow on the background, even light`. For hair, fur, smoke, glass or anything green, use `plain flat white
  background` instead (layerize uses the AI cutter for those).

**Negatives (always):** `no text, no letters, no numbers, no logos, no watermark, no frame, no border`. Code draws all
text so it is sharp and spelled right.

**Consistency:** tell the user to make the first plate, then attach it as a reference image to every later prompt
("match the light, grade and grain of the attached image"). Same camera angle within a beat: top-down for desk props,
eye level for scenes, front view for cut-outs.

**Real people:** never prompt a real person's likeness. Use public-domain or licensed photos (the user finds them,
e.g. on Wikimedia Commons, and checks the licence) as `photo` or `cut`, or show the person as an anonymous figure
(back view, silhouette, hands, a hat on a desk). Never present an AI image as a real archival photo of a real event.

## 4. The message to the user (one block, ready to copy)

Write it like this, in plain words:

> I need **N pictures** for this video. For each one, copy the prompt into ChatGPT or Gemini, download the image and
> save it with the exact file name shown into `assets/ai/` in the project folder. Make picture 1 first, then attach it
> to every other prompt as a reference so they all match.
>
> **1. b1_plate_paris_1889.png** (portrait 9:16, highest size)
> ```
> <full prompt>
> ```
> **2. b1_cut_tower.png** (portrait 9:16, green background)
> ```
> <full prompt>
> ```
> ...
> Tell me when they are all in the folder. If a picture comes out with text or letters in it, generate it again.

## 5. Check what comes back

Before layering, look at every file (small previews, contact sheet):
- right subject, era and angle; matches the STYLE LOCK; no text or letters anywhere; no extra fingers or melted
  detail on anything that will be seen large.
- cut / prop: the background is one flat colour all round, with nothing touching the edge.
- size: plates big enough for their pull-back or zoom.
Ask again only for the failing files, saying exactly what to fix ("the tower is cropped at the top: same prompt, add
'the whole tower visible with space above'").

## 6. Layer them

```
python <style>/lib/layerize.py assets/ai assets/layers
```
- plates and photos are copied as opaque PNGs (downscaled to max 4096 px).
- cut / mid / prop: the flat background is keyed out (soft edge, green spill removed, 1 px edge eroded, trimmed to the
  object); on a busy or white background it uses the AI cutter (`pip install rembg`, small model, CPU is fine).
- writes `assets/layers/layers.json`: file, role, size, and the bottom-centre anchor (where the object stands).
Look at a few layers on a dark and a light fill: no halo, no holes, no leftover background. Re-key or re-generate the
bad ones. Never ship a layer with a green fringe.

Split one picture into depth layers only when you must: cutting the subject out of a plate leaves a hole behind it once
the camera moves. Prefer a clean plate (same prompt plus `empty, without the <subject>`) plus the subject as its own `cut`.

## 7. Make it Vox (what code adds on top of the pictures)

Load layers with `loadImages` (lib/draw.js), then build every shot from the techniques; the pictures are material, the
style is in how they are treated and moved:
- **Paper cut-out treatment** (lib/techniques/cutout-collage.js `drawCutout`): sticker border 8-14 px in paper white or
  the accent red, contact shadow, optional duotone tint to the sub-look palette, optional halftone over it
  (print-finish), boil on 2s for a hand-made feel.
- **Depth**: plate, mid, cut, prop at parallax 0.3 / 0.6 / 1.0 / 1.3 under doc-camera `withCam(..., parallax)`. A push
  or truck over 3-4 layers is the core Vox camera; a flat image with a zoom is not.
- **Arrivals**: `layerSlide` (each layer from its own side, ~520 ms, ~100 ms apart, r04), photo-card-entrance for
  photos and frames, paper-desk-stage for props on a desk, pull-back-reveal from a detail of a big plate,
  shape-chain to go through a window, a dot or an eyepiece into the next plate.
- **On top**: paper tags, stamps, tape, highlighter, labels, charts and the narration type (all code), then
  print-finish grain and window shadow over the whole frame.
- **Mood**: mood-flash-drain on the twist (the picture drains to grey, the red code marks stay).

## 8. Log

Add every generated file to the project's manifest/LOG: file, prompt, tool, date, "AI-generated, illustrative". Photos
of real people: source page, author, licence.

## prompts.md
# Asset prompts (for what code can't draw)

Code draws type, tags, tape, stamps, highlighter marks, charts, grain, light and shadows. Generate only: scene plates,
archive-look scenes (not of real people), desk surfaces, props, cut-outs and short live inserts. Use ChatGPT image
generation or Gemini (Nano Banana) for stills, Google Flow (Veo) only for live inserts. Always ask for the exact aspect
ratio, and make plates at >= 3x the output width when a pull-back or zoom-through will crop into them.
Replace `<SUBJECT>`, `<ERA>`, `<PLACE>` and `<THEME>` per video.
The full workflow (asset sheet, STYLE LOCK, the message to the user, checking, layering, file names
`<beat>_<role>_<name>.png`) is in ASSETS.md; these are the per-kind templates it uses.

## Rules

- Never generate text, logos, numbers, signs with words or UI inside images; code draws all type so it is sharp and
  spelled right.
- Real people: use real licensed / public-domain photos. Never generate a likeness of a real person, and never present
  an AI image as a real archival photo. AI plates are for places, objects and anonymous figures.
- Keep plates in the sub-look palette (style.json); no second accent colour (red props are the accent).
- Log every generated file (prompt, tool, date) in the project's LOG.md.

## Scene plates (cinematic-archive)

1. Period scene (wide, for pull-backs)
   > Cinematic still of <PLACE> in <ERA>, wide establishing view, warm sepia grade, soft practical light from one
   > source, anonymous figures in period clothing seen from a distance, film grain, 9:16, very high resolution, no text,
   > no signs, no logos.
2. Home base corridor (r04-like)
   > Symmetric dark wood-panelled corridor, one brass wall sconce lighting an empty end wall, warm light cone, deep
   > shadows, quiet museum mood, eye-level, 9:16, no paintings, no text.
3. Wall with window light
   > Plain textured plaster wall in <COLOUR>, a sharp window-frame shadow falling diagonally across it, late afternoon,
   > nothing else in frame, 9:16, no text.
4. Building with lit windows (zoom-through door)
   > <BUILDING> at night under a stormy navy sky, several warm-lit windows, one window centred and clearly visible,
   > cinematic, 9:16, 4x resolution, no readable signs.
   Then: the interior seen through that window, same light colour, 9:16.
5. Cloud curtain plate
   > Full-frame dense soft white and grey clouds, no sky gaps, flat even light, 9:16, isolated for use as a curtain.

## Desk surfaces (paper-desk)

6. Grid cutting mat, top-down
   > Top-down photo of a grey grid cutting mat filling the frame, soft window light from the upper left with a faint
   > window-frame shadow, subtle paper texture, empty centre, 9:16, no text.
7. Themed cloth
   > Top-down photo of <THEME cloth: a <COUNTRY> flag tablecloth / red medical cloth / dark walnut table>, fabric folds,
   > soft daylight, empty centre, 9:16, no text.
8. Graph paper with fabric corners
   > Top-down white graph paper sheet with red and navy fabric pieces at two corners, soft shadow, 9:16, no text.

## Props (isolated, for compositing)

9. Desk prop set
   > Top-down product photo of <PROP: old banknotes / a passport / a fountain pen / coins / an olive bowl / a stethoscope>,
   > plain flat #00FF00 background, soft shadow-free light, no text visible, 1:1.
10. Blank photo cards
   > Top-down old photograph print with a cream border, slightly curled corner, blank grey image area, plain #00FF00
   > background, 4:5. (Code places the real photo inside.)
11. Ornate frame
   > Ornate gold picture frame, front view, empty transparent-looking centre filled with flat #00FF00, slight wear, 4:5.
12. Newspaper page (no text)
   > Folded old newspaper page, top-down, columns of blurred unreadable grey lines, empty headline area, cream newsprint,
   > plain #00FF00 background, 3:4. (Code draws masthead and headline.)

## Cut-outs and inserts

13. Anonymous figure cut-out
   > Full-body anonymous person in <ERA> clothing, back or three-quarter view, studio light, plain #00FF00 background,
   > 9:16. (For real people use real photos.)
14. Top-down hands insert (Flow, 4-6 s)
   > Top-down static shot of a wooden table, two hands <ACTION> slowly, soft window light from the left, realistic,
   > 9:16, no faces, no text.
15. Archive-look scene (not real events)
   > Black-and-white documentary-style photograph of <GENERIC SCENE: an empty street / a factory floor / a field>,
   > grain, slight blur, white border, 4:5. Mark it as illustrative in the project log; never caption it as a real event.

## More notes in this style (read with get_style, same id, file="<path>"; one note per call)
Read these now, before building:
- review.md (5 KB)
- sound.md (7 KB)
Read when a scene needs it (the INDEX.md notes above say which technique or case fits what):
- cases/r02.md (12 KB)
- cases/r04.md (9 KB)
- techniques/ai-period-scene.md (1 KB)
- techniques/article-highlight.md (1 KB)
- techniques/block-caps-over-scene.md (1 KB)
- techniques/blur-rack-cut.md (3 KB)
- techniques/chart-map-draw.md (3 KB)
- techniques/counter-digit-roll.md (3 KB)
- techniques/cutout-collage.md (3 KB)
- techniques/doc-camera.md (4 KB)
- techniques/flat-colour-hero-object.md (1 KB)
- techniques/highlighter-marks.md (4 KB)
- techniques/home-base-return.md (2 KB)
- techniques/kinetic-word-hit.md (3 KB)
- techniques/live-insert.md (2 KB)
- techniques/mixed-frame-rate.md (2 KB)
- techniques/mixed-type-stack.md (3 KB)
- techniques/mood-flash-drain.md (4 KB)
- techniques/paper-cut-diorama.md (1 KB)
- techniques/paper-desk-stage.md (4 KB)
- techniques/paper-tags-stamps.md (4 KB)
- techniques/photo-card-entrance.md (4 KB)
- techniques/print-finish.md (2 KB)
- techniques/prop-curtain-wipe.md (3 KB)
- techniques/pull-back-reveal.md (5 KB)
- techniques/shape-chain.md (5 KB)
- techniques/triptych-panels.md (1 KB)
- techniques/type-in-scene.md (3 KB)
- techniques/type-on-write-on.md (4 KB)
- techniques/vo-word-reveal.md (3 KB)
- techniques/whip-spin-wipe.md (3 KB)

## Taste library (166 frames; see them with get_style, same id, taste=[ids], max 6 per call)
If the user named taste frame ids, fetch exactly those and lock them in TASTE.md §2. Otherwise show 3-5 fitting frames and let the user pick, or send them to https://motionsmith.miftahul.com/styles/vox to pick visually.
```csv
id,category,reel,t,look
v001,transition,r01,1.14,"black poster: gold spartan helmet centre with red crest, red glow arcs behind, gold blocks and an axe in the bottom corners, tiny body copy bottom-left; 'YOU DON'T NEED!' across the top, red bar label below; blur-pullback-reveal; near-black with gold and one red accent word"
v002,3d-camera,r01,3.29,"gold 3D brain centred on black, ornate gold divider at the bottom, magenta-pink lightning slashes on both edges, three dark UI tags 'ATTENTION' 'CURIOSITY' 'RETENTION' around the brain, faint magenta haze top; exposure-fade-up + tag-pop; black, gold, magenta accents"
v003,map-archive,r01,5.54,"grey paper panels; a man's face peeks through a vertical gap, his hands gripping the panel edges (cut-out with soft shadow); a pink-to-white colour band across his eyes; left 'UNDERSTAND / WHAT CAPTURES' (red + grey condensed caps) with a quote mark, right 'their' italic serif + 'ATTENTION' red caps"
v004,type,r01,9.29,"black; a wavy one-dollar bill across the top like a ribbon, big white 'turn that attention.' centre; then 'INTO ACTION' red serif caps rises behind as the white line blurs; focus-swap-headline; black, banknote green-grey, white type, red serif"
v005,transition,r01,11.43,"cream paper quote card: dark-teal quote mark, 'Because the right message doesn't reach everyone it reaches the right one' left-aligned, small; print-style metadata in margins; karaoke-word-reveal + black-highlighter; cream, black, dark teal quote mark"
v006,data,r01,13.54,"same card seen as a whole poster: vertical side text, metadata columns; 'right one' in red script italic; a thin black border closes in at the end; poster-pullback; cream, black, red script"
v007,ui,r02,7.44,"warm orange wall with a moving window-light shadow; '1780' white condensed italic; a polaroid 'William Addis' portrait; polaroid-fly-flip; #925722 orange-brown wall, white card, grey photo"
v008,type,r02,14.7,"top-down dark wood table; hands in a suit sleeve enter holding a carved bone handle and a tuft of bristles; one-word-caption-table; charcoal wood, warm bone"
v009,map-archive,r02,19.93,"white grid paper with vignette; wooden toothbrushes slide in and stand vertical; a red tape strip across the top carries an italic sentence; tape-ticker-label + object-swap; #a59e9e paper, #c13437 tape, wood"
v010,logo-end,r02,24.13,"charcoal rock texture; a rounded-rectangle TV/phone screen with a dashed white outline; neon retro type inside; retro-screen-typeon; near-black #212121 with neon #f0424c red, cyan, yellow, green"
v011,map-archive,r02,32.09,"white grid paper; red and navy fabric sweep in from the corners on diagonals; the 'William Addis' prison polaroid slides in from the right; fabric-corner-collage; white paper, deep red, navy"
v012,logo-end,r02,38.04,"charcoal; frosted-glass tablet card showing a colourful step-timeline (stair of coloured blocks); one thin grey word above it; at the end a search pill grows above the card; glass-card-cta; #181818 charcoal, glass white edges, rainbow blocks"
v013,3d-camera,r03,6.05,"bright blue sky over a green field; a red-backed portrait photo card; a long 3D headline line floating in the sky; paper-flutter-card + headline-truck; #3fbbec sky, #5eaa0c grass, red word"
v014,data,r03,13.13,"grid-paper desk with window-light shadow; '1840s' bold serif; an old photo of women with a cream border slides in rotated, tape strips; a second card with a black line chart ('Women Deaths' vs 'Years'); taped-photo-desk + chart-line-draw; #b2adaa grid paper, cream photo borders, black chart, red lin"
v015,other,r03,18.46,"grey seamless studio; a doctor in a white coat steps out of an 'Autopsy Room' door, walks right; doors scroll past; he enters a 'Patient Room' door; side-scroll-walk; cool grey-blue, white coat, mahogany doors"
v016,map-archive,r03,29.58,"newspaper 'The Daily Chronicle' 'Scientific evidence confirms microbes cause disease' with a microbe photo, on red medical cloth with a stethoscope and thermometer; newspaper-highlighter; #9d423b red cloth, newsprint cream, #e0a704 highlighter"
v017,ui,r03,34.3,"grey paper with a window-frame shadow and a triangle of light; a hand rises from the bottom to an open palm; spotlight-word-swap; cool grey, warm skin"
v018,logo-end,r03,39.64,"laptop on a cardboard box against white; site on screen; a dark search pill grows above and types the product name; laptop-search-cta; white, kraft brown, dark UI"
v019,transition,r04,1.48,"white clouds fill the frame, part upward to reveal a sepia studio: a young painter in a black frock coat at an easel with The Scream, tall window left; cloud-part-reveal + mixed-serif-word-stack; #e9e5df clouds, #382720 room, #e43f16 'Fear'"
v020,data,r04,3.6,"symmetric dark wood corridor, one brass sconce casting a cone of light on the end wall; '1892' sits in the light with a red bar; lit-wall-date-rack; #382720 / #5a4439 wood, warm sconce light, white + red date"
v021,map-archive,r04,5.55,"sepia sky with flat cloud cut-outs, a waving Norwegian flag lower left, a small red house and mountains at the bottom; a man in a three-piece suit (Munch) slides in from the right, raises a hand; layered-collage-slide-in; sepia #88583f sky, white clouds, red/blue flag"
v022,map-archive,r04,8.09,"back in the corridor: The Scream in a gold frame hangs crooked under the sconce; 'THE / SCREAM' below it; later small labels 'oil', 'paster', 'paper' around the frame; painting-swing-hang + letter-fade-title + annotation-type-on; warm wood, gold frame, orange/blue painting, white type"
v023,transition,r04,11.23,"a circle of an aerial WWII bombed-town photo grows out of the painting and fills the frame; becomes a pile of rotated archival photos on a grey table (smoke, planes, soldiers); red brush 'WWII' stamped centre; plane silhouettes and their shadows glide across; painting-to-photo-iris + archival-photo-"
v024,other,r04,14.64,"The Scream in its gold frame on the lit wood wall, seen close and tilted, rotating back toward level; blur-cut-tilt-settle; #88583f wall, gold, orange painting"
v025,data,r05,0.91,"lime green backdrop; 'BILLION' in black caps; a green quilted envelope full of dollar bills flies in from bottom left, huge and blurred, and lands centre; prop-fly-in-blur; #73b700 / #699810 green, black type"
v026,type,r05,2.32,"white sky with grey clouds; the bag sits on a wooden stool over grass; 'BILLION' peels away up-left with blur; then 'HE SAID' (red) and a huge red 'NO'; pull-back-backdrop-swap + colour-drain + word-pop; white sky, green bag drains to greyscale 1.9-2.7 (the world loses colour on 'he said no'), red t"
v027,logo-end,r05,4.68,"deep red backdrop with faint building-like stripes; a hand holding a green Nvidia logo enters from the left, another hand holding a cash stack enters from the right, both with wobbly white scribble outlines; '2008' rolls in at the top; invert-flash-cut + scribble-outline-cutouts + digit-roll; #68020"
v028,ui,r05,7.68,"the CEO in a leather jacket rises from the bottom, cut out over the red set with '2008' behind his head; a yellow 'subscribe & like' button grows at his chest; portrait-rise + subscribe-button-pop; #100404 dark red, black leather, #c2a400 yellow button"
v029,ui,r05,10.57,"1 frame invert (cyan negative), then a dark red-tinted, softened portrait with glowing red eyes; the button is now grey ('pressed'); invert-flash-red-eyes; #180000 dark red, red eye glow, grey button"
v030,other,r05,18.63,"the whole 0-11.63 s piece again, identical; double-play-loop; same"
v031,map-archive,r06,0.67,"top-down grid cutting mat; a corner of a map, red notebook, banknotes, receipts, a passport; a black tablet shows a caricature of Buffett on a blue sky + grass with a speech bubble; desk-tablet-push; #b3b0aa grid paper, #3371bb sky on the tablet"
v032,data,r06,2.81,caricature cut-out with a red sticker border stands on white; a white paper label '300' under him; red-and-white paper-cut rings bloom outward behind him into a wobbly op-art tunnel; a red tag '81' slaps over '00' to make '381'; yellow script 'Billion Dollars' writes on above his head; paper-cut-tun
v033,transition,r06,4.7,"close-up of $100 bills fanned out like a hand of cards, rotating; spin-wipe + bill-fan-rotate; #848a8b grey-green banknotes"
v034,logo-end,r06,7.22,"top-down desk: Greek flag as a tablecloth, a bowl of olives top left, gold coins, a blue Greek stamp and a $100 bill corner; two pens and two pencils lie as a rectangle framing a central type block; pen-frame-type-stack; #133b6b / #00264d flag blue, white, gold coins"
v035,map-archive,r06,9.43,"real photo of Buffett in a dark suit and red tie, smiling, holding a single dollar bill, against a dark brick wall; gold caption lower third; photo-gold-caption; #161717 dark, #af7c00 gold caption, red tie"
v036,news-doc,r07,12.67,"black stage: white spy-hat icon with red corner brackets, small words"
v037,news-doc,r07,14.17,manila folder with 'ANONYMOUS' stencil caps on black
v038,news-doc,r07,17.67,chip die spinning on black
v039,data,r07,23.42,server racks with '$4 TRILLION COMPANY' white caps
v040,news-doc,r07,45.5,Earth from space with small words
v041,hook-title,r08,0.08,torn-paper sticker title on sky-blue cloud paper
v042,flat-colour,r08,3.5,gilded frame lit on a dark wall
v043,flat-colour,r08,5.08,"two gilded frames, second with a question mark"
v044,paper-desk,r08,7.87,taped paper cards on grid paper
v045,flat-colour,r08,12.58,"dark stage: hands on keyboard, serif title and search bar"
v046,flat-colour,r08,17.92,retro TV hanging on a rope over blue sky
v047,flat-colour,r09,1.08,pixel brick wall with gold key and pixel caps
v048,flat-colour,r09,4.0,chained pixel padlock with app icons on a grid
v049,flat-colour,r09,5.5,golden pixel key glowing on black
v050,flat-colour,r09,7.92,"pixel laptop on a star burst, SOMETHING NEW label"
v051,flat-colour,r09,12.67,red LIVE pixel badge under a mic on brick
v052,flat-colour,r09,26.17,pixel tiles on sky and grass with icons
v053,flat-colour,r09,30.67,pixel toolbox with IMPROVE YOUR WORKFLOW
v054,flat-colour,r09,32.92,"dark brick wall, CREATIVE DIRECTION with compass and map"
v055,hook-title,r09,34.25,night sky with pixel caps YOU'LL HAVE PEOPLE
v056,news-doc,r10,7.5,white magazine article headline card
v057,news-doc,r10,9.58,article with yellow marker highlight
v058,data,r10,11.58,falling red stock chart on black with serif words
v059,news-doc,r10,15.42,article paragraph with yellow highlight
v060,news-doc,r10,16.42,white card: small serif italic 'here's the story'
v061,news-doc,r10,34.42,data-centre corridor b-roll with serif word
v062,news-doc,r10,37.08,"robotic arms in a factory, serif words"
v063,news-doc,r10,41.08,serif headline card with yellow highlight
v064,news-doc,r10,59.67,company letter with cyan and yellow highlights
v065,hook-title,r11,2.25,"top-down open grave with a figure, 'OUT OF HIS GRAVE' caps, sky above"
v066,hook-title,r11,4.25,candlelit trial hall with 'PUT ON TRIAL' yellow caps
v067,paper-desk,r11,5.83,warm parchment with serif '897 AD'
v068,paper-desk,r11,11.25,sepia engraved portrait card on parchment
v069,ai-scene,r11,13.25,robed figure pointing in a candlelit hall
v070,ai-scene,r11,16.42,trial scene with red robe colour pop
v071,ai-scene,r11,23.75,red-tinted trial scene with quote caption
v072,paper-desk,r11,26.92,parchment document on red with red highlight bar
v073,hook-title,r11,34.08,"sepia figure with red glitch eyes, 'WHO WAS ALREADY' caps"
v074,hook-title,r12,0.58,app frame: moon with red 'THE MOON' sticker
v075,ai-scene,r12,4.42,night launch pad with rocket and moon
v076,hook-title,r12,6.58,moon on a screen with red '1950s' label
v077,ai-scene,r12,11.25,"b/w lab, scientist at a desk under a lamp, newspapers"
v078,ai-scene,r12,13.42,Earth and moon in black space
v079,hook-title,r12,19.42,moon surface with red 'DESTROY' sticker
v080,paper-desk,r12,26.08,newspaper front page on red wood desk
v081,ai-scene,r12,31.42,scientists in white coats on the moon horizon
v082,hook-title,r13,1.42,vintage camera on a grass hill with 3D red/yellow title
v083,hook-title,r13,3.67,black textured card with boxed '1975'
v084,paper-desk,r13,5.92,"top-down dark wood desk: blueprint, polaroid, notepad"
v085,flat-colour,r13,9.42,film canister on a red/cream sunburst
v086,paper-desk,r13,11.67,torn red paper band across black with black caps
v087,paper-desk,r13,15.58,"desk with press release, date tag and a stamping hand"
v088,hook-title,r14,1.42,chrome-blue 3D '2ND POSITION' title on white
v089,flat-colour,r14,2.67,blue rounded word on dark
v090,flat-colour,r14,5.42,"red field: hand holding a black star card, grabbing hands, italic word"
v091,flat-colour,r14,6.58,pink retro desk computer with generating bar
v092,flat-colour,r14,8.92,finger above a blue Download button
v093,flat-colour,r14,9.83,"blue chessboard with glass king, italic 'Timing'"
v094,flat-colour,r14,11.67,"glass pawn on blue chessboard, italic 'Feeling'"
v095,end,r14,14.08,pixel trophy on black
v096,data,r15,4.75,three stacked red panels with giant '70%'
v097,data,r15,1.42,"three stacked red data panels: map, flag, number"
v098,hook-title,r16,1.42,"man in suit in front of a plane, yellow 'HE HIJACKED A PLANE' caps"
v099,ai-scene,r16,4.33,cabin seat with briefcase of green money
v100,hook-title,r16,6.75,"skydiver into a storm, yellow caps"
v101,paper-desk,r16,7.92,WANTED poster and papers on a wooden desk
v102,ai-scene,r16,13.42,man on an airfield with yellow name label
v103,ai-scene,r16,16.58,plane over clouds with 'OVER THE' caps
v104,hook-title,r16,19.75,"man at a desk, yellow caps stack HE DEMANDED"
v105,paper-desk,r16,21.58,top-down plane on wood with yellow banner
v106,paper-desk,r16,25.92,newspaper with yellow headline on wood
v107,ai-scene,r16,30.58,"man by a river with a case of money, RANSOM MONEY"
v108,ai-scene,r16,32.17,"TV on a table in a 70s room, caps title"
v109,end,r16,33.67,mustard flat field with white 'ONE MAN'
v110,hook-title,r17,1.42,blood moon and 3D 'HALLOWEEN' title over a street
v111,hook-title,r17,5.92,ghost figure in a dark corridor with red caps
v112,paper-desk,r17,7.75,"black slate with red '2,000 YEARS AGO' label"
v113,paper-desk,r17,10.5,polaroid pinned on a red string on black slate
v114,ai-scene,r17,11.42,green mountain valley with small caption
v115,ai-scene,r17,12.58,snowy mountains with small caption
v116,ai-scene,r17,15.75,split light/dark moon in a ring with serif title
v117,hook-title,r17,18.58,bonfire with 'PEOPLE LIT BONFIRES' caps
v118,flat-colour,r17,24.42,orange bats over dark texture with one serif word
v119,ai-scene,r17,28.83,grand hall full of glowing jack-o-lanterns
v120,hook-title,r17,32.25,"robed figure before a bonfire, 3D caps title"
v121,data,r18,3.67,dark HUD with orange alert and rolling numbers
v122,data,r18,5.17,giant orange '460' with 'billion Dollars' tag on dark
v123,news-doc,r18,7.75,orange sparks dark card with serif '2004'
v124,news-doc,r18,15.17,amber code close-up
v125,news-doc,r18,20.08,b/w archive conference room with orange serif word
v126,hook-title,r19,2.0,brand HQ tower with 3D 'BILLION' caps
v127,hook-title,r19,4.75,dusty small workshop with yellow 3D caps
v128,ai-scene,r19,5.75,"stylised old craftsman character at a bench, 'IN 1932'"
v129,paper-desk,r19,11.75,company registration parchment with signature
v130,ai-scene,r19,13.5,craftsman character by a window with caps
v131,end,r19,14.75,golden glow card 'PLAY WELL'
v132,ai-scene,r19,17.0,workshop burning at night
v133,hook-title,r19,19.75,glowing yellow caps 'FACED DIFFICULT' on dark
v134,paper-desk,r19,21.0,wooden teddy bear on a wood table
v135,paper-desk,r19,26.92,pinned patent sheet with yellow caps
v136,flat-colour,r19,30.5,colourful toy brick wall with 'MODERN BUILDING' caps
v137,paper-desk,r20,1.92,laptop screen: torn blue sea paper with a paper ship
v138,paper-desk,r20,3.58,paper ship on torn sea with red coral cut-outs
v139,paper-desk,r20,11.0,"paper diorama: ship, iceberg, moon, yellow date tag '1912'"
v140,hook-title,r21,3.5,"prison window light, red 3D caps 'THIS ONE' with a toothbrush"
v141,ai-scene,r21,4.42,man standing behind prison bars
v142,paper-desk,r21,5.75,"amber window light on grid wood, '1780'"
v143,paper-desk,r21,8.42,polaroid portrait card behind bars on amber
v144,ai-scene,r21,11.08,"prisoners in brown with a gentleman, prison bars"
v145,paper-desk,r21,14.42,"top-down dark wood: hands carve a bone, serif word"
v146,ai-scene,r21,17.08,man walks out of the prison gate
v147,paper-desk,r21,20.08,grid paper: toothbrushes line up under a red tape label
v148,data,r21,24.17,dark device with multicolour glowing caps
v149,flat-colour,r21,26.92,dark texture with scattered serif words
v150,ai-scene,r21,28.42,fisheye comic shot of a man brushing his teeth
v151,paper-desk,r21,31.17,polaroid on red/white/blue paper over grid
v152,paper-desk,r21,33.58,grid paper with a vertical serif sentence
v153,ai-scene,r22,1.25,"hospital building lit red with a cross, ambulance"
v154,ai-scene,r22,2.92,surgeon in green operating
v155,hook-title,r22,4.25,red photo card over a green field and blue sky
v156,hook-title,r22,7.25,scrolling caps over sky and green field
v157,ai-scene,r22,9.42,doctor in black coat in an old lab with torn name label
v158,data,r22,13.75,"chalkboard chart card on grid paper, red line rising"
v159,ai-scene,r22,16.33,doctor walking past a labelled door in a white corridor
v160,ai-scene,r22,19.75,"second labelled door, white corridor"
v161,paper-desk,r22,22.75,top-down hands washing in a white sink
v162,data,r22,24.67,"green chalk graph dropping, 'THE DEATH RATE DROPPED'"
v163,paper-desk,r22,26.58,clipboard 'DOCTORS REJECTED HIS IDEA' on red wood
v164,paper-desk,r22,29.75,newspaper on red with stethoscope and thermometer
v165,ai-scene,r22,32.08,red germs in a macro circle
v166,end,r22,35.08,white light shaft with one raised hand and a serif word
```

## Files (download into the project, under assets/style/vox/; links expire in 60 minutes, don't share them)
- cases/aggregate.json (104 KB): https://motionsmith.miftahul.com/api/files/b30e52b2-e860-4789-aef6-29be90f7ea73?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=txTi8htvXbJZBVesxizCpzI5YfZGzGg3CndvNyGaDWQ
- cases/r01.json (15 KB): https://motionsmith.miftahul.com/api/files/779345bd-6788-47f0-ac49-f500a1370424?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=XdoCbr2q4g4uRzFYYRLgDzjNSwkJDOlIn0WMQLCDTso
- cases/r02.json (20 KB): https://motionsmith.miftahul.com/api/files/ad97fb7f-3665-47f0-8676-596c019e6460?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=th0jBzYTrhNx5kG7EiCjWG3EyqVYUsRLgCCuyOwi8LQ
- cases/r03.json (20 KB): https://motionsmith.miftahul.com/api/files/05b680c2-7e58-48eb-906c-a0777717611c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=NXeWCt8kfLhLaDCC_C2un6pu4jBg4tDKPPiRLrV7VaU
- cases/r04.json (16 KB): https://motionsmith.miftahul.com/api/files/7945ed0b-0721-4603-8604-e493262ac930?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=wQlDFgezZK_Xvd4Oqvv3xXbGoienN3J97Ys-xemqDVc
- cases/r05.json (14 KB): https://motionsmith.miftahul.com/api/files/1e313903-3cd8-49f6-b4d5-b10df98e99bb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=zpu4PaygMXz51DG_hOAeMazgyQSHBz-B_u4M-m-M4m4
- cases/r06.json (13 KB): https://motionsmith.miftahul.com/api/files/a326ce2e-2602-4f88-8be9-53eee82085f1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Y13HK5_bL6cnUVsnBLSxQ4BRoMLpqj2DDkiExebGYYE
- cases/r07.json (17 KB): https://motionsmith.miftahul.com/api/files/8d5420b7-db5e-4079-b19d-92578f931c27?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=ac6ZyiA7NjFCIF5K6Ha0pNn3LjgQc2nyVSSg0F-ZVnw
- cases/r08.json (11 KB): https://motionsmith.miftahul.com/api/files/e9db68f7-220c-46c5-9730-79b1bd1c310b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=fOIl9FiQQsix7ZXZdqNmg46IYHbRDGfbuNogI2SW2tk
- cases/r09.json (12 KB): https://motionsmith.miftahul.com/api/files/3d4855e2-ca74-4849-b4c3-3e3c31453494?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=BvAo8kBb3cPXBZNYR5fAMx3iK06yKv8_YVNwdVg0Zls
- cases/r10.json (14 KB): https://motionsmith.miftahul.com/api/files/37c0a49a-1f95-43c7-8e30-136b197d756b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=PI4KZ6vIvlaRJ7Ca3Y88zfqTsyaATST3XlS6UAg-1K0
- cases/r11.json (13 KB): https://motionsmith.miftahul.com/api/files/c249b98a-fea0-421b-afd6-0685ecb232c7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=sR5C3x_DPppC3txr7m_Wtw8zOX7Iz06lX_l_6pWBXhU
- cases/r12.json (11 KB): https://motionsmith.miftahul.com/api/files/f596fe04-71c2-43cd-a0f4-0b18fc470519?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=IIdAWI3nCZmVmIaeuhJi8FMA61qesM6wTkk5LaIRThM
- cases/r13.json (8 KB): https://motionsmith.miftahul.com/api/files/7e149e5a-3358-49a9-8517-c5919698686b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=E9wHFamFBPvtRr0ZOYunZ6MMeyTuKWP9J85AzVudP9g
- cases/r14.json (10 KB): https://motionsmith.miftahul.com/api/files/46070538-b979-4403-a676-f2f77d83d2eb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=UOcvB7JSUvC06eQJ5W1dYbMHheStfN_Cw01OV2WSXPY
- cases/r15.json (5 KB): https://motionsmith.miftahul.com/api/files/e617d5f4-70e5-470d-a514-714c9a416f1f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=wBFG1t9rbYRG9bjuaF1SZlItR8aFUohlRF3_DVxeyIE
- cases/r16.json (13 KB): https://motionsmith.miftahul.com/api/files/d7d87732-0348-40bc-b792-c0731802db10?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=NuAnRwmKBXmur516bJJ0_20PxP69hGu3A0giMO0rYaE
- cases/r17.json (13 KB): https://motionsmith.miftahul.com/api/files/74c0bdbe-4bfe-477a-b0f6-bd86e4ba8e18?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=7_bLXJVXEVlfKxk3zOLL-rBeE9PFU3hn9IyAN8ueI9I
- cases/r18.json (9 KB): https://motionsmith.miftahul.com/api/files/a1d48c04-6db1-4cd1-80f8-01b74a21df8c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=rrkLniB17e3lG2T0VqmSUpFTn9lvpjEhP5Uqz-d31hE
- cases/r19.json (13 KB): https://motionsmith.miftahul.com/api/files/ce539ddc-3f7a-49a2-b561-a559ada1d328?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=B3U7kio-ZSwEoonauK91S825PYNkBTjWqHhw9eG84jI
- cases/r20.json (6 KB): https://motionsmith.miftahul.com/api/files/909bd086-0e58-458d-891e-452b9bdc5edf?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=3tfXuE7BKaUJBc-6OyPtlw53SGa0mkKc1QXEMzvMvkw
- cases/r21.json (13 KB): https://motionsmith.miftahul.com/api/files/48dbb05a-84d5-4476-865b-e6f964d874f7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=-yNqwsSd5fA4PpJibT3lgGftITEjgDzC73T_O0jGCnc
- cases/r22.json (14 KB): https://motionsmith.miftahul.com/api/files/a73590ff-1f21-4e32-a6cc-e612728c24e7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=ckuP13dBIfzlbxHjYkgxiW3zeFkIGfIC5v8NDu-f8Vg
- fonts/Anton-Regular.ttf (171 KB): https://motionsmith.miftahul.com/api/files/a71d3685-278c-4080-a20f-3bbe41cded18?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=AJLZTtIaI0St554CSVboS_of8YDMD6fk4jPW303tM5Y
- fonts/ArchivoBlack-Regular.ttf (91 KB): https://motionsmith.miftahul.com/api/files/fb3503fa-90ef-4771-af63-b04415e8f115?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=vphKDGcbrN_10gBclm5qXw4XeH3dHnH8XF_NxOsKjH0
- fonts/CourierPrime-Bold.ttf (73 KB): https://motionsmith.miftahul.com/api/files/0cac1b72-945f-41e6-b165-ff791b4a67e0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=_rkj5ns9MYP2o2n2EIOzNVZIiB34oRs6VP6uz3QAtso
- fonts/CourierPrime-Regular.ttf (71 KB): https://motionsmith.miftahul.com/api/files/a246c93d-1759-4823-8083-b7081d4133bf?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=XXkCRVDtQ-dJI9GbyMgSahe8nTGPdFGn719FAhY09yo
- fonts/Inter-Variable.ttf (877 KB): https://motionsmith.miftahul.com/api/files/97a3ea98-a919-4a2f-bb92-f8e5627af6ad?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=MfX0rUZzn_8cn3rcJgU3Act1TJVM0l8rRgpeEAsEtMw
- fonts/KaushanScript-Regular.ttf (211 KB): https://motionsmith.miftahul.com/api/files/5390d66a-4def-4631-818a-fbe157f440e3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=4wRUcOHLYuXfpHfuB930d90RfAVHEUOxlByUED50H10
- fonts/OFL-Anton.txt (4 KB): https://motionsmith.miftahul.com/api/files/c6175674-0138-40f1-accc-9608bee11e59?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=eKvLQVzs6Fz9uam5AGll2A7SB0eWVsIhfJ4gztEQCVs
- fonts/OFL-ArchivoBlack.txt (4 KB): https://motionsmith.miftahul.com/api/files/176a1c5d-beff-4cda-b6b8-b0625698dd3f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=6hsLToJ5JxvVOK4qJo6M0jjcPnpgLgFg4fk1UiEHzUM
- fonts/OFL-CourierPrime.txt (4 KB): https://motionsmith.miftahul.com/api/files/9c8e3b8a-790c-4a20-8ef6-45a2a602d895?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=htdfVWcq7S6sAjs5V5ZG0yHzes3dhf7FVO9qibZLyf4
- fonts/OFL-Inter.txt (4 KB): https://motionsmith.miftahul.com/api/files/da1731ed-287c-461e-9425-b7b4292216b8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=YNmo5Xe9XYhKtjfz6e_7TmLH14Z8V-5OqscLPKIOhsQ
- fonts/OFL-KaushanScript.txt (4 KB): https://motionsmith.miftahul.com/api/files/5a0c8ea8-6fbe-4795-bf68-077fed2cbade?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=pL0DZ26Ow2yBfNMDtqMegmZnWRh32NcLT2p-_0nubjQ
- fonts/OFL-PlayfairDisplay.txt (4 KB): https://motionsmith.miftahul.com/api/files/58cc4511-41a0-4b22-b688-a38097477b99?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=pGyNVwDvgWdfKpE2n5Dg5sFgG73yF0fH1Z4axWhNOV0
- fonts/OFL-RubikDirt.txt (4 KB): https://motionsmith.miftahul.com/api/files/f2f50a64-5f9a-4232-9123-3b81e686973b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=sMedEHj2n3-kDfyu9U_u35ABG3bX9W_1lDH2CEHDzbY
- fonts/PlayfairDisplay-Italic-Variable.ttf (279 KB): https://motionsmith.miftahul.com/api/files/4895b364-a627-42ad-92f1-8382c7fd7cec?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=JFeDTF7HtBcw8bP8pjAcmU0zhbSCoRJOD2OoE35W1Xk
- fonts/PlayfairDisplay-Variable.ttf (301 KB): https://motionsmith.miftahul.com/api/files/053451e1-b6aa-4796-85f0-02c58e8690b0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=kxHYiBm3KSKxHNDHxDqpMhGnXQZN0AQfOCKQBZQLmnQ
- fonts/RubikDirt-Regular.ttf (1.5 MB): https://motionsmith.miftahul.com/api/files/5f0f78a0-22dc-4641-96f2-07fa1ca7a408?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=SCiGeYe0KAQbzc1A7-BAF6b9RvY07C5mSjYgtagqdjU
- lib/core.js (4 KB): https://motionsmith.miftahul.com/api/files/e2b018ee-a155-473c-b3f6-f8a1cab8cf88?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=vORVOiMGzM_mlu-XPh5tCF2BKuUad1UYQuW__jnG8m0
- lib/draw.js (5 KB): https://motionsmith.miftahul.com/api/files/6f215e1d-70cc-4df0-a53d-f91699d42a58?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=-35OnghLJ42zxr8TTsMLG_nOlfHzunXq_88nzO4brrU
- lib/layerize.py (5 KB): https://motionsmith.miftahul.com/api/files/58b2d15f-0e91-4265-bd71-164852be7ba3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=oWtydtGfGirFbWH87Xe5b8nrW_tPvc7IM2QbyNXfxg8
- lib/package.json (1 KB): https://motionsmith.miftahul.com/api/files/a45c18aa-d482-4277-a068-981ac42e78c6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=OkfojAI9NYNtUn12LdCEvNIukxTFdHX8_fTGKRFLqpg
- lib/render.mjs (6 KB): https://motionsmith.miftahul.com/api/files/0f1cd986-06a8-4361-8ea0-7b6dd33914e5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=ecugRFbXnnpRyIxcDVF1CWJP45wkBo8Wganku6InwEw
- lib/review.mjs (5 KB): https://motionsmith.miftahul.com/api/files/2d538a70-b0b4-4413-9a1c-24c18ff36fb1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=ucpSKcr24zju35NAu-SZQ7gTqTpHQkH1uRIzAhLmcjw
- lib/sfx_mix.mjs (3 KB): https://motionsmith.miftahul.com/api/files/955b8941-2a5b-49ef-9336-fe840fd03f3a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=bkmkmzqz8OzBeHONrsblvBD0rH-ypkd5W2SzUyepUHg
- lib/techniques/chart-map-draw.js (4 KB): https://motionsmith.miftahul.com/api/files/dfbf8899-bd04-42d5-b6a4-eccf3fd870a7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=V8vwEGJrSh3x5IntbUQreWB8xTpevh72-s2bCZ3S9X0
- lib/techniques/check.mjs (12 KB): https://motionsmith.miftahul.com/api/files/c77d2555-b634-42a8-aafb-d7b3635eb956?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=izf4GtikFyziMOFtj_tBm0PIxbWwrJdWQNUVlnUn7Rk
- lib/techniques/counter-digit-roll.js (2 KB): https://motionsmith.miftahul.com/api/files/0ef8b15c-051c-4075-8627-07b75939db51?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=KI6Iuo0kmqvxFKKw28qqCjLfgcGChc-8p6Mleh9HDqQ
- lib/techniques/cutout-collage.js (3 KB): https://motionsmith.miftahul.com/api/files/b401229c-cf29-45d9-9a8b-82ece9c83e53?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=_4pM8mju8MvfkSwqB0HVQP2EHxLtkO6Gn9VmaV_JIeo
- lib/techniques/doc-camera.js (2 KB): https://motionsmith.miftahul.com/api/files/81dfdc70-9249-4edc-95fb-47cfb5920caa?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=y-oTLMaJEmua7jvX5RJm-ibir2Oo-YqxNQ-aYgNPM6g
- lib/techniques/highlighter-marks.js (5 KB): https://motionsmith.miftahul.com/api/files/61fbf598-6833-4489-b08c-07f0187f1443?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=bDI7-pIaF2uSxgdjJwr8hOGfoGJuvOX-rggtlzvQ_yM
- lib/techniques/mixed-frame-rate.js (1 KB): https://motionsmith.miftahul.com/api/files/46a39dc3-48db-4d16-b8f2-db11fe85933f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=8PGl6Tw1CBbemswuFKFYJuv6LxKs8yVcHyUW1qNF3qE
- lib/techniques/mixed-type-stack.js (3 KB): https://motionsmith.miftahul.com/api/files/3b49e286-ae33-456b-ba9f-aac7fea707db?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Y-bUGxl7hhtNXkBK3kEuroefbxrbAUKYANg5ZqoZoj0
- lib/techniques/mood-flash-drain.js (2 KB): https://motionsmith.miftahul.com/api/files/3a2fa74b-4ceb-4033-86d2-de2d53e6bae8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=DVVrbc3TZvC8bnLV2A8oMf4dnQkisgC-uC8_E--gECg
- lib/techniques/paper-desk-stage.js (4 KB): https://motionsmith.miftahul.com/api/files/57b994ec-e777-4476-ab7a-1aa82513af21?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=0VdXuUZyNODXCajUW2Wrc-X2WbefhEQVy29tVH_VBuQ
- lib/techniques/paper-tags-stamps.js (5 KB): https://motionsmith.miftahul.com/api/files/89191fdb-fb1c-4f89-8bc6-dce13ae2de96?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=TKreWMkcTQudg7dOaWrcxVIGW9T1mLx6H2BoViBaAw4
- lib/techniques/photo-card-entrance.js (4 KB): https://motionsmith.miftahul.com/api/files/7c288243-ecf2-4f09-9f25-fc8fbab2ec42?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=EtzM_eyjSXoo5IALxMLoPkhkiY4XdV5JxzC5CYCG-jg
- lib/techniques/print-finish.js (7 KB): https://motionsmith.miftahul.com/api/files/2b0c2166-843c-409d-bd03-f325908bf00f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=QWqgwOJU2BvQkus-zCQk1LNEqhheZQGCJ8I8MAApAbY
- lib/techniques/pull-back-reveal.js (2 KB): https://motionsmith.miftahul.com/api/files/e16eb15a-8f6f-42b9-b2aa-ce2e062995d1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=CPPpL8XjHdXc20NRYJ_mY42_aUBqCTaDSXj7NOtDl8I
- lib/techniques/shape-chain.js (3 KB): https://motionsmith.miftahul.com/api/files/408bc39b-606c-492c-b548-213083cdc44c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Mfbfw0EnrPiYkC4yrhSor9ZvDkZuX3U7bXHT4j5jywI
- lib/techniques/tokens.js (7 KB): https://motionsmith.miftahul.com/api/files/ac156942-e27b-4312-9443-94a04915708d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=0UiRs1lFm1XopO13AH8riUp6HELJjA19Nkkz4bbNll0
- lib/techniques/type-on-write-on.js (4 KB): https://motionsmith.miftahul.com/api/files/2cee6df5-bae5-4e54-a094-12378dfb75ff?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=fY2hnBjBb4qjKHsdb7rxveJhxaNmw3cjWGDL_stQbrs
- lib/techniques/vo-word-reveal.js (4 KB): https://motionsmith.miftahul.com/api/files/ab566929-c41d-4643-bc12-00d02e67ab23?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=RqREwCEqi_pgJ7Ru6k5y3YeBnvoJLO62QgKLanWVv6g
- lib/techniques/whip-spin-wipe.js (2 KB): https://motionsmith.miftahul.com/api/files/1b9fdb9b-4718-4ab1-9915-53e98e00adb4?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=2cNlGIXvK7nowLy9jVAyLJB-RxObxAqkJEGqjC_MS3k
- refs/r01/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/e0c3c1bc-16e1-49aa-abea-4afbe7f35108?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=f3e49bmH5QFHxu9RwsR2W12lGMqQsYALi5kjiCLPHpc
- refs/r01/info.json (1 KB): https://motionsmith.miftahul.com/api/files/524c7e60-7131-4d13-ae05-3fa8a1886402?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=u_PAR8S0Y9Cky24aNrSig1NqS-hfuoigR2Jmue6vq3w
- refs/r01/motion.json (4 KB): https://motionsmith.miftahul.com/api/files/f8be7e26-a6cc-443c-a9c1-67b1493f989e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=L7Fv6xa3HptzMXoRWd1eLt4RG-7noD9AuzhZL_pSnLQ
- refs/r01/sheet.jpg (327 KB): https://motionsmith.miftahul.com/api/files/20e84aa3-bb16-4f75-8e5a-38a2ba3985f7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=loNjZWxWZr9MdFvR7e7KW-XDNxBsbUSmYIhxQqwfDyM
- refs/r01/track.json (4 KB): https://motionsmith.miftahul.com/api/files/a22afbd1-d35d-4083-b17c-c7e043c52813?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=L5Y1_jwNPDstspq_ifD-pRDT6GucurtJ_70CPiWlLkk
- refs/r02/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/fb788c62-a385-40db-9aaf-8c89e884a1a2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=hSgSIvmbyG8t5VfepH82wqKnwQgge9otty9UNV-Rytw
- refs/r02/info.json (1 KB): https://motionsmith.miftahul.com/api/files/c0b2f2d1-095f-45be-a025-89f76de4edc5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=FdofCm3vE1aPdO0zFgJtZjOMoAMdS51FVs-R4zqg2XM
- refs/r02/motion.json (22 KB): https://motionsmith.miftahul.com/api/files/f1106c8a-ac17-4ff3-9127-372562c02e9a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=zFgTzPvYigZjUWbFfc2VymaOzJfWQYLazuuGfDVOfjk
- refs/r02/sheet.jpg (818 KB): https://motionsmith.miftahul.com/api/files/4d083838-e3c3-4afa-bf0f-22ff565165d8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=HY4MWTIeZNi08hlehVkBC_7LZ459W6SJCivgDmCKw9Q
- refs/r02/track.json (5 KB): https://motionsmith.miftahul.com/api/files/bc753adc-9403-4fba-946e-04ddf25f8f9d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=eEO-wRTP9NlBCzI_4Iodt764b_i0VNZWRawGsEYaxLc
- refs/r02/track2.json (3 KB): https://motionsmith.miftahul.com/api/files/ea246c68-4105-44f0-923e-3652d07fc3ec?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=NYt7mRvzOK3oCkNTcRfn2o5JLjvc7nHhCRtTgVoAx-A
- refs/r03/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/8500034f-382b-45b7-9d69-c570d9cecc3f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Z3lqAULAT9HKDIH3MY5OJFSw4zNQwPb_Sl9_WYUvwYU
- refs/r03/info.json (1 KB): https://motionsmith.miftahul.com/api/files/a8832832-53ab-47c6-9caa-b0650a441d8f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=y6RsG_hxAYLBtcaqHsMVlEhwrNZL14goqzjk9XSL83k
- refs/r03/motion.json (11 KB): https://motionsmith.miftahul.com/api/files/ed2e3dfc-939e-4009-9cfe-d2f6174c3c39?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=W93i5AWsutyO82XZ4erz6eb7NT52OV2Dy6aT-8N7eKE
- refs/r03/sheet.jpg (1.0 MB): https://motionsmith.miftahul.com/api/files/3ebe8fbc-e01a-467f-b7e5-0b0180ce8435?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=osqTfX5mmqUAX0ehmtpy2nMZNEiFeyC1OEQ-vZA4Vjk
- refs/r03/track.json (4 KB): https://motionsmith.miftahul.com/api/files/e9a42938-b456-4c29-a955-52a3e9fb6d34?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=1UQaEsSjd31BpW6yW7pCkDj6KL6vBIF2NwH9rxr6Tqg
- refs/r04/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/37204348-ed65-4e9b-abec-fcd2e81ebbc0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=fgjhr6o_8MxkUUsxsJCklM5MtocL2xDIRqt-cNstzSw
- refs/r04/info.json (1 KB): https://motionsmith.miftahul.com/api/files/9d0efd0c-e8c4-465c-8a5a-6b96b692b9e6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=TePXv6v67bKPNM8cW9BloMGTz-hniNt0z4Np-CToMaw
- refs/r04/motion.json (5 KB): https://motionsmith.miftahul.com/api/files/009a5c8b-a534-48c5-a906-2ab9a9fee0b9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=lI73cobhGx0CwbowRDBR6O1nn-lxjLvS2-EVS6b2KVc
- refs/r04/sheet.jpg (470 KB): https://motionsmith.miftahul.com/api/files/3cb63c93-2894-4e17-9fd4-37be4e88c700?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=xWLmZLvNCcfwQEIsEA8gV7cPivoSyVnsiyNMCUgE1b0
- refs/r04/strips_full.jpg (141 KB): https://motionsmith.miftahul.com/api/files/3fff00c2-9a85-450d-9077-6e4da4e5dc88?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=DvgF4-nOlhITEPxaS4yH6r3SJB6Qy2zj-zEQSOp1bkw
- refs/r04/strips.jpg (42 KB): https://motionsmith.miftahul.com/api/files/12b33ecd-7546-429a-82ae-86ead5527f87?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=IQtqmcM4yzqgcuUNhXsAYwNQCImtOtIv20K8rddi2cM
- refs/r04/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/9a437c21-f1ea-4fd7-8893-c5578eb51efa?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=2DxGHfwzpGsXaMvPYtFbgARG150hIqwEZTPKA9B_ofM
- refs/r04/track.json (4 KB): https://motionsmith.miftahul.com/api/files/76ff6ce2-811b-4591-8f9f-15542e9ec53f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=YWsHSWB1-rPJ44q0bZLQVe2lf8LzncMTw_B61VI37ss
- refs/r04/track2.json (2 KB): https://motionsmith.miftahul.com/api/files/305221b5-1d48-47b5-920a-23e26cc28183?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=GB5QHoToP0HSeMG5zN5YD1cfsUgqsWSc5upuVHk_vAg
- refs/r05/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/bd210ac7-2032-4303-8e16-77b30c0fbd97?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=3ykQ0gz4bWV5AEOd8ZR8Igs950o-d2dTblsEOpy8n0E
- refs/r05/info.json (1 KB): https://motionsmith.miftahul.com/api/files/37c51a54-12d7-4835-9a5b-13341a4c9fa1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=1H15FVB9-wLmmjMx5jh0pFvRuJxiksWz40RMq_9SCoE
- refs/r05/motion.json (15 KB): https://motionsmith.miftahul.com/api/files/2eae5738-b443-4b44-87ec-b7e399d57a24?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Y9AM9qGIAZrTSsIGZr0Sj69JSDnNzrGbXNTpSi2DM08
- refs/r05/sheet.jpg (509 KB): https://motionsmith.miftahul.com/api/files/056a20d5-0c51-4035-91a5-acd499967b95?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=lfdbmDMl0pRGaCZUtBZCv9REI0vzUN1MEvj2yhAWr0I
- refs/r05/track.json (5 KB): https://motionsmith.miftahul.com/api/files/37f849c0-4e05-420d-a4e4-5e6fa8759344?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=dm8MFnS-wsrjmgOTNdTapP0I9oA464ydaKza42p3NcQ
- refs/r05/track2.json (3 KB): https://motionsmith.miftahul.com/api/files/76d7ea70-69f7-49fe-aed8-df18ce94b76a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=qxXJZwEh0v266VwWljwIAJ-UVs_JOWTpaivpSP3TJpM
- refs/r06/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/6681a804-89a9-4259-b38a-0aaa786cb57c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=GloyadGtCwoC0V-FTLhumWxceLxMwdjZPW0pvh_GUl4
- refs/r06/info.json (1 KB): https://motionsmith.miftahul.com/api/files/7fddcab4-8352-4010-ab87-8ae76b4f86d9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=-xV6kx9NNoAIGjynes4DXqokakAkIY6B0tX8JLvano8
- refs/r06/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/1489f6f1-4d0c-447b-b625-4151cdf02186?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=D8she_ykMYEhG_RYR5mGOs9kmSrXC_udv7ap_6P21b8
- refs/r06/sheet.jpg (400 KB): https://motionsmith.miftahul.com/api/files/ea795ad3-78d1-411f-9bd7-d37b699a858f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=VmDVAdHeEKYVkNw8CmkFgnr6iq4j3qnKhU_OM0PjVUw
- refs/r06/track.json (4 KB): https://motionsmith.miftahul.com/api/files/596072dd-661f-4f42-8ef6-96944928baaf?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=1noWuXbDX139OZuf50W89kb8EuUhIhlW5AOQPcoQCMU
- refs/r07/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/dfdd37c3-4bf5-44fb-b461-7a751ef18f92?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Rb5PnG2-gxg9LwODIdzPa42rMJIDKNqjdK6XHETSsiw
- refs/r07/info.json (1 KB): https://motionsmith.miftahul.com/api/files/e15de98c-3f83-4bd3-9bfb-debcd1439b25?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=OgKKfEoqS7BU_0VZpguYSAU0_sgV_avPn-v5bTCLTz0
- refs/r07/motion.json (44 KB): https://motionsmith.miftahul.com/api/files/cf27cdff-c64b-41c5-b379-298395ab58f5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=XGkm_SlbZl7ozOWXGad7n2B8uXtyhh0LS-YJvMGBuho
- refs/r07/sheet.jpg (675 KB): https://motionsmith.miftahul.com/api/files/a416f0d6-490c-4451-b4cc-a8d3425dff46?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=0yhXBazTE0oPBC9ghX-yMlUhqrbUQ4iEDdxAy300oP4
- refs/r07/strips_only.jpg (59 KB): https://motionsmith.miftahul.com/api/files/b075a28b-a170-4fa9-90af-403b37a54d29?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=jN2nA26pYXoSEnz30BNt6uYhv_KwnAk86QPzXrFXGpE
- refs/r07/strips.jpg (340 KB): https://motionsmith.miftahul.com/api/files/83c0433f-27a2-42e3-885a-dcbcdc5bee46?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=n0w_-DWMIJFvcsjtvJvbGQtFAfv2uHsOb57tEvU6IWA
- refs/r07/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/5faf1df7-0f47-41fc-b7a2-0007e42ca884?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=J9czXtO-glRRsZbwNp68Mcv8Twpx7eGbO4nPiVQEP6Y
- refs/r07/track.json (2 KB): https://motionsmith.miftahul.com/api/files/3b4a8e95-1c7b-4758-9b81-d8a1b4fab2ed?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=zQdFJfHGAHWrKJtXH4cyYHHmCmXN4NgJkEYVSwqq1ZA
- refs/r08/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/c4d6e74b-ef4a-41e2-ac69-9b45b6a83d9e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=eJqAVKDZvF2OFJJgfr5tUufhQ0M6gH2bfucYRLSXJxk
- refs/r08/info.json (1 KB): https://motionsmith.miftahul.com/api/files/0efd9b6c-0021-499d-bed0-0c0a908841be?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=vlwPCeWPWtYneEe5Si2Wi_7zTbTD-mOkdABO1G8xoIc
- refs/r08/motion.json (15 KB): https://motionsmith.miftahul.com/api/files/5928aa76-f245-4333-b82f-8936f3b08fee?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=iulEYANcXggGe4OK0KHTT5PXgdiDjTXXq_PrAHysytk
- refs/r08/sheet.jpg (387 KB): https://motionsmith.miftahul.com/api/files/a9bbfd6a-9920-4d70-ae6d-a9c978bdbebf?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=WuqgEN2FeIMNH99OmZlfUf68GJIsjZ6dZwRtsMxIAOM
- refs/r08/strips_only.jpg (92 KB): https://motionsmith.miftahul.com/api/files/c6617ed9-109d-4028-82f1-48237a96decb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=dq-dfhQ9qkxUWmPpdFh2G5LaImlYbau6iXAW2tZRyB0
- refs/r08/strips.jpg (471 KB): https://motionsmith.miftahul.com/api/files/57cef9b6-1e42-4e9d-887b-1f5b017e18fb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=FHlWKmm5jMazdoXuaRGp9eJL5gsLvCvcMqfk7RD4FOk
- refs/r08/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/806557c7-a37c-4433-87ed-e7eea3989284?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=XmgiqraSuz6XgbuozBzY_95ugkHa6_7jRbzfes-5RcM
- refs/r08/track.json (1 KB): https://motionsmith.miftahul.com/api/files/1b3de71c-87c4-472b-b240-55fcd109578c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=r9KfRXW_RGpeuR5Oi2_yd82zYxo3RcY9lLwJrN4a9lk
- refs/r09/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/bc2d18bc-aa00-4d28-b86a-641e02abbb4a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=awvAzc7ZUqJbtNTnoZANhZb_PpfGAk3bWhoKowZlfyw
- refs/r09/info.json (1 KB): https://motionsmith.miftahul.com/api/files/b27593c8-6ce0-4fb6-b668-8d994e27983c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=n6tu5WPPixyG-gMMkxdWX5t7RA-AiNDoymc3YyYNX30
- refs/r09/motion.json (81 KB): https://motionsmith.miftahul.com/api/files/c0bf0cf7-82f4-4760-9519-e8b597635b9d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=L1S7lfgavRs4OfLp2Vz0FKqqa8FNaoF8LT6aJYnWqdE
- refs/r09/sheet.jpg (1.1 MB): https://motionsmith.miftahul.com/api/files/9773cccf-249f-4435-9c68-8b3437d46fa1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=dSrR4LqI-wQDT1BbrWFceYyPvySScdamJRNs5eLAet8
- refs/r09/strips_only.jpg (84 KB): https://motionsmith.miftahul.com/api/files/9e9fda3a-3e4d-42aa-8971-41c061105b90?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=5pGnC2NDVr6sXj10zJVuub9NjhLKGpPrR4IGxxf4YvY
- refs/r09/strips.jpg (1.2 MB): https://motionsmith.miftahul.com/api/files/0bb2af94-0510-4b77-9612-5bcb5ab1c973?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Qs9InG8BfppDbxr1QGuxOzk5fcfyyXemG2vaHdvcRcI
- refs/r09/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/280a7242-3f8d-4523-a0fd-fc8709c13dc7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=bvsqwTXhPKD5l6IuKMBuuyyOFdgjZUnxZMlsMaKSe1s
- refs/r09/track.json (1 KB): https://motionsmith.miftahul.com/api/files/1f64fa24-7958-431b-b2ca-965ff298e3bb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Ml-nk-gjl_-Ei0RPzbuGbgALVTRFbnYHWyBfQ3KqO5Y
- refs/r10/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/563526d9-73b9-47c6-a964-4daac439fb5b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=AXYJ2qXdwB5AfmiLbIn-G-EvUzFQkMj1WZeQCLyWmoE
- refs/r10/info.json (1 KB): https://motionsmith.miftahul.com/api/files/41aa758a-3024-459c-a58f-857427173d79?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=EZzQwSXncyAkvzvQqBIqV99wElaG1ctyMfepf-ld_3E
- refs/r10/motion.json (107 KB): https://motionsmith.miftahul.com/api/files/809b17b7-cd3f-4d45-9564-4b9e0db03782?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=nSap82OxPH8_4lMUJG_fuIMgBJLSZYtja0976A-y53o
- refs/r10/sheet.jpg (1.2 MB): https://motionsmith.miftahul.com/api/files/05a394fc-9563-4eb7-9225-871ea4b4652b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Xa5Ma8kGnMf6GHEPd50ORv0x6SdXYK5ALdp1WVThvjs
- refs/r10/strips_only.jpg (31 KB): https://motionsmith.miftahul.com/api/files/2f1c5339-826b-47e8-ac0c-64f254ef05e7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=icJUGudv__OVdrB5SquLri7gkBA9bTOYpoiX1UIXUGc
- refs/r10/strips.jpg (507 KB): https://motionsmith.miftahul.com/api/files/52325b7e-af7d-4e5c-b599-5e936a2551bb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=n9f42WRRQG5kIhOKtWTQeZDmmeV3-9uoH4IX-q3XNUM
- refs/r10/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/60022c55-ce97-4938-be2e-42aff667715f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Y84zrLdfDdhg4MXpUOZQOco8s1drutHQhtkAvFtL54k
- refs/r10/track.json (1 KB): https://motionsmith.miftahul.com/api/files/f4564586-47a1-483e-b61a-19a33eb76ec6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=XPPqzytLWPOOlscOnCn9dcbHJPNQDHZyQWAjd3x-O0I
- refs/r11/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/7b901f8b-71d7-4547-83ec-7f35e995bd40?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=ZU4FMonXH9ooW3yUEIVVBzvr5GPPLGsQRVeTPCnUKKo
- refs/r11/info.json (1 KB): https://motionsmith.miftahul.com/api/files/98ccb29b-8636-45c3-821d-fbbb3e762a1e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=p1OrmYEoFHHJnKAGzQZKlvqaATMZ4yKklIawfMnzDAw
- refs/r11/motion.json (4 KB): https://motionsmith.miftahul.com/api/files/b09ac478-e3cb-4964-9f02-6a39d7164e98?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=2lQePt59T75BCiEcYI5UWwWv1euom64ZI-P-_bfMZ_I
- refs/r11/sheet.jpg (1.0 MB): https://motionsmith.miftahul.com/api/files/69adc66f-d1c6-40d1-ae4b-cdeb6b6ca3dd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=q_jju0p37nqKGnpUdkqJBqpZJetqwhuQBZJ_4AwD5aA
- refs/r11/strips_only.jpg (112 KB): https://motionsmith.miftahul.com/api/files/6a492610-bf98-4dcb-b693-fc84f78a461e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=NHHkRPqQPxydyvT4LV4tKs3XSAx0UraXNxGwJYMrmjQ
- refs/r11/strips.jpg (1.1 MB): https://motionsmith.miftahul.com/api/files/cf9ad61e-16d7-4e6c-841f-1ab070ddc0dd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=hdKZaBzzAVTkYoFbgPxxY_0vL90-pnxRXq5b_YfInYs
- refs/r11/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/d48094a7-9e4b-44e7-8bf4-2358e4712b9c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=1LhEi2bGfdA1do9biwDoWvG1YcoTlvmMksd9wG_uq0w
- refs/r11/track.json (1 KB): https://motionsmith.miftahul.com/api/files/0d9a5f4b-623a-4f60-9040-3b222b3f05cb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=AAsCt0WDzdJZPvXuXdWcK15Vpx1iQXhkDRgmfRDY6Qg
- refs/r12/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/e37852e3-606f-4cf1-acfd-7c9ad0b72dc7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=gKmUX9ZaBiMy5wqNS1Nfv9-BkgDnnv_Pzl36Il666UM
- refs/r12/info.json (1 KB): https://motionsmith.miftahul.com/api/files/5b745110-ffee-4449-8dc3-a48b62149801?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=ysl_cpg9DOaejLzRf6kvax6VSeyPn9pUROurgdh7BJ4
- refs/r12/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/9f588d93-5153-46c7-882e-07775ed6eff9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=IZYVWz4dVXGAG_rHajuCoyoG2KAS4d89IWKUVm5zaVo
- refs/r12/sheet.jpg (1.1 MB): https://motionsmith.miftahul.com/api/files/d12f89c3-3a51-4df2-939e-237fc3095a25?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=UI0h_KGBXHz5ofFp6ECaUoYSWuGMAaVFmB4C3YfrYIo
- refs/r12/strips_only.jpg (110 KB): https://motionsmith.miftahul.com/api/files/980f2a49-0890-4878-86ed-3e4d7fca1140?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=mjHDc4wYXvYL8kRNHUJLxYqskMqJJaI9lhoQ43ru-Gw
- refs/r12/strips.jpg (1.2 MB): https://motionsmith.miftahul.com/api/files/b907ce32-816e-42cb-8615-495b4449afe8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=A2IqukECH1bM-6qr3mbiqMk1Ncs7gyQ5Y0fwkH97agE
- refs/r12/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/4831a6c5-66d2-4373-886c-671ad1f2ddd3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Jyq-icyjjGd9l-9RwF5F8u5KEx5hG4op-mVDHIPIftY
- refs/r12/track.json (1 KB): https://motionsmith.miftahul.com/api/files/d8399786-6c88-4841-9ec8-d1971da5b243?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=4Zwy713BMqZBXeL4vfd9VRXPVgnD7S-Ei3yLH6UvFLM
- refs/r13/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/17995b54-9a0a-4bc5-807a-bd938f215387?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=N_TQU9ygun8kfEVUAxAXuHY5pXjtHiXwe2YTmoN9us4
- refs/r13/info.json (1 KB): https://motionsmith.miftahul.com/api/files/cded51c4-92c9-46c0-8b7c-4bbe20421acf?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=lArvhHZBL4c39qsVXv71Z8S7at5pYj4WjNS6Vrfjy7o
- refs/r13/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/b20a313d-d436-4728-9a20-4be4f3a54a28?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=k0f7eDWzr234YJkoBvWgP7gvlyJXc7ujuC8TbhPBPN0
- refs/r13/sheet.jpg (404 KB): https://motionsmith.miftahul.com/api/files/29c783f4-0fcd-494d-9d64-8a2795c0e711?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=7j4_Ht5QeB5lB46hFlyqIIkUIgtgMv2QLaeDkDxF5xA
- refs/r13/strips_only.jpg (111 KB): https://motionsmith.miftahul.com/api/files/481cfbf1-1025-477e-ac71-98a6305cf8a5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=FHcYpbrWAEdbpePgOD4QJ36Srk1lAcI9r0lTz_u8RVo
- refs/r13/strips.jpg (508 KB): https://motionsmith.miftahul.com/api/files/d8449002-58e9-404c-b6fb-804f1378efc9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=laE7XwyXZIi2B9DHd9fBz0OxVB7Iy1JEwKd0Z-OqWkM
- refs/r13/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/e183c712-79b9-4680-8702-1b19880b678f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=uTuuegvyB9FcwxJw0iSZjjyj8gr_vN8QnH7a69njDms
- refs/r13/track.json (1 KB): https://motionsmith.miftahul.com/api/files/9cf0f331-4bfe-4163-a459-f5f7c3e9690a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=NCuUeNtnaqkP9ZnorMoij1sUzYT5buAbbKeeo9nPzZU
- refs/r14/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/5cbe1e9d-f554-45c6-a719-3d54a17dc3b2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=8WA4IpOZ0bIBRvFX2gHvLtEHmd963OlfeyGwI4DKbN0
- refs/r14/info.json (1 KB): https://motionsmith.miftahul.com/api/files/6cd2cbac-9d5a-435b-8653-6ede24b7f372?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=2jgTNLFAJSglXN3EGyifn6lSQAdrqNsowVa8fYz1YfI
- refs/r14/motion.json (7 KB): https://motionsmith.miftahul.com/api/files/d649c7fd-e6f0-4624-9240-14bef16f3f39?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=EHrB3SXgjJZdrLbziFO2J-t1Tcus6ss9jWUrZxhorxc
- refs/r14/sheet.jpg (255 KB): https://motionsmith.miftahul.com/api/files/759483b5-a84f-4306-892b-0e30cda861f1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=c9J20iIootgAA1j_Ds-l8_GHkz9d6cg1xDGgqQTSHzA
- refs/r14/strips_only.jpg (90 KB): https://motionsmith.miftahul.com/api/files/89c06035-c5f3-46a3-8002-1c2746a4dd9f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=VgZSTwmzCKrEcjBxX7p403dBzxcDwOnNc-Gap3rIh7o
- refs/r14/strips.jpg (339 KB): https://motionsmith.miftahul.com/api/files/28a5061d-f34b-4425-abee-85fe17fd7ce3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=SnzRDzzHDps3bZ000EPMl91cSaqpv3QzhYOdht-B200
- refs/r14/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/5acad058-173b-4467-9bb5-7621d2f8650a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=ActbYCKpnHGX7OUhWLx9telRJklyjGXUcwxKLnZNX8A
- refs/r14/track.json (1 KB): https://motionsmith.miftahul.com/api/files/0787842d-8541-4554-b12c-b1c06ed28749?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=hHqoC4YwldKtkDurr4f_dmEsfvwcOrSgofpaXSdg0n8
- refs/r15/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/c869061d-ba86-4641-8a25-d62061516a96?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=CATnkVzQQA70dWdyhcmE-1ytOCnzxEDIJq3lGe1xHxw
- refs/r15/info.json (1 KB): https://motionsmith.miftahul.com/api/files/6d9361f9-4d6e-49a1-b406-147a4f32e995?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=kMpB6GoDwKh0FGeN92VEwPn34E-bkKDCXWfKPL2M70M
- refs/r15/motion.json (6 KB): https://motionsmith.miftahul.com/api/files/f636b118-d45b-48f6-895e-dd79b200ba6c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=aOEWeeklp_a-2p_t5E2Y-woqEHs7llULu4LnBYpHDhA
- refs/r15/sheet.jpg (385 KB): https://motionsmith.miftahul.com/api/files/2d03a089-4aec-4ee6-ab08-999fa0aaa709?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=glt1EkjTNsNS4JT7RSgoPYcM8wANKzk3Fk2-uwoqgLw
- refs/r15/strips_only.jpg (71 KB): https://motionsmith.miftahul.com/api/files/ab11c02b-557f-438d-9a15-85cd978b2014?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=xFsvsbM7K3r68C0ZOmwdOu4DNSC0QHXz_7CDjEvgQCg
- refs/r15/strips.jpg (446 KB): https://motionsmith.miftahul.com/api/files/b7137908-2d6b-49f8-941c-2b4f11c3b1c7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=ks_kP1jgnD87AdNxbdULv_elCdW3I4Xv4QbdWsjrxXk
- refs/r15/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/9be85d32-4f3f-4c4a-b2bc-b17887bdb6c8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=c8va5hxpZgPsuAmLv8A1tLMYtONKxW0ItfET64lb2xc
- refs/r15/track.json (1 KB): https://motionsmith.miftahul.com/api/files/7938e272-021f-4ffe-89e9-2c3ae50cf8cb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Idq_cz8LQ7YJST-ypBlGYk1d_lSHKHjuTQJOlXoMeZo
- refs/r16/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/4914064a-40b7-43f6-a636-1f8b5df226a1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=RfLc_euKvu1QXiLoSkj8fKOqYkmBj4zkESIdidOYbT8
- refs/r16/info.json (1 KB): https://motionsmith.miftahul.com/api/files/15d57070-debf-4fd5-a3cb-8af7af48c191?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=oRNyeW8ir8RYO73DCS_R48ASQi9jlW_XIVdBvMgUCVM
- refs/r16/motion.json (47 KB): https://motionsmith.miftahul.com/api/files/e8089cd1-4374-4d4c-8ec7-381178ef2d83?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=nJr_d8Qr7Djig0RZLOzEeWFBy4HdcnHTV-Ze92O_wu8
- refs/r16/sheet.jpg (1.1 MB): https://motionsmith.miftahul.com/api/files/da7360be-a049-43b8-a605-a516f88fa04f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=tDMIdw_PGerMFrbOT6shVx5_VmR8Jm130MGSdzjMXvw
- refs/r16/strips_only.jpg (102 KB): https://motionsmith.miftahul.com/api/files/e8091f0b-b6a8-42fe-b6ee-cde032a02c0a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Wz4pDg50I3qKt5EtHUawqhMDHjp1yD9SNbgCiIH8sR8
- refs/r16/strips.jpg (1.1 MB): https://motionsmith.miftahul.com/api/files/85744c71-cd14-43da-a989-a3b5c061f164?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=dxgL6KwFjBG2uhWo3YdlrD0hQhyUX3hCAhNe-4ilrOM
- refs/r16/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/993d2711-3f4f-4a75-b806-2b5fedbcae87?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=U-pyKhlJ_kEBpDQqYcDvQcrQq3JD5KXK1s2KWskJ-64
- refs/r16/track.json (1 KB): https://motionsmith.miftahul.com/api/files/ddd7ef9d-7efb-416f-8c21-74de8cf455a2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=F_oznlhjKIsY-2U232StpfSM9pbWqI57T0NoljKSFWw
- refs/r17/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/cb8fd9ef-cf95-48d3-8eab-721bc7e178a6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=ZyoZiWcO_5o_AKSloxsCgRcbqS9SFhEjIypXoR8YmR8
- refs/r17/info.json (1 KB): https://motionsmith.miftahul.com/api/files/7a619301-e75d-41b2-8444-63d1946f1ed5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Bd7TulS72LpgQIcSjvCYGZOzC4Wc6zk1M2GHhOPSkwQ
- refs/r17/motion.json (5 KB): https://motionsmith.miftahul.com/api/files/539730c6-e20e-4df9-adc3-db4487159f2c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=vkNSXKQhn-bVMjIQrhsq4zN7YJk_I9sbp7u9cvfmAZE
- refs/r17/sheet.jpg (965 KB): https://motionsmith.miftahul.com/api/files/6bcf7563-6ea7-49fc-b37b-7236bbecab82?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=rCC0W086U2gl3emAsOHqAW42PA4sF1kx9f5nf6leQEo
- refs/r17/strips_only.jpg (104 KB): https://motionsmith.miftahul.com/api/files/8a10e97a-d6fc-4a86-bd14-216a55de8167?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=dm_smm9XDyk2OElGDK_FWcfwuvM1i2dzogPrA34q_sY
- refs/r17/strips.jpg (1.0 MB): https://motionsmith.miftahul.com/api/files/ca37a0ab-db20-46c8-9c6e-50e9bd08e875?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=2jiMdw5Fyu-n1_fXojRCPdwvm3iOHlybKirE0ktd37M
- refs/r17/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/b30a9adb-9b26-43cc-a709-1268b3b4d63d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=nuB-bD26uP8V3l1gCOcJqSZxVneBekfGhCwXZGGo4HA
- refs/r17/track.json (2 KB): https://motionsmith.miftahul.com/api/files/7010a05a-1274-46f3-b9d8-01cddd1da4d9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=e9Qt1ugoeDZNvUJve8YFOKOpWXlQcqGVgJNjOZE0fh4
- refs/r18/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/a66f52f0-0d1b-4234-b543-29d2ba6d732b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=orUEgs0tmq1w38cF3FqrC4uYp80NLKQiQwGZVVicOLs
- refs/r18/info.json (1 KB): https://motionsmith.miftahul.com/api/files/89879837-98a8-4411-9ea5-2d0830f6c3d1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=P6E-qUO_QP05oLyOlQGuY9ltkGJYSedPktgqm43uCu0
- refs/r18/motion.json (27 KB): https://motionsmith.miftahul.com/api/files/44fd101b-45d6-42b4-976d-43131149c4a4?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=m6ppgVcrdV4rmfwLoFW1q45ZG1UFJjZZA6ocD66UFSQ
- refs/r18/sheet.jpg (434 KB): https://motionsmith.miftahul.com/api/files/85017f86-56d4-4db5-bb30-c4159dcfe1cf?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=-WwaWSop7jJqCePK5TVQB0-aQchihXamsBOtk1CTngs
- refs/r18/strips_only.jpg (48 KB): https://motionsmith.miftahul.com/api/files/a587a7a0-ca07-4fb2-bf06-89aca3c4122f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=MXSsXs8wkNaHJGWBD1VeBkUnMIMLWapNJ-WhFF7ysQc
- refs/r18/strips.jpg (472 KB): https://motionsmith.miftahul.com/api/files/6accf88f-9779-479a-be77-a74c90b640ed?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=_-tyHfcB-H_VKAPYYDVdwcCWEedsrYMiwBlEY8VfLak
- refs/r18/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/62957a62-6505-4a10-9d41-758e2b0b55e4?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=7ANRHMBTByBXdgzADo4pXGNje_6Qp74YuUDIpSamw7Q
- refs/r18/track.json (1 KB): https://motionsmith.miftahul.com/api/files/55fd1570-8b00-4a3a-bd6d-b752b4491367?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=pDMUtifTkMpxWWxm-eS7_M0i9-lTwW9oBbqe6VTlK_Q
- refs/r19/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/9ec2e7b9-a2bc-4032-adff-14563f060889?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=SUx-UhNuaUklGJ2l2U9rNyojcCE_r21cRVDgLEGqusg
- refs/r19/info.json (1 KB): https://motionsmith.miftahul.com/api/files/e2467279-2e71-49b0-8dc5-f22d73f548b7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Upu8pChjtO4DHIH7lQyTBta2NhBbma8yvb5MfbzdxRo
- refs/r19/motion.json (4 KB): https://motionsmith.miftahul.com/api/files/4449741b-eedc-4451-9f5a-c2850825feee?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=COiDGgZQ69iuypxO9B8lMcJfTCp4Gy1Ep20BaOeDDx8
- refs/r19/sheet.jpg (759 KB): https://motionsmith.miftahul.com/api/files/975468cc-0fbb-49d1-a3c7-cac07b47df05?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=G8KKHPyMuL-KKK6rmZmqKa1TE5uSNckcbACuQ9CM_JA
- refs/r19/strips_only.jpg (91 KB): https://motionsmith.miftahul.com/api/files/8f0eb896-b417-4878-87a1-4bf2f2bb4e80?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=xGL__59dLNd0cxmwRr0HHNydTTMP223uxXjOic8y93g
- refs/r19/strips.jpg (833 KB): https://motionsmith.miftahul.com/api/files/fdbcd631-c33e-4ebb-8544-d0fb23303ba3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=0d0VAYqg2aOz9PGWHEJ_QzJJEXRJasNN_oxwo9i-9bs
- refs/r19/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/47f687d4-87f5-48e9-be45-67b9dd43f47b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=s1nStEm0ugsWm_edxk3UDg_489gWD2pI_T6MpzdP6XY
- refs/r19/track.json (1 KB): https://motionsmith.miftahul.com/api/files/540651d8-409d-43c9-89db-993bea3ddb2a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=ohR2ersRonlDnaq0lkYlbo0iusN4CYBvnJAjluS50YE
- refs/r20/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/e9c0ea3e-f06b-488e-b272-9fc86671702b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=JtYNog5ECraftWrk8y8qnFX1tS8fX_Iwly_zYlcVw7E
- refs/r20/info.json (1 KB): https://motionsmith.miftahul.com/api/files/ab1d617e-ab13-4d99-8a04-d8f0262d49a0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=pV04myv4nbyZ_2U0qkGbkGTwiKShA_puLLfexMEopQI
- refs/r20/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/10a38bac-753b-4c48-9941-8cdbdcfba1b9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=OXoK8KUad0vJHkr4NuOXyYoMPWKVyVLtu3ijPXuRwks
- refs/r20/sheet.jpg (286 KB): https://motionsmith.miftahul.com/api/files/a3307a84-8b9c-46ba-a26b-b0ed6ddf1516?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=6CcNU-d5gK2xJfU1Ow44lEaIs7F4xZ5lxKOKj7nr6Vc
- refs/r20/strips_only.jpg (85 KB): https://motionsmith.miftahul.com/api/files/e31f6e6f-03fa-49b9-a8a8-419feef5f44d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=B38mQOKIvNo8351pugg9mNqOwFbhkKffPqsLCrrQCVQ
- refs/r20/strips.jpg (364 KB): https://motionsmith.miftahul.com/api/files/63c774b7-a68f-4664-a99d-8583f545ce0b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=t21kkNdUvOqCn9ef-nhlqW6FDIFDpRoZNjeSK0Jmdw8
- refs/r20/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/c336b62c-df55-4413-88af-9abbb93a7c33?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=Av2X9kf_YnQn4opgr9Rn93bNjNBfXGC3lY8azly1ldI
- refs/r20/track.json (1 KB): https://motionsmith.miftahul.com/api/files/03258be2-21a6-4420-a830-76b07a914b2f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=_-lq-wzVTa6inObBJPiyxl121dUjaXSj6EECvu0IW88
- refs/r21/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/2263ad42-01eb-413a-8d0e-415f6603f7f1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=KXukhM3jwX4kNBZyd_u4k_dBf9fcQLcluTdboTV8Y2o
- refs/r21/info.json (1 KB): https://motionsmith.miftahul.com/api/files/94d6180b-42de-41e4-8981-44aeeece65ec?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=yaVRd5JY9posA8bq7sHRbBqafY05DSENhlRIOD71wxY
- refs/r21/motion.json (22 KB): https://motionsmith.miftahul.com/api/files/27a54bfd-a39c-455a-8484-27c8c725e62f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=baR6V13g_AGyW5YZ0CyEg0Z5mKgz-ySr7uhMY9jXoac
- refs/r21/sheet.jpg (690 KB): https://motionsmith.miftahul.com/api/files/dd03905d-23fd-453c-90fb-8c39b2812c13?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=bzeH74qOMPCPQ_lCtM4KBe5MP0GO4cAjoLxGpnphwL8
- refs/r21/strips_only.jpg (93 KB): https://motionsmith.miftahul.com/api/files/44a38edb-ef4f-4eda-be01-9ac2dbb1db6b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=2RkowQnxv2syTG84ULtuPpoxNVySTMLWG6sPc39BHds
- refs/r21/strips.jpg (771 KB): https://motionsmith.miftahul.com/api/files/5270571d-8182-472e-87a0-3c1ff34322a9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=JUlSn5qZ3kgiUQpMS3hAp4h-_JlAf2e7tlAAo4WlV_o
- refs/r21/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/0ef5a083-a197-4bb0-a100-93e798630b9d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=AWjKH16RIVlyexMBc_pdKQ9BuhgznRCdBkRHDXzEcqQ
- refs/r21/track.json (1 KB): https://motionsmith.miftahul.com/api/files/39918852-85c4-4d0a-a3ef-979b079cca94?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=r_pl56MSnTwMRdOnl1dYLIukg2fgryUfLKM9FSXkb5o
- refs/r22/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/aa371ff5-d19f-477d-b266-1b40a8896022?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=5pru6gxrloMxtKal-wCU5ognzSpbdE9pzWGx7P2wkkE
- refs/r22/info.json (1 KB): https://motionsmith.miftahul.com/api/files/cf21fd55-49e0-4049-97b3-54313aeae030?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=HC6lZN1BYcp7S_LIq7woEhUASYGZdDJUUgQjTMXNhkU
- refs/r22/motion.json (11 KB): https://motionsmith.miftahul.com/api/files/611db231-3964-41aa-a55c-0797507e24d0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=kknBNsVdIM1H7mgQO84HpPYzTpEqrLNGDSm9S5VCcgE
- refs/r22/sheet.jpg (902 KB): https://motionsmith.miftahul.com/api/files/145aaa58-4b5c-4556-939b-1b098a946ac3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=eo9KowCOitnhgFYQdj7Lj14Jbp3_CECLGhI4sJ_1-g4
- refs/r22/strips_only.jpg (118 KB): https://motionsmith.miftahul.com/api/files/84e3e388-3373-4234-8187-deff07c56004?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=ugVFyRSYU4-zD-KLwXKZZfFQvbB20S3sePFQbaxUhuA
- refs/r22/strips.jpg (1.0 MB): https://motionsmith.miftahul.com/api/files/7d218738-50f5-499a-99dd-1ad477270e03?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=2TxYTIgq45BU3_LtlPxBBMDbi0Z_APtlOt2BmoET8ZY
- refs/r22/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/327f8ec2-d32d-4e7d-aa72-00ae0203f0a7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=IFA2goA7nyksRF6ITyFmmGEcm8ryVh-xsdDGYwPdals
- refs/r22/track.json (1 KB): https://motionsmith.miftahul.com/api/files/6fa9d0dd-761e-4a74-8728-db1a3fedb688?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796863011&sig=IBISx7PxiPoSxJZWa1pw0VK6jnUQT0t9CriG2xP_z_M

macOS / Linux: curl -fsSL "<link>" --create-dirs -o "assets/style/vox/<path>"
Windows: New-Item -ItemType Directory -Force (Split-Path "assets/style/vox/<path>") | Out-Null; Invoke-WebRequest "<link>" -OutFile "assets/style/vox/<path>"
Companion: download_file with the link and that path.

Gallery page for the user: https://motionsmith.miftahul.com/styles#vox
