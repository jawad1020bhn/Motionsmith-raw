# Style: Kinetic Edit (kinetic-edit, v1)
Heavily designed creator edits: the type lives inside the picture (on surfaces, bending around the person, behind silhouettes), giant two-tone word stacks, flat colour poster stages, print and collage worlds, one branded transition and the product's own world as graphics. Sound effects only (no music). Built from 7 analysed reference reels.

Build every scene in exactly this look: follow recipe.md's rules, take colours, fonts, sizes, easing, timings and SFX names from style.json, and match the contact sheet. Where the engine's own design guidance disagrees, the style wins.
Read everything below before building. style.json, recipe.md, DIRECTION.md, techniques/INDEX.md, prompts.md, review.md, sound.md are included here in full, so don't download them even where the recipe says to; read the other notes with get_style(file) as the map at the end says, and download only the files listed under "Files".

## style.json
```json
{
  "id": "kinetic-edit",
  "sfx": {
    "music": "forbidden",
    "events": [
      {
        "id": "slam",
        "when": "giant words, poster words",
        "lead_s": 0,
        "gain_db": -10
      },
      {
        "id": "swoosh",
        "when": "bending/wrapping words, wipes",
        "lead_s": 0.1,
        "gain_db": -14
      },
      {
        "id": "paper",
        "when": "ransom letters, torn paper, print pages",
        "lead_s": 0.02,
        "gain_db": -14
      },
      {
        "id": "click",
        "when": "white flash cuts, UI",
        "lead_s": 0,
        "gain_db": -14
      },
      {
        "id": "low_hit",
        "when": "the turn, silhouette word",
        "lead_s": 0,
        "gain_db": -8
      }
    ],
    "true_peak_db": -1,
    "loudness_lufs": -14
  },
  "name": "Kinetic Edit",
  "tags": [
    "kinetic-typography",
    "creator",
    "video-editing",
    "motion-design",
    "storytelling",
    "manifesto",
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
    "fonts/OFL-Anton.txt": "SIL Open Font License",
    "fonts/OFL-Inter.txt": "SIL Open Font License",
    "refs/r01/strips.jpg": "r01 motion strip for a signature move (image)",
    "refs/r01/track.json": "r01 tracked curves of the signature moves (data)",
    "refs/r02/strips.jpg": "r02 motion strip for a signature move (image)",
    "refs/r02/track.json": "r02 tracked curves of the signature moves (data)",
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
    "fonts/Anton-Regular.ttf": "font (OFL): Anton-Regular.ttf",
    "fonts/OFL-RubikDirt.txt": "SIL Open Font License",
    "fonts/Inter-Variable.ttf": "font (OFL): Inter-Variable.ttf",
    "refs/r01/strips_only.jpg": "r01 motion strip for a signature move (image)",
    "refs/r02/strips_only.jpg": "r02 motion strip for a signature move (image)",
    "refs/r03/strips_only.jpg": "r03 motion strip for a signature move (image)",
    "refs/r04/strips_only.jpg": "r04 motion strip for a signature move (image)",
    "refs/r05/strips_only.jpg": "r05 motion strip for a signature move (image)",
    "refs/r06/strips_only.jpg": "r06 motion strip for a signature move (image)",
    "refs/r07/strips_only.jpg": "r07 motion strip for a signature move (image)",
    "fonts/OFL-ArchivoBlack.txt": "SIL Open Font License",
    "techniques/branded-wipe.md": "technique: branded-wipe",
    "fonts/RubikDirt-Regular.ttf": "font (OFL): RubikDirt-Regular.ttf",
    "techniques/print-collage.md": "technique: print-collage",
    "techniques/doodle-overlay.md": "technique: doodle-overlay",
    "fonts/OFL-PlayfairDisplay.txt": "SIL Open Font License",
    "techniques/integrated-type.md": "technique: integrated-type",
    "fonts/ArchivoBlack-Regular.ttf": "font (OFL): ArchivoBlack-Regular.ttf",
    "techniques/giant-word-stack.md": "technique: giant-word-stack",
    "techniques/flat-colour-stage.md": "technique: flat-colour-stage",
    "techniques/silhouette-poster.md": "technique: silhouette-poster",
    "techniques/floating-word-dark.md": "technique: floating-word-dark",
    "techniques/screen-demo-keyword.md": "technique: screen-demo-keyword",
    "fonts/PlayfairDisplay-Variable.ttf": "font (OFL): PlayfairDisplay-Variable.ttf",
    "techniques/product-world-graphics.md": "technique: product-world-graphics",
    "fonts/PlayfairDisplay-Italic-Variable.ttf": "font (OFL): PlayfairDisplay-Italic-Variable.ttf"
  },
  "fonts": [
    {
      "use": "giant stacks, poster words",
      "file": "fonts/Anton-Regular.ttf",
      "role": "heavy words",
      "family": "Anton",
      "licence": "OFL",
      "weights": [
        400
      ]
    },
    {
      "use": "bending words (900), small words (400)",
      "file": "fonts/Inter-Variable.ttf",
      "role": "heavy grotesk",
      "family": "Inter",
      "licence": "OFL",
      "weights": [
        400,
        900
      ]
    },
    {
      "use": "tags, comic labels",
      "file": "fonts/ArchivoBlack-Regular.ttf",
      "role": "block",
      "family": "Archivo Black",
      "licence": "OFL",
      "weights": [
        400
      ]
    },
    {
      "use": "magazine serif lines",
      "file": [
        "fonts/PlayfairDisplay-Variable.ttf",
        "fonts/PlayfairDisplay-Italic-Variable.ttf"
      ],
      "role": "editorial",
      "family": "Playfair Display",
      "licence": "OFL",
      "weights": [
        400,
        900
      ]
    },
    {
      "use": "stencil/grunge stamp words (r05 TRENDS)",
      "file": "fonts/RubikDirt-Regular.ttf",
      "role": "grunge",
      "family": "Rubik Dirt",
      "licence": "OFL",
      "weights": [
        400
      ]
    }
  ],
  "camera": {
    "rules": [
      "mix top-down floor shots, silhouettes, macro inserts and medium talks",
      "slow drifts on footage; speed ramps instead of punch-ins",
      "one 3D fly-through moment max"
    ]
  },
  "easing": {
    "tunnel": {
      "ms": 1320,
      "from": "r07 timeline tunnel",
      "bezier": [
        0.36,
        0.6,
        0.32,
        0.01
      ]
    },
    "tag_pop": {
      "ms": 1033,
      "from": "r03 panel tags",
      "bezier": [
        0.36,
        1.34,
        0.27,
        0.79
      ]
    },
    "caps_hit": {
      "ms": 1560,
      "from": "r02 caps word hits",
      "bezier": [
        0,
        1.43,
        0.08,
        0.77
      ]
    },
    "float_fade": {
      "ms": 640,
      "from": "r02 floating word",
      "bezier": [
        1,
        0.67,
        0.85,
        0.79
      ]
    },
    "letters_drop": {
      "ms": 1125,
      "from": "r04 RESILIENT",
      "bezier": [
        0.16,
        1.34,
        1,
        0.93
      ]
    },
    "stack_settle": {
      "ms": 750,
      "from": "r06 30 seconds",
      "bezier": [
        0.36,
        0.61,
        0.22,
        0.86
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
      ],
      "landscape_4_3": [
        1440,
        1080
      ]
    },
    "default": "landscape_4_3",
    "anim_fps": {
      "footage": 30,
      "designed": 15
    },
    "duration_s": {
      "target": [
        25,
        40
      ],
      "refs_median": 32.3
    }
  },
  "rhythm": {
    "shot_ms": {
      "p25": 1100,
      "p75": 2600,
      "median": 1800
    },
    "cuts_per_s": [
      0.55,
      0.9
    ],
    "broll_share": {
      "range": [
        0.4,
        0.85
      ],
      "target": 0.7
    },
    "still_ratio": {
      "refs": "median 0.066: always moving",
      "target": 0.08,
      "tolerance": [
        0.04,
        0.16
      ]
    },
    "move_median_ms": {
      "refs": "median 187 (n=7)",
      "target": 200
    }
  },
  "palette": {
    "red-poster": {
      "red": "#d2030f",
      "refs": [
        "r01",
        "r04",
        "r06"
      ],
      "rule": "red + white type over warm footage; yellow only for one poster stage",
      "black": "#0e0c13",
      "white": "#ffffff",
      "yellow": "#f2d21b",
      "deep_red": "#621912"
    },
    "product-pop": {
      "refs": [
        "r03",
        "r07"
      ],
      "stage": "#131211",
      "yellow": "#f5d400",
      "block_blue": "#2a5bff",
      "block_green": "#2bd45a",
      "orange_wall": "#c2541c",
      "block_magenta": "#e0218a"
    },
    "print-collage": {
      "ink": "#0c0b0b",
      "red": "#e0101a",
      "blue": "#1d3fd1",
      "refs": [
        "r05",
        "r04"
      ],
      "cream": "#dad7c3",
      "paper": "#fbfafa",
      "comic_yellow": "#ffd51a"
    },
    "cinematic-dark": {
      "refs": [
        "r02"
      ],
      "rule": "low key, words in the darkest area, one red word",
      "type": "#f5f2ea",
      "black": "#090809",
      "shadow": "#1e191b",
      "accent_red": "#c8101e",
      "warm_practical": "#918b83"
    }
  },
  "version": "1.0.0",
  "sub_looks": [
    "red-poster",
    "cinematic-dark",
    "print-collage",
    "product-pop"
  ],
  "timing_ms": {
    "wipe": 500,
    "move_median": 187,
    "flash_frames": 2,
    "word_entrance": [
      120,
      250
    ],
    "word_per_beat": [
      250,
      500
    ],
    "sig_move_median": 958
  },
  "techniques": [
    "integrated-type",
    "giant-word-stack",
    "branded-wipe",
    "doodle-overlay",
    "silhouette-poster",
    "flat-colour-stage",
    "product-world-graphics",
    "screen-demo-keyword",
    "print-collage",
    "floating-word-dark"
  ],
  "type_scale": {
    "note": "measured from the refs: small words 3-4%, stacks 15-60%",
    "unit": "fraction of frame height",
    "word": 0.08,
    "giant": [
      0.3,
      0.6
    ],
    "big_word": 0.18,
    "small_word": 0.04
  },
  "description": "Heavily designed creator edits: the type lives inside the picture (on surfaces, bending around the person, behind silhouettes), giant two-tone word stacks, flat colour poster stages, print and collage worlds, one branded transition and the product's own world as graphics. Sound effects only (no music). Built from 7 analysed reference reels.",
  "transitions": {
    "branded": {
      "use": "one family per video: grid wipe, torn paper, white flash or glitch"
    },
    "hard-cut": {
      "use": "inside a chapter"
    }
  }
}
```

## recipe.md
# Kinetic Edit

Designed creator edits of 25-40 s, 4:3 or 16:9 first. A personal voice-over carries the story; every word is placed
inside the picture: lying on the desk, bending around the person, stacked giant behind a silhouette. Two type colours,
recurring flat-colour poster stages, one branded transition and, for tool launches, the product's own world (timeline
blocks, comic panels) as the graphics. Sound is effects only (no music): a slam per giant word, a swoosh per bend.

## Taste library (show it first)
`taste/` holds stills of the strongest settled frames from this style's reference reels, picked by eye; `taste/index.csv`
lists each one (id, category, reel, time, what it shows). Categories: word-stack, integrated-type, silhouette, stage,
print-collage, product-graphics, talker, end.
1. Before planning, pick 3–5 frames whose category and look fit the user's brief, show them (full paths, numbered, one
   line each on why) and ask which one is the main look. Wait for the pick.
2. Write the picked ids in TASTE.md §2 with what to take from each: type placement, colours, stage, density.
3. When building, open the picked frames again and compare the storyboard frames against them.
They are taste targets only: never copy their text, people, logos, products or topics.

Built from 7 analysed reference reels (creator stories, a manifesto, a cinematic monologue and three tool launches).

## The contact sheet (frames.jpg)
Settled frames from the reference reels, each labelled with reel, time and technique family. It is the quality bar:
match its poster-level composition (words integrated into the image, two colours, bold stages). Never copy its people,
words or brands. For motion, read the family's technique file and `refs/rNN/` (4 fps sheets, strips, tracked curves).

## Looks
- **red-poster**: warm footage, red/white heavy words, flat red/yellow stages.
- **cinematic-dark**: low-key night, small floating words, one red word.
- **print-collage**: editorial pages, ransom letters, comic words, torn paper.
- **product-pop**: comic panels or neon timeline blocks for tool launches.

## Typical story
hook (giant words) -> story (b-roll + integrated type) -> turn (silhouette / red stage) -> message or product -> CTA.

## Where to start (for the AI)
1. Read `DIRECTION.md` fully.
2. Open `techniques/INDEX.md` (10 families), pick 5-7, read their files.
3. Use the numbers in `style.json` (palette, type scale, easing, rhythm, sfx).
4. Plan sound with `sound.md`; plates with `prompts.md`; build with `lib/`.
5. Check with `review.md` before showing anything.
6. `cases/` has the 7 reference breakdowns (each with an `edit` block).


## DIRECTION.md
# Kinetic Edit: direction (the brain)

Read this before planning any video in this style. Numbers come from 7 analysed reference reels (cases/r01-r07.json,
summary in cases/aggregate.json and style.json). "Choice" marks decisions that are not measurements.
Sister style: **talking-head** keeps the face as the anchor with clean captions. Kinetic-edit is the designed, poster-like
edit where the person is often b-roll and the words live inside the picture.

## 1. Genre fit
- Creator stories, manifestos, "how I work" pieces, and tool launches told by a creator (video editing, AI tools).
- 4:3 / 16:9 first (all 7 refs are 4:3 or 4:3-in-vertical); 9:16 works with bigger words.
- Not for: calm explainers (vox), product UI launches (saas-launch), plain talking heads (talking-head).

## 2. The feeling
Loud, personal, designed. Every frame looks like a poster; the voice is a story; type hits like drums.

## 3. Principles and why
1. **Type is part of the picture, never a subtitle bar** (7/7). Words lie on surfaces, bend around the person, sit behind
   silhouettes. Why: it is the genre's signature and it keeps eyes on the image.
2. **Two colours of type** (white + red in 5/7; yellow in r03). Why: wild layouts stay readable when colour is fixed.
3. **Always moving** (still ratio median 0.066, move median 187 ms). Holds are made alive by drifts and word builds.
4. **Cut about once per second** (0.55-0.9 cuts/s, shot median 1.8 s). Why: the voice is fast and personal.
5. **Recurring stages** (flat red, sunburst, print page, circle vignette) come back 2-4 times. Why: repetition turns chaos
   into a brand.
6. **One branded transition** for every chapter change (grid+star, torn paper, white flash, glitch). Why: identity.
7. **Product world as graphics** for tool launches (timeline blocks, comic panels). Why: shows the product without long UI.
8. **Sound = hits on words, no music.** Slam per giant word, swoosh per bend, paper for collage. Why: type is the rhythm.

## 4. Beat skeleton (7 refs)
| beat | refs | notes |
|---|---|---|
| hook | 7/7 | 0-3 s: giant word stack on the floor, red silhouette with poster words, or a question in bending words |
| problem / story | 7/7 | 10-15 s of b-roll + integrated type; 1-2 flat-colour stages |
| turn | 6/7 | silhouette-poster or word-per-beat on red; the loudest moment |
| solution / message | 7/7 | talker returns; product world graphics or print page |
| CTA | 5/7 | spoken CTA with 2-3 words; keep under 3 s |
Durations: median 32 s (26-53). Choice: 25-40 s.

## 5. Per-beat decision guide
- **Hook**: giant-word-stack (floor) > silhouette-poster > integrated-type question around the person.
- **Story**: integrated-type over b-roll; one flat-colour-stage every 4-8 s; doodles for jokes.
- **Turn**: silhouette-poster or word-per-beat on flat red; then a white flash or the branded wipe.
- **Solution**: product-world-graphics (tools) or print-collage page (manifestos); screen-demo-keyword max 8 s.
- **CTA**: talker medium, 2-3 bending words.

## 6. Sub-looks
| sub-look | refs | what |
|---|---|---|
| red-poster | r01 r04 r06 | warm footage + red/white heavy words, flat red/yellow stages |
| cinematic-dark | r02 | low-key night, small floating words, one red word, flash cuts, grain |
| print-collage | r05 (r04) | editorial white pages, ransom letters, comic words, paper stars, torn paper |
| product-pop | r03 r07 | orange/blue rooms, yellow comic panels or neon timeline blocks |

## 7. Twist menu (pick 1-2)
- Words hidden by the silhouette's body (r02 RECKLESS).
- Top-down floor with giant diagonal caps (r01).
- The product's UI elements become the transitions (r07 timeline tunnel).
- Ransom-note letters spell the theme word at the end (r04).
- Magazine spread pages for the decision beat (r05).
- Doodled sunglasses / scribble cloud as running jokes (r07, r04).

## 8. Never
- No music. Sound effects only.
- No subtitle bar captions; no more than ~6 words on screen at once; no third type colour.
- No more than 3 different graphic stages or more than 1 transition family.
- No long raw screen recordings (cut to 8 s max).
- No crowd shots with bystanders; no women or female characters in any generated plate or example; no other creators'
  faces, brands or words.
- Bending text must stay readable: gentle arcs, keep letter spacing.

## 9. How to plan a video in this style
1. Brief: speaker, story in one sentence, format (4:3 default), 25-40 s.
2. Pick the sub-look, the two type colours, ONE branded wipe; write them into TASTE.md.
3. Transcript with word timestamps -> mark hook, turn, the 3-5 giant words, CTA.
4. Shot list: b-roll per phrase (1-2 s), where each word lives (surface, arc, behind, stage).
5. Build stages and wipes once as functions of t; reuse.
6. Sound pass: slam per giant word, swoosh per bend, paper for collage, one low hit on the turn.
7. Review with review.md.

## techniques/INDEX.md
# Techniques index

10 families merged from the per-reel technique ids of the 7 refs (cases/rNN.json -> techniques, shots[].technique). Cost = build effort (low: < 30 lines of code; medium: layout, masks or offscreen canvas; high: needs footage, cut-outs or AI plates).
No family ships as code yet: build them with lib/core.js + lib/draw.js (pure functions of t).

| id | category | when to use | cost | refs |
|---|---|---|---|---|
| [integrated-type](integrated-type.md) | text | Every line of the voice-over | medium | 5/7 (r01 r04 r05 r06 r07) |
| [giant-word-stack](giant-word-stack.md) | text | The hook line and the payoff words | low | 5/7 (r01 r02 r06 r07 r05) |
| [branded-wipe](branded-wipe.md) | transition | Every chapter change | low | 4/7 (r02 r03 r04 r05) |
| [doodle-overlay](doodle-overlay.md) | effect | Jokes and pointing at a detail | low | 4/7 (r07 r04 r01 r03) |
| [silhouette-poster](silhouette-poster.md) | composition | Turns, confessions and the strongest statements | medium | 3/7 (r01 r02 r05) |
| [flat-colour-stage](flat-colour-stage.md) | composition | Every 4-8 s as a reset; the turn line | low | 3/7 (r01 r04 r03) |
| [product-world-graphics](product-world-graphics.md) | effect | Tool and product launches told by a creator | medium | 3/7 (r07 r03 r06) |
| [screen-demo-keyword](screen-demo-keyword.md) | ui | Showing how the tool works in 3-8 s | low | 3/7 (r03 r07 r06) |
| [print-collage](print-collage.md) | composition | Manifesto and story edits that need an identity beyond footage | medium | 2/7 (r04 r05) |
| [floating-word-dark](floating-word-dark.md) | text | Serious, emotional monologues | low | 1/7 (r02) |

Most used: integrated-type (5/7), giant-word-stack, branded-wipe. Pick one sub-look, one branded wipe and 5-7 families per video.

## prompts.md
# Prompts for plates and inserts

Plates support the client's own footage; never generate real people, other creators, brands you do not own, or
women/female characters for this style's examples.

- **Flat poster stage**: code-drawn solid red #d2030f / yellow #f2d21b with paper grain (no AI needed).
- **Print page**: "clean white magazine page texture, subtle paper fibre, soft shadow at the edge, top-down, no text".
- **Ransom tiles**: "assorted torn magazine paper scraps, top-down on black, high detail, no readable text".
- **Comic burst**: code-drawn star burst, yellow #ffd51a with black outline.
- **Cinematic dark b-roll**: "low-key night studio desk with monitors glowing, warm practical lamp, deep shadows, 35 mm
  film grain, no people" (add the client in their own footage).
- **Timeline blocks**: code-drawn rounded rectangles (#2bd45a, #e0218a, #2a5bff) on black.

## review.md
# Self-review before showing anything

## Target stats (style.json -> rhythm)
- still ratio 0.04-0.16; move median ~200 ms; shot median ~1.8 s; 0.55-0.9 cuts/s
- b-roll share 40-85%
- 2 type colours; 1 transition family; max 3 graphic stages

## Checklist
- [ ] No subtitle bar: every word is placed (surface, arc, behind, stage).
- [ ] Never more than ~6 words visible; giant stacks max 4 words.
- [ ] Bent text readable at phone size; letter spacing kept.
- [ ] Mattes clean where words go behind the person.
- [ ] Turn is the loudest moment (silhouette / red stage + low hit after a short silence).
- [ ] Screen demos under 8 s.
- [ ] No bystanders, no women or female characters in plates, no other creators' faces/brands/words.
- [ ] No music. Effects on word events.

## Anti-slop list
Random fonts per word; rainbow colours; every word bouncing the same way; template glitch packs on every cut; stock
"cinematic" LUT on everything; unreadable spirals.

## Score (100)
Type integration 30 · composition/poster quality 25 · rhythm 20 · story clarity 15 · sound 10. Show only at 80+.

## sound.md
# Sound (effects only, no music)

In this genre the type is the drum kit. The voice stays clean; effects hit on word events.
Sound files are not part of this style; they come from a separate SFX pack. Pick the pack sound whose kind matches each
event id. Without a pack, use any sound of that kind.

## Events (style.json -> sfx.events)
| id | when | gain | lead |
|---|---|---|---|
| slam | giant word / poster word lands | -10 dB | 0 ms |
| swoosh | bending or wrapping words, branded wipe | -14 dB | 100 ms |
| paper | ransom letters, torn paper, print pages | -14 dB | 20 ms |
| click | white flash cuts, UI clicks | -14 dB | 0 ms |
| low_hit | the turn, the silhouette word | -8 dB | 0 ms |

## Rules
- Density 1.0-2.0 events per second in the hook and turn, 0.5-1.0 elsewhere (choice; refs are music-heavy).
- Effects under a spoken syllable get -4 dB; slams can sit on the stressed syllable of the same word.
- One silence (200-400 ms, voice only) right before the turn's low hit.
- No music, no risers that sound like music beds.
- -14 LUFS, true peak -1 dB.

## More notes in this style (read with get_style, same id, file="<path>"; one note per call)
Read when a scene needs it (the INDEX.md notes above say which technique or case fits what):
- techniques/branded-wipe.md (1 KB)
- techniques/doodle-overlay.md (1 KB)
- techniques/flat-colour-stage.md (1 KB)
- techniques/floating-word-dark.md (1 KB)
- techniques/giant-word-stack.md (1 KB)
- techniques/integrated-type.md (1 KB)
- techniques/print-collage.md (1 KB)
- techniques/product-world-graphics.md (1 KB)
- techniques/screen-demo-keyword.md (1 KB)
- techniques/silhouette-poster.md (1 KB)

## Taste library (76 frames; see them with get_style, same id, taste=[ids], max 6 per call)
If the user named taste frame ids, fetch exactly those and lock them in TASTE.md §2. Otherwise show 3-5 fitting frames and let the user pick, or send them to https://motionsmith.miftahul.com/styles/kinetic-edit to pick visually.
```csv
id,category,reel,t,look
k001,word-stack,r01,1.42,"top-down creator on white floor, giant red diagonal caps lines stacked around"
k002,stage,r01,3.25,product on a deep red patterned field with a small line
k003,silhouette,r01,5.58,"black silhouette on flat yellow, poster caps stack"
k004,silhouette,r01,6.92,"silhouette with tripod on flat red, poster caps stack"
k005,integrated-type,r01,9.0,"creator lying on a patterned rug, red curved words wrap around him"
k006,integrated-type,r01,11.17,"blue-lit creator with chat bubbles, red bent words"
k007,word-stack,r01,14.17,"giant red caps word over sky with an inverted figure, small white words"
k008,integrated-type,r01,15.08,calendar close-up with yellow block caps DEAD LINE
k009,silhouette,r01,18.33,"silhouette at a big window, red caps word and curved red word"
k010,word-stack,r01,21.75,"red caps PHONE with a phone inside the letters, AWAY. in white"
k011,integrated-type,r01,24.33,"night desk, red bent words around the monitor"
k012,end,r01,32.17,sky with red bent words EXACT SETUP
k013,word-stack,r02,1.58,hunched creator in front of a red poster title
k014,integrated-type,r02,3.25,"dark editing desk, small white words floating in the shadow"
k015,integrated-type,r02,14.25,"dark keyboard close-up, red word and large faded white line"
k016,integrated-type,r02,19.25,"creator on a white chair, words in a vertical column beside him"
k017,integrated-type,r02,25.83,"monitor glow, bold white caps word per beat"
k018,silhouette,r02,32.17,black silhouette hides part of a giant grey caps word
k019,integrated-type,r02,35.75,"dark desk, one red word in the shadow"
k020,end,r02,38.25,light-leak glass refraction frame with one small word
k021,product-graphics,r03,1.17,"yellow comic panels around the creator, big yellow word"
k022,product-graphics,r03,4.25,comic layout of video thumbnails with yellow outlines and question marks
k023,talker,r03,8.75,"creator on orange wall with white sunburst, yellow marker swipe caption"
k024,talker,r03,11.67,"sunburst backdrop, yellow keyword caption"
k025,product-graphics,r03,13.42,octagon comic panel with RULE 1-4 tags
k026,stage,r03,14.25,mustard grid with gold 3D star (branded wipe)
k027,integrated-type,r03,18.33,"footage inside a tilted rounded card, stacked yellow/white words"
k028,integrated-type,r03,23.42,tilted card with curved white caption
k029,product-graphics,r03,48.0,dark editor timeline UI with one yellow keyword
k030,print-collage,r04,0.33,black ink splash with red scribble and the theme word
k031,print-collage,r04,1.42,ransom-note letters over an eyes strip on red
k032,integrated-type,r04,3.25,"keyboard close-up, white/red words lying on the desk"
k033,word-stack,r04,5.17,red outlined giant word over the talker
k034,integrated-type,r04,7.0,"walking past a stadium, words with a drawn arrow"
k035,stage,r04,10.92,"circle vignette on the talker, red and white words"
k036,stage,r04,13.17,rotating red 3D tiles with tumbling white words
k037,integrated-type,r04,14.17,"talker in dark with white scribble cloud, red word"
k038,stage,r04,14.83,giant white caps word on flat red
k039,stage,r04,17.75,"cut-out people sitting on a red wall ledge, heavy words stacked"
k040,integrated-type,r04,20.92,"face behind a stretched paper strip on blue, white words"
k041,integrated-type,r04,25.25,keyboard with skewed red/white words lying on it
k042,talker,r04,27.67,talker on a sofa with red caps stack
k043,print-collage,r04,31.42,ransom letters above the talker
k044,silhouette,r05,1.17,"solid red cut-out figure on a night street, giant red poster words"
k045,silhouette,r05,4.75,"red silhouette at a subway window, skewed white caps"
k046,integrated-type,r05,5.92,"creator with yellow/red outline stroke, stencil caps at night"
k047,print-collage,r05,6.75,cream paper with comic yellow bubble letters
k048,stage,r05,7.75,"black stage, tiny white figure, drawn eyes all around"
k049,print-collage,r05,9.08,"white page, b/w profile with giant black stripe letters"
k050,print-collage,r05,9.92,red NEW stamp over the white print page
k051,integrated-type,r05,11.33,phone mockup on dark with red/white skewed words
k052,integrated-type,r05,15.0,"TV in a room, red bent word over it"
k053,integrated-type,r05,17.5,"city window, white bubbly serif words"
k054,print-collage,r05,18.58,"b/w print page, cut-out with yellow outline"
k055,integrated-type,r05,21.5,talker close-up with red word wrapping
k056,print-collage,r05,30.75,"white page, b/w portrait, huge black type bending"
k057,print-collage,r05,32.83,white page with red/blue paper stars and a thinking figure
k058,word-stack,r06,2.25,"top-down creator on red round rug, giant red letters"
k059,word-stack,r06,3.83,giant red/white stack over seated creator
k060,integrated-type,r06,6.5,"creator at editing desk, red bent word"
k061,talker,r06,10.5,"creator with film camera, white and red words"
k062,integrated-type,r06,13.5,red/white words wrap around the talker
k063,word-stack,r06,15.42,"lamp and clock scene, giant red number"
k064,word-stack,r06,19.42,"podcast desk, giant word stack"
k065,word-stack,r06,22.17,"blue close-up, red/white word stack"
k066,integrated-type,r06,23.67,"phone in hands, red word over it"
k067,word-stack,r07,0.75,"red room, glow-white sunglasses, bent words around seated creator"
k068,integrated-type,r07,2.92,"blue room, white word bending in an arc"
k069,integrated-type,r07,4.0,multi-colour letters on the product word beside the creator
k070,word-stack,r07,6.17,giant white bending word in front of standing creator
k071,integrated-type,r07,7.75,close-up with scribble circle and timeline chip
k072,product-graphics,r07,9.67,neon timeline blocks on black with a word between
k073,product-graphics,r07,15.92,green/magenta timeline blocks flying in 3D
k074,talker,r07,19.33,"red doodled sunglasses, giant word stack"
k075,talker,r07,26.08,talker with multi-colour word stack
k076,end,r07,30.25,talker with bending product name and small CTA
```

## Files (download into the project, under assets/style/kinetic-edit/; links expire in 60 minutes, don't share them)
- cases/aggregate.json (26 KB): https://motionsmith.miftahul.com/api/files/325a01e4-d081-4b2b-83ac-9519c0eb4147?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=x6fy_iZJtaI6Qo5ZYYEyKwnlaMHjz0eSVvi2DmTJyyM
- cases/r01.json (15 KB): https://motionsmith.miftahul.com/api/files/72e0b1e9-ad9f-476e-9c9c-9f5b789e1294?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=gTUE3cFSw57Tazc8LlmvF295_OyiwN3e9brQ8IVEkY0
- cases/r02.json (15 KB): https://motionsmith.miftahul.com/api/files/e49c00b9-238e-41ae-8f69-37bb53277d0f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=CaFSExSovTRMnF9UAfXo02rZALq7M41aur2rOdBGowM
- cases/r03.json (13 KB): https://motionsmith.miftahul.com/api/files/5311e6df-6519-4e43-b81b-76b74cd7c976?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=BUZejfzmS4AudETfFXiVhvseSmqFXfXy0QcMSB1k_0k
- cases/r04.json (17 KB): https://motionsmith.miftahul.com/api/files/bae8d18f-c3f4-4548-9f4b-f13cfa1d8f2b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=ztB_3jGLTKjzKPc62mKpHv_elwHK74OKA421k5aSsH4
- cases/r05.json (21 KB): https://motionsmith.miftahul.com/api/files/73906c96-b9a4-4f86-9922-a3e2140304e4?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=U79XmgPycB9mDiUGK3HsiyoD8vN6CCIBXiB4m92ILLM
- cases/r06.json (15 KB): https://motionsmith.miftahul.com/api/files/e646d84b-6978-47e8-a0a7-370a7c9765bc?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=fndvVJQ4_QMmumAVAeOjGyopGtM3uFZZISL1WzFgCiU
- cases/r07.json (16 KB): https://motionsmith.miftahul.com/api/files/37ff9499-cdae-49de-80bf-54ef8d301de7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=-eM9d9FnkWbRGQdH1h2uN7Lb3MQeu5oBKP10ezg2Xhc
- fonts/Anton-Regular.ttf (171 KB): https://motionsmith.miftahul.com/api/files/711736dd-8de8-49f4-92a9-5563074842f1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=6eDEGD2hdqmle2aBJb57CZvVXhsLKJeMfI_USWTEk8w
- fonts/ArchivoBlack-Regular.ttf (91 KB): https://motionsmith.miftahul.com/api/files/41d6f7e9-19fd-4bb9-b1f2-a308d1637a1c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=hRC4PMZHrbucPYAWlsnJ0NbzUYVjniuTRpJhHNoJiKg
- fonts/Inter-Variable.ttf (877 KB): https://motionsmith.miftahul.com/api/files/2cad25df-ecd7-4e11-a39c-d701fec87fd8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=PEdj21bhISwOOfRjcepz4VuQLULL2Zbi8knfL-85Dck
- fonts/OFL-Anton.txt (4 KB): https://motionsmith.miftahul.com/api/files/4452cd64-2a03-4f4a-9671-e7aa502f22c2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=Jftq1phc5pv-m0-jt1cqqKKjXfcXfw2lZ1cugQTBsRk
- fonts/OFL-ArchivoBlack.txt (4 KB): https://motionsmith.miftahul.com/api/files/767106a0-c0c1-4f5a-8486-5d8aa9102c4b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=7_1STviPAfbP3zjzt0y7oFXcq1S5q8PIMY3n0JfF8Y4
- fonts/OFL-Inter.txt (4 KB): https://motionsmith.miftahul.com/api/files/2c4cce57-ec6f-47b2-81e0-9075b2ad87ca?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=qH8KWzypDcWyGF9sAinhCO7eGyqRkif8NPRTZLMMUGo
- fonts/OFL-PlayfairDisplay.txt (4 KB): https://motionsmith.miftahul.com/api/files/40669f1e-7d0e-455a-9f6f-6b5f1fd93cab?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=wWBmmG_L3uPh2ucS-BHmUJOWMiF9v8zuSoHZ8QaJGso
- fonts/OFL-RubikDirt.txt (4 KB): https://motionsmith.miftahul.com/api/files/12a90b5c-3ba3-4942-8bfb-afb2dc108e0d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=p-I5BMWo_R2Ai8KgENsCCWs7icc9JwU7lZQMJNFpgZ0
- fonts/PlayfairDisplay-Italic-Variable.ttf (279 KB): https://motionsmith.miftahul.com/api/files/cd9066b8-951d-4380-8583-265303f88566?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=AMItOFdYfW7csuaTuQ7pcGTRT0aRePYMa3ILGODkzHA
- fonts/PlayfairDisplay-Variable.ttf (301 KB): https://motionsmith.miftahul.com/api/files/82070f9c-d47d-4a6c-8370-cb817838c069?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=MnL7Spei8BPXsZ1SuiykkWNyO6qkPYZOIUl8038Qnm8
- fonts/RubikDirt-Regular.ttf (1.5 MB): https://motionsmith.miftahul.com/api/files/23de2085-9232-4a65-9ba3-724e3341f04c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=DqzptLLncZrRmUZGxZQimLPpyHngS41TrfXa8M8Ne0M
- lib/core.js (4 KB): https://motionsmith.miftahul.com/api/files/5213b644-fe90-4400-a9e7-cdabe89c7e04?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=axa544HiS7O5qExLF-zlpNww0MlM_AptuAqf5qFN79Y
- lib/draw.js (5 KB): https://motionsmith.miftahul.com/api/files/b0053092-7948-4398-a28d-6c4cd6440bd9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=_pcItVq-f6n0JyqJ8mMCD3S67ujXoXdBzCZ5GgObL-M
- lib/package.json (1 KB): https://motionsmith.miftahul.com/api/files/08c4df04-0ef6-4e64-9423-8f20ad68a678?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=xYlsmpfJBysEFwcpmrsJg-1yjeQ1KXm93YMjf8kRxX4
- lib/render.mjs (6 KB): https://motionsmith.miftahul.com/api/files/fe631d55-1e2c-4177-994f-d5b20e98dfbc?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=FWjRP5vwxZw_PT8vpl4WMWl1w-1DTbwZS3JGx0Rf-dk
- lib/review.mjs (5 KB): https://motionsmith.miftahul.com/api/files/f5510e1c-8f30-43e4-8f6f-7e1b183e8448?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=lzLxD6Y_pmGwF7l0KRRU2EYvJOonbshqVlTQDlPsbUM
- lib/sfx_mix.mjs (3 KB): https://motionsmith.miftahul.com/api/files/b4bd991c-f6bc-43fc-ba2b-34057193bc2c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=bgMThb_v5oTn2j2_iDXgenmE5fb1waYkZ6S9zkVF6cM
- refs/r01/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/1b939650-b9e0-4b58-b3cf-8bea86c160e7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=oQrndjhTrGrI5w3-hI03B3tQJez6_3sdPSRJdm9UmwA
- refs/r01/info.json (1 KB): https://motionsmith.miftahul.com/api/files/51882f5d-0709-4cab-881a-47e620211b70?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=e_nUcE3EnIrTrzgtSZcIBtp7DaXBdWkGVLLX8heilUY
- refs/r01/motion.json (5 KB): https://motionsmith.miftahul.com/api/files/c1685033-ca98-4a5a-b70a-74e6086da52f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=llPF8ozWvJMmopYNJOB7Va2_qcxLKs2x1XMFxhy8oos
- refs/r01/sheet.jpg (1.0 MB): https://motionsmith.miftahul.com/api/files/46d35086-098e-4dc0-96df-4c13ffef91d1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=5QHdH__6prCbcpcD6hojx8pgNt13yWwwTjw-faUv_Iw
- refs/r01/strips_only.jpg (94 KB): https://motionsmith.miftahul.com/api/files/2e5ff4df-3459-482e-9d1e-58ddb5089844?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=JoH5L9ZYBzD6EdSyW2d1qDVvguRlM9SPL-Dzskslnzg
- refs/r01/strips.jpg (525 KB): https://motionsmith.miftahul.com/api/files/26225c22-8b6e-4d7f-ad66-7ca53a6bfa18?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=jEPwdcewLTJ3Jm2qvb3F7CcfqooFSvxTDNqVb5a7ZJg
- refs/r01/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/3f8b7e33-c158-4129-a8ee-9a7f2b0b9b4e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=A34TIiS6c90aAx0-Xs4nEcKuvVvXx7MM3uYrQVPKVRs
- refs/r01/track.json (2 KB): https://motionsmith.miftahul.com/api/files/7a277af9-06db-4267-a76b-f8ce74cdbb3b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=_yepl4qUt0g3pNeuaxUipQl_2i1_X2qmgkUXyjHxwt4
- refs/r02/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/7a3fbb90-c05a-44ca-8dec-5442b9c6dd40?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=hfYSDCMyssOpkbvNrhdUCvjBaDl85DOzD106BgsWy50
- refs/r02/info.json (1 KB): https://motionsmith.miftahul.com/api/files/22a72a79-aa57-4392-a9ec-2b168e023d29?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=3l2C0VP5v1loLCFspBAvwqJkhd-SU3aH0uM0omlAXyQ
- refs/r02/motion.json (18 KB): https://motionsmith.miftahul.com/api/files/ae4987a0-d8f2-4b4b-9bed-044a3dc7500c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=1Rc58bB8nZav3QTpYab82gXdiAdPqjXJiwWY5bZn4UQ
- refs/r02/sheet.jpg (917 KB): https://motionsmith.miftahul.com/api/files/aede440c-a625-48cf-add0-9cc698770d38?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=LLTSyE5RaN3SP5Lu3aiqcZ1DWZljCh6prRPMbZE9x4c
- refs/r02/strips_only.jpg (59 KB): https://motionsmith.miftahul.com/api/files/7a857ad6-bfb7-44b9-9eb2-7ba397ae85f2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=t4Yg6bfoFBg56CehH34l_bwtLULDET97OxACALYwDnM
- refs/r02/strips.jpg (445 KB): https://motionsmith.miftahul.com/api/files/96175615-6351-42ce-a0fe-20623ef6e04b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=W-fV9lZakJARmGgvelK_GUznWcHuBE7Q5aGQsxHS1hA
- refs/r02/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/cb613c09-b11c-4a15-ad14-8776c782f2ba?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=nmujkeE22iaUDQKu01UFmckBvcMpMPivhd99fFjOpAE
- refs/r02/track.json (2 KB): https://motionsmith.miftahul.com/api/files/2adc7f39-2d04-4d39-bde4-d507834328cb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=MmBeyEaVbQPk2EPMeAY1AHymeyFbWI9sbqASIOCFXyY
- refs/r03/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/168c1387-825a-4132-af3a-0a6722035680?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=GMcTyoo7MH6atZZVPLfMp1Wc_rGymlvCJGVVQnfDnjE
- refs/r03/info.json (1 KB): https://motionsmith.miftahul.com/api/files/b2d0ac3f-e3b6-415c-9b1e-c20590fca8e5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=a2y_pshc2mg4uA3Q8aF_B2dzq8KlYmYoy76Ts8zYWSc
- refs/r03/motion.json (5 KB): https://motionsmith.miftahul.com/api/files/166142da-e91b-4419-9fe1-b8dc8d366a9e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=zH7MWj3xh0TRKzncbN0zip4hmBc6NURiIL-V210sGv8
- refs/r03/sheet.jpg (1.5 MB): https://motionsmith.miftahul.com/api/files/2a61756d-43a2-491f-be77-9953db051adc?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=86cMEc4gnuJbhQTcxurTpzwgoHgVb8BhtMk0b8LIrLM
- refs/r03/strips_only.jpg (81 KB): https://motionsmith.miftahul.com/api/files/2d77085e-9cc6-4baa-8b78-a076c04ef9b8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=mo_PfJpvR6I015aU5jcwXgyS8DEYk22OOsBzEvqyz8Q
- refs/r03/strips.jpg (706 KB): https://motionsmith.miftahul.com/api/files/476ae23b-b69b-4de4-bca6-e44a244a6b1b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=nM__NqJSJJ51n2LC0j7M-mxnRoOa6kOs61HpC5YWBLU
- refs/r03/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/952c98b1-c867-469f-a44e-2e12d3a60867?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=VzB7YUAxiyjoQwBhTYBfYRvtoUvQK3uMqh1JOmj5z-I
- refs/r03/track.json (2 KB): https://motionsmith.miftahul.com/api/files/18a27e17-4c69-45b0-8614-a31fa461f70e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=uif_OVVMdt3cSDnHZqmC42Ll9a_KCNxBPBvyXR2Uses
- refs/r04/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/977ff32f-fee6-4a23-8e8a-1b87ef19ad7c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=zQI1C_4yQcfw-_eGuoCbh6HIIuJeGux9HinBFIFpPgA
- refs/r04/info.json (1 KB): https://motionsmith.miftahul.com/api/files/a4b05a7a-15c1-4a2a-a770-2029a892f32d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=1NM4NEKh1kpn89x1h4dTI10D4CKhEs4SFZoO-QACbrE
- refs/r04/motion.json (6 KB): https://motionsmith.miftahul.com/api/files/33aa40f3-9bee-43b1-a7df-36c82b633b30?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=_6kOVcEuSLMHeO757HhaLI3vgmDn6jBArGagGpoqA8s
- refs/r04/sheet.jpg (1.2 MB): https://motionsmith.miftahul.com/api/files/60689874-c9bc-4fb6-b86d-881d41caab7f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=64XytSTWZuKrNRZx6LjAlf-pszRd16VMTyvrIRweyCU
- refs/r04/strips_only.jpg (89 KB): https://motionsmith.miftahul.com/api/files/5a27ce01-e2c8-4272-8b3c-a12edf632e73?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=m9E3ffKPCPuaEUzU0UUOAuZdwemhE5s_R3e3YwpMVP4
- refs/r04/strips.jpg (572 KB): https://motionsmith.miftahul.com/api/files/800e4633-ab90-4496-b8b9-b9b995f516a5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=QYgKQQ48Y8id27cpl9kxq9E8o1f_HGHckrNkF1BYhD8
- refs/r04/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/1fab1952-123a-4476-81b4-289b61b3d8c3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=P44m4YAhsvcwABZ7bVknm9MoMNQdA4ASd0CJj45pNsA
- refs/r04/track.json (2 KB): https://motionsmith.miftahul.com/api/files/27d3e820-0a7a-4ccf-94d0-d2337148ef57?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=QcVjql9XGXnlrYVnaSQMZBGen4Gu7x-zq2cc1IXTRn4
- refs/r05/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/e14f7b38-718a-41e0-939e-7a918069ff2c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=_ClxMzpC66Gad99YrX1sZq5hlmhAYYcF5MCg9Ilu-i0
- refs/r05/info.json (1 KB): https://motionsmith.miftahul.com/api/files/6576951c-8a3f-46b5-9f8d-8ec0bb6426b7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=rcH2dARo74mM2owd6RNxwXfYL5HXC1QcgPoBJeQu3iU
- refs/r05/motion.json (10 KB): https://motionsmith.miftahul.com/api/files/a54b99ae-eee8-48ee-85f0-b645c4d8dedc?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=SWM6l9rX2o5MDc_-b6qnqawo27ktd9J13EVNe_Awn-8
- refs/r05/sheet.jpg (1.0 MB): https://motionsmith.miftahul.com/api/files/dd7d966a-6dfd-4b2f-a846-d458dc8f1298?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=9c5m4ipEXNEgephiZ90BrfYoDkW1Rk2-yBk5oXllXtQ
- refs/r05/strips_only.jpg (56 KB): https://motionsmith.miftahul.com/api/files/ae9c96f6-2a5d-42cb-9e99-a172c97311a0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=1pDeNqwJ6bQJGwGT-GwFLGBsf0owkMSB385xlg1Oqxo
- refs/r05/strips.jpg (482 KB): https://motionsmith.miftahul.com/api/files/4d730bc3-e00c-4b51-b893-6101fca49052?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=M54NuvabhB4F4bXH9AGnnvVFsevEBwsOR-7LPprb2FY
- refs/r05/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/a4cada0c-0c7f-42a7-b330-488b0470e764?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=Zq1o_JBf8mnv1H4UWCie4SSbuJdelPch3h3i0TCXOLQ
- refs/r05/track.json (2 KB): https://motionsmith.miftahul.com/api/files/bf2af353-481d-41d7-a452-6d16d78f5a57?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=0-wkz4l6M9T-ZEz_h7EK5Edh52chGFfdIHKt09SAX5w
- refs/r06/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/89764bcf-1348-474e-9a60-b305515756e8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=5-vTai1wn0WLao7klUdtzanbhrKsofP5Kfus-6ls88I
- refs/r06/info.json (1 KB): https://motionsmith.miftahul.com/api/files/f3194cb2-7661-4e65-910b-dbef401379af?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=l3AA-bcSHQH7GfGxEnA5lglFcGeOxKRGCaiFRLrZNLA
- refs/r06/motion.json (5 KB): https://motionsmith.miftahul.com/api/files/e61cb005-78eb-4f96-9333-4afa1f87c40a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=kNDVcDe6crLwSXAZMwQG8cK0htew6q7WPdLfGxiUPZc
- refs/r06/sheet.jpg (879 KB): https://motionsmith.miftahul.com/api/files/6f259659-9da8-4af0-ac9c-5bae5901219c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=YN1pLyzNAFO41mvnOCvDYTKpk_iGiVwGOP9lsyhdK4M
- refs/r06/strips_only.jpg (88 KB): https://motionsmith.miftahul.com/api/files/ef46245d-a4ce-4a6e-a646-147931e11eb3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=DAXihwrkNO6LciZYfqXejYQKsGhfN8auxEmCsw_1o2E
- refs/r06/strips.jpg (453 KB): https://motionsmith.miftahul.com/api/files/12320655-412a-4f20-8f94-7041c9cb09be?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=QVSTLuL_-B45a-q4rLYdvosXhQ-8pgNGevy4XQ5imYo
- refs/r06/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/ae185c89-dc20-4427-a8a6-268a7ced406f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=JPySLEBJPTWC6fmtk36oK-CAsmmlo6FxrdRFqVF-r18
- refs/r06/track.json (2 KB): https://motionsmith.miftahul.com/api/files/66dfb962-cff3-4da7-a723-894e9e809950?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=jNHrdr5gU3AY1SCqInsvV_CF_C9avXMK05h77a7l-hk
- refs/r07/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/3f5fd518-b272-4873-a95d-a08363c878e2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=b5GUdIBou9Mp0AMKbzxFVRSj6VUoBcgJKtJnpuBFGk4
- refs/r07/info.json (1 KB): https://motionsmith.miftahul.com/api/files/46b47d57-db2d-404f-a3d4-d1488080f1c6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=p0vJsmFDPr7jJD4dZU7ml3-eORZ4rYnn4SksIn2C4R8
- refs/r07/motion.json (5 KB): https://motionsmith.miftahul.com/api/files/09f81945-54ec-47ec-a346-c8b44bf103a8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=uMqPvqcZT56cJMAsHTdA8a6aXYME7YFIdtC_jS_XOXQ
- refs/r07/sheet.jpg (1.0 MB): https://motionsmith.miftahul.com/api/files/08606a3e-3742-4f59-ba1d-8b4d5218ae21?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=4daMfGHPby9MJkPWCx3BKyM9WvkDd-U9Vfme2N4g7Ik
- refs/r07/strips_only.jpg (91 KB): https://motionsmith.miftahul.com/api/files/85c3b2bb-6b43-4002-b164-8ef6b4afe7ad?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=pRIKiL0LH9h3suVLhTYWrPZeS797T9GsjGs4FnYTnfk
- refs/r07/strips.jpg (505 KB): https://motionsmith.miftahul.com/api/files/6b2e7115-7d1c-4547-a8cf-5058e256ac6a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=tUokjvHB-CKemGoOdqBghoi6v2l9Uz0o-9wzxgz9wFo
- refs/r07/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/1afa3f3f-5773-4eb4-9b72-a3c0c346e237?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=fdK1-rop-htCyDt01lN3Uj2Bo6OE7iiXnPP8qi3GLRc
- refs/r07/track.json (2 KB): https://motionsmith.miftahul.com/api/files/5e99ac4a-72ff-4132-a399-c904d43b5800?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862332&sig=jRx2AjO8yJzH-kqSSWJcU4vJo4aZd6_wKLag0W11PL0

macOS / Linux: curl -fsSL "<link>" --create-dirs -o "assets/style/kinetic-edit/<path>"
Windows: New-Item -ItemType Directory -Force (Split-Path "assets/style/kinetic-edit/<path>") | Out-Null; Invoke-WebRequest "<link>" -OutFile "assets/style/kinetic-edit/<path>"
Companion: download_file with the link and that path.

Gallery page for the user: https://motionsmith.miftahul.com/styles#kinetic-edit
