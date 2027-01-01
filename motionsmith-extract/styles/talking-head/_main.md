# Style: Talking Head (talking-head, v1)
Talking-head and presenter videos for creators, founders and local businesses: one caption system, a giant word behind the speaker, split boards and screen demos, graphic inserts and podcast multicam rhythm. Sound effects only (no music). Built from 9 analysed reference reels.

Build every scene in exactly this look: follow recipe.md's rules, take colours, fonts, sizes, easing, timings and SFX names from style.json, and match the contact sheet. Where the engine's own design guidance disagrees, the style wins.
Read everything below before building. style.json, recipe.md, DIRECTION.md, techniques/INDEX.md, prompts.md, review.md, sound.md are included here in full, so don't download them even where the recipe says to; read the other notes with get_style(file) as the map at the end says, and download only the files listed under "Files".

## style.json
```json
{
  "id": "talking-head",
  "sfx": {
    "music": "forbidden",
    "voice": "the voice is the bed: nothing loud under words",
    "events": [
      {
        "id": "pop",
        "when": "tags, logo, keyword pop",
        "lead_s": 0.03,
        "gain_db": -12
      },
      {
        "id": "whoosh",
        "when": "inserts in, whips, stage switches",
        "lead_s": 0.13,
        "gain_db": -14
      },
      {
        "id": "low_hit",
        "when": "giant word settles, cold-open cut",
        "lead_s": 0,
        "gain_db": -10
      },
      {
        "id": "click",
        "when": "UI clicks in demos",
        "lead_s": 0,
        "gain_db": -14
      },
      {
        "id": "shimmer",
        "when": "prop glow, logo",
        "lead_s": 0.05,
        "gain_db": -16
      }
    ],
    "true_peak_db": -1,
    "loudness_lufs": -14
  },
  "name": "Talking Head",
  "tags": [
    "talking-head",
    "presenter",
    "podcast",
    "captions",
    "creator",
    "founder",
    "split-screen",
    "b-roll",
    "no-music",
    "sfx-only"
  ],
  "files": {
    "sound.md": "sound-effect system (no music): events, leads, levels",
    "recipe.md": "short summary, taste library, contact sheet and where to start",
    "review.md": "self-review checklist, target stats, anti-slop list",
    "frames.jpg": "contact sheet: settled reference frames labelled reel / time / technique (the quality bar, not content to copy)",
    "prompts.md": "image/plate prompts for AI inserts and backgrounds",
    "style.json": "machine-readable tokens",
    "lib/core.js": "runtime: lib/core.js",
    "lib/draw.js": "runtime: lib/draw.js",
    "DIRECTION.md": "the brain: genre fit, principles, beat guide, sub-looks, twist menu, never-list, planning steps",
    "cases/r01.json": "reference breakdown r01.json",
    "cases/r02.json": "reference breakdown r02.json",
    "cases/r03.json": "reference breakdown r03.json",
    "cases/r04.json": "reference breakdown r04.json",
    "cases/r05.json": "reference breakdown r05.json",
    "cases/r06.json": "reference breakdown r06.json",
    "cases/r07.json": "reference breakdown r07.json",
    "cases/r08.json": "reference breakdown r08.json",
    "cases/r09.json": "reference breakdown r09.json",
    "lib/render.mjs": "runtime: lib/render.mjs",
    "lib/review.mjs": "runtime: lib/review.mjs",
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
    "refs/r01/info.json": "r01 format, fps, length",
    "refs/r01/sheet.jpg": "r01 contact sheet, 4 frames per second (read with cases/r01.json; grey tiles are hidden on purpose)",
    "refs/r02/info.json": "r02 format, fps, length",
    "refs/r02/sheet.jpg": "r02 contact sheet, 4 frames per second (read with cases/r02.json; grey tiles are hidden on purpose)",
    "refs/r03/info.json": "r03 format, fps, length",
    "refs/r03/sheet.jpg": "r03 contact sheet, 4 frames per second (read with cases/r03.json; grey tiles are hidden on purpose)",
    "refs/r04/info.json": "r04 format, fps, length",
    "refs/r04/sheet.jpg": "r04 contact sheet, 4 frames per second (read with cases/r04.json; grey tiles are hidden on purpose)",
    "refs/r05/info.json": "r05 format, fps, length",
    "refs/r05/sheet.jpg": "r05 contact sheet, 4 frames per second (read with cases/r05.json; grey tiles are hidden on purpose)",
    "refs/r06/info.json": "r06 format, fps, length",
    "refs/r06/sheet.jpg": "r06 contact sheet, 4 frames per second (read with cases/r06.json; grey tiles are hidden on purpose)",
    "refs/r07/info.json": "r07 format, fps, length",
    "refs/r07/sheet.jpg": "r07 contact sheet, 4 frames per second (read with cases/r07.json; grey tiles are hidden on purpose)",
    "refs/r08/info.json": "r08 format, fps, length",
    "refs/r08/sheet.jpg": "r08 contact sheet, 4 frames per second (read with cases/r08.json; grey tiles are hidden on purpose)",
    "refs/r09/info.json": "r09 format, fps, length",
    "refs/r09/sheet.jpg": "r09 contact sheet, 4 frames per second (read with cases/r09.json; grey tiles are hidden on purpose)",
    "fonts/OFL-Anton.txt": "SIL Open Font License",
    "fonts/OFL-Inter.txt": "SIL Open Font License",
    "refs/r01/strips.jpg": "r01 motion strip for a signature move (image)",
    "refs/r02/strips.jpg": "r02 motion strip for a signature move (image)",
    "refs/r03/strips.jpg": "r03 motion strip for a signature move (image)",
    "refs/r03/track.json": "r03 tracked curves of the signature moves (data)",
    "refs/r04/strips.jpg": "r04 motion strip for a signature move (image)",
    "refs/r04/track.json": "r04 tracked curves of the signature moves (data)",
    "refs/r05/strips.jpg": "r05 motion strip for a signature move (image)",
    "refs/r05/track.json": "r05 tracked curves of the signature moves (data)",
    "refs/r06/strips.jpg": "r06 motion strip for a signature move (image)",
    "refs/r06/track.json": "r06 tracked curves of the signature moves (data)",
    "refs/r07/strips.jpg": "r07 motion strip for a signature move (image)",
    "refs/r07/track.json": "r07 tracked curves of the signature moves (data)",
    "refs/r08/strips.jpg": "r08 motion strip for a signature move (image)",
    "refs/r08/track.json": "r08 tracked curves of the signature moves (data)",
    "refs/r09/strips.jpg": "r09 motion strip for a signature move (image)",
    "refs/r09/track.json": "r09 tracked curves of the signature moves (data)",
    "techniques/INDEX.md": "technique families table",
    "cases/aggregate.json": "cross-reference statistics from all cases",
    "refs/r01/motion.json": "r01 measured motion per frame (moves, stills)",
    "refs/r01/strips.json": "r01 motion strip for a signature move (data)",
    "refs/r02/motion.json": "r02 measured motion per frame (moves, stills)",
    "refs/r02/strips.json": "r02 motion strip for a signature move (data)",
    "refs/r03/motion.json": "r03 measured motion per frame (moves, stills)",
    "refs/r03/strips.json": "r03 motion strip for a signature move (data)",
    "refs/r04/motion.json": "r04 measured motion per frame (moves, stills)",
    "refs/r04/strips.json": "r04 motion strip for a signature move (data)",
    "refs/r05/motion.json": "r05 measured motion per frame (moves, stills)",
    "refs/r05/strips.json": "r05 motion strip for a signature move (data)",
    "refs/r06/motion.json": "r06 measured motion per frame (moves, stills)",
    "refs/r06/strips.json": "r06 motion strip for a signature move (data)",
    "refs/r07/motion.json": "r07 measured motion per frame (moves, stills)",
    "refs/r07/strips.json": "r07 motion strip for a signature move (data)",
    "refs/r08/motion.json": "r08 measured motion per frame (moves, stills)",
    "refs/r08/strips.json": "r08 motion strip for a signature move (data)",
    "refs/r09/motion.json": "r09 measured motion per frame (moves, stills)",
    "refs/r09/strips.json": "r09 motion strip for a signature move (data)",
    "techniques/logo-pop.md": "technique: logo-pop",
    "fonts/Anton-Regular.ttf": "font (OFL): Anton-Regular.ttf",
    "fonts/Inter-Variable.ttf": "font (OFL): Inter-Variable.ttf",
    "refs/r01/strips_only.jpg": "r01 motion strip for a signature move (image)",
    "refs/r02/strips_only.jpg": "r02 motion strip for a signature move (image)",
    "refs/r03/strips_only.jpg": "r03 motion strip for a signature move (image)",
    "refs/r04/strips_only.jpg": "r04 motion strip for a signature move (image)",
    "refs/r05/strips_only.jpg": "r05 motion strip for a signature move (image)",
    "refs/r06/strips_only.jpg": "r06 motion strip for a signature move (image)",
    "refs/r07/strips_only.jpg": "r07 motion strip for a signature move (image)",
    "refs/r08/strips_only.jpg": "r08 motion strip for a signature move (image)",
    "refs/r09/strips_only.jpg": "r09 motion strip for a signature move (image)",
    "fonts/OFL-ArchivoBlack.txt": "SIL Open Font License",
    "techniques/graphic-beat.md": "technique: graphic-beat",
    "techniques/split-layout.md": "technique: split-layout",
    "fonts/OFL-KaushanScript.txt": "SIL Open Font License",
    "techniques/walk-and-talk.md": "technique: walk-and-talk",
    "techniques/authority-card.md": "technique: authority-card",
    "techniques/caption-system.md": "technique: caption-system",
    "techniques/graphic-insert.md": "technique: graphic-insert",
    "fonts/OFL-PlayfairDisplay.txt": "SIL Open Font License",
    "fonts/ArchivoBlack-Regular.ttf": "font (OFL): ArchivoBlack-Regular.ttf",
    "techniques/podcast-multicam.md": "technique: podcast-multicam",
    "techniques/prop-icon-on-mic.md": "technique: prop-icon-on-mic",
    "fonts/KaushanScript-Regular.ttf": "font (OFL): KaushanScript-Regular.ttf",
    "techniques/giant-word-behind.md": "technique: giant-word-behind",
    "techniques/label-tags-around.md": "technique: label-tags-around",
    "techniques/cinematic-cold-open.md": "technique: cinematic-cold-open",
    "fonts/PlayfairDisplay-Variable.ttf": "font (OFL): PlayfairDisplay-Variable.ttf",
    "techniques/presenter-cutout-stage.md": "technique: presenter-cutout-stage",
    "fonts/PlayfairDisplay-Italic-Variable.ttf": "font (OFL): PlayfairDisplay-Italic-Variable.ttf"
  },
  "fonts": [
    {
      "use": "all captions and labels",
      "file": "fonts/Inter-Variable.ttf",
      "role": "captions",
      "family": "Inter",
      "licence": "OFL",
      "weights": [
        400,
        700,
        900
      ]
    },
    {
      "use": "giant word behind the talker, board words",
      "file": "fonts/Anton-Regular.ttf",
      "role": "giant word",
      "family": "Anton",
      "licence": "OFL",
      "weights": [
        400
      ]
    },
    {
      "use": "tags, keyword pops",
      "file": "fonts/ArchivoBlack-Regular.ttf",
      "role": "heavy statement",
      "family": "Archivo Black",
      "licence": "OFL",
      "weights": [
        400
      ]
    },
    {
      "use": "podcast titles, cold-open titles (r06, r09)",
      "file": [
        "fonts/PlayfairDisplay-Variable.ttf",
        "fonts/PlayfairDisplay-Italic-Variable.ttf"
      ],
      "role": "editorial title",
      "family": "Playfair Display",
      "licence": "OFL",
      "weights": [
        400,
        700
      ]
    },
    {
      "use": "one handwritten word or a marker note (r04)",
      "file": "fonts/KaushanScript-Regular.ttf",
      "role": "handwritten",
      "family": "Kaushan Script",
      "licence": "OFL",
      "weights": [
        400
      ]
    }
  ],
  "camera": {
    "rules": [
      "talker framed medium (chest up) or full-body seated; eyes on the upper third line",
      "punch-in 115-130% on emphasis instead of a second camera",
      "inserts always move (push 5-10%)",
      "walk-and-talk: gimbal retreats, one room per line"
    ]
  },
  "easing": {
    "pop": {
      "ms": 833,
      "use": "logo / sticker pops (overshoot)",
      "from": "r07 logo pop",
      "bezier": [
        0,
        -0.25,
        0.3,
        1.71
      ]
    },
    "burst": {
      "ms": 633,
      "from": "r05 radial burst",
      "bezier": [
        0.11,
        0.81,
        0,
        0.93
      ]
    },
    "glow_on": {
      "ms": 833,
      "from": "r08 key icon glow",
      "bezier": [
        0.19,
        1.32,
        0,
        0.64
      ]
    },
    "slide_in": {
      "ms": 1533,
      "from": "r08 icon slides in",
      "bezier": [
        0.02,
        1.56,
        0,
        0.91
      ]
    },
    "walk_push": {
      "ms": 3033,
      "from": "r07 walk push",
      "bezier": [
        0.22,
        0.02,
        0.65,
        1.07
      ]
    },
    "caption_cut": {
      "ms": 0,
      "use": "hard cut per phrase",
      "bezier": null
    },
    "title_build": {
      "ms": 1543,
      "from": "r06 title build (near linear)",
      "bezier": [
        0.51,
        0.61,
        0.28,
        0.46
      ]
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
    "duration_s": {
      "note": "teasers 7-14 s, talks 30-36 s",
      "target": [
        20,
        45
      ],
      "refs_median": 20.6
    }
  },
  "rhythm": {
    "shot_ms": {
      "p25": 1400,
      "p75": 3700,
      "median": 2280
    },
    "cuts_per_s": {
      "talk": [
        0.25,
        0.4
      ],
      "teaser": [
        0.8,
        1
      ]
    },
    "hits_per_s": {
      "note": "mostly music in refs; our sfx density is lower (sound.md)",
      "refs_median": 2.79
    },
    "broll_share": {
      "range": [
        0.15,
        0.75
      ],
      "target": 0.4
    },
    "still_ratio": {
      "refs": "median 0.289 (n=9)",
      "target": 0.3,
      "tolerance": [
        0.1,
        0.5
      ]
    },
    "move_median_ms": {
      "refs": "median 233, p25 167, p75 300 (n=9)",
      "target": 250
    }
  },
  "palette": {
    "on-location": {
      "refs": [
        "r07"
      ],
      "rule": "bright real places; colourful pop captions",
      "stone": "#999691",
      "caption_red": "#e6372b",
      "caption_cyan": "#2ad1e6",
      "caption_yellow": "#ffd21a",
      "interior_white": "#f9f9f9"
    },
    "split-board": {
      "refs": [
        "r03",
        "r09"
      ],
      "type": "#ffffff",
      "ui_peach": "#e9d2c8",
      "card_dark": "#151915",
      "accent_green": "#1d6b3c",
      "backdrop_grey": "#848482"
    },
    "studio-talk": {
      "refs": [
        "r04",
        "r06",
        "r08"
      ],
      "rule": "low-key room, warm practicals, captions white with ONE accent colour",
      "type": "#ffffff",
      "wood": "#4f2a1d",
      "cool_blue": "#1e1f2c",
      "room_dark": "#090609",
      "accent_red": "#c3122f",
      "accent_purple": "#8b5cf6",
      "accent_yellow": "#ffd400"
    },
    "designed-stage": {
      "refs": [
        "r01",
        "r02",
        "r05"
      ],
      "rule": "flat stages, one accent per video",
      "type": "#ffffff",
      "accent_red": "#c0102a",
      "stage_dark": "#070001",
      "stage_navy": "#0a1b38",
      "accent_neon": "#e6ff3a",
      "stage_white": "#fcfcfc",
      "stage_maroon": "#440914"
    }
  },
  "version": "1.0.0",
  "sub_looks": [
    "designed-stage",
    "studio-talk",
    "split-board",
    "on-location"
  ],
  "timing_ms": {
    "insert": [
      1500,
      5000
    ],
    "caption_pop": [
      80,
      150
    ],
    "move_median": 233,
    "tag_stagger": 60,
    "caption_card": [
      300,
      900
    ],
    "stage_switch": [
      300,
      600
    ],
    "sig_move_median": 833,
    "giant_word_settle": [
      500,
      700
    ]
  },
  "techniques": [
    "caption-system",
    "giant-word-behind",
    "graphic-insert",
    "presenter-cutout-stage",
    "split-layout",
    "podcast-multicam",
    "label-tags-around",
    "graphic-beat",
    "logo-pop",
    "cinematic-cold-open",
    "prop-icon-on-mic",
    "walk-and-talk",
    "authority-card"
  ],
  "type_scale": {
    "note": "refs ran captions at 2.5-4% (too small on phones, flagged in r06/r09 lessons); these sizes are a deliberate choice",
    "unit": "fraction of frame height",
    "vertical": {
      "label": 0.032,
      "title": 0.07,
      "caption": 0.05,
      "giant_word": [
        0.4,
        0.6
      ],
      "caption_keyword": 0.065
    },
    "landscape": {
      "label": 0.045,
      "caption": 0.07,
      "giant_word": [
        0.5,
        0.75
      ]
    }
  },
  "description": "Talking-head and presenter videos for creators, founders and local businesses: one caption system, a giant word behind the speaker, split boards and screen demos, graphic inserts and podcast multicam rhythm. Sound effects only (no music). Built from 9 analysed reference reels.",
  "transitions": {
    "flash": {
      "ms": 70,
      "use": "top-card swaps, cold-open to talker"
    },
    "hard-cut": {
      "use": "default between talker and inserts"
    },
    "whip-blur": {
      "ms": 200,
      "use": "walk-and-talk rooms"
    },
    "focus-pull": {
      "ms": 250,
      "use": "into the talker at the start"
    }
  }
}
```

## recipe.md
# Talking Head

Talking-head and presenter videos of 20-45 s, vertical first. One person talks to camera; one caption system carries
the words, a giant word stands behind the speaker for the hook, and every point gets a picture: an insert, labels
around the speaker, a split card with the demo, or a prop that changes on the mic. Sound is effects only (no music):
pops, whooshes and one low hit, never anything loud under the voice.

## Taste library (show it first)
`taste/` holds stills of the strongest settled frames from this style's reference reels, picked by eye; `taste/index.csv`
lists each one (id, category, reel, time, what it shows). Categories: hook-word, caption, split-layout, graphic-insert,
stage, podcast, location, end.
1. Before planning, pick 3–5 frames whose category and look fit the user's brief, show them (full paths, numbered, one
   line each on why) and ask which one is the main look. Wait for the pick.
2. Write the picked ids in TASTE.md §2 with what to take from each: light, colour, caption look, layout, density.
3. When building, open the picked frames again and compare the storyboard frames against them.
They are taste targets only: never copy their text, people, logos, products or topics.

Built from 9 analysed reference reels (presenter teasers, studio explainers, a podcast clip, a split-board, a screen
demo and a walk-and-talk).

## The contact sheet (frames.jpg)
Settled frames from the reference reels, each labelled with reel, time and technique family. It is the quality bar:
match its clarity (big readable captions, the face as anchor, one accent colour, inserts in the same palette). Never
copy its people, brands, products or text. For motion, read the family's technique file and `refs/rNN/` (4 fps
sheets, strips, tracked curves). Some frames are hidden (grey) on purpose.

## Looks
- **designed-stage**: cut-out presenter on flat colour stages.
- **studio-talk**: low-key room, warm practicals, white captions + one accent.
- **split-board**: stacked cards, visual on top, talker below.
- **on-location**: walk-and-talk through the place, colourful pop captions.

## Typical story
hook (giant word / cold open) -> points (one picture each) -> proof -> brand line -> CTA.

## Where to start (for the AI)
1. Read `DIRECTION.md` fully.
2. Open `techniques/INDEX.md` (13 families), pick 4-6, read their files.
3. Use the numbers in `style.json` (caption sizes, easing, timing, rhythm, sfx).
4. Plan sound with `sound.md`; generate inserts with `prompts.md`; build with `lib/`.
5. Check with `review.md` before showing anything.
6. `cases/` has the 9 reference breakdowns (each with an `edit` block: caption rules, cuts per second, b-roll share).


## DIRECTION.md
# Talking Head: direction (the brain)

Read this before planning any video in this style. Numbers come from 9 analysed reference reels (cases/r01-r09.json,
summary in cases/aggregate.json and style.json). Where a number is a choice rather than a measurement, it says "choice".
Sister style: **kinetic-edit** is for heavily designed creator edits where the type lives inside the picture. Use
talking-head when the person on camera and what they say are the product.

## 1. Genre fit
- Founders, creators, coaches, local businesses and podcast clips: a person talks to camera; the edit makes it clear,
  fast and premium.
- Works 9:16 first (8 of 9 refs), 16:9 for podcasts and YouTube.
- Not for: pure product launches (saas-launch), voice-led stories with no presenter (vox), fully designed edits where the
  person is mostly b-roll (kinetic-edit).

## 2. The feeling
Clear, confident, close. The face is always the anchor; every extra element (captions, words, inserts, tags) points at
what is being said right now. Nothing decorates; everything explains.

## 3. Principles and why
1. **One caption system per video.** Same place, same font, same accent for the whole video (all 9 refs). Why: the eye
   learns where to look in 2 s, then reads without effort.
2. **Captions big enough for a phone.** 4.5-6% of frame height on 9:16 (choice; refs ran 2.5-4% and two are flagged as
   too small). Why: most viewers watch muted.
3. **The face stays.** Cutaways are short (1.5-5 s) or the face stays in a split card (r03, r09). Why: trust comes
   from the person; long b-roll loses them.
4. **One picture per point.** Every 3-6 s of talk gets an insert, a giant word, tags or a prop change (r04, r08). Why:
   the median shot is 2.3 s; static talk dies at ~4 s.
5. **A giant word behind the speaker for the hook** (r04 WHAT, r07 2026, r05 word card). Why: it is the single most
   readable frame in the refs and reads as a thumbnail.
6. **Inserts share the talker's palette** (r08 dark luxury, r04 warm red). Why: cuts feel like one world.
7. **Sound marks events, the voice is the bed.** No music. Pops for tags/logo, whooshes into inserts, one low hit on the
   giant word. Why: music fights speech; precise sound gives rhythm.

## 4. Beat skeleton (9 refs)
| beat | refs | length | notes |
|---|---|---|---|
| hook | 9/9 | 0.75-7 s (median ~2.4) | giant word behind, cold open, or a bold first line with a pop caption |
| problem / point | 9/9 | 2-6 s per point | one picture per point |
| proof / example | 6/9 | 2-5 s | insert, split card, demo, authority card |
| brand | 4/9 | 1-4 s | logo pop over the talker; brand line early |
| CTA | 5/9 | 2-4 s | spoken CTA with a caption; skip long logo cards (r07 3.7 s, r03 1.7 s black) |
Durations: median 20.6 s; teasers 7-14 s; talks 30-36 s. Choice: 20-45 s.

## 5. Per-beat decision guide
- **Hook**: giant-word-behind (needs a cut-out) > cinematic-cold-open (result first, r09) > podcast wide with a poster
  title (r06) > presenter-cutout-stage with a word card (r05).
- **Points**: pick per point: graphic-insert (has a picture), label-tags-around (a list), prop-icon-on-mic (studio
  chapters), split-layout (needs to be seen while talking), graphic-beat (the turn).
- **Proof**: split-layout screen demo (product), authority-card (credentials), results b-roll (services, r07).
- **CTA**: talker + caption; end within 1 s of the last word.

## 6. Sub-looks (style.json -> palette)
| sub-look | refs | what |
|---|---|---|
| designed-stage | r01 r02 r05 | cut-out presenter on flat colour stages, one accent (neon yellow or red) |
| studio-talk | r04 r06 r08 | low-key room, warm practicals, white captions with one accent; podcasts |
| split-board | r03 r09 | stacked cards on a textured backdrop; top = visual/UI, bottom = talker |
| on-location | r07 | walk-and-talk through the place; colourful pop captions |

## 7. Twist menu (pick 1-2)
- Props as chapters: an icon on the mic changes each point (r08).
- Result first: a 3-scene cinematic cold open, then "here is how" (r09).
- One metaphor object for the whole video (pawns that branch, r03).
- Labels orbit the speaker for a list (r04).
- Graphic beats on black with one word for the turn (r05).
- Podcast poster open: the widest set shot with a two-weight title (r06).

## 8. Never
- No music. Sound effects only (sound.md).
- No two caption styles in one video; no captions over the mouth, props or platform UI.
- No captions under 4.5% of frame height on 9:16.
- No cutaway longer than ~5 s without the face (unless split layout keeps it).
- No real public figures' likeness, famous film characters or other creators' faces in inserts (refs r06, r08, r09
  used them; we never do).
- No women or female characters in generated inserts or plates for this library's examples; use objects, places,
  icons or the client's own presenter.
- No long logo end cards; no "comment X" self-promo tails unless the client asks.
- No pixel-perfect copies of the refs' layouts, words or brands.

## 9. How to plan a video in this style
1. Brief in one line: speaker, the one idea, audience, format, length.
2. Pick the sub-look and ONE caption look (style.json fonts + palette); write them into the project's TASTE.md.
3. Transcript with word timestamps -> mark the hook word, each point, the proof and the CTA.
4. For every point choose one family (section 5); never two big effects at once.
5. Plan inserts (prompts.md) in the talker's palette; list cut-outs needed (giant word, stage).
6. Timing pass: shots ~2.3 s median, caption cards = phrases, one change every 3-6 s.
7. Sound pass (sound.md): pops, whooshes, one low hit; voice untouched.
8. Review with review.md before showing anything.

## techniques/INDEX.md
# Techniques index

13 families merged from the per-reel technique ids of the 9 refs (cases/rNN.json -> techniques, shots[].technique). Cost = build effort (low: < 30 lines of code; medium: layout, masks or offscreen canvas; high: needs footage, cut-outs or AI plates).
No family ships as code yet: build them with lib/core.js + lib/draw.js (pure functions of t).

| id | category | when to use | cost | refs |
|---|---|---|---|---|
| [caption-system](caption-system.md) | text | Every talking-head video: captions are how 80% of viewers watch (sound off) | low | 8/9 (r01 r02 r04 r05 r06 r07 r08 r09) |
| [giant-word-behind](giant-word-behind.md) | text | The hook, and once more on the main turn | medium | 4/9 (r04 r05 r07 r01) |
| [graphic-insert](graphic-insert.md) | composition | Every point that has a picture: aim for one insert per 3-6 s of talk | medium | 4/9 (r03 r04 r08 r09) |
| [presenter-cutout-stage](presenter-cutout-stage.md) | composition | Founder/creator videos that must look like a designed launch film | high | 3/9 (r01 r02 r05) |
| [split-layout](split-layout.md) | composition | Explaining something visual (a product, a chart, a demo) while keeping the face | medium | 2/9 (r03 r09) |
| [podcast-multicam](podcast-multicam.md) | camera | Clips from podcasts and interviews | low | 2/9 (r06 r03) |
| [label-tags-around](label-tags-around.md) | text | Lists ("electrical, plumbing, structure | low | 2/9 (r04 r01) |
| [graphic-beat](graphic-beat.md) | effect | Short teasers and the turn of a story | low | 2/9 (r01 r05) |
| [logo-pop](logo-pop.md) | text | The brand line in the first 5 s | low | 2/9 (r07 r05) |
| [cinematic-cold-open](cinematic-cold-open.md) | camera | When the result is visual (a generated image, a story) or the set is impressive | medium | 2/9 (r09 r06) |
| [prop-icon-on-mic](prop-icon-on-mic.md) | composition | Studio/podcast talking heads with 3+ points | medium | 1/9 (r08) |
| [walk-and-talk](walk-and-talk.md) | camera | Local businesses and services where the place is the product | high | 1/9 (r07) |
| [authority-card](authority-card.md) | composition | Credentials or a quote from an expert | low | 1/9 (r08) |

Most used: caption-system (8/9), giant-word-behind, graphic-insert. Pick one caption look, one layout (full talker, split, stage) and 4-6 families per video.

## prompts.md
# Prompts for inserts and plates

Generated inserts must match the talker's set: same light direction, same grade, same accent colour. Never generate real
people, famous characters, brands you do not own, or women/female characters for this style's examples; use objects,
places, hands, icons and the client's own presenter footage.

## Insert stills (9:16, 1080x1920)
- **Desk proof**: "top-down cinematic still of a single [document/object] on a dark walnut desk, warm practical lamp from
  the left, shallow depth of field, rich shadows, [accent colour] detail, film grain, no text, no people"
- **3D icon on fabric**: "a glossy 3D [icon] floating over dark navy satin fabric, soft rim light, blue glow, studio
  product shot, no text"
- **Metaphor object**: "white chess pawns on a [green] floor under soft overhead light, minimal, clean background, no text"
- **Place result**: "bright modern interior, [room], afternoon window light, wide angle, real-estate photography, no people"

## Stage plates
- **Flat stage**: solid colour from style.json palette with a subtle floor gradient (code-drawn, no AI needed).
- **Studio wall**: "dark slatted wood wall with a green plant and warm practical light, out of focus, 9:16, no people"

## Cold-open scenes (period / cinematic)
"cinematic film still, [era] [place], dusk light, haze, 35 mm, muted colour with one [accent] detail, no text, no faces
in close-up" (keep figures small and anonymous).

## review.md
# Self-review before showing anything

## Target stats (style.json -> rhythm)
- shot length median ~2.3 s (1.4-3.7 s); something changes every 3-6 s
- b-roll / insert share 15-75% (typical ~40%); no cutaway over ~5 s without the face
- caption cards 1-4 words, 0.3-0.9 s each, 4.5-6% of frame height on 9:16
- 0.5-1.2 sound events per second; max 3 low hits

## Checklist
- [ ] One caption look, fixed position, inside the safe area (55-75% height on 9:16), never over the mouth.
- [ ] Every caption matches the spoken words exactly (spell-check).
- [ ] Hook frame works as a thumbnail (giant word / cold open / bold first line).
- [ ] Every point has a picture (insert, tags, split, prop, graphic beat).
- [ ] Inserts share the talker's palette and light.
- [ ] Cut-out edges clean (no halos) where words go behind the speaker.
- [ ] No real public figures, film characters or other creators' faces; no women or female characters in generated plates.
- [ ] No music; voice clean; effects ducked under words.
- [ ] Ends within 1 s of the last word; no long logo card.

## Anti-slop list
Generic stock b-roll; captions bouncing in 3 different ways; emoji spam; zooms on every sentence; neon on everything;
template "subscribe" animations; mismatched fonts per card.

## Score (100)
Clarity 30 · caption craft 20 · picture per point 20 · palette/finish 15 · sound 15. Show only at 80+.

## sound.md
# Sound (effects only, no music)

The voice is the bed. Sound effects mark visual events and never sit under words at full level.
Sound files are not part of this style; they come from a separate SFX pack. Pick the pack sound whose kind matches each
event id. Without a pack, use any sound of that kind.

## Events (style.json -> sfx.events)
| id | when | gain | lead (peak before picture) |
|---|---|---|---|
| pop | tags, logo pop, keyword pop, sticker | -12 dB | 30 ms |
| whoosh | into an insert, whip between rooms, stage switch | -14 dB | 130 ms |
| low_hit | giant word settles, cold open cuts to the talker | -10 dB | 0 ms |
| click | UI clicks in a screen demo | -14 dB | 0 ms |
| shimmer | prop glow on the mic, logo sparkle | -16 dB | 50 ms |

## Rules
- Duck every effect 4-6 dB if it lands under a spoken word; move it to a breath when possible.
- Density: 0.5-1.2 designed events per second (choice; the refs' 2.8 onsets/s are mostly music, which we never use).
- One low hit per video section, max 3 per video.
- Podcast clips: no effects on multicam cuts; effects only on the title build and inserts.
- Room tone/ambience allowed very low (-30 dB) to glue cut-out stages; never music.
- Loudness -14 LUFS, true peak -1 dB; voice -16 to -14 LUFS short-term.

## More notes in this style (read with get_style, same id, file="<path>"; one note per call)
Read when a scene needs it (the INDEX.md notes above say which technique or case fits what):
- techniques/authority-card.md (1 KB)
- techniques/caption-system.md (2 KB)
- techniques/cinematic-cold-open.md (1 KB)
- techniques/giant-word-behind.md (1 KB)
- techniques/graphic-beat.md (1 KB)
- techniques/graphic-insert.md (1 KB)
- techniques/label-tags-around.md (1 KB)
- techniques/logo-pop.md (1 KB)
- techniques/podcast-multicam.md (1 KB)
- techniques/presenter-cutout-stage.md (1 KB)
- techniques/prop-icon-on-mic.md (1 KB)
- techniques/split-layout.md (1 KB)
- techniques/walk-and-talk.md (1 KB)

## Taste library (43 frames; see them with get_style, same id, taste=[ids], max 6 per call)
If the user named taste frame ids, fetch exactly those and lock them in TASTE.md §2. Otherwise show 3-5 fitting frames and let the user pick, or send them to https://motionsmith.miftahul.com/styles/talking-head to pick visually.
```csv
id,category,reel,t,look
t001,stage,r01,0.67,"cut-out presenter on white and navy stages, neon-yellow sticker labels, light/heavy word mix"
t002,stage,r01,2.5,presenter on white with money figure and small icon chips; black stage beat beside
t003,stage,r01,4.58,radial line burst on black next to presenter with AI agent icon row
t004,hook-word,r02,0.67,glass phone card 'You are Growing' behind seated presenter on deep navy
t005,graphic-insert,r02,2.92,red down-arrow app tile on black with red light streak
t006,graphic-insert,r02,4.25,"moss sphere in a ring on green, one line of copy"
t007,graphic-insert,r02,5.67,task chips burst around the green sphere
t008,stage,r02,6.58,"presenter full body on deep navy stage, one small word"
t009,split-layout,r03,0.67,"split board: pawns card on top, interview card below, grey textured backdrop, brand pill"
t010,split-layout,r03,4.42,split board with two angles of the speaker
t011,split-layout,r03,12.67,top card: single pawn on green stage; talker below
t012,split-layout,r03,13.92,top card: green pawns branching like a tree
t013,hook-word,r04,0.5,"giant cream 'WHAT' behind presenter at a desk, red brick set, mixed-font caption"
t014,graphic-insert,r04,3.42,"AI insert: contract on a desk with red stamp, words skidding in"
t015,caption,r04,6.0,mixed-font keyword 'ABILITY' at chest height
t016,graphic-insert,r04,9.58,house exterior insert with text curving around the presenter
t017,caption,r04,13.33,white label tags around the presenter (list)
t018,hook-word,r05,0.67,dark word card 'Why' behind seated presenter on maroon
t019,hook-word,r05,1.92,"word card 'work' behind presenter, white corner dots"
t020,graphic-insert,r05,4.08,graphic beat: white squares scatter on maroon-black
t021,stage,r05,6.58,'Handle the rest' with corner brackets over seated presenter
t022,podcast,r06,1.17,"wide dark podcast set, two tiny people at a lit table, title 'pure psychology' in red serif"
t023,location,r07,0.58,"walk-and-talk in a white kitchen, colourful pop captions"
t024,hook-word,r07,2.5,giant orange '2026' behind the presenter in the kitchen
t025,location,r07,5.08,"photo cards pop around presenter, yellow/cyan caption"
t026,location,r07,6.92,"wordmark logo above head, yellow 'owner' caption at wood door"
t027,location,r07,12.67,"presenter in sage-green panelled room, small sign card"
t028,caption,r07,15.58,'everything is built' big yellow keyword in green room
t029,location,r07,19.5,porch walk with red/yellow captions
t030,location,r07,21.58,drone shot over new-build house with spaced address type
t031,location,r07,26.17,"finished living room b-roll with fireplace, small caption"
t032,caption,r07,29.75,"outdoor walk, 'market' cyan keyword caption"
t033,caption,r08,0.42,"studio talker at mic with glowing neon mic icon, dark slatted wood and plant"
t034,caption,r08,3.25,big white 'ADMIRE' caption over the mic
t035,caption,r08,6.0,'which one is it?' two-weight caption
t036,graphic-insert,r08,11.92,"glowing 3D key on the mic, 'The Secrets' caption"
t037,graphic-insert,r08,14.92,dark luxury insert: thin orbit arc with glowing dot
t038,graphic-insert,r08,19.75,"glowing 3D brain on the mic, 'The Execution'"
t039,graphic-insert,r08,27.67,"app icon on navy satin, 'Advanced Visuals' two-line type"
t040,graphic-insert,r09,6.58,"AI cold-open still: noir figure in a leather chair, blinds light"
t041,split-layout,r09,9.25,"screen demo split: peach app UI on top, talker below"
t042,split-layout,r09,17.58,"demo split: model list UI zoomed, talker below"
t043,split-layout,r09,22.25,"demo split: prompt box with uploaded image, talker below"
```

## Files (download into the project, under assets/style/talking-head/; links expire in 60 minutes, don't share them)
- cases/aggregate.json (27 KB): https://motionsmith.miftahul.com/api/files/def25aaf-9038-4544-a43b-1b19680697ae?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=cKB828Tt7XXYA34OB-6Wwlx8uuQ9OmB7Vaswzi7Ma1Y
- cases/r01.json (8 KB): https://motionsmith.miftahul.com/api/files/8dbf3e6b-e1e9-4cf7-93d9-5f28b45daf43?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=aJ-lj1b50YoodStnUJop_jC1Terw9mksq0r3PVR0dWI
- cases/r02.json (7 KB): https://motionsmith.miftahul.com/api/files/c5b7b54e-2ff2-426a-8e3b-e9b0954179f2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=Ndx_qoPhd7gS2urSF8HjUbsR1xsBnDY6FjdUilTeZ84
- cases/r03.json (11 KB): https://motionsmith.miftahul.com/api/files/03eb5e16-9170-473f-a115-a100acd97a7f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=vlfxvRk0NaxDVzogMDuLYKPmv6xWrp_3NDX03VbqLco
- cases/r04.json (10 KB): https://motionsmith.miftahul.com/api/files/0226349f-24c8-4117-b01f-dbd70d2ed7bd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=b51rKfL4KDVo3UKW0pRHZq2DhUjiCJkaGzHa8QSTHMc
- cases/r05.json (8 KB): https://motionsmith.miftahul.com/api/files/ff2b5202-a06e-4225-8bde-eafddb6fc11c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=2dALoUFDA4TTz4Esx58YIemC4oAoN_IwRd_nO6hc2yM
- cases/r06.json (10 KB): https://motionsmith.miftahul.com/api/files/4d804d74-143c-49ec-96f5-fd49a9e523ef?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=9i5OvxWfisGhM1HaYlafW3YtilPyySv3WLNS2G79eSU
- cases/r07.json (12 KB): https://motionsmith.miftahul.com/api/files/0e05388b-8bcc-4240-b0ac-18379225eaa9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=Tx8uAlchnAB5as7TOfZ_OUErK1P55qbN1vsPRZ9ZMJ4
- cases/r08.json (10 KB): https://motionsmith.miftahul.com/api/files/619db8a9-35b5-479e-8041-48f0707f0255?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=1MJHxNghRa5nOdH9-jZWNojLD999EGdOc_jL0zogqxA
- cases/r09.json (10 KB): https://motionsmith.miftahul.com/api/files/c5a74c74-4ef3-4b3f-a6d0-fc1fbc97cc11?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=TlzTL57aTboArI1Ssb_riZ_iTlZ71wSBubGvqn0oKz0
- fonts/Anton-Regular.ttf (171 KB): https://motionsmith.miftahul.com/api/files/42d4e1c5-5bb6-42e7-9556-9303799b6ce5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=-h9hPbakw_qrT3GoxirOApWuXiui_DenTXnDtKUNXQo
- fonts/ArchivoBlack-Regular.ttf (91 KB): https://motionsmith.miftahul.com/api/files/12d12ac4-6594-483b-8092-4e182aff1046?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=APPQFNXE2j3C4xk-hzT99afnD4eQqVfLkJTT3qks7SM
- fonts/Inter-Variable.ttf (877 KB): https://motionsmith.miftahul.com/api/files/af9d9f19-687c-4fe2-97bf-5bc2c9c5ddc2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=E8HczMyH7ewUUgY5nRqnl3OmEClZTwzGRc-SrAVtyoY
- fonts/KaushanScript-Regular.ttf (211 KB): https://motionsmith.miftahul.com/api/files/88048d43-e878-451d-a03e-ceff671447f3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=JQpMcyxmtPV6Locy4LykrTEkkGMCuMQcs-us669V3VI
- fonts/OFL-Anton.txt (4 KB): https://motionsmith.miftahul.com/api/files/2e0d3c77-667a-438c-9203-d984a62a2a37?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=LUx6y4qIc4SEaK32c1Y3UTF_ev6AlyWmeqHq4IEsPrQ
- fonts/OFL-ArchivoBlack.txt (4 KB): https://motionsmith.miftahul.com/api/files/354aca40-211c-4411-8e22-2351e7bdae0f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=golHtEA3RguuuBFjOF2EC9AfbwDHLiMzqU0J61TWyKE
- fonts/OFL-Inter.txt (4 KB): https://motionsmith.miftahul.com/api/files/5a200d4a-c381-452d-ba9b-e7a75dd68e16?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=hdSIRcm1zqRVslI5Pejwlq4Qs4gKk67XMzLhHzwEsQY
- fonts/OFL-KaushanScript.txt (4 KB): https://motionsmith.miftahul.com/api/files/89147a0f-de29-4790-b7c4-03eb2a040f5b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=H53_bK8d8pQlgn95_cXxZfYrnbXNgKaCb66vQKXlHO8
- fonts/OFL-PlayfairDisplay.txt (4 KB): https://motionsmith.miftahul.com/api/files/34be71b3-31e0-413e-9a16-84c70ff06af6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=ox4kJqleNvjDJHLytNO9xpkr79_FoFvsMtId-dBsUes
- fonts/PlayfairDisplay-Italic-Variable.ttf (279 KB): https://motionsmith.miftahul.com/api/files/7cd7713e-0e49-4d3a-b021-bbc768506741?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=G-9IZF9IGbGgr6ieB3rij7k7WL0wi6RBPk1n_RCNzPw
- fonts/PlayfairDisplay-Variable.ttf (301 KB): https://motionsmith.miftahul.com/api/files/001a778b-0687-480a-b2f1-1948e82ade6e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=vDzGlYAMGM9aIj7buOIHDPpyuYE1UO7YGPOL2-0hwKE
- lib/core.js (4 KB): https://motionsmith.miftahul.com/api/files/3cc0a04e-f474-4ac0-be37-1df56799fffd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=NVRmE0Yt1U9G2H24pwXrquboSDbnFyT-_iJblajT4XU
- lib/draw.js (5 KB): https://motionsmith.miftahul.com/api/files/1a38a510-1873-4e77-aa0e-69f0a9f61045?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=Xmf3qCWAvkhHe_MWLu6d-fysvrar7zyUfKjnLRepMno
- lib/package.json (1 KB): https://motionsmith.miftahul.com/api/files/59caebdf-684f-4ea6-a11a-b49c38986f72?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=qTKqrbdR7EJOirtVzUHn662Yj2JgwrJe-21IbpQJXCI
- lib/render.mjs (6 KB): https://motionsmith.miftahul.com/api/files/f504cfbb-5196-4044-a487-be6e6bc42a2d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=5MZpdguA_tdi_oMRPd_e9rBLsk_3lbgQEpadmpi4jRM
- lib/review.mjs (5 KB): https://motionsmith.miftahul.com/api/files/ac3b6bb9-7d63-4d10-bca1-7e3eff798f1d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=6YN_NMLjIo60HVnJP1RzM6C6uH9UdR1U0MNVfYlGhqM
- lib/sfx_mix.mjs (3 KB): https://motionsmith.miftahul.com/api/files/7851f826-4d57-4bb1-ae61-7f2dc11976ad?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=b6AKlNMrZA-W38xt_a8VwJwlublq97_0QzrBqp5PDns
- refs/r01/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/200ab56e-e14d-4c26-9a35-3af1659ebf48?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=Swz9IKAJwKwrYJWptGLZJytChcFQRYHqasAfdyS2v2E
- refs/r01/info.json (1 KB): https://motionsmith.miftahul.com/api/files/5dde8978-3559-4255-a775-c39fadf93aa5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=jOEHqrEIkxedSc4cVS9kfE-FHjZy243uxE6LgmIKw5k
- refs/r01/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/e857d79c-a3c9-43ed-a017-492cf7863c82?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=NNAPRfdsFqukmg1L2K2Ybs445R0DzWqTSBxErLwCLco
- refs/r01/sheet.jpg (182 KB): https://motionsmith.miftahul.com/api/files/761458c4-2083-4c15-a9f5-39f2a141d9f6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=PCpMoSg6YSRncZ2onQiVtqcYOI4BB4PTk6fhHsjsWSM
- refs/r01/strips_only.jpg (120 KB): https://motionsmith.miftahul.com/api/files/3397ad0d-7763-4925-94f5-4338602cacb2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=F8u45M8F62wxOuJby_gHAMqHUFJDSDT-w8I885OD_2E
- refs/r01/strips.jpg (298 KB): https://motionsmith.miftahul.com/api/files/43564471-98fa-4038-a640-794b94af3437?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=QhSjo9ac0opWQLUezigMIaNOauLoTuOGXPcUEn1dhec
- refs/r01/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/a9e9619d-1f68-4141-a174-ed8e975afe0c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=AEg1LH7nRJH16a1-NWIeE0PeRbrErN_CblUmm4TS6Hs
- refs/r02/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/f04922b4-f0cf-4ca9-be01-7b1cce1ffb6c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=ay8qDtMp2hOVv8VbujjRG4wuORCQHLioSvkP9qxP9T8
- refs/r02/info.json (1 KB): https://motionsmith.miftahul.com/api/files/6730cde7-43d9-454b-a5f8-f5179f11974d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=aoX8W2t5CzUDSRahRQuVucH780T4qFBokfC977Xm4s8
- refs/r02/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/07971c1e-a54d-4063-9ab9-597fa1296275?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=ryEyEhqn_yGJ-UanTjL3-BF_BlMWD-TGo8fKo5SqDAU
- refs/r02/sheet.jpg (149 KB): https://motionsmith.miftahul.com/api/files/a4ceb6c4-878e-4360-9315-ea6cd4b133c6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=99wWqIWkIjxwAUqrquAVZwmWd8HrS8zNQkupEJSVqsU
- refs/r02/strips_only.jpg (81 KB): https://motionsmith.miftahul.com/api/files/4f8ff6f8-bb7e-4c63-a2ff-54b49e6d98a5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=mVW54XuI0k65lkp9j1p6SVPCBo7OQF9GdfmD4YORT7w
- refs/r02/strips.jpg (227 KB): https://motionsmith.miftahul.com/api/files/f56771d0-7334-44f1-a4c5-fe1296fc96ae?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=-jFJT3TI_1pnax_6XNqrM6_p-g2HAIvyO37QrO3w0gM
- refs/r02/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/d9c99e43-d6ca-4497-a34a-774031def23f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=j2b7tAN65qJo2nSC6Vxn4K4z1-dVwWzmA0ckV2vQ-M8
- refs/r03/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/052896ea-4833-4b38-8664-dbdc5eaa7d45?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=_BLYb-uQV5Yi1TizaUeLabaSIWtRl5_G8XvgWxhrnqQ
- refs/r03/info.json (1 KB): https://motionsmith.miftahul.com/api/files/99740f70-a706-4640-a3f7-14a32113f521?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=gHm5HorDV14IWP0fzjQ0b4sZ07kdMJfV2l-1VHWZq5k
- refs/r03/motion.json (7 KB): https://motionsmith.miftahul.com/api/files/d0e8adab-bf82-4328-a33f-776291591288?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=fNiIqI8dKn2RX8UqnRU2T5FSu6gdiOgQ07z5z1pnV5E
- refs/r03/sheet.jpg (389 KB): https://motionsmith.miftahul.com/api/files/a831b7a8-e195-49a4-a021-3200b15821b0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=7nTYwVgzLt0uSYU3aHcnsNjoVQoi9pR-PMVSY5c5rHY
- refs/r03/strips_only.jpg (57 KB): https://motionsmith.miftahul.com/api/files/20755e00-e748-44a5-a24b-00ecc97f6d45?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=8T4EQErAjaH_8NTKOf3xx_5zMp48zn7sY9jRJ54ApKc
- refs/r03/strips.jpg (437 KB): https://motionsmith.miftahul.com/api/files/a9df8d57-aa3e-4a2d-8c42-f3348d6a3a42?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=btIsiEvyZJmnZSnERu48d6Kv-gc28GYmNc71IX1GfkA
- refs/r03/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/214cc130-57cc-4a05-a3f4-07ff36753670?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=U9ej7TIQcJysM9aBpewIzuD31BEPgDx7tRs-CYhLhAQ
- refs/r03/track.json (1 KB): https://motionsmith.miftahul.com/api/files/414800dd-4290-4dee-b568-ea2396c2b959?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=F23uvmh-aoxWOKCaZeh6VsHNoN3tRczaFN62dbX21t4
- refs/r04/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/6a781843-4960-4cbd-b49f-b3e964352b51?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=023UUxJXStiwEqPp10MKh6oFvpzVCJiav6uj_ghuxPs
- refs/r04/info.json (1 KB): https://motionsmith.miftahul.com/api/files/e867f2b2-4467-42cd-8b0d-a3a62b628efe?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=3s4Yun_t1eFMVGZ18xS_iu04wB0lrSq_6-Gdp5_oJfU
- refs/r04/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/294d7ae9-1285-4f1f-84ec-b481d8667d84?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=JGUzBPkkSWYTUX2lv1EIjgNzDw9NUaOQpaVKufSZBhY
- refs/r04/sheet.jpg (377 KB): https://motionsmith.miftahul.com/api/files/95127d66-4760-47b8-a0f1-8e34c8e9d7f4?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=ZOjLQu3s5xM0lUgnc9jAtBGDVs5qwZMsTk9E0K2goJM
- refs/r04/strips_only.jpg (124 KB): https://motionsmith.miftahul.com/api/files/1d3d4ce3-83b5-4dc0-b388-2da1c8f56833?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=jUWHJt80mO4zczeTM7evzhNvZrj7X56wDgMX7qJ13Bk
- refs/r04/strips.jpg (493 KB): https://motionsmith.miftahul.com/api/files/693289ee-bc2b-4a76-af4c-ab67d4143d04?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=KZ5sQu0Mq1RcomS4THDhjBtByqpatpxk0XcegaLaxms
- refs/r04/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/a8f6a40c-cd34-4aaf-9ea1-74718196d9e2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=0q8qVKy_Zinl5gIesRxW7zQB6t1NJ0_sVtpPzn4454w
- refs/r04/track.json (1 KB): https://motionsmith.miftahul.com/api/files/39650a31-8d1d-44cd-8ce3-ff6b7a565101?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=I7JkMbaL1nTesvhN6yNEaYD29r7FLPUjQUtGqUgQoCs
- refs/r05/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/e097ef2c-be3a-4ffc-b2a5-ea51ac0969d3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=q_2ZwAv7jtx1Uf7SmXJZI4rGbb6zWDiIE5bdWlNafDg
- refs/r05/info.json (1 KB): https://motionsmith.miftahul.com/api/files/18633d88-a77e-41fc-94a1-507cf9753fc1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=VGyer2wTztnVcY2eEpsMvlMwBhDvm6xrPYwUGzybiS0
- refs/r05/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/2a6fa404-ea2e-4314-a82d-39f064d7fb94?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=P5vjQbgZJTrQFbjItHvLJUNeP64-SiskWl5DD_AVNFs
- refs/r05/sheet.jpg (109 KB): https://motionsmith.miftahul.com/api/files/953f9be7-d96a-4ed4-ae67-34a6e402377e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=lC8jj8Jew6dpMHLxtfaKi8ZHv8mSCVoQncGI8pzHTlE
- refs/r05/strips_only.jpg (81 KB): https://motionsmith.miftahul.com/api/files/51d8872f-48e5-4365-a958-712527760b5d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=YC_sN5kgf57CxxbIbr05XI1G8a_2hPY33xucdIyfwlw
- refs/r05/strips.jpg (188 KB): https://motionsmith.miftahul.com/api/files/711eae11-32dc-463f-9214-cdcb5eca0de8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=hpbnuZWwMyYBlKiz80o4UanUZFVn4olrsbv7JgdCIBs
- refs/r05/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/51dc045c-4373-4265-a81a-9b1f3ce40d42?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=YLPRPzb4o36O44B1B8evRR9GyFLtF1mOkZ07frFj-Uo
- refs/r05/track.json (1 KB): https://motionsmith.miftahul.com/api/files/85904605-6bbb-477a-a250-a5d37e2cf657?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=BQq56TKbUjpwB3bS9691WV3yb1GRbyc_tXSN1Lk8ddo
- refs/r06/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/d870fde7-fdd8-4e96-9781-98f99925260a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=_HLG442RuTEU9ROjmYrzingag-4-zb0ZKugYhSgs754
- refs/r06/info.json (1 KB): https://motionsmith.miftahul.com/api/files/4407bdfd-8937-493c-84b9-71a225a587e0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=DmzYBuTD-fHo9NfJg0XB6vax7I_BcvyvCctFce93vaw
- refs/r06/motion.json (4 KB): https://motionsmith.miftahul.com/api/files/ed6326e5-48eb-44b0-9dcc-1d471d11f3df?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=zbuttyHnqmKlrN-HpC9tCnzrvu8yWmtLYbYpwHrbylk
- refs/r06/sheet.jpg (759 KB): https://motionsmith.miftahul.com/api/files/a1743caf-7dde-4374-9579-b06ba2f4b297?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=Z9n6N7C2tc1MNpSrPF7DXxBWhw675SUcb_zzeHmHiMI
- refs/r06/strips_only.jpg (44 KB): https://motionsmith.miftahul.com/api/files/c94af97e-db96-47dd-9b34-04048ee5f245?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=024eKNAlkjlyq6agaUBmNOAQwB7bW6iUouqs3uAZQPs
- refs/r06/strips.jpg (787 KB): https://motionsmith.miftahul.com/api/files/6ed2386e-4a73-42fd-a369-768f4e3795a8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=CxQNOl5tzy0dBHrL593PyQSYNm4g_4nWrzskN9tBvuY
- refs/r06/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/51a65b83-0f4e-456c-9bc3-78c73ac07ce3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=2izfTiA4cgISiAm--yS21sF0hBD7XPDVTj8oGKebXXc
- refs/r06/track.json (1 KB): https://motionsmith.miftahul.com/api/files/2684cb8a-c8c9-445d-bfeb-b27f02a2bdc9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=rpmBKdXzs9Ba2I0KNxC3oNHVafaQ2FMfXKycP5-uLF8
- refs/r07/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/81a3eb38-765e-4347-9938-79cd7d6ad1d7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=8EZcSxVIYgHVNmhrkGmfRS4zMnAw7HuUb019iNZP6UI
- refs/r07/info.json (1 KB): https://motionsmith.miftahul.com/api/files/a941aa1e-7e44-4409-9238-c2948d885521?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=eDZCx_cDpbrKWmECeB6mWt5j2-88_so78NsmjgBKe-I
- refs/r07/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/c5fce08a-14c2-485a-bf51-7d82bd58050f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=AEwI9_8IlpDLR3OLfhgxH6VT9yIvdH_3eaZH3Vj7_dw
- refs/r07/sheet.jpg (792 KB): https://motionsmith.miftahul.com/api/files/3546aae5-c0b7-4622-9234-59602c806361?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=p-vZD42A6olrje-bnfHSdXC0-1512Vp2x0SnDQxinwI
- refs/r07/strips_only.jpg (118 KB): https://motionsmith.miftahul.com/api/files/018f0873-1d40-4f5d-a1ac-2c1497b68d06?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=IA2pxec0mLNh5wAXYEGAKEdFIA6YMQm4pQ_dXtk06vc
- refs/r07/strips.jpg (893 KB): https://motionsmith.miftahul.com/api/files/ea66e029-41dc-4610-ba11-803e3d7c9e54?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=H3JWav--P5hdNHXK0iKkz50Eawaab3M6g_7MYlnV-s8
- refs/r07/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/ad095781-cb32-49e0-8a88-eaaf1f8ffefd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=A944elGp_XdDvssnPOksk6DJITDxP94bGfjKMfXCVBw
- refs/r07/track.json (1 KB): https://motionsmith.miftahul.com/api/files/8aec548e-f133-4bee-9fc0-a8104f522e97?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=-LEYMkHP4MbX7l4_quyASw_CJlRPYxHZX2WFLlVLAkk
- refs/r08/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/58244d97-9c5a-435a-96e7-43dcd02b399d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=tFdRrlwtdMCnU6IEiMISs7yZAiqqRqNcCTwPcKg1BLc
- refs/r08/info.json (1 KB): https://motionsmith.miftahul.com/api/files/045f8b1b-2e74-4315-ac71-e2cb9d95bac8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=ul_NVFoPp4JEQNT6rkVrKnPPD1jNZngspp7j5fQ32Ns
- refs/r08/motion.json (5 KB): https://motionsmith.miftahul.com/api/files/cd24e0fa-5d09-4599-9fd3-87fcd9f32e19?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=PXstAmTA--e3GO1pxYTKDaWNfYHt8eBQOwvChCihe3I
- refs/r08/sheet.jpg (675 KB): https://motionsmith.miftahul.com/api/files/83304449-6868-4871-afa7-23c6aaa14dcd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=YItbzeA26OMQLdqzDPe9VSVAjO2ucekZg-oVCZiJLCw
- refs/r08/strips_only.jpg (83 KB): https://motionsmith.miftahul.com/api/files/d0aa830b-a651-45c9-bc59-842b067978a8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=233UOgXQszf0nKPnTIM_xrSrJfV98IebILvulf78kSI
- refs/r08/strips.jpg (743 KB): https://motionsmith.miftahul.com/api/files/debeac21-9bf4-4c8b-ae1d-36929457f47c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=yAJMBfyAMkzoi63sSoPEWRsspxx6wAm1NsYzyP2wo4Y
- refs/r08/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/c592a098-cf72-473c-a74c-5b967795aabd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=vUk3A_ay6BJ6aC2KYR-YglJVNOnLKmUAmZMq1R3kB9M
- refs/r08/track.json (1 KB): https://motionsmith.miftahul.com/api/files/91d6536c-a0d0-47ef-a4c7-a07260fa851f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=JO6I0ApBaoaO1G1Fcj10QM2o7z8MmGcggPIP2l9Ca0Y
- refs/r09/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/06d37ac7-56ee-435d-811e-e92f666d891f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=ADG239PStJcGUEtKseuNL9ZWH2oixtSw14LMww-mxfE
- refs/r09/info.json (1 KB): https://motionsmith.miftahul.com/api/files/25447388-31a7-4ee1-ad37-35a10f57a68e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=dAq5bDlqSnTMFbJ16NLa3f7EWSltuUmdQgR43O1q_-M
- refs/r09/motion.json (11 KB): https://motionsmith.miftahul.com/api/files/44a0a2c8-e198-4616-9660-b2cf11383163?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=Z3_GxoRrHXMrfVs0ExNfFgJofdRVT58e4Enh6nV18pQ
- refs/r09/sheet.jpg (955 KB): https://motionsmith.miftahul.com/api/files/d7d19180-bdc8-4fce-a85c-3026c77e861c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=dldeBJNiFGyL3PXi-GBYy32vITRUnGJdyCsBJgBDjrg
- refs/r09/strips_only.jpg (105 KB): https://motionsmith.miftahul.com/api/files/449c529a-fac2-4385-bc6f-032de4391b34?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=jqVrz9ZYzWRukOlET5fItb1LIa-evcNxojM3EIxNE9o
- refs/r09/strips.jpg (1.0 MB): https://motionsmith.miftahul.com/api/files/c3fcdc64-d1fb-4d94-a672-c9b092b87201?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=Lss_-A3dK3indV8tmkSG9bNZR7AXsJD9VLJT41BTWL0
- refs/r09/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/e64e346f-6b83-4f40-824f-b6e004c3f36c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=q_4nHwR6AWui-Nr1amBjqq8eTl0AALi_m10Ymgwfv6g
- refs/r09/track.json (1 KB): https://motionsmith.miftahul.com/api/files/4576df0a-8985-4171-87d3-144a57380d6d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862867&sig=qvW7a7N7ylT0KjtMCrgK_M5lYSyzxktuSxiXnRNILiU

macOS / Linux: curl -fsSL "<link>" --create-dirs -o "assets/style/talking-head/<path>"
Windows: New-Item -ItemType Directory -Force (Split-Path "assets/style/talking-head/<path>") | Out-Null; Invoke-WebRequest "<link>" -OutFile "assets/style/talking-head/<path>"
Companion: download_file with the link and that path.

Gallery page for the user: https://motionsmith.miftahul.com/styles#talking-head
