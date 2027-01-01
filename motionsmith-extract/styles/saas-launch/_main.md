# Style: SaaS Launch (saas-launch, v3)
Launch reels for software and AI products: one accent colour, neutral grotesk type, UI pieces that morph into each other, a camera that rides one continuous space, and sound effects only (no music). Built from 28 analysed reference reels.

Build every scene in exactly this look: follow recipe.md's rules, take colours, fonts, sizes, easing, timings and SFX names from style.json, and match the contact sheet. Where the engine's own design guidance disagrees, the style wins.
Read everything below before building. style.json, recipe.md, DIRECTION.md, lib/techniques/INDEX.md, techniques/INDEX.md, prompts.md, review.md, sound.md are included here in full, so don't download them even where the recipe says to; read the other notes with get_style(file) as the map at the end says, and download only the files listed under "Files".

## style.json
```json
{
  "id": "saas-launch",
  "sfx": {
    "files": "Sound files are not part of this style. They come from a separate SFX resource pack (get_assets); pick the pack sound whose kind matches each event id below (see sound.md \"How to pick\"). Without a pack, use any sound of that kind.",
    "mixer": "lib/sfx_mix.mjs (cue peak lands on t)",
    "music": "forbidden",
    "events": [
      {
        "id": "ui_click",
        "sync": "attack",
        "when": "cursor click, send button press; on the frame",
        "lead_s": 0,
        "gain_db": -10
      },
      {
        "id": "toggle",
        "sync": "attack",
        "when": "switch/toggle flips, checkbox ticks; peak on the frame the knob lands",
        "lead_s": 0,
        "gain_db": -10
      },
      {
        "id": "ui_pop",
        "sync": "attack",
        "when": "pill/card/chip/icon/bubble appears with a scale pop; stagger pops 55 ms apart (r08)",
        "lead_s": 0.03,
        "gain_db": -10
      },
      {
        "id": "pop_big",
        "sync": "attack",
        "when": "one playful spring (pill split, bubbly pop)",
        "lead_s": 0.03,
        "gain_db": -8
      },
      {
        "id": "text_tick",
        "sync": "attack",
        "when": "word-by-word text reveal (blur-in, rise): one tick per word or every other word",
        "lead_s": 0,
        "gain_db": -16
      },
      {
        "id": "type_run",
        "sync": "first key/count",
        "when": "a typing burst in a prompt bar: ONE real keyboard take per burst, first key on the first letter, trimmed (cue \"trim\") to the typing length; type_run_01 = 12.7 keys/s (fast), type_run_02 = 9.3 keys/s (slow)",
        "lead_s": 0,
        "gain_db": -11
      },
      {
        "id": "type_key",
        "sync": "attack",
        "when": "single keystrokes when typing is slow (< 6 chars/s) or for Enter-like accents; real keys, rotate files",
        "lead_s": 0,
        "gain_db": -15
      },
      {
        "id": "whoosh_mini",
        "when": "short moves: card slides, whips, camera nudges, small pull-backs",
        "lead_s": 0.13,
        "gain_db": -12
      },
      {
        "id": "whoosh_deep",
        "when": "scale cuts between chapters, big zoom-throughs, giant-word entrances (pre-lap)",
        "lead_s": 0.13,
        "gain_db": -10
      },
      {
        "id": "whoosh_bright",
        "when": "colour floods, full-frame wipes, object wipes, phone whip-ins (rising, airy; peak at frame fill)",
        "lead_s": 0.13,
        "gain_db": -10
      },
      {
        "id": "sparkle",
        "when": "magic/AI moments and logo settle tails; let the tail ring after the event",
        "lead_s": 0,
        "gain_db": -12
      },
      {
        "id": "granular",
        "when": "AI/data building: pixel or dot-grid resolve, scan, generated card assembling (texture under the build)",
        "lead_s": 0,
        "gain_db": -12
      },
      {
        "id": "glitch",
        "when": "glitch/flicker burst, text scramble",
        "lead_s": 0,
        "gain_db": -12
      },
      {
        "id": "impact",
        "sync": "attack",
        "when": "colour slam, hero word landing, card snapping into place",
        "lead_s": 0.045,
        "gain_db": -8
      },
      {
        "id": "impact_low",
        "sync": "attack",
        "when": "chapter landing, giant word settling, weight under a reveal (sub drop)",
        "lead_s": 0.045,
        "gain_db": -9
      },
      {
        "id": "climax_hit",
        "sync": "attack",
        "when": "the ONE loudest event per video (final logo lock-up); built-in rise then bang; ~150 ms silence after",
        "lead_s": 0.045,
        "gain_db": -3
      },
      {
        "id": "riser",
        "when": "build into a reveal; peak just before the bloom",
        "lead_s": 0.06,
        "gain_db": -12
      },
      {
        "id": "shimmer",
        "when": "logo resolves from blur, glow/gleam on a logo or success state",
        "lead_s": 0,
        "gain_db": -12
      },
      {
        "id": "transform",
        "when": "something GROWS or opens: dot -> bar, pill -> card, card blooms into a window (rising tone)",
        "lead_s": 0,
        "gain_db": -12
      },
      {
        "id": "collapse",
        "when": "something SHRINKS or closes: iris to a dot, bar -> dot, ring -> logo dot, card -> pill (falling tone)",
        "lead_s": 0,
        "gain_db": -12
      },
      {
        "id": "power_down",
        "when": "only a literal off/mute/sleep state (screen turns off, mic muted) - not for shapes shrinking",
        "lead_s": 0,
        "gain_db": -14
      },
      {
        "id": "power_up",
        "when": "only a literal on/boot/charge moment, or a bloom flash opening a filter (r08)",
        "lead_s": 0,
        "gain_db": -10
      },
      {
        "id": "list_tick",
        "sync": "attack",
        "when": "list rows, checklist items, slot swaps, funnel nodes (rising ticks)",
        "lead_s": 0,
        "gain_db": -12
      },
      {
        "id": "count_bed",
        "sync": "first key/count",
        "when": "under a number counting UP: one count-up take trimmed to the count length, not one tick per digit",
        "lead_s": 0,
        "gain_db": -15
      },
      {
        "id": "approve",
        "sync": "attack",
        "when": "success: check mark, task done, item dropped into the right place",
        "lead_s": 0,
        "gain_db": -10
      }
    ],
    "gain_note": "relative gains before loudnorm (pop -10, click -10, typing -14/-15, texter -16, whoosh -10..-12, count -14, climax -3)",
    "lead_rule": "a cue's peak lands lead_s BEFORE the visual event: clicks/typing on the frame, pops 30 ms early, impacts 45 ms (r04), whooshes 130 ms (r13 measured 132 ms; r04 30-130 ms)",
    "true_peak_db": -1.5,
    "loudness_lufs": -16
  },
  "name": "SaaS Launch",
  "tags": [
    "saas",
    "ai",
    "product-launch",
    "app-promo",
    "ui-motion",
    "kinetic-type",
    "no-music",
    "sfx-only"
  ],
  "type": {
    "case": "sentence case (all refs)",
    "accent_word": "one word per line in the accent colour or in a pill (r14, r15, r17)",
    "body_weight": "regular",
    "family_look": "neutral grotesk (Inter/Geist-like) in 15 of 16 refs with readable type; optional editorial serif for secondary words (r05, r08)",
    "tracking_em": {
      "body": 0,
      "note": "choice; refs described as 'tight tracking' (r09, r14), not measured",
      "headline": -0.02
    },
    "headline_weight": "medium-semibold"
  },
  "files": {
    "sound.md": "SFX-only sound system: event map, density, leads, levels",
    "recipe.md": "short summary for the website and where to start",
    "review.md": "self-review checklist, target stats, anti-slop list, scoring rubric",
    "frames.jpg": "contact sheet: 20 settled frames from the reference reels, labelled reel / time / technique family (the quality bar, not content to copy)",
    "prompts.md": "image prompts for devices, room plates, 3D objects, gradient plates",
    "lib/core.js": "runtime: lib/core.js",
    "lib/draw.js": "runtime: lib/draw.js",
    "DIRECTION.md": "the brain: genre fit, principles, beat guide with frequencies, twist menu, never-list, planning steps",
    "cases/r04.md": "reference breakdown r04.md",
    "cases/r06.md": "reference breakdown r06.md",
    "cases/r08.md": "reference breakdown r08.md",
    "cases/r16.md": "reference breakdown r16.md",
    "fonts/OFL.txt": "SIL Open Font License for Inter and Inter Tight",
    "cases/r01.json": "reference breakdown r01.json",
    "cases/r02.json": "reference breakdown r02.json",
    "cases/r03.json": "reference breakdown r03.json",
    "cases/r04.json": "reference breakdown r04.json",
    "cases/r05.json": "reference breakdown r05.json",
    "cases/r06.json": "reference breakdown r06.json",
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
    "cases/r18.json": "r18 case breakdown (shots, beats, techniques, lessons)",
    "cases/r19.json": "r19 case breakdown (shots, beats, techniques, lessons)",
    "cases/r20.json": "r20 case breakdown (shots, beats, techniques, lessons)",
    "cases/r21.json": "r21 case breakdown (shots, beats, techniques, lessons)",
    "cases/r22.json": "r22 case breakdown (shots, beats, techniques, lessons)",
    "cases/r23.json": "r23 case breakdown (shots, beats, techniques, lessons)",
    "cases/r24.json": "r24 case breakdown (shots, beats, techniques, lessons)",
    "cases/r25.json": "r25 case breakdown (shots, beats, techniques, lessons)",
    "cases/r26.json": "r26 case breakdown (shots, beats, techniques, lessons)",
    "cases/r27.json": "r27 case breakdown (shots, beats, techniques, lessons)",
    "cases/r28.json": "r28 case breakdown (shots, beats, techniques, lessons)",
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
    "refs/r23/cuts.txt": "r23 cut times (s)",
    "refs/r24/cuts.txt": "r24 cut times (s)",
    "refs/r25/cuts.txt": "r25 cut times (s)",
    "refs/r26/cuts.txt": "r26 cut times (s)",
    "refs/r27/cuts.txt": "r27 cut times (s)",
    "refs/r28/cuts.txt": "r28 cut times (s)",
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
    "refs/r07/sheet.jpg": "r07 contact sheet, 4 frames per second (read with cases/r07.json)",
    "refs/r08/info.json": "r08 format, fps, length",
    "refs/r08/sheet.jpg": "r08 contact sheet, 4 frames per second (read with cases/r08.json)",
    "refs/r09/info.json": "r09 format, fps, length",
    "refs/r09/sheet.jpg": "r09 contact sheet, 4 frames per second (read with cases/r09.json)",
    "refs/r10/info.json": "r10 format, fps, length",
    "refs/r10/sheet.jpg": "r10 contact sheet, 4 frames per second (read with cases/r10.json)",
    "refs/r11/info.json": "r11 format, fps, length",
    "refs/r11/sheet.jpg": "r11 contact sheet, 4 frames per second (read with cases/r11.json)",
    "refs/r12/info.json": "r12 format, fps, length",
    "refs/r12/sheet.jpg": "r12 contact sheet, 4 frames per second (read with cases/r12.json)",
    "refs/r13/info.json": "r13 format, fps, length",
    "refs/r13/sheet.jpg": "r13 contact sheet, 4 frames per second (read with cases/r13.json)",
    "refs/r14/info.json": "r14 format, fps, length",
    "refs/r14/sheet.jpg": "r14 contact sheet, 4 frames per second (read with cases/r14.json)",
    "refs/r15/info.json": "r15 format, fps, length",
    "refs/r15/sheet.jpg": "r15 contact sheet, 4 frames per second (read with cases/r15.json)",
    "refs/r16/info.json": "r16 format, fps, length",
    "refs/r16/sheet.jpg": "r16 contact sheet, 4 frames per second (read with cases/r16.json)",
    "refs/r17/info.json": "r17 format, fps, length",
    "refs/r17/sheet.jpg": "r17 contact sheet, 4 frames per second (read with cases/r17.json)",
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
    "refs/r23/info.json": "r23 format, fps, length",
    "refs/r23/sheet.jpg": "r23 contact sheet, 4 frames per second (read with cases/r23.json; grey tiles are hidden on purpose)",
    "refs/r24/info.json": "r24 format, fps, length",
    "refs/r24/sheet.jpg": "r24 contact sheet, 4 frames per second (read with cases/r24.json; grey tiles are hidden on purpose)",
    "refs/r25/info.json": "r25 format, fps, length",
    "refs/r25/sheet.jpg": "r25 contact sheet, 4 frames per second (read with cases/r25.json; grey tiles are hidden on purpose)",
    "refs/r26/info.json": "r26 format, fps, length",
    "refs/r26/sheet.jpg": "r26 contact sheet, 4 frames per second (read with cases/r26.json; grey tiles are hidden on purpose)",
    "refs/r27/info.json": "r27 format, fps, length",
    "refs/r27/sheet.jpg": "r27 contact sheet, 4 frames per second (read with cases/r27.json; grey tiles are hidden on purpose)",
    "refs/r28/info.json": "r28 format, fps, length",
    "refs/r28/sheet.jpg": "r28 contact sheet, 4 frames per second (read with cases/r28.json; grey tiles are hidden on purpose)",
    "refs/r01/strips.jpg": "r01 motion strip / tracked curve for a signature move (image)",
    "refs/r02/strips.jpg": "r02 motion strip / tracked curve for a signature move (image)",
    "refs/r02/track.json": "r02 motion strip / tracked curve for a signature move (data)",
    "refs/r03/strips.jpg": "r03 motion strip / tracked curve for a signature move (image)",
    "refs/r04/strips.jpg": "r04 motion strip / tracked curve for a signature move (image)",
    "refs/r05/strips.jpg": "r05 motion strip / tracked curve for a signature move (image)",
    "refs/r06/strips.jpg": "r06 motion strip / tracked curve for a signature move (image)",
    "refs/r07/strips.jpg": "r07 motion strip / tracked curve for a signature move (image)",
    "refs/r08/strips.jpg": "r08 motion strip / tracked curve for a signature move (image)",
    "refs/r10/strips.jpg": "r10 motion strip / tracked curve for a signature move (image)",
    "refs/r10/track.json": "r10 motion strip / tracked curve for a signature move (data)",
    "refs/r11/strips.jpg": "r11 motion strip / tracked curve for a signature move (image)",
    "refs/r11/track.json": "r11 motion strip / tracked curve for a signature move (data)",
    "refs/r12/strips.jpg": "r12 motion strip / tracked curve for a signature move (image)",
    "refs/r12/track.json": "r12 motion strip / tracked curve for a signature move (data)",
    "refs/r13/strips.jpg": "r13 motion strip / tracked curve for a signature move (image)",
    "refs/r14/strips.jpg": "r14 motion strip / tracked curve for a signature move (image)",
    "refs/r15/strips.jpg": "r15 motion strip / tracked curve for a signature move (image)",
    "refs/r15/track.json": "r15 motion strip / tracked curve for a signature move (data)",
    "refs/r16/strips.jpg": "r16 motion strip / tracked curve for a signature move (image)",
    "refs/r17/strips.jpg": "r17 motion strip / tracked curve for a signature move (image)",
    "refs/r18/strips.jpg": "r18 motion strip / tracked curve for a signature move (image)",
    "refs/r19/strips.jpg": "r19 motion strip / tracked curve for a signature move (image)",
    "refs/r20/strips.jpg": "r20 motion strip / tracked curve for a signature move (image)",
    "refs/r21/strips.jpg": "r21 motion strip / tracked curve for a signature move (image)",
    "refs/r22/strips.jpg": "r22 motion strip / tracked curve for a signature move (image)",
    "refs/r23/strips.jpg": "r23 motion strip / tracked curve for a signature move (image)",
    "refs/r24/strips.jpg": "r24 motion strip / tracked curve for a signature move (image)",
    "refs/r25/strips.jpg": "r25 motion strip / tracked curve for a signature move (image)",
    "refs/r26/strips.jpg": "r26 motion strip / tracked curve for a signature move (image)",
    "refs/r27/strips.jpg": "r27 motion strip / tracked curve for a signature move (image)",
    "refs/r28/strips.jpg": "r28 motion strip / tracked curve for a signature move (image)",
    "techniques/INDEX.md": "technique families table",
    "cases/aggregate.json": "cross-reference statistics from all 28 cases (timings, beats, palettes, techniques)",
    "refs/r01/motion.json": "r01 measured motion per frame (moves, stills)",
    "refs/r01/strips.json": "r01 motion strip / tracked curve for a signature move (data)",
    "refs/r02/motion.json": "r02 measured motion per frame (moves, stills)",
    "refs/r02/strips.json": "r02 motion strip / tracked curve for a signature move (data)",
    "refs/r02/track2.json": "r02 motion strip / tracked curve for a signature move (data)",
    "refs/r03/motion.json": "r03 measured motion per frame (moves, stills)",
    "refs/r03/strips.json": "r03 motion strip / tracked curve for a signature move (data)",
    "refs/r04/motion.json": "r04 measured motion per frame (moves, stills)",
    "refs/r04/strips.json": "r04 motion strip / tracked curve for a signature move (data)",
    "refs/r05/motion.json": "r05 measured motion per frame (moves, stills)",
    "refs/r05/strips.json": "r05 motion strip / tracked curve for a signature move (data)",
    "refs/r06/motion.json": "r06 measured motion per frame (moves, stills)",
    "refs/r06/strips.json": "r06 motion strip / tracked curve for a signature move (data)",
    "refs/r07/motion.json": "r07 measured motion per frame (moves, stills)",
    "refs/r07/strips.json": "r07 motion strip / tracked curve for a signature move (data)",
    "refs/r08/motion.json": "r08 measured motion per frame (moves, stills)",
    "refs/r08/strips.json": "r08 motion strip / tracked curve for a signature move (data)",
    "refs/r09/motion.json": "r09 measured motion per frame (moves, stills)",
    "refs/r09/strips.json": "r09 motion strip / tracked curve for a signature move (data)",
    "refs/r09/track1.json": "r09 motion strip / tracked curve for a signature move (data)",
    "refs/r10/motion.json": "r10 measured motion per frame (moves, stills)",
    "refs/r10/strips.json": "r10 motion strip / tracked curve for a signature move (data)",
    "refs/r10/track2.json": "r10 motion strip / tracked curve for a signature move (data)",
    "refs/r11/motion.json": "r11 measured motion per frame (moves, stills)",
    "refs/r11/strips.json": "r11 motion strip / tracked curve for a signature move (data)",
    "refs/r11/track2.json": "r11 motion strip / tracked curve for a signature move (data)",
    "refs/r12/motion.json": "r12 measured motion per frame (moves, stills)",
    "refs/r12/strips.json": "r12 motion strip / tracked curve for a signature move (data)",
    "refs/r12/track2.json": "r12 motion strip / tracked curve for a signature move (data)",
    "refs/r13/motion.json": "r13 measured motion per frame (moves, stills)",
    "refs/r13/strips.json": "r13 motion strip / tracked curve for a signature move (data)",
    "refs/r14/motion.json": "r14 measured motion per frame (moves, stills)",
    "refs/r14/strips.json": "r14 motion strip / tracked curve for a signature move (data)",
    "refs/r15/motion.json": "r15 measured motion per frame (moves, stills)",
    "refs/r15/strips.json": "r15 motion strip / tracked curve for a signature move (data)",
    "refs/r16/motion.json": "r16 measured motion per frame (moves, stills)",
    "refs/r16/strips.json": "r16 motion strip / tracked curve for a signature move (data)",
    "refs/r17/motion.json": "r17 measured motion per frame (moves, stills)",
    "refs/r17/strips.json": "r17 motion strip / tracked curve for a signature move (data)",
    "refs/r18/motion.json": "r18 measured motion per frame (moves, stills)",
    "refs/r18/strips.json": "r18 motion strip / tracked curve for a signature move (data)",
    "refs/r19/motion.json": "r19 measured motion per frame (moves, stills)",
    "refs/r19/strips.json": "r19 motion strip / tracked curve for a signature move (data)",
    "refs/r20/motion.json": "r20 measured motion per frame (moves, stills)",
    "refs/r20/strips.json": "r20 motion strip / tracked curve for a signature move (data)",
    "refs/r21/motion.json": "r21 measured motion per frame (moves, stills)",
    "refs/r21/strips.json": "r21 motion strip / tracked curve for a signature move (data)",
    "refs/r22/motion.json": "r22 measured motion per frame (moves, stills)",
    "refs/r22/strips.json": "r22 motion strip / tracked curve for a signature move (data)",
    "refs/r23/motion.json": "r23 measured motion per frame (moves, stills)",
    "refs/r23/strips.json": "r23 motion strip / tracked curve for a signature move (data)",
    "refs/r24/motion.json": "r24 measured motion per frame (moves, stills)",
    "refs/r24/strips.json": "r24 motion strip / tracked curve for a signature move (data)",
    "refs/r25/motion.json": "r25 measured motion per frame (moves, stills)",
    "refs/r25/strips.json": "r25 motion strip / tracked curve for a signature move (data)",
    "refs/r26/motion.json": "r26 measured motion per frame (moves, stills)",
    "refs/r26/strips.json": "r26 motion strip / tracked curve for a signature move (data)",
    "refs/r27/motion.json": "r27 measured motion per frame (moves, stills)",
    "refs/r27/strips.json": "r27 motion strip / tracked curve for a signature move (data)",
    "refs/r28/motion.json": "r28 measured motion per frame (moves, stills)",
    "refs/r28/strips.json": "r28 motion strip / tracked curve for a signature move (data)",
    "refs/r02/strips_a.jpg": "r02 motion strip / tracked curve for a signature move (image)",
    "refs/r02/strips_b.jpg": "r02 motion strip / tracked curve for a signature move (image)",
    "techniques/type-on.md": "technique: type-on",
    "lib/techniques/INDEX.md": "exports of every technique module",
    "techniques/iris-mask.md": "technique: iris-mask",
    "lib/techniques/check.mjs": "self-check: modules load, easing tokens match style.json",
    "lib/techniques/tokens.js": "easing tokens (mirror of easing), colour mix, font loader",
    "refs/r01/strips_only.jpg": "r01 motion strip / tracked curve for a signature move (image)",
    "refs/r02/strips_only.jpg": "r02 motion strip / tracked curve for a signature move (image)",
    "refs/r03/strips_only.jpg": "r03 motion strip / tracked curve for a signature move (image)",
    "refs/r04/strips_only.jpg": "r04 motion strip / tracked curve for a signature move (image)",
    "refs/r05/strips_only.jpg": "r05 motion strip / tracked curve for a signature move (image)",
    "refs/r06/strips_only.jpg": "r06 motion strip / tracked curve for a signature move (image)",
    "refs/r07/strips_only.jpg": "r07 motion strip / tracked curve for a signature move (image)",
    "refs/r09/strips_full.jpg": "r09 motion strip / tracked curve for a signature move (image)",
    "refs/r09/strips_only.jpg": "r09 motion strip / tracked curve for a signature move (image)",
    "refs/r10/strips_only.jpg": "r10 motion strip / tracked curve for a signature move (image)",
    "refs/r12/strips_only.jpg": "r12 motion strip / tracked curve for a signature move (image)",
    "refs/r13/strips_only.jpg": "r13 motion strip / tracked curve for a signature move (image)",
    "refs/r14/strips_only.jpg": "r14 motion strip / tracked curve for a signature move (image)",
    "refs/r15/strips_only.jpg": "r15 motion strip / tracked curve for a signature move (image)",
    "refs/r16/strips_only.jpg": "r16 motion strip / tracked curve for a signature move (image)",
    "refs/r17/strips_only.jpg": "r17 motion strip / tracked curve for a signature move (image)",
    "refs/r18/strips_only.jpg": "r18 motion strip / tracked curve for a signature move (image)",
    "refs/r19/strips_only.jpg": "r19 motion strip / tracked curve for a signature move (image)",
    "refs/r20/strips_only.jpg": "r20 motion strip / tracked curve for a signature move (image)",
    "refs/r21/strips_only.jpg": "r21 motion strip / tracked curve for a signature move (image)",
    "refs/r22/strips_only.jpg": "r22 motion strip / tracked curve for a signature move (image)",
    "refs/r23/strips_only.jpg": "r23 motion strip / tracked curve for a signature move (image)",
    "refs/r24/strips_only.jpg": "r24 motion strip / tracked curve for a signature move (image)",
    "refs/r25/strips_only.jpg": "r25 motion strip / tracked curve for a signature move (image)",
    "refs/r26/strips_only.jpg": "r26 motion strip / tracked curve for a signature move (image)",
    "refs/r27/strips_only.jpg": "r27 motion strip / tracked curve for a signature move (image)",
    "refs/r28/strips_only.jpg": "r28 motion strip / tracked curve for a signature move (image)",
    "lib/techniques/type-on.js": "code: type-on",
    "techniques/camera-ride.md": "technique: camera-ride",
    "techniques/pill-toggle.md": "technique: pill-toggle",
    "fonts/Inter-Variable.woff2": "body font (OFL)",
    "techniques/accent-flood.md": "technique: accent-flood",
    "techniques/counter-data.md": "technique: counter-data",
    "techniques/logo-resolve.md": "technique: logo-resolve",
    "techniques/word-blur-in.md": "technique: word-blur-in",
    "lib/techniques/iris-mask.js": "code: iris-mask",
    "techniques/card-stack-fan.md": "technique: card-stack-fan",
    "techniques/colour-develop.md": "technique: colour-develop",
    "techniques/giant-word-pan.md": "technique: giant-word-pan",
    "techniques/glitch-flicker.md": "technique: glitch-flicker",
    "techniques/hero-word-rise.md": "technique: hero-word-rise",
    "techniques/hud-data-storm.md": "technique family: hud-data-storm",
    "techniques/object-journey.md": "technique: object-journey",
    "techniques/orb-ring-bloom.md": "technique: orb-ring-bloom",
    "lib/techniques/camera-ride.js": "code: camera-ride",
    "lib/techniques/pill-toggle.js": "code: pill-toggle",
    "techniques/checklist-agent.md": "technique: checklist-agent",
    "lib/techniques/accent-flood.js": "code: accent-flood",
    "lib/techniques/counter-data.js": "code: counter-data",
    "lib/techniques/logo-resolve.js": "code: logo-resolve",
    "lib/techniques/word-blur-in.js": "code: word-blur-in",
    "fonts/InterTight-Variable.woff2": "display font (OFL)",
    "techniques/accent-word-marks.md": "technique: accent-word-marks",
    "techniques/agent-status-card.md": "technique family: agent-status-card",
    "techniques/living-background.md": "technique: living-background",
    "techniques/match-morph-chain.md": "technique: match-morph-chain",
    "techniques/pixel-dot-resolve.md": "technique: pixel-dot-resolve",
    "techniques/prompt-macro-type.md": "technique: prompt-macro-type",
    "lib/techniques/giant-word-pan.js": "code: giant-word-pan",
    "lib/techniques/hero-word-rise.js": "code: hero-word-rise",
    "techniques/screen-pov-wrapper.md": "technique: screen-pov-wrapper",
    "techniques/conveyor-frame-swap.md": "technique family: conveyor-frame-swap",
    "techniques/light-streak-reveal.md": "technique family: light-streak-reveal",
    "techniques/pull-back-to-device.md": "technique: pull-back-to-device",
    "techniques/device-card-entrance.md": "technique: device-card-entrance",
    "lib/techniques/living-background.js": "code: living-background",
    "lib/techniques/match-morph-chain.js": "code: match-morph-chain",
    "lib/techniques/pixel-dot-resolve.js": "code: pixel-dot-resolve",
    "lib/techniques/prompt-macro-type.js": "code: prompt-macro-type",
    "techniques/mixed-font-word-build.md": "technique family: mixed-font-word-build",
    "lib/techniques/pull-back-to-device.js": "code: pull-back-to-device",
    "techniques/presenter-cutout-kinetic.md": "technique family: presenter-cutout-kinetic"
  },
  "fonts": [
    {
      "use": "headlines, hero and giant words, wordmarks (variable 100-900, Latin subset)",
      "file": "fonts/InterTight-Variable.woff2",
      "role": "display",
      "family": "Inter Tight",
      "licence": "fonts/OFL.txt",
      "weights": [
        500,
        600,
        700
      ],
      "tracking": -0.02
    },
    {
      "use": "body copy, UI labels, prompt text, numbers (variable wght 400-700 + opsz, Latin subset)",
      "file": "fonts/Inter-Variable.woff2",
      "role": "body",
      "family": "Inter",
      "licence": "fonts/OFL.txt",
      "weights": [
        400,
        500,
        600
      ],
      "tracking": 0
    }
  ],
  "camera": {
    "rules": [
      "one continuous space per chapter: pan/push/pull between subjects instead of cutting (r03, r04, r08, r17)",
      "hard cuts only between chapters, with a whoosh pre-lapped 130-190 ms (r13, r09)",
      "slow push-in during reading holds: 1.00 -> 1.21 over 2.5 s (r10)",
      "whips finish ~92% in 130 ms, then stop dead (r11)",
      "pull back from a full-frame graphic to reveal it on a card or device (r05, r06, r09, r16)",
      "motion blur on every fast move (render --blur 6 --shutter 0.5)",
      "small roll allowed on big moves: 0.6-3.5 deg (r02, r04); a carousel up to 10.8 deg (r01)"
    ],
    "push_zoom": {
      "refs": "r10 list push 1.21, r16 1.66, r04 1.78, r13 ~2x, r10 2.5x punch-in",
      "range": [
        1.2,
        2.5
      ]
    },
    "pullback_zoom": {
      "refs": "r09 0.99->0.24, r05 0.98->0.30, r06 1.0->0.39, r16 0.96->0.57",
      "range": [
        0.24,
        0.6
      ]
    }
  },
  "easing": {
    "iris": {
      "use": "circle mask open/close, 70% done by 35% of the time",
      "from": "r16 iris-to-dot (map -> bullet)",
      "bezier": [
        0.27,
        0.47,
        0.06,
        1.12
      ],
      "samples": [
        0,
        0.25,
        0.58,
        0.82,
        0.92,
        0.98,
        1,
        1,
        1,
        1,
        1
      ],
      "measured_ms": 620
    },
    "whip": {
      "use": "whip pan: ~92% done by 130 ms, then dead stop",
      "from": "r11 whip-to-send",
      "bezier": [
        0.45,
        0.99,
        0,
        1.07
      ],
      "samples": [
        0,
        0.19,
        0.56,
        0.92,
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ],
      "measured_ms": 433
    },
    "flood": {
      "use": "accent colour flood: 67% in the first tenth",
      "from": "r13 colour-flood",
      "bezier": [
        0.21,
        1.43,
        0,
        0.78
      ],
      "samples": [
        0,
        0.67,
        0.95,
        0.95,
        0.95,
        0.95,
        0.96,
        0.96,
        0.97,
        0.98,
        1
      ],
      "measured_ms": 400
    },
    "morph": {
      "use": "shape-to-shape match morph (card -> dot)",
      "from": "r09 card-to-dot",
      "bezier": [
        0.73,
        0.6,
        0.11,
        1.03
      ],
      "samples": [
        0,
        0.07,
        0.18,
        0.35,
        0.59,
        0.89,
        0.97,
        0.96,
        0.97,
        1,
        1
      ],
      "measured_ms": 633
    },
    "toggle": {
      "use": "toggle thumb / small UI control, 4% overshoot",
      "from": "r08 toggle-liquid-slide",
      "bezier": [
        0.64,
        1.54,
        0.2,
        0.87
      ],
      "samples": [
        0,
        0.28,
        0.47,
        0.76,
        0.98,
        1.04,
        1,
        0.98,
        0.98,
        1,
        1
      ],
      "measured_ms": 267
    },
    "blur_in": {
      "use": "blur-to-sharp title rise",
      "from": "r11 title-blur-rise",
      "bezier": [
        0.6,
        0.01,
        0.26,
        0.85
      ],
      "samples": [
        0,
        0,
        0.05,
        0.15,
        0.33,
        0.57,
        0.75,
        0.87,
        0.93,
        0.97,
        1
      ],
      "measured_ms": 400
    },
    "slam_in": {
      "use": "pure ease-in squash into the logo / exits",
      "from": "r12 cards-squash",
      "bezier": [
        0.95,
        0.11,
        0.61,
        0.73
      ],
      "samples": [
        0,
        0.01,
        0.03,
        0.07,
        0.11,
        0.16,
        0.26,
        0.45,
        0.68,
        0.9,
        1
      ],
      "measured_ms": 300
    },
    "camera_s": {
      "use": "camera pans between held subjects (symmetric S, rests on exit)",
      "from": "r04 carousel-pan",
      "bezier": [
        0.52,
        0.15,
        0.31,
        0.93
      ],
      "samples": [
        0,
        0.04,
        0.12,
        0.25,
        0.45,
        0.66,
        0.81,
        0.9,
        0.95,
        0.98,
        1
      ],
      "measured_ms": 900
    },
    "out_snap": {
      "use": "camera settle right after a hard zoom cut",
      "from": "r10 punch-in-settle",
      "bezier": [
        0.08,
        0,
        0.04,
        0.91
      ],
      "samples": [
        0,
        0.29,
        0.52,
        0.66,
        0.76,
        0.84,
        0.89,
        0.94,
        0.97,
        0.99,
        1
      ],
      "measured_ms": 500
    },
    "pop_soft": {
      "use": "text/card pop with 7% overshoot",
      "from": "r05 go-anywhere",
      "bezier": [
        0.24,
        1.17,
        0.07,
        1.09
      ],
      "samples": [
        0,
        0.52,
        0.89,
        1,
        1.05,
        1.07,
        1.05,
        1.02,
        1.01,
        1,
        1
      ],
      "measured_ms": 433
    },
    "out_front": {
      "use": "very front-loaded shrink / pull-back: half the move in the first 10%",
      "from": "r07 sorted-shrink",
      "bezier": [
        0.1,
        0.6,
        0.08,
        0.91
      ],
      "samples": [
        0,
        0.51,
        0.7,
        0.8,
        0.86,
        0.9,
        0.93,
        0.95,
        0.98,
        0.99,
        1
      ],
      "measured_ms": 1000
    },
    "pan_giant": {
      "use": "pan across a giant word after a scale cut",
      "from": "r13 anything-push",
      "bezier": [
        0.13,
        0.12,
        0.38,
        1
      ],
      "samples": [
        0,
        0.16,
        0.35,
        0.52,
        0.66,
        0.78,
        0.86,
        0.93,
        0.97,
        0.99,
        1
      ],
      "measured_ms": 700
    },
    "out_settle": {
      "use": "default entrance and object growth: quick start, long calm settle",
      "from": "r10 orb-rise",
      "bezier": [
        0.18,
        0.18,
        0.25,
        0.88
      ],
      "samples": [
        0,
        0.16,
        0.37,
        0.54,
        0.67,
        0.77,
        0.85,
        0.91,
        0.95,
        0.98,
        1
      ],
      "measured_ms": 667
    },
    "pan_linear": {
      "use": "long near-linear giant-word drift with eased ends",
      "from": "r15 automate-pan",
      "bezier": [
        0.29,
        0.7,
        0.32,
        0.04
      ],
      "samples": [
        0,
        0.21,
        0.32,
        0.38,
        0.43,
        0.47,
        0.53,
        0.62,
        0.74,
        0.9,
        1
      ],
      "measured_ms": 2542
    },
    "spring_big": {
      "use": "playful pill split/pop, 46% overshoot; one or two per video",
      "from": "r16 pill-split (snacks -> Drinks)",
      "bezier": [
        0.3,
        2.04,
        0.54,
        1.38
      ],
      "samples": [
        0,
        0.64,
        0.98,
        1.26,
        1.46,
        1.42,
        1.34,
        1.3,
        1.18,
        1.08,
        1
      ],
      "measured_ms": 640
    },
    "logo_resolve": {
      "use": "logo blur resolve, slight dip then 6% overshoot",
      "from": "r08 logo-blur-resolve",
      "bezier": [
        0.22,
        -0.05,
        0.19,
        1.06
      ],
      "samples": [
        0,
        0.07,
        0.32,
        0.54,
        0.71,
        0.87,
        0.92,
        0.95,
        0.97,
        0.99,
        1
      ],
      "measured_ms": 367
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
    "default": "landscape",
    "fps_note": "30 fps in 10 of 17 refs; 24/25 in 4, 50/60 in 3; choice: 30",
    "duration_s": {
      "note": "all 5 refs over 40 s were flagged as dragging in their cases; choice: 12-25 s",
      "target": [
        12,
        25
      ],
      "refs_p25": 12.27,
      "refs_p75": 40.12,
      "refs_median": 17.78
    },
    "aspect_counts": {
      "16:9": 11,
      "9:16": 6
    }
  },
  "rhythm": {
    "shot_ms": {
      "max": 3500,
      "p25": 780,
      "p75": 2000,
      "refs": "n=272 shots; ref max 10800 = dead hold; our max 3500 is a choice",
      "median": 1200
    },
    "hard_cuts": "few: refs chain scenes by morph or camera; r06 and r08 have 0 cuts, r04 cuts only between chapters",
    "hits_per_s": {
      "refs": "median 1.1, p75 1.5, n=6 (the other 11 were masked by music); choice: slightly above median because with no music the effects carry all the energy",
      "target": 1.4,
      "tolerance": [
        1,
        2
      ]
    },
    "shots_per_s": {
      "refs": "median 0.77, p25 0.49, p75 0.90",
      "target": 0.75,
      "tolerance": [
        0.5,
        0.95
      ]
    },
    "still_ratio": {
      "refs": "median 0.38, p25 0.27, p75 0.55 (n=16); r13 at 0.125 flagged tiring; r06/r10 at 0.56-0.6 contain dead holds",
      "target": 0.35,
      "tolerance": [
        0.25,
        0.5
      ]
    },
    "move_median_ms": {
      "refs": "median 250, p25 200, p75 396 (n=17)",
      "target": 250,
      "tolerance": [
        200,
        400
      ]
    }
  },
  "palette": {
    "two-world": {
      "dark": "#080f0c",
      "refs": [
        "r11",
        "r12",
        "r13"
      ],
      "rule": "copy lives in the light world, product in the dark world (or dark question -> light answer); switch worlds with an accent flood or a whip-to-white",
      "light": "#efeff0",
      "text_on_dark": "#f4f0f5",
      "text_on_light": "#151719",
      "accent_options": {
        "blue": "#4a7be0",
        "lime": "#a6e50f",
        "mint": "#42c5b3"
      }
    },
    "bright-flat": {
      "bg": "#f5f7fb",
      "refs": [
        "r01",
        "r05",
        "r10",
        "r14",
        "r15",
        "r16"
      ],
      "rule": "white/cream stage, black type, ONE saturated brand colour; full-frame accent fields only as resets",
      "text": "#151719",
      "bg_warm": "#f1efed",
      "bg_cream": "#fbf8f2",
      "bg_paper": "#fbfbf9",
      "tint_step": "accent at 40-60% over bg for 40-250 ms before a full accent field (r16)",
      "text_muted": "#5e6463",
      "accent_options": {
        "sky": "#4594ca",
        "blue": "#0b57fa",
        "orange": "#ea3f05",
        "blurple": "#4111e3",
        "acid_lime": "#c5f623",
        "red_orange": "#eb4124"
      }
    },
    "dark-keynote": {
      "bg": "#0c122a",
      "line": "#392e43",
      "refs": [
        "r04",
        "r06",
        "r07",
        "r08",
        "r12",
        "r17"
      ],
      "rule": "one accent per video, used only for activity / the payoff word; alert colour at most once (r04 lock, r08 end-call)",
      "text": "#f4f0f5",
      "bg_alt": "#060307",
      "surface": "#262423",
      "alert_once": "#e24a29",
      "text_muted": "#5e5a5f",
      "accent_options": {
        "blue": "#015bf2",
        "cyan": "#4fcde3",
        "lime": "#cbe86c",
        "green": "#1fb44d",
        "violet": "#802cec"
      }
    },
    "gradient-blob": {
      "refs": [
        "r02",
        "r03",
        "r09",
        "r13",
        "r14"
      ],
      "rule": "soft blurred blobs drift behind small type; the blob set IS the brand texture, reuse it for fills and glows",
      "text": "#151215",
      "bg_dark": "#0c0107",
      "bg_light": "#e5e2e6",
      "blob_sets": {
        "hot_pink": [
          "#e6276c",
          "#eb5b91",
          "#361022"
        ],
        "iridescent": [
          "#e15e48",
          "#d951ae",
          "#8f91e6"
        ],
        "lime_paint": [
          "#c5f623",
          "#d9f589",
          "#fbfbf9"
        ],
        "lavender_coral": [
          "#a387e7",
          "#e9968a",
          "#f9b492"
        ]
      }
    }
  },
  "version": "2.2.0",
  "sub_looks": [
    "dark-keynote",
    "bright-flat",
    "gradient-blob",
    "two-world"
  ],
  "timing_ms": {
    "base": 400,
    "fast": 250,
    "slow": 620,
    "micro": 100,
    "camera": 720,
    "source": "fast = move median 250 (17 refs); base = move p75 396; slow = signature-move active median 620 (n=101); hold_* = shot length p25/median/p75 780/1200/2000 (n=272); stagger_word 100 (r06, r16); letter 50-100 (r16 50, r06 82, r09 100); type 60 ms/char (r16; r03 67, r17 70); fast 18 (r08)",
    "hold_max": 2000,
    "hold_min": 780,
    "hold_base": 1200,
    "type_char": 60,
    "whip_done": 130,
    "camera_long": 1000,
    "stagger_word": 100,
    "stagger_letter": 60,
    "type_char_fast": 18
  },
  "techniques": [
    "match-morph-chain",
    "word-blur-in",
    "type-on",
    "prompt-macro-type",
    "giant-word-pan",
    "hero-word-rise",
    "accent-flood",
    "iris-mask",
    "pixel-dot-resolve",
    "pull-back-to-device",
    "camera-ride",
    "pill-toggle",
    "device-card-entrance",
    "card-stack-fan",
    "logo-resolve",
    "orb-ring-bloom",
    "counter-data",
    "checklist-agent",
    "accent-word-marks",
    "living-background",
    "glitch-flicker",
    "object-journey",
    "colour-develop",
    "screen-pov-wrapper"
  ],
  "type_scale": {
    "note": "refs measured body copy at 2.5-4% of frame height and 6 cases flag it as too small for phones; our minimums are a deliberate choice above that. Hero word widths measured: r09 65%, r06 ~80-85%; giant pan words 60-70% of height (r15).",
    "unit": "fraction of frame height",
    "vertical": {
      "body": 0.038,
      "caption": 0.032,
      "display": 0.11,
      "headline": 0.055,
      "hero_word_width_frac": [
        0.6,
        0.85
      ]
    },
    "landscape": {
      "body": 0.055,
      "caption": 0.045,
      "display": 0.16,
      "headline": 0.08,
      "hero_word_width_frac": [
        0.45,
        0.65
      ],
      "giant_word_height_frac": [
        0.6,
        0.7
      ]
    }
  },
  "description": "Launch reels for software and AI products: one accent colour, neutral grotesk type, UI pieces that morph into each other, a camera that rides one continuous space, and sound effects only (no music). Built from 28 analysed reference reels.",
  "transitions": {
    "iris": {
      "ms": 620,
      "how": "circle mask open/close, 70% by 220 ms (r16 iris-to-dot); 733 ms check-iris (r07)"
    },
    "whip": {
      "ms": 433,
      "how": "92% done by 130 ms, motion blur (r11)"
    },
    "hard-cut": {
      "ms": 0,
      "how": "chapter changes only; whoosh peak 130 ms before the cut"
    },
    "pull-back": {
      "ms": [
        280,
        1000
      ],
      "how": "zoom out until the scene is a card/screen inside the next scene (r05, r09, r16)"
    },
    "pixel-wipe": {
      "ms": 567,
      "how": "stair-step square blocks ~2.5% of frame (r10)"
    },
    "match-morph": {
      "ms": [
        250,
        480
      ],
      "how": "previous element morphs into the next scene's hero element; blur peak at ~1/3 (r08)"
    },
    "accent-flood": {
      "ms": 400,
      "how": "accent fills the frame 67% in 40 ms, settles by 400 ms (r13); on bright looks pass a 40-60% tint step for 40-250 ms (r16)"
    },
    "zoom-through": {
      "ms": 340,
      "how": "glyph/shape grows past the frame while the bg changes colour (r16 x-glyph)"
    },
    "collapse-to-dot": {
      "ms": 433,
      "how": "UI collapses to an accent dot; hold 400, dot grid 600, resolve 433 (r10)"
    }
  },
  "techniques_planned_code": [
    "match-morph-chain",
    "word-blur-in",
    "type-on",
    "prompt-macro-type",
    "giant-word-pan",
    "hero-word-rise",
    "accent-flood",
    "iris-mask",
    "pixel-dot-resolve",
    "pull-back-to-device",
    "camera-ride",
    "pill-toggle",
    "logo-resolve",
    "counter-data",
    "living-background"
  ]
}
```

## recipe.md
# SaaS Launch

Launch videos for software and AI products, 12-25 s, 16:9 or 9:16. One accent colour on a calm stage, a clean grotesk
typeface, UI pieces (pills, cards, prompt bars) that morph into each other, and a camera that travels through one space
instead of cutting. Sound is effects only (no music): small clicks, pops, keys and short whooshes timed to the picture.

## Taste library (show it first)
`taste/` holds small stills of the strongest shots from this style's reference reels; `taste/index.csv` lists each one
(id, category, reel, time, what it shows). Categories: 3d-camera, data, logo-end, map-archive, other, transition, type, ui.
1. Before planning, pick 3–5 frames whose category and look fit the user's brief, show them (full paths, numbered, one
   line each on why) and ask which one is the main look. Wait for the pick.
2. Write the picked ids in TASTE.md §2 with what to take from each: light, colour, type, density, camera, transition.
3. When building, open the picked frames again and compare the storyboard frames against them.
They are taste targets only: never copy their text, people, logos, products or topics.

Built from 28 analysed reference reels (r18-r28 added in v2.2.0) of software and AI launch promos.

## The contact sheet (frames.jpg)
20 settled frames from the reference reels (landscape rows first, then portrait), each labelled with reel, time and
the technique family it shows. It is the quality bar: match its finish (one accent on a calm stage, crisp UI pieces,
light and depth). Never copy its brands, products, UI or text; design your own for the user's product. For motion,
read the family's technique file and `refs/rNN/` (full 4 fps sheets, strips, tracked curves).

## Looks
- **dark-keynote**: near-black/navy stage, one glowing accent for activity.
- **bright-flat**: white or cream stage, black type, one saturated brand colour.
- **gradient-blob**: soft drifting colour blobs behind small type.
- **two-world**: light world for copy, dark world for the product.

## Typical story
hook -> problem/promise -> brand reveal -> prompt -> AI working -> features -> proof -> logo.

## Where to start (for the AI)
1. Read `DIRECTION.md` fully (principles, beat guide with frequencies, twist menu, never-list, planning steps).
2. Open `techniques/INDEX.md` (30 families; new in v2.2: agent-status-card, conveyor-frame-swap, light-streak-reveal, mixed-font-word-build, hud-data-storm, presenter-cutout-kinetic), pick 6-9 techniques, read their files.
3. Use the numbers in `style.json` (palette, easing, timing, rhythm, sfx).
4. Plan sound with `sound.md` (sound files come from a separate pack); build with `lib/`. Study `refs/` + `cases/` for the original motion.
5. Check the result with `review.md` before showing anything.
6. `cases/` has the 28 reference breakdowns if you need an example.


## DIRECTION.md
# SaaS Launch: direction (the brain)

Read this before planning any video in this style. Numbers come from 17 analysed reference reels (cases/r01-r17.json; r18-r28 were added in v2.2.0, see section 10,
summary stats in style.json). Where a number is my choice rather than a measurement, it says "choice".

## 1. Genre fit

Use it for: software and AI product launches, feature drops, app promos, "meet X" reveals, data/dashboard products,
creator tools. 12-25 s social cuts in 16:9 or 9:16.

Don't use it for: talking-head edits, emotional brand films with people, long tutorials (> 60 s), anything that needs
music to work (this style has no music by rule).

## 2. The feeling

Calm confidence with sudden precision. Long, quiet settles; short, exact moves. The product feels effortless because
every scene grows out of the last one. One colour carries all the energy. Sound is small, dry and exact, like the UI
itself is making it.

Mood words: precise, airy, inevitable, premium, playful-in-small-doses.
Must NOT feel like: a template slideshow, a screen recording, a busy trailer, a stock-music ad.

## 3. Principles and why

1. **One accent colour, used only for what matters.** Every ref with a strong identity uses a single saturated colour
   on a neutral stage (r08 lime only for activity, r10 red-orange button -> dot -> orb -> logo, r14 acid lime, r17 green).
   Why: the eye follows the colour, so the colour becomes the story's thread and the brand.
2. **Scenes morph, the camera travels, cuts are rare.** r08 changes scene 8 times in 9.25 s with 0 cuts; r06 has 0 cuts;
   r04 cuts only between chapters. Why: continuity reads as "one product, one flow", and it hides how little content
   each scene has.
3. **Fast in, slow settle.** Move median 250 ms (p25 200, p75 396); most measured curves reach 70-90% by 30-40% of their
   time and spend the rest settling (r10 orb-rise, r07 sorted-shrink, r16 iris-to-dot). Why: snappy enough to feel
   expensive, calm enough to read.
4. **Something always moves, but the eye rests.** Still ratio median 0.38 (p25 0.27, p75 0.55). r13 at 0.125 was flagged
   as tiring, r02 reaches 0.08 only because its background drifts. Why: a living background keeps holds alive while the
   foreground is still and readable.
5. **One idea per beat, one emphasis per line.** One value word per beat (r07: smart / fast / yours / more), one accent
   word or pill per line (r14, r15, r17). Why: tiny copy and fast pace only work if there is a single thing to read.
6. **Show the product working, not just existing.** Prompt -> AI working -> result is the clearest story (r03, r10, r12,
   r13). Why: people buy the moment the thing does the work.
7. **The logo grows out of the story.** The end mark comes from an object we already watched: a dot, orb, bar, avatars
   (r10, r11, r15, r17). Why: the brand reveal feels earned, not stamped on.
8. **Sound effects mark events; silence is a tool.** No music. Each designed event gets a dry, short sound that peaks on
   or just before the picture (clicks on the frame, whooshes ~130 ms early). One climax is louder and followed by
   ~150 ms of silence (r04). Why: without music, precise sound is the rhythm.

## 4. Beat skeleton (frequencies across the 17 refs)

Typical order: **hook -> (problem / promise) -> brand reveal -> prompt -> AI working -> features -> result / proof -> logo + CTA**.
Not every video has every beat. Counts are refs that contain the beat (my classification of each case's beat list).

| beat | refs with it | typical length | notes |
|---|---|---|---|
| hook | 17/17 | median 2.3 s (0.9-6.0); first visual change by ~1.3 s (median first shot) | |
| problem / promise / tagline line | 9/17 (r02, r03, r06, r07, r09, r10, r14 pain, r15, r17) | 2-4 s | often a single sentence with one accent word |
| brand reveal mid-video | 10/17 (r01, r02, r06, r07, r09, r13, r14, r15, r16, r17) | 1-3 s | name appears early, after hook/problem |
| prompt / input | 7/17 (r03, r06, r08, r10, r12, r13, r15) | 1-5 s | the turning point of AI products |
| AI working / magic | 6/17 (r03, r06, r08, r09, r10, r13) | 1.5-5 s | dot grid, checklist, scan; never a spinner |
| features | 15/17 | 2-7 s per block (long ones drag) | camera ride or morph chain between features |
| result / proof | 10/17 (r02, r03, r07, r09, r10, r12, r14, r15, r16, r17) | 1-4 s | one big proof moment beats a slow scroll |
| logo end | 17/17 | median end section 3.0 s (1.1-6.2) | logo + small URL/CTA in 5/17; creator credit in 3/17 (skip for clients) |

Durations: median 17.8 s; 10/17 are 20 s or less; all 5 refs over 40 s have dragging sections in their cases. Choice: 12-25 s.

## 5. Per-beat decision guide

For each beat: options with how many refs used them. Pick one, then check the twist menu so the video isn't a copy.

### Hook (17/17)
- **Question / "what if" / problem line** (9: r01, r03, r06, r10, r11, r13, r14, r15, r17): small sentence, word blur-in or
  type-on, on a living background. Best default. Make it >= 4.5% frame height (refs were often too small).
- **Product or object first, no copy** (4: r02 phone rises, r04 3D data panel, r08 app dock push, r12 pixel ring): starts
  on motion; good when the product looks great.
- **One hero word** (3: r07 'Messaging', r09 'You', r16 'Every RIDE'): hero-word-rise with overshoot 7-8%.
- **Filmed laptop POV wrapper** (3 as the opener: r05, r06, r17): only for creator/organic versions; see screen-pov-wrapper.
- Rule: something must change within ~1.3 s; the hook is the only place for big springs (r12 1.45x).

### Problem / promise line (9/17)
- Word blur-in with one accent word (most), giant-word-pan on the key word (r13, r14, r15), glitch burst for the "turn"
  (r15 'Not any more'), stutter word states (r07).
- Pair the pain line with scale contrast: giant word, then the same line small (r14).

### Brand reveal (10/17 mid-video, 17/17 at the end)
- Morph from a story object into the mark (r15 redact bar -> logo dash, r17 word -> orb), text bloom -> logo spin (r06),
  pixel iris (r01), blur resolve (r08), letters out of order with tightening tracking (r14).
- Mid-video reveal: short (1-3 s), then move straight to the product.

### Prompt (7/17)
- Macro on the prompt bar at ~2-2.5x with caret follow (r03, r10, r13), cursor glide + click on send (r12), send ripple
  into the next beat (r13). See prompt-macro-type.
- Keep the prompt to one line; type at 15-100 ms/char (refs range), choose ~60 ms/char (choice) so it can be read.

### AI working (6/17)
- Collapse to accent dot -> dot grid -> image (r10), LED/dot dissolve (r06), checklist with slow push (r10), enhance scan
  over notes (r08), pixel assemble (r09). One generative visual + a short checklist (r03 lesson).

### Features (15/17)
- **Camera ride** across one canvas (r03 node path, r04 cards, r17 dashboard) - most common.
- **Match-morph chain** where each feature's hero shape morphs into the next (r08, r07, r09).
- **List left + live card right** for 3-4 features in ~6 s (r09).
- **Pill/toggle reveals** as the feature device (r14 toggle, r16 pills).
- Limit: 3-4 features, ~1.2-2 s each. Feature blocks of 6+ s with repeated push-ins lost energy (r14, r17).

### Result / proof (10/17)
- One big proof moment: card vortex (r02, 1.3 s), flip-book stack (r03), counters/rings (r04, r09), funnel ride (r17),
  phone result (r14), accent flood with a number ('9000+', r15).
- Pull back to a device in a room for "it runs on its own" (r09).

### Logo + CTA (17/17)
- Logo grows from the through-line object; 367-1133 ms resolve; hold 0.5-1.3 s with a sparkle tail; URL small under it.
- End section median 3.0 s; never hold a static card more than ~1.5 s without drift.

## 6. Sub-looks (pick one per video; style.json -> palette)

| sub-look | refs | stage | accent use |
|---|---|---|---|
| dark-keynote | r04, r06, r07, r08, r12, r17 | near-black or navy, faint grid or rim glow | one accent for activity; alert colour once at most |
| bright-flat | r01, r05, r10, r14, r15, r16 | white / warm off-white / cream | one saturated brand colour; full accent fields as resets |
| gradient-blob | r02, r03, r09, r13, r14 | blurred drifting blob set on light grey or black | the blob set is the brand texture (type fill, glows, bars) |
| two-world | r11, r12, r13 | light world for copy, dark world for product | world switches via accent flood or whip-to-white |

Type: neutral grotesk (Inter/Geist-like) everywhere; an editorial serif only for secondary words (r05, r08). Sentence case.

## 7. Twist menu (be creative, don't copy)

Pick 1-2 twists per video. Each one changes the idea, not just the colours.
- **Make the accent a character**: the accent appears as a button, then a dot, an orb, then the logo (r10). Choose your
  product's own object (cursor, check, bar, bubble).
- **Two worlds**: copy in light, product in dark, switch with a flood (r13). Or dark question -> light answer (r11).
- **One object journey**: one real thing is carried through every scene (r11 poster, r12 photo, r05 plane).
- **Brand primitive as the transition**: the product's own UI element (toggle, cursor pill, send button) is the wipe (r14).
- **Single transition motif**: every transition uses one geometry (pixel stair-steps in r10, circles in r01/r16).
- **Scale contrast**: giant word pan, then the same line tiny (r14, r15).
- **Data as the story**: rings and counters summed into one score, no copy (r04).
- **People become the logo**: avatars merge into the logo dots (r11).
- **Imagine -> real**: gradient-map or duotone first, then develop to natural colour (r03, r12).
- **Room reveal**: the whole video was on a screen in a room, revealed by a pull-back (r09).
- **Silence drop**: cut all sound for 150-400 ms before the climax, then the loudest hit (r04 lock, r07 music drop -> keys).
- **Triptych**: three variants side by side for a "for everyone" message (r16); only when there are three real use cases.

## 8. Never

- **No music.** Ever. Sound effects only (sound.md). The refs' music is ignored; their picture-linked SFX are the model.
- No dead holds: nothing static over ~1.5 s at the end or ~2 s mid-video (r01 1.4 s end hold, r09 2.5 s phone-on-table).
- No tiny captions: body text under 4.5% of frame height (16:9) / 3.2% (9:16) is out (r02, r03, r10, r15 measured 2-4%).
- No typos in on-screen copy (r14 shipped 'seperates', 'Striaght'): spell-check every string before render.
- No constant motion: still ratio under ~0.2 is tiring (r13 at 12.5%); give each line a readable hold.
- No long videos for social: 40+ s refs all had dragging sections. Trim to 12-25 s.
- No second accent colour, no rainbow UI. Real photos may bring colour; UI and type stay neutral (r09).
- No spinners for "AI working"; no slideshow cuts between features; no fades from nothing for the logo.
- No copying capture artefacts (phone-filmed moire, glare, editor timelines in r01, r12, r17).
- No breakdown wrappers or small render bands in vertical (r04 card at ~32% of frame, r05 16:9 band in 9:16).
- No blur-smear cuts that double text (r04).
- No more than 2 big springs (> 1.2 overshoot) and 1 flood per ~6-8 s.

## 9. How to plan a video in this style (step by step)

1. **Brief in one line**: product, the one thing it does, audience, format (16:9 or 9:16), length 12-25 s.
2. **Pick the sub-look** (section 6) and the single accent colour. Write palette roles into the project's TASTE.md.
3. **Choose the through-line object**: what single shape/colour travels from hook to logo (dot, bar, orb, card, cursor)?
4. **Write the beat sheet** with seconds (section 4 order). Typical 18 s: hook 0-2.3, promise 2.3-4.5, brand 4.5-6,
   prompt 6-8, AI working 8-10, features 10-14, proof 14-15.5, logo 15.5-18 (choice, based on the medians above).
5. **Per beat, pick one option** from section 5 and 1-2 twists from section 7. Name the technique ids
   (techniques/INDEX.md). Use 6-9 technique families per video.
6. **Write copy**: one sentence per beat, max ~6 words on screen at once, one accent word per line. Spell-check.
7. **Timing pass**: moves 200-400 ms, signature moves ~450-900 ms, holds 0.8-2 s, transitions from style.json. Check
   still ratio target 0.35 (0.25-0.5).
8. **Sound pass** (sound.md): list every event, map it to an sfx id with lead and gain, aim 1.0-2.0 hits/s, plan one
   climax and one silence.
9. **Assets**: only what code can't draw (prompts.md: devices, room plates, 3D objects).
10. **Build** with lib/ (core.js seg/stagger/keys, draw.js morphBox/layoutText/drawGlyph), render previews with motion
    blur, make contact sheets (lib/review.mjs).
11. **Review** with review.md: stats within tolerance, anti-slop list clean, score >= 80 before showing the owner.

## 10. Added in v2.2.0 (r18-r28)

Eleven more refs (cases/r18-r28.json): a security-agent launch, a social-app feature concept, an AI search promo, two
cut-out presenter explainers, a creative-studio launch, an agency showreel, a fintech platform launch, a music-app concept,
a fitness-app concept and a live-action + UI agent promo. Tables above still count r01-r17; the new refs confirm them
(hook in 11/11, logo or CTA end in 11/11, 4 of 11 over 40 s and all 4 drag). What they add:
- **Dot reset before the prompt** (r18): after a busy hook, collapse everything to one dot and grow it into the prompt
  bar. Why: the eye gets a calm moment right at the turning point. See hud-data-storm.
- **Agent voice as chapter cards** (r28, r22): one plain line from the agent ("Brief received. Starting with the logo.")
  is the clearest "AI working" beat yet. See agent-status-card.
- **Repetition shown as a machine** (r25): a conveyor through a fixed frame, then lines merging into one node, then a
  "no" stamp over the old way. See conveyor-frame-swap.
- **One line with personality** (r20, r23): mixed-font word build, paper-collage hook or a giant typed prompt that
  shrinks into the box. Once per video. See mixed-font-word-build.
- **Light streak** carries menus and CTAs on dark stages (r18, r22, r25). See light-streak-reveal.
- **Presenter on designed stages** (r21, r24): only with the client's own presenter footage. See presenter-cutout-kinetic.
- **Earned logo again**: a falling accent ball becomes the logo tile (r27); a dot resolves into the icon (r18).
- **Twists**: question -> its dots morph into app icons (r26); a light ring orbits the phone (r27); the agent's typing dots
  sit beside a swapping word (r22).
- **Never** (new): tagline or UI text under ~3% of frame height (r18, r25, r28); 7 s credit holds (r19); reusing people,
  lyrics, partner logos or product names from a reference; live-action unless the client supplies footage.

## lib/techniques/INDEX.md
# lib/techniques: exports

Pure functions of time `t` (seconds) that draw on a Canvas 2D `ctx`. Import with RELATIVE paths from your composition
(`../<style>/lib/techniques/x.js`); absolute `/D:/...` imports fail in render.mjs. Easing names are style.json tokens
(`tokens.js` mirrors them; `node lib/techniques/check.mjs` asserts they match). Call `await loadFonts()` in `setup()`.

| file | exports | notes |
|---|---|---|
| tokens.js | `EZ`, `ez(name)`, `ezf(name)`, `mixColor(a,b,p)`, `alpha(c,a)`, `FONT`, `loadFonts()` | easing tokens, colour mix, Inter Tight + Inter |
| living-background.js | `livingBackground(ctx,t,{W,H,bg,blobs,...})` | draw first every frame |
| word-blur-in.js | `wordBlurIn(ctx,t,text,{x,y,font,color,t0,accent,exitAt})`, `wordBlurInCues(t0,n)` | default text entrance |
| type-on.js | `typeOn(ctx,t,text,{x,y,font,color,t0,rate,glow})`, `typeOnCues(t0,text,rate)` | caret + cooling glow |
| hero-word-rise.js | `heroWordRise(ctx,t,word,{cx,y,W,widthFrac,t0,color})` | letters rise from a baseline mask |
| giant-word-pan.js | `giantWordPan(ctx,t,word,{W,H,t0,dur,from,to,color})` | caller picks the cut window |
| accent-flood.js | `accentFlood(ctx,t,{W,H,t0,color,bg,mode})` -> p | draw the new scene once p >= 1 |
| iris-mask.js | `iris(ctx,t,{cx,cy,R,t0,mode,rEnd},drawInside)`, `ringRipple(ctx,t,{cx,cy,r,t0,color})` | open / close to a dot |
| match-morph-chain.js | `morphChain(ctx,t,states,opts)`, `morphState(t,states)` | returns the live box for content |
| prompt-macro-type.js | `promptMacro(ctx,t,{W,H,box,t0,text,...})`, `promptTimes(o)` | punch-in, type, glide, send ripple |
| pixel-dot-resolve.js | `pixelDotResolve(ctx,t,{t0,from,target,drawTarget,color})`, `dotTimes(t0)` | draw the live result after tDone |
| pull-back-to-device.js | `pullBack(ctx,t,{W,H,t0,zTo,drawScreen,drawRoom})` | screen fills the frame at z = 1 |
| camera-ride.js | `cameraAt(t,frames)`, `applyCamera(ctx,cam,W,H)` | frames: `[time,[x,y,z,rotDeg],ease]` |
| pill-toggle.js | `pillPop(ctx,t,{cx,cy,w,h,t0,label,...})`, `toggle(ctx,t,{x,y,w,h,t0,offColor,onColor})` | |
| logo-resolve.js | `logoResolve(ctx,t,{cx,cy,t0,drawLogo,seed})` | grows out of the through-line dot |
| counter-data.js | `counterRing(ctx,t,{cx,cy,r,t0,to,...})`, `bars(ctx,t,{x,y,w,h,values,t0,color})` | pair with the count_bed sound |

`*Cues` / `*Times` helpers are pure and run in Node, so a cue sheet for `sfx_mix.mjs` can be built from the same beat
times as the picture. A worked example (Shiplog demo) used every file except pull-back-to-device.js and the pill pop.

## techniques/INDEX.md
# Techniques index

30 families merged from ~180 per-reel technique ids across the 28 refs (r18-r28 added in v2.2.0). Cost = build effort (low: < 30 lines of code; medium: needs layout or offscreen canvas; high: needs footage or plates).
Marked **code** = implemented in lib/techniques/<id>.js (exports listed in lib/techniques/INDEX.md).

| id | category | when to use | cost | refs | code |
|---|---|---|---|---|---|
| [match-morph-chain](match-morph-chain.md) | transition | Default way to change scene inside a chapter | medium | 10/28 (r04 r05 r07 r08 r09 r11 r12 r15 r16 r17) | code |
| [word-blur-in](word-blur-in.md) | text | Default text entrance for statements and taglines on calm stages | low | 13/28 (r01 r05 r06 r11 r12 r13 r15 r16 r17 r18 r19 r26 r27) | code |
| [type-on](type-on.md) | text | Anything that should feel written live: hooks, notes, AI output, labels | low | 10/28 (r02 r06 r08 r14 r15 r16 r17 r18 r23 r25) | code |
| [prompt-macro-type](prompt-macro-type.md) | ui | Any AI / generative product: the prompt is the story's turning point | medium | 11/28 (r03 r06 r08 r10 r12 r13 r15 r18 r20 r23 r28) | code |
| [giant-word-pan](giant-word-pan.md) | camera | Emphasis on ONE word per chapter (the promise, the pain, the product's verb) | low | 7/28 (r06 r07 r13 r14 r15 r19 r25) | code |
| [hero-word-rise](hero-word-rise.md) | text | Hook words and one-word value statements ('You', 'Now', 'Go anywhere') | low | 5/28 (r01 r05 r09 r12 r16) | code |
| [accent-flood](accent-flood.md) | transition | Chapter changes, switching worlds (light <-> dark), and 'And many more' / proof resets | low | 9/28 (r05 r07 r08 r12 r13 r14 r15 r16 r17) | code |
| [iris-mask](iris-mask.md) | transition | Bookends (open on an iris, close on an iris - r01), 'one tap' payoffs (check -> iris, r07), closing a scene to a bullet dot | low | 4/28 (r01 r07 r13 r16) | code |
| [pixel-dot-resolve](pixel-dot-resolve.md) | effect | The 'AI is generating' moment, right after the prompt is sent | medium | 8/28 (r01 r03 r06 r09 r10 r12 r22 r25) | code |
| [pull-back-to-device](pull-back-to-device.md) | camera | 'It runs on its own / it lives on your device' moments, and to change scale between chapters without a cut | medium | 8/28 (r04 r05 r06 r07 r09 r11 r13 r16) | code |
| [camera-ride](camera-ride.md) | camera | Features, process and proof chapters | low | 14/28 (r01 r02 r03 r04 r05 r08 r10 r11 r14 r17 r18 r19 r22 r23) | code |
| [pill-toggle](pill-toggle.md) | ui | Every small UI moment; one pill per line on the payoff word (r17) | low | 11/28 (r01 r02 r06 r07 r08 r14 r16 r17 r19 r22 r23) | code |
| [device-card-entrance](device-card-entrance.md) | ui | Introducing the product UI for the first time in a chapter | medium | 12/28 (r02 r05 r06 r12 r13 r14 r16 r18 r19 r20 r22 r27) | - |
| [card-stack-fan](card-stack-fan.md) | composition | Proof of volume ('lots of output', portfolio, templates) in 1-2 s | medium | 9/28 (r01 r02 r03 r05 r10 r11 r12 r20 r22) | - |
| [logo-resolve](logo-resolve.md) | text | Every video ends on the logo (17/17) | medium | 16/28 (r01 r02 r06 r07 r08 r10 r11 r12 r14 r15 r17 r18 r20 r22 r25 r27) | code |
| [orb-ring-bloom](orb-ring-bloom.md) | effect | The 'result' or climax beat, and as a seed that later becomes the logo | low | 8/28 (r04 r06 r10 r16 r17 r24 r26 r27) | - |
| [counter-data](counter-data.md) | ui | Proof/ROI beats and data products | medium | 7/28 (r04 r09 r16 r17 r23 r25 r27) | code |
| [checklist-agent](checklist-agent.md) | ui | 'AI working' / 'autopilot' beat; feature list with one live card on the right (r09) | low | 6/28 (r03 r08 r09 r10 r15 r23) | - |
| [accent-word-marks](accent-word-marks.md) | composition | Always: this is how copy gets hierarchy without size changes | low | 11/28 (r01 r02 r03 r07 r10 r12 r14 r15 r17 r20 r21) | - |
| [living-background](living-background.md) | composition | Every video; it is what keeps a 0 | low | 9/28 (r02 r03 r07 r09 r11 r13 r14 r15 r16) | code |
| [glitch-flicker](glitch-flicker.md) | effect | The 'turn' in a problem -> solution story (r15 'Not any more') | low | 5/28 (r02 r07 r13 r15 r17) | - |
| [object-journey](object-journey.md) | composition | Products whose flow is 'take this thing and do X with it' (upload, share, book) | medium | 3/28 (r05 r11 r12) | - |
| [colour-develop](colour-develop.md) | effect | 'Imagine -> real', AI image/video generation results | medium | 3/28 (r03 r09 r12) | - |
| [screen-pov-wrapper](screen-pov-wrapper.md) | composition | Creator/organic social versions only (TikTok/Reels) | high | 4/28 (r01 r05 r06 r17) | - |
| [hud-data-storm](hud-data-storm.md) | effect | Hooks for security, data, infra and developer products: shows "serious technical power" before any copy. | low | 1/28 (r18) | - |
| [light-streak-reveal](light-streak-reveal.md) | transition | Dark-keynote feature reveals, chapter changes, CTA backgrounds. | low | 3/28 (r18 r22 r25) | - |
| [presenter-cutout-kinetic](presenter-cutout-kinetic.md) | composition | Founder/creator talking content that must look like a designed launch film. Only with the client's own presenter footage. | high | 2/28 (r21 r24) | - |
| [mixed-font-word-build](mixed-font-word-build.md) | text | One line per video that needs personality: the hook or the CTA. | low | 2/28 (r20 r23) | - |
| [conveyor-frame-swap](conveyor-frame-swap.md) | composition | Problem beats about repetitive work; showing breadth of features in ~2 s. | medium | 2/28 (r23 r25) | - |
| [agent-status-card](agent-status-card.md) | ui | The AI-working beat when the product is an agent; replaces spinners. | low | 2/28 (r22 r28) | - |

Most used across refs: logo-resolve, match-morph-chain, camera-ride, accent-flood, word-blur-in, living-background, accent-word-marks.
Start a video from DIRECTION.md's beat guide; pick 6-9 families per video, not all of them.

## prompts.md
# Asset prompts (for what code can't draw)

Code draws type, UI, pills, cards, dots, blobs, rings and charts. Generate only these: devices, room plates, 3D objects,
gradient plates. Use ChatGPT image generation or Gemini (Nano Banana) for stills; Google Flow (Veo) only if a moving
plate is really needed. Always ask for a plain or green background for easy cutout, and the exact aspect ratio.
Replace `<ACCENT>` with the video's accent hex and `<STAGE>` with the sub-look's stage colour (style.json -> palette).

## Devices (screen left empty; we composite our UI into it)

1. Phone, front view
   > Product render of a modern smartphone, straight-on front view, thin uniform bezels, rounded corners, screen pure
   > flat #00FF00 green with no reflections, matte graphite frame, soft studio light from above, subtle contact shadow,
   > plain <STAGE> background, centred, 4:5, high detail, no logos, no text.
2. Phone, 3/4 tilted (for rise / flip entrances)
   > Same smartphone, three-quarter view rotated 25 degrees left and tilted back 10 degrees, screen flat #00FF00,
   > plain <STAGE> background, soft shadow, no logos, no text, 1:1.
3. Laptop, front (for pull-back-to-device)
   > Thin modern laptop, front view, lid open 110 degrees, screen flat #00FF00, aluminium in light grey, plain <STAGE>
   > background, soft top light, no logos, no keyboard text, 16:9.
4. Monitor on a desk (room reveal, r09 style)
   > Minimal desk with a single large monitor, screen flat #00FF00, warm daylight from a window on the left, plant and
   > ceramic mug out of focus, calm Scandinavian interior, muted colours with a hint of <ACCENT>, eye-level camera,
   > monitor fills the centre third, 16:9 (also make a 9:16 version).
   Optional night variant: "same scene at night, lamp light, deep blue window" for a day -> night pull-back.

## Room plates (screen-pov-wrapper, optional)

5. Dark room laptop POV
   > Handheld phone photo POV of a laptop on a wooden desk in a dark room, screen flat #00FF00 and the only light source,
   > cool cyan spill on the keyboard, shallow depth of field, slight tilt, realistic, 9:16.

## 3D objects (hero objects, through-line objects)

6. Glass accent orb
   > Single glossy glass sphere with an inner glow in <ACCENT>, soft caustics, floating, plain flat #00FF00 background,
   > studio light, 1:1, no text.
7. 3D app icon / brand object
   > Rounded-square 3D app icon, soft clay material in <ACCENT> with a simple white glyph of <GLYPH>, gentle bevel,
   > soft shadow below, plain #00FF00 background, 1:1.
8. Floating UI card (3D)
   > Floating white UI card with rounded corners, tilted 20 degrees, soft drop shadow, blank surface (no text),
   > plain #00FF00 background, 4:3. (Code draws the card content.)

## Gradient plates (gradient-blob sub-look; code blobs are usually enough)

9. Blob gradient
   > Abstract soft gradient of three blurred blobs in <C1>, <C2>, <C3> on <STAGE>, very smooth, no grain, no shapes,
   > 16:9 (and 9:16), 4K.
10. Reeded glass over blob (r09 look)
   > Vertical reeded fluted glass panel in front of a blurred <C1>/<C2> gradient blob on white, light refraction in the
   > ribs, minimal, 1:1.

## Rules

- Never generate text, logos or UI inside images; code draws them so they stay sharp and editable.
- Keep plates free of a second accent colour.
- Log every generated file (prompt, tool, date) in the project's LOG.md.

## review.md
# Self-review (before showing anything to the owner)

Make contact sheets with `node lib/review.mjs` (beats / every / scrub modes) and measure the render. Fix and re-render until
the score is >= 80 and no anti-slop item is hit.

## 1. Contact-sheet checklist

Beats sheet (one frame per beat):
- [ ] Every beat has ONE clear focal point; you can say what it is in 3 words.
- [ ] Accent colour appears only on the thing that matters in each frame; no second accent.
- [ ] Body text >= 4.5% of frame height (16:9) / >= 3.2% (9:16); hero words 45-65% (16:9) or 60-85% (9:16) of width.
- [ ] Copy is spelled right (read every string aloud).
- [ ] The through-line object is visible in the hook, the middle and the logo.
- [ ] Sub-look is consistent: same stage colours, same type family, sentence case.

Every-N sheet (every 4th frame) and motion strips:
- [ ] Scene changes are morphs / camera moves / floods; hard cuts only between chapters.
- [ ] Fast moves have motion blur; nothing teleports without blur.
- [ ] Each move reaches ~70-90% by a third of its time, then settles (no linear UI moves).
- [ ] No frame is fully static for > 2 s mid-video or > 1.5 s at the end (background drift counts).
- [ ] Text never overlaps a transition edge mid-read (iris/flood edges cross text only while it is leaving).

Sound:
- [ ] No music anywhere.
- [ ] Every designed event has a sound or a deliberate silence; whooshes lead, clicks on the frame.
- [ ] One climax, at least 5 dB louder, with ~150 ms of silence after.
- [ ] Master measures -16 LUFS (+-1), true peak <= -1.5 dB (`ffmpeg -af ebur128`).

## 2. Target stats (with tolerances)

| stat | target | tolerance | refs (17) |
|---|---|---|---|
| duration | 12-25 s | up to 30 s if the brief needs it | median 17.8, p25 12.3, p75 40.1 |
| move median | 250 ms | 200-400 ms | median 250, p25 200, p75 396 |
| still ratio | 0.35 | 0.25-0.50 | median 0.38, p25 0.27, p75 0.55 |
| shot length median | 1.2 s | 0.8-2.0 s | median 1.2, p25 0.78, p75 2.0 (n=272) |
| longest hold | <= 3.5 s (choice) | no static frame > 2 s | refs up to 10.8 s (flagged dead) |
| shots per second | 0.75 | 0.5-0.95 | median 0.77 |
| hits per second | 1.4 | 1.0-2.0 | median 1.1, p75 1.5 (n=6) |
| signature move length | 450-900 ms | | median 620, p25 458, p75 875 (n=101) |
| hook first change | <= 1.3 s | | median first shot 1.27 s |

Measure: `python <skill>/scripts/analyze_ref.py renders/previews/<file>.mp4` on our own render gives motion.json (move and
still stats) and cuts; count SFX events from the cue sheet.

## 3. Anti-slop list (any hit = fix before showing)

- Music, or SFX that sound like a music loop.
- Template slideshow: fade/cut between flat slides with centred text.
- Two or more accent colours; rainbow gradients on UI.
- Generic SaaS clichés: floating random 3D blobs with no meaning, fake dashboards full of lorem ipsum, stock handshake.
- Tiny captions, long sentences on screen (> ~6 words at once), typos.
- Every line animated the same way (alternate blur-in / type-on / hero rise).
- Bouncy springs on everything (> 2 big overshoots per video).
- Spinner for "AI working".
- Logo fades up from nothing at the end, unlinked to the story; dead end-card hold.
- Glow and bloom on non-active elements.
- Whooshes on every move (no whoosh on slow pans, r04).
- Copied artwork, logos or copy from a reference (copy techniques, never artwork).

## 4. Scoring rubric (100 points)

| area | points | full marks when |
|---|---|---|
| Story clarity | 20 | the product's one job is obvious with sound off; beats in a sensible order |
| Continuity | 15 | morph chain / camera ride carries scenes; through-line object reads |
| Motion quality | 15 | easing matches the style tokens; blur on fast moves; settles feel calm |
| Typography and readability | 15 | sizes above minimums, one accent word per line, no typos, clean hierarchy |
| Colour discipline | 10 | one accent, sub-look consistent, alert colour at most once |
| Sound design | 15 | density in range, leads correct, one climax + silence, -16 LUFS, no music |
| Originality | 10 | at least one twist from DIRECTION.md section 7; not a copy of any single ref |

80+ = show the owner. 65-79 = fix the lowest area first. < 65 = re-plan the beat sheet.

## sound.md
# Sound design: SFX only (no music)

Music is forbidden in this style. Every sound is a short designed effect placed on a picture event. Sound FILES are
not part of the style: they come from a separate SFX resource pack. This file is the sound DESIGN: which kind of sound
each event gets, how loud, how early, how dense. Event ids, gains and leads are in style.json -> sfx.events.

## Philosophy

- The UI makes the sound. Clicks, pops, keys and ticks are dry and close; whooshes are short and low; sparkles are rare.
- Sound leads, picture lands. A whoosh peaks ~130 ms before the cut or settle; clicks and keys land on the frame.
- Fewer, better hits. Without music, a missing sound is felt, but a cluttered mix is worse. One sound per event.
- One climax per video: the loudest hit, then ~150 ms of silence (r04 lock).
- Calm ends: the logo gets a hit on bloom start or a sparkle tail, then silence (r04: no hit on the logo, let the tail decay).

## What the refs tell us (and what is uncertain)

- 15 of 17 refs have music (r04 has none, r01 is unclear); only 6 (r04, r05, r06, r08, r12, r16) had picture-linked
  sound events we could count. Their SFX maps are partly proposals (marked
  "unclear" in the cases). Treat sound numbers as guidance, not ground truth.
- Hits per second (n=6): median 1.1, p75 1.5, max 4.2 (r16, three panels at once).
- Lead offsets measured: whooshes pre-lapped 130-190 ms before cuts (r13 measured ~132 ms), impact -45 ms and riser
  -60 ms before picture (r04), r09 cuts had a whoosh within ~15 ms, click on a toggle ~50 ms after its start (r08).
- Note: the aggregate's per-category "lead_s" values partly mix in each file's internal peak position (r14 says so), so
  the leads below come from the case notes above, not from those medians.

## Density target

- **1.4 hits/s, tolerance 1.0-2.0** (choice). Reason: refs median 1.1 and p75 1.5 were measured WITH music carrying
  energy; with SFX only we sit slightly above the median, but never at r16's 4.2 (that is three videos at once).
- Count only distinct events (a typing burst = 1 event; a 3-pop stagger = 1 event).
- Leave at least one 300-600 ms gap with no sound per 5 s; silence makes the next hit land.

## How to pick the right sound (match the sound to what the picture DOES)

Ask what the object does, then pick by that, not by "it's a transition":
- **Grows / opens** (dot -> bar, pill -> card, window bloom) -> `transform` (rising tone). **Shrinks / closes** (iris to a
  dot, bar -> dot, ring -> logo dot) -> `collapse` (falling tone). Never use a power-down for a shape shrinking.
- **Flies or slides** -> whoosh sized to the move: `whoosh_mini` (short UI moves), `whoosh_deep` (scale cut, zoom-through,
  giant word), `whoosh_bright` (full-frame colour flood or wipe; airy, rising).
- **Lands with weight** -> `impact` (colour slam, hero word), `impact_low` (chapter landing), `climax_hit` once (final logo).
- **Is pressed / switched** -> `ui_click` (cursor click), `toggle` (switch knob, checkbox). **Appears with a pop** -> `ui_pop`.
- **Types** -> `type_run`: one real keyboard take per burst, trimmed to the typing length (pick the take whose keys/s is
  nearest the on-screen rate). Single `type_key` only for slow typing or one key.
- **Words reveal** -> `text_tick`. **Data / AI builds** -> `granular` (scan texture under the build). **Counts up** -> `count_bed`.
- **Shines / resolves** -> `shimmer` (logo from blur), `sparkle` (magic moment, tail). **Succeeds** -> `approve`.
- **Literal power states only** -> `power_down` / `power_up`.

## Event -> sound map

`lead` = how much earlier than the visual event the sound's peak lands. `sfx_mix.mjs` places the file so its peak_s sits
on `t`; set the cue's `t = event_time - lead`. Events marked "attack" or "first key/count" align the START of the sound (its attack / first key), not its loudest point.

| event | gain dB | lead | when |
|---|---|---|---|
| ui_click | -10 | 0 ms (attack) | cursor click, send button press; on the frame |
| toggle | -10 | 0 ms (attack) | switch/toggle flips, checkbox ticks; peak on the frame the knob lands |
| ui_pop | -10 | 30 ms (attack) | pill/card/chip/icon/bubble appears with a scale pop; stagger pops 55 ms apart (r08) |
| pop_big | -8 | 30 ms (attack) | one playful spring (pill split, bubbly pop) |
| text_tick | -16 | 0 ms (attack) | word-by-word text reveal (blur-in, rise): one tick per word or every other word |
| type_run | -11 | 0 ms (first key/count) | a typing burst in a prompt bar: ONE real keyboard take per burst, first key on the first letter, trimmed (cue "trim") to the typing length; type_run_01 = 12.7 keys/s (fast), type_run_02 = 9.3 keys/s (slow) |
| type_key | -15 | 0 ms (attack) | single keystrokes when typing is slow (< 6 chars/s) or for Enter-like accents; real keys, rotate files |
| whoosh_mini | -12 | 130 ms | short moves: card slides, whips, camera nudges, small pull-backs |
| whoosh_deep | -10 | 130 ms | scale cuts between chapters, big zoom-throughs, giant-word entrances (pre-lap) |
| whoosh_bright | -10 | 130 ms | colour floods, full-frame wipes, object wipes, phone whip-ins (rising, airy; peak at frame fill) |
| sparkle | -12 | 0 ms | magic/AI moments and logo settle tails; let the tail ring after the event |
| granular | -12 | 0 ms | AI/data building: pixel or dot-grid resolve, scan, generated card assembling (texture under the build) |
| glitch | -12 | 0 ms | glitch/flicker burst, text scramble |
| impact | -8 | 45 ms (attack) | colour slam, hero word landing, card snapping into place |
| impact_low | -9 | 45 ms (attack) | chapter landing, giant word settling, weight under a reveal (sub drop) |
| climax_hit | -3 | 45 ms (attack) | the ONE loudest event per video (final logo lock-up); built-in rise then bang; ~150 ms silence after |
| riser | -12 | 60 ms | build into a reveal; peak just before the bloom |
| shimmer | -12 | 0 ms | logo resolves from blur, glow/gleam on a logo or success state |
| transform | -12 | 0 ms | something GROWS or opens: dot -> bar, pill -> card, card blooms into a window (rising tone) |
| collapse | -12 | 0 ms | something SHRINKS or closes: iris to a dot, bar -> dot, ring -> logo dot, card -> pill (falling tone) |
| power_down | -14 | 0 ms | only a literal off/mute/sleep state (screen turns off, mic muted) - not for shapes shrinking |
| power_up | -10 | 0 ms | only a literal on/boot/charge moment, or a bloom flash opening a filter (r08) |
| list_tick | -12 | 0 ms (attack) | list rows, checklist items, slot swaps, funnel nodes (rising ticks) |
| count_bed | -15 | 0 ms (first key/count) | under a number counting UP: one count-up take trimmed to the count length, not one tick per digit |
| approve | -10 | 0 ms (attack) | success: check mark, task done, item dropped into the right place |
| background drift, blobs | | | none: the background is silent |

## Layering

- Max 2 layers per event: a body (whoosh/pop) + a detail (tick/sparkle). Example: accent flood = impact + whoosh_mini
  pre-lap; logo = impact on bloom start + sparkle tail.
- Never stack two whooshes within 250 ms; drop the weaker one.
- Repeats: vary pitch 0.94-1.06 (sfx_mix `pitch`) and alternate the 2-3 files of an id so ticks don't machine-gun.
- Pan: keep centred; small pans (+-0.2) only for objects moving across the frame.
- Typing: one `type_run` take per burst with `trim` = typing length (+80 ms fade); never machine-gun one key file.

## Levels and master

- Gains above are relative (medians from the case SFX maps: pop -10, click -10, typing -11/-15, texter -16, whoosh -10 to -12,
  count bed -15, climax -3). The climax stays at least 5 dB above everything else.
- Master: `lib/sfx_mix.mjs` mixes all cues and runs loudnorm to **-16 LUFS integrated, -1.5 dB true peak**.
- Levels assume every file peaks near -6 dB RMS; normalise pack files first if they are not.
- If a voiceover exists: SFX peaks sit ~6-10 dB under VO peaks (choice); duck nothing, just leave VO-free gaps for hits.

## Cue sheet (cues.json for lib/sfx_mix.mjs)

`{ "duration": 18, "lufs": -16, "cues": [ { "t": 2.17, "file": "<pack sound>", "gain_db": -10, "peak_s": 0.216 } ] }`
`t` is where the sound's sync point (peak, or attack / first key for those events) lands, already minus the lead:
a cut at 2.30 s gets its whoosh at 2.17 s. `peak_s` = where that sync point sits inside the file (measure it).

## More notes in this style (read with get_style, same id, file="<path>"; one note per call)
Read when a scene needs it (the INDEX.md notes above say which technique or case fits what):
- cases/r04.md (20 KB)
- cases/r06.md (19 KB)
- cases/r08.md (17 KB)
- cases/r16.md (25 KB)
- techniques/accent-flood.md (3 KB)
- techniques/accent-word-marks.md (2 KB)
- techniques/agent-status-card.md (1 KB)
- techniques/camera-ride.md (4 KB)
- techniques/card-stack-fan.md (3 KB)
- techniques/checklist-agent.md (2 KB)
- techniques/colour-develop.md (2 KB)
- techniques/conveyor-frame-swap.md (1 KB)
- techniques/counter-data.md (3 KB)
- techniques/device-card-entrance.md (3 KB)
- techniques/giant-word-pan.md (3 KB)
- techniques/glitch-flicker.md (2 KB)
- techniques/hero-word-rise.md (3 KB)
- techniques/hud-data-storm.md (1 KB)
- techniques/iris-mask.md (3 KB)
- techniques/light-streak-reveal.md (1 KB)
- techniques/living-background.md (2 KB)
- techniques/logo-resolve.md (4 KB)
- techniques/match-morph-chain.md (4 KB)
- techniques/mixed-font-word-build.md (1 KB)
- techniques/object-journey.md (2 KB)
- techniques/orb-ring-bloom.md (2 KB)
- techniques/pill-toggle.md (4 KB)
- techniques/pixel-dot-resolve.md (4 KB)
- techniques/presenter-cutout-kinetic.md (1 KB)
- techniques/prompt-macro-type.md (3 KB)
- techniques/pull-back-to-device.md (4 KB)
- techniques/screen-pov-wrapper.md (2 KB)
- techniques/type-on.md (3 KB)
- techniques/word-blur-in.md (3 KB)

## Taste library (239 frames; see them with get_style, same id, taste=[ids], max 6 per call)
If the user named taste frame ids, fetch exactly those and lock them in TASTE.md §2. Otherwise show 3-5 fitting frames and let the user pick, or send them to https://motionsmith.miftahul.com/styles/saas-launch to pick visually.
```csv
id,category,reel,t,look
s001,type,r01,1.38,"'Ready to / find your crew?'; word-blur-in; navy line1, blurple line2"
s002,logo-end,r01,3.15,logo -> 'Discord' wordmark; logo-to-wordmark blur resolve; full blurple
s003,3d-camera,r01,5.2,"blurple hero with 3D-ish illustration (islands, characters), 'Find your community'; word-type-on over illustration; blurple + white type, colourful illustration"
s004,ui,r01,6.05,"dark panel menu: Home, Gaming, Music...; pill-slide-in; #201c1d panel, blurple pill, white text"
s005,3d-camera,r01,8.92,"3D cylinder of server cards (Valorant, Apex, Midjourney, Minecraft, Wan's Creator Lab) over blurple; carousel-spin; blurple bg, dark cards, saturated art"
s006,transition,r01,10.81,"'HAX' white on charcoal; iris-close + blur resolve; charcoal, white type"
s007,ui,r02,0.78,"tiny phone emerges from black and rises/flips to fill frame; upload UI with pink Upload button; pink/black diagonal satin background; phone-rise-flip; satin #e6276c / #0c0107, white phone UI"
s008,ui,r02,3.58,"second phone screen (views/likes/comments, Share/Done), near-greyscale with vignette; phone-push; grey/white, pink Done button"
s009,other,r02,6.75,"'Selected' + 'creatives' boxes; dot on a curved line runs right; small arrow particle blinks; connect-flash; pink + black blobs, white boxes"
s010,ui,r02,10.5,"cards settle into a vertical collage at top centre, then fade/blur out; card-collage-settle; lime/blue/white cards on pink"
s011,logo-end,r02,14.49,"'aova.studio/' centred, small, on drifting blob bg; label-type-in; #e6276c bg, dark box, white/pink text"
s012,logo-end,r02,16.81,"'hello@aova.studio' in dark box, hold, black at the end; slot-roll; pink domain text in dark box"
s013,type,r03,5.04,"'{ we can turn }' grows word by word inside curly braces; four small black squares jump to new corner positions on each word; then '{ ideas [thumbs] real }' in pink with arrows sliding outward, tiny thumbnails cycling inside the gap; bracket-sentence; #151215 text, #c96e81 pink words, black corner s"
s014,logo-end,r03,10.25,"halftone sky with ghost 'DoableStudio' wordmark and a small prompt bar; zoom into the bar: huge 'create an motion launch |' typing; caret-follow-type; #83b8cf sky, white halftone, black type"
s015,logo-end,r03,22.67,"single card replaced every 2-4 frames (logos, websites, renders); replaced cards leave a thin edge stack on the left; then many website thumbnails cascade into an overlapping pile; card-flipbook-stack; mixed thumbnails on #e5e2e6"
s016,other,r03,26.67,red/yellow/magenta gradient rises from bottom; 'quality launch video for clients.' tiny with corner squares; bracket-sentence; #f94041 / #f6cc3d / magenta on grey
s017,ui,r03,37.83,"dark product UI cards (sparkle light trail, 'Hypertune' dashboard) on gradient; ui-card-push; dark UI, green glow"
s018,logo-end,r03,41.98,"gradient-map blobs again; small white 'DoableStudio' wordmark centred; bookend-wordmark; lavender/coral blobs, white text"
s019,data,r04,1.04,"dark dashboard panel tilted back in 3D; bars grow in stagger, Thursday bar fills cyan with amber cap; stacked mini-chart scrolls up; 3d-tilt-dashboard + bar-grow-stagger + highlight-bar-fill; bars #464449 on #19161b, highlight #4fcde3->#85f3fe, cap #fdaa11, mini-bars #2099fc"
s020,3d-camera,r04,2.71,"Sleep pill (to 67) slides left, Focus pill enters right counting 35->42; carousel-pan; same"
s021,other,r04,4.8,"stubs grow from each pill and join into one bracket with centre stem; 'Score' + ghosted 64 sharpens while counting to 69 with small up-triangle; connector-bracket-merge + score-count-sharpen; white strokes, score #faf9fa, 'Score' grey"
s022,ui,r04,7.34,"hold on locked icon; 'Blocked apps', 'Unblock', 'Rules >' fade in from 7.3; text-fade-stagger; white title, grey 'Unblock'"
s023,transition,r04,8.15,"zoom-out to full layout; outlined locked icon, dark glass rules card rises (calendar->shield, '7h left', 'Work Time', 'Block'); zoom-out-reveal + ui-card-rise; glass card #242226 with lighter top edge"
s024,logo-end,r04,10.92,'Opal' wordmark at centre; logo-blur-in; white on #080508 with lavender top glow
s025,data,r05,2.3,"phone-filmed laptop in a dark room, After Effects open, preview plays the animation; white caption label at top ('Day .. learning motion graphic'); screen-pov-hook; near-black room, bright laptop screen"
s026,type,r05,4.73,"full-band clouds; Spain flag emoji above serif 'to spain'; blur-type; sky blue, white clouds, blue-white serif"
s027,ui,r05,6.04,"the cloud frame shrinks into a rounded boarding-pass card ('18 September', '2:00 PM', plane on dashed path) on white; then shrinks again to a small square icon; frame-to-ticket; #2a8be6-ish card on #f9f8fc"
s028,ui,r05,7.64,"small card blooms into a fanned stack of 3 photo cards (stadium, coast, cathedral) with tiny sticker icons; 'Go' then 'Anywhere' above; card-bloom-fan; #ced9df sky, black/blue headline"
s029,3d-camera,r05,9.63,colour-negative mountain lake that settles to real colour; many rounded photo cards fly in from depth and hang around serif 'Travel anywhere'; invert-flash-settle; inverted pastel -> natural greens/teal
s030,logo-end,r05,12.07,'g.motion.fx' serif wordmark on white; blur-type; #151719 on #f9f8fc
s031,transition,r06,1.18,"close on keyboard/dock pulling back to full laptop; static caption 'What if your product could sell in 30 seconds'; handheld-reveal; dark keys, cyan wall #11a6cd"
s032,transition,r06,5.33,"sparkle dots multiply into full-screen LED dot grid, resolve to coral mountain wallpaper; led-dot-dissolve; blue dots #0341fa/#086ce9 -> coral"
s033,ui,r06,7.17,"click Gmail -> email window blooms in from lower right, blurred and tilted, settles; app-window-bloom; white window on navy, blue corner blob"
s034,3d-camera,r06,11.63,"pill drops/shrinks, dark code window swings up in 3D from behind, two more windows fan out behind; window-fan-3d; dark window with lime highlights over pink sky"
s035,type,r06,13.34,"demo shrinks into laptop mockup on glowing planet rim; headline above; zoom-out-to-device; navy, arc #0155f2, white text"
s036,logo-end,r06,17.2,"logo hold over blue aurora wave; hold; #11152d, #008dd1"
s037,transition,r07,22.92,check dot opens into a full-frame radial purple gradient with thin rings; 'one tap' centred with small echo copies drifting around; check-iris; #4d1fd6 -> #b47dee radial
s038,transition,r07,12.18,"outlined 'yours' box morphs into a purple message bubble; 'Did you get the tickets for tonight?' types in; time stamp; bubble slides up out; word-to-bubble; #802cec bubble, white text, soft glow"
s039,other,r07,28.97,"reply bubble 'Yep! Row B!' with avatar; bubble blurs as an emoji tray pops above; fire emoji picked, flies down with glow onto the bubble; emoji-tray-pop; dark bubble, colour emoji, orange glow"
s040,logo-end,r07,38.68,'say it with a tap.' small white centre on black; caret-type; white on black
s041,ui,r08,0.57,"iPhone dock (Granola lime icon, Clock, Safari, Messages) over hills wallpaper; dock-push; warm dark stage, lime icon brightest saturated element"
s042,other,r08,5.92,"recorder pill hold, live waveform; live-waveform; lime only"
s043,other,r08,3.9,"'Enhancing notes' pill with lime spinner scans over notes; structured notes (Launch direction / Design system / Next steps) replace rough lines; enhance-scan; lime spinner only accent, white bloom on rewritten text"
s044,transition,r08,4.95,"action card: lime chips List actions / Write follow-up email / Draft project plan, 'Ask anything' field, lime send button; scroll-whip + ui-card; lime chip cluster"
s045,other,r08,6.75,call controls hold; hold; -
s046,data,r09,18.78,"left list Ads / Socials / Emails / SEO; right: UI card (ad, Instagram profile, email inbox, Google results) with holographic glow border; list-highlight-swap; grey #d7d3dc inactive, black active, glow border on card"
s047,ui,r09,24.89,frame becomes a monitor on a desk: 'All Day' -> lights dim -> 'All Night'; screen-pullback + day-night; photo desk grey; darkens linearly
s048,map-archive,r09,28.83,"product photos pop in, build into a collage grid; photo-grid-build; product reds"
s049,3d-camera,r09,33.85,many generated creatives scattered in 3D space around a person shot; image-burst-flythrough; white stage + creative colours
s050,data,r09,36.71,"phone lying on a grey table (photo/3D), static; hold; cool grey"
s051,data,r10,5.04,"'Building your app' + 4-row checklist (Planning pages, Designing the UI, Database & bookings, Login & payments) with orange icons and 'Working...' shimmer; checklist-stagger + slow push; black/grey text, orange icons"
s052,ui,r10,9.08,"built hiking-booking app: mountain hero, 'Plan your sunrise hike' panel, map pins, weather chips, booking card; ui-panels-stagger; lime-green chips + orange pins on photo"
s053,3d-camera,r10,11.37,"two 3D ribbons of rounded photo cards flowing diagonally across a pastel peach/blue haze; 'Build anything' small centred; card-ribbon-flow; pastel gradient bg, saturated landscape photos"
s054,transition,r10,13.95,huge soft red-orange orb rises from bottom; 'Every builder needs a base.' small white inside corner brackets; orb-rise + bracket-word-reveal; #eb4124 orb with blurred edge on #f1efed
s055,logo-end,r10,17.44,black 'Start building' pill button + small url under logo; cta-blur-in; black pill white text
s056,ui,r11,4.58,"card drops into the field: field flashes mint green, poster shrinks to a green-tinted thumbnail, then 5 green stars + title appear; drop-into-field; mint field flash ~#bfeccb (approx), green thumbnail tint fades out over ~250 ms"
s057,logo-end,r11,9.58,3-dot logo shrinks; tiny 'concept by ...' credit fades under it; logo-pull-back; dots on #232329
s058,ui,r11,6.85,send button squashes into an egg-shaped blob and leaves; 3 friend avatars pop in from above and spread; squash-to-avatars; avatar circles with black/white rims on sage
s059,3d-camera,r12,0.38,black-navy canvas; blue square pixels assemble from 2-3 clusters into a blurred glowing ring; 'Use' below; pixel-orbit-ring; pixels #395eb3-#4a7be0 plus teal-grey; ring = blurred blue stroke
s061,ui,r12,4.92,punch-in on bottom-right of prompt card: 'Fast v' + send arrow; rainbow-gradient pointer glides to the send arrow; punch-in-cursor-glide; gradient cursor = the only multicolour element until logo
s063,ui,r12,5.84,"hand-click on send; card drifts and scales down/out, heading creeps back in from top; press-shrink; dark"
s064,logo-end,r12,8.45,"cards squash horizontally to a tiny square, become the 4-colour Gemini sparkle; hold on off-white; squash-to-logo; logo blue/red/yellow/green gradient star on #f0f0f0"
s065,ui,r13,8.92,"dark glass prompt panel 'CLIFFSY, WHAT ARE WE CREATING TODAY?'; cursor drags a product image chip into the field; 'Make a dynamic short ad for my product' types; glass-panel-assemble + drag-chip; dark glass, lime glow from below"
s066,transition,r13,11.12,"3D-tilted video editor with spinning soda can product shot (output); editor-reveal; dark UI, product colour"
s067,data,r13,13.75,"extreme close-up glass prompt bar: 'Create a Character for a Product Review' + green 'Generate' button with sparkles; macro-prompt-track; white light type on grey glass, bright green #3cc31a-ish button (approx)"
s068,ui,r13,19.17,'Generating' on blurred frosted glass card; generating-blur; lime text on dark glass
s069,data,r13,22.81,"frosted lime-glass card; 'Visual Styles' pill types, list Retro / Cyberpunk / Brutalist / Anime / Hyper realism appears with lime bar; glass-card-list; lime glass on white"
s070,logo-end,r13,24.42,"'Generate content for' + glowing YouTube/TikTok icons, line slides left; word-bounce-rise + logo-glow; black on white, red glow"
s071,type,r14,3.46,"'from motion design people actually remember?' beside 3x3 lime glass folder cluster; word-by-word blur-in; lime smear left, white bg"
s072,ui,r14,6.14,"grey blurred stage; 'Motion Designer' checklist panel; photo card whose colour grade cycles (green, blue, cyan); ui-checklist + photo-grade-cycle; grey #6b696a-#b2b1b3 blur, lime folders"
s073,data,r14,8.69,"checklist back on white + lime smear; items Depth, Bounce, Typography, Smooth Animations add; list-build; white + lime"
s074,ui,r14,11.68,"'EVERY ... Product' with collage of chair posters, red chair on lime card; card-collage-throw; b/w posters + one red/lime card"
s075,other,r14,23.33,"result: lime squiggle animating on white comp, full frame; result-punch-in; lime on white"
s076,ui,r14,29.14,AE screen recording scaled inside a lime border; bright green frame flashes ~26.5-30 s; framed-screen-rec; dark UI inside lime frame
s077,logo-end,r15,1.35,"'> Running a business is often <' then '> chaotic and unpredictable. <' centred, code-chevron brackets; scattered glyphs (#, ?, brackets) appear on 'chaotic'; orange horizon glow at bottom; word-type-on + glyph-scatter; cream #fbf8f2, orange glow, black text, orange accent word"
s078,type,r15,6.67,giant 'Automate' (~70% frame height) slides right-to-left across the frame; giant-word-pan; white-to-peach gradient type on #1d0f14
s079,other,r15,12.08,"'Automate [orange pill]' with faint arrows; pill label changes (project management, customer management, Email and communication, Social media and marketing, AI-assisted workflows); previous labels stack above in grey; slot-list-swap; cream, orange pill, grey stack #a6979b, orange dot glow"
s080,type,r15,16.24,giant '9000+' pans across; giant-word-pan; white-peach gradient digits on orange
s081,ui,r15,18.32,"diagram: '9000+ Supported apps' --- Zapier pill --- dashed boxes Slack, Asana, GitHub, Stripe; dashed-diagram; orange bg, white dashed strokes"
s082,map-archive,r15,20.28,"photo of sunny hills; frosted prompt box 'Make an automation for my business. Make it for my stripe email...' typing; prompt-box-type; warm photo, glass box with orange outline"
s083,transition,r16,2.56,"3D phone (cyan screen) swings in; 'open instamart' huge text whips in from left with motion blur; 'fresh fruit' whip; phone-swing-3d, whip-text; #004efe, #00c4fe, white text"
s084,data,r16,4.42,"step counter '13,101 -> 13,138 Steps', soft halo ring, two small blue data chips pop under; number-ticker; blue numerals on pale"
s085,transition,r16,9.15,white: thin pink circle outlines expand; 'pick your seat •' small text in circle; ring-ripple-reveal; #e62020 thin lines on white
s086,data,r16,5.67,"ring loader: arc draws round '7'->'753' (score), stats row '4h 18m / 54%'; ring-loader, number-ticker; #0b57fa ring, grey labels"
s087,transition,r16,11.58,map closes into a circle -> dot; rider marker escapes the mask upward; iris-to-dot; map inside white disc on #0b57fa
s088,transition,r16,12.8,"dot -> blurred map grid; scooter pin travels to red destination pin; iris-to-dot; #f0eef0 map, red pins"
s089,type,r17,4.67,"promo plays: 'You just got [green pill]' then 'Organic Content' with thumbnails, 'But...'; word-blur-in + pill-word; white type on #0b060d, green pill"
s090,data,r17,15.8,"light-grey dashboard: 'It lets you [track conversions]', Overview stat bar $30,797, chart; 'from your organic content'; 'Everything is in [dot] Pulse'; ui-pullback + split text/ui; #f7f6f5-#b8b2af UI, black type, green pills"
s091,ui,r17,27.48,"'And that's it!', 'You're ready to go.', 'Stop making content for [views]', 'Double down on the content', '$29,897' cards, 'that actually [made you money]' with green-highlighted row; kinetic-line + ui-callout; light UI, dark card #1d1c21, green"
s092,ui,r17,36.9,green gradient floods UI corner; 'See every single step they took before deciding to reach out'; leads table; green-flood; green bottom-right gradient on light UI
s093,data,r17,13.25,"light-grey dashboard: 'It lets you [track conversions]', Overview stat bar $30,797, chart; 'from your organic content'; 'Everything is in [dot] Pulse'; ui-pullback + split text/ui; #f7f6f5-#b8b2af UI, black type, green pills"
s094,logo-end,r17,51.74,"green orb blur-in, ring spin, dot shoots left with light streak and 'Pulse' + 'intelligent tracking for content funnels.'; 'Start your [Free trial] today.'; fades out; orb-streak-logo + cta-pill; green on black"
s095,data,r18,2.4,"dense HUD collage: dozens of tiny mono panels, tables, timers, crosshair cursors drifting on black; hud-data-storm; white/grey on #050505"
s096,data,r18,6.46,"same HUD, red alert squares light up and pulse behind numbers, cursor clicks; hud-data-storm + alert-accent; red #d0101a as the only colour"
s097,other,r18,15.9,agent log panel fills with lines; side panel splits off with a findings list; log-stream + split-panel; grey UI
s098,data,r18,25.44,"report paragraph with highlighted file paths, cursor scrolls; type-on + highlight; white text, blue path links"
s099,3d-camera,r18,35.98,"full dark IDE-like product screen, findings list and code; camera-ride over UI; grey UI, faint red/green"
s100,type,r19,1.42,"feed post with a giant bold headline sticker and a hand-drawn red scribble ""save"" arrow; post-zoom + scribble; white UI, blue photo"
s101,type,r19,3.56,"posts blur past, then dark gradient stage 'And just like that...' / 'You lose'; word-blur-in on dark gradient; near-black to magenta gradient"
s102,ui,r19,16.92,"post card with a big button word, then a tutorial post on a white feed; device-card-entrance; white"
s104,transition,r19,10.92,"cursor presses bookmark, a reminder sheet morphs out of the icon, toggle switches on, apply button; morph-from-icon + pill-toggle; white sheet, blue button, green toggle"
s105,ui,r20,6.8,"big prompt box, question typed, cursor clicks send; prompt-macro-type; white box, black send button"
s106,ui,r20,9.8,"question bubble, then answer cards fan out on a canvas and the centre card is picked; card-stack-fan; off-white"
s107,ui,r20,13.25,answer page in a small window; big type 'base fee plus usage' writes beside it with a mixed-font word; mixed-font-word-build; black type on off-white
s108,ui,r20,15.0,quote card from a newsletter slides up over grey; device-card-entrance; white card on grey
s109,logo-end,r20,18.0,browser bar + 'pricing page ships friday.' written with mixed fonts; mixed-font-word-build; black on white
s110,logo-end,r20,19.62,'launching this quarter? DM me LAUNCH' with blue highlight box and a cartoon avatar; accent-word-marks; black + blue #2b4bff
s111,type,r21,0.6,"presenter seated on white, 'Congrats! You built a product' with yellow sticker labels; presenter-cutout-kinetic; white + neon yellow #e6ff3a"
s112,type,r21,1.6,"money figure '$1,000,000' types on next to presenter, then a red stage 'Why' / 'hours' / 'work'; presenter-cutout-kinetic; red #c0102a stage / white"
s113,other,r21,2.9,"black stage with a single dot that explodes into a radial line burst (""what matters""); radial-line-burst; black + red"
s114,ui,r21,4.4,"presenter tiny on white with icon row 'AI agents' and emoji-like app icons; icon-row-pop; white, colourful icons"
s115,logo-end,r21,6.14,"'Handle the rest' big on red stage with corner brackets, presenter alternates; accent-word-marks; red + white"
s116,transition,r22,13.5,"'Meet [mascot cards] Goose' with 3D mascot tiles, then 'Goose is an AI coworker'; card-stack-fan + mascot; iridescent gradient -> light grey"
s117,ui,r22,16.0,retro CRT computer on a grassy hill showing UI; object-in-landscape; sky + green
s119,ui,r22,29.4,"send button, email draft card next to filmed man on a bench; device-card-entrance; navy"
s120,logo-end,r22,33.16,'Book a call today' and URL on a purple light leak sweeping across black; accent-flood (light sweep); purple #7b2bff glow on black
s121,3d-camera,r23,16.3,"code editor panels and a dashboard menu, cursor clicks Export; camera-ride over UI; dark editor"
s122,ui,r23,24.0,"dark prompt UI, then big blue Generate button pressed; prompt-macro-type; dark + blue #3b5bff"
s124,ui,r23,61.7,"prompt card, send, agent planning list; prompt-macro-type + checklist-agent; dark"
s125,ui,r23,74.8,"product grid, brand cards in big round brackets, grid of 30 thumbnails; bracket-frame + grid; white/black"
s127,ui,r24,1.2,"presenter seated on navy; a phone-shaped glass card behind him reads 'You are Growing', round icon buttons float; presenter-cutout-kinetic + glass card; navy #0b2a6b, glass blue"
s128,transition,r24,2.84,app-icon tile with an arrow that turns red and points down: 'Your profits aren't'; icon-morph (arrow turns); black + red #e01020 light streak
s129,3d-camera,r24,4.96,3D moss sphere in a ring on green; 'More customers mean more tasks'; task chips burst out around it; orb-ring-bloom + chip burst; green #8fb83a + yellow
s130,type,r24,7.32,"presenter blurs in, 'more operational costs' heavy word with a small thought bubble; presenter-cutout-kinetic; navy + white"
s131,map-archive,r25,9.2,conveyor belt of document folders rolls left; a glass frame holds still and swaps labels 'Thousands of guidelines / Endless documents / Spreadsheets / Manual calculations'; conveyor-frame-swap; grey folders on black
s132,type,r25,16.1,"small mono kicker 'sometimes days of work', 'What if AI didn't just read income' with a green arrow, 'but actually understood it?'; type-on + arrow draw; white + green arrow"
s133,map-archive,r25,24.6,"list of income types with small photo chips beside each, rows stagger in; list-stagger with photo chips; white on black"
s134,other,r25,47.92,line-art house with an AI chip builds stroke by stroke; 'AI-native Mortgage Platform'; line-icon-draw; white lines on black
s135,ui,r25,57.5,'Not AI bolted onto decades-old software' then a big green prohibition sign slams over old UI windows; stamp-slam; grey UI + green sign
s136,3d-camera,r25,62.5,3D chip layers stack up with a green glow: 'AI at the core. Intelligence at every step.'; layer-stack-3d; dark + green
s137,transition,r26,2.4,"silky fabric-like light background, a blue stroke swipes, a question builds word by word with the keyword in blue; word-blur-in; pale blue-white + blue #1a3cff"
s138,transition,r26,5.5,four black dots morph into app icons on a dock over a mountain landscape; dots-to-icons morph; landscape + icons
s139,data,r26,9.2,app button pulses inside concentric blue rings with 'Listening' and a bar meter; orb-ring-bloom (pulse); blue rings on black
s140,ui,r26,11.6,result card with album-like art pops in; device-card-entrance; white card on black
s141,transition,r26,4.42,four black dots morph into app icons on a dock over a mountain landscape; dots-to-icons morph; landscape + icons
s142,3d-camera,r27,3.1,"dark carousel of activity buttons (Walk/Run/Ride); cursor taps Run, orange ring ripple; carousel-select + ripple; dark grey + orange"
s143,data,r27,6.6,"map view, location dot, timer counts 05:31, route line draws; counter-data + route-draw; navy map + blue route"
s144,map-archive,r27,9.2,"route line turns red over a segment, achievement badges pop on the map; route-draw + badge-pop; blue -> red"
s145,logo-end,r27,10.83,"orange ball drops and becomes the logo tile, wordmark slides out; logo-resolve (object becomes logo); white + orange"
s146,3d-camera,r27,15.0,"phone with map screen, 'you can share it', an orange light ring orbits around the phone; orbit-light-ring; navy + orange ring"
s147,logo-end,r27,19.18,logo icon on pale orange with small credit; logo-resolve; orange on pale peach
s148,ui,r28,7.9,"filmed man in a blue jacket climbs past a waterfall, phone shows a chat bubble overlay; live-action + ui-overlay; green, teal water, blue jacket"
s149,logo-end,r28,26.5,"dark editor UI: a logo badge builds with glowing rings, mascot badge with speech bubble, timeline; editor-window ui; dark UI + jungle"
s150,ui,r28,39.8,"man crosses a rope bridge over rapids, line chat overlay; live-action + ui-overlay; green/white water"
s151,ui,r28,46.78,"cartoon trail map on green; pins, photo cards and route animate in; map-build; bright green map"
s152,ui,r28,52.8,"man falls into a temple, opens laptop, prompt overlay; live-action + ui-overlay; stone grey"
s153,ui,r28,67.8,"man reads a reply on phone, mascot reappears; live-action + mascot; jungle"
s154,type,r01,0.75,"white comp, 'Ready to' line 1; word-rise + highlight-jump; white bg, navy type, blurple box"
s155,ui,r01,6.92,menu scrolls Home->Gaming->Music->Education; slot-scroll; dark + blurple
s156,data,r02,2.08,"upload screen close, progress bar filling, slight tilt; ui-hold-drift; white UI, pink accent button"
s157,logo-end,r02,4.67,"frosted glass tile grid refracting pink liquid; black logo mark on a glass card with sound-wave arcs; tiny squares float; glass-grid-shatter; #e6276c, white frosted glass, black mark"
s158,logo-end,r02,11.67,"blueprint construction: black hairlines, dimension dots, arc of the logo curve, counting numbers, halftone dots on pink; blueprint-construct; pink/pale pink, black hairlines"
s159,logo-end,r02,12.67,Instagram-profile phone mock close; then two tilted phones with the logo between; phone-mock-tumble; white/pink phones on black blobs
s160,data,r03,1.42,"full-frame gradient-map blobs (lavender/coral/peach) drifting; 'If you can imagine it.' small, centred; text-colour-sweep; #a387e7 / #e9968a / #f9b492, white text"
s161,transition,r03,6.83,gradient-mapped (purple/peach) render of a designer room with monitor; grade wipes away to real colour photo; grade-reveal; gradient map -> natural daylight
s162,ui,r03,9.08,"closer room shot, monitor shows clouds; push-to-screen; natural"
s163,ui,r03,38.42,"website cards each grow bigger than the last (portrait, forest site, mountain), cuts every 120-360 ms; cards-grow-cut; mixed"
s164,ui,r03,39.08,"website cards each grow bigger than the last (portrait, forest site, mountain), cuts every 120-360 ms; cards-grow-cut; mixed"
s165,ui,r06,10.17,"hub again, cursor to Upwork, click ~10.5; hub-return; coral"
s166,transition,r06,14.5,"giant 'Meet' (~80% video width) whips in with horizontal motion blur over blue gradient sweep, slow drift; word-whip-in; white on #0138f7 -> #0f1732"
s167,transition,r07,24.58,check dot opens into a full-frame radial purple gradient with thin rings; 'one tap' centred with small echo copies drifting around; check-iris; #4d1fd6 -> #b47dee radial
s168,transition,r07,32.75,"zoom out to whole dark chat thread; camera descends to a dark moon horizon; the input bar morphs into the purple orb icon; chat-pullback; dark UI, grey moon, purple orb"
s169,data,r08,1.42,Mac menu bar; lime icon becomes dark notification pill 'Team stand up 10:00-10:30 / Join & take notes'; icon-to-pill; dark pill #272526 on bright sky
s170,ui,r08,8.17,"vertical widget capsule: spiral icon top, lime waveform bottom; window-to-widget; green halo"
s171,3d-camera,r09,4.5,"'A business' over gradient field; phone-in-hand UI with floating 3D app icons (Slack, Gmail, Instagram, Facebook, $); pixel-assemble; full-bleed gradient, white headline"
s172,transition,r09,7.92,"'Now' hero word, holographic fill; letter-rise-grow; gradient fill"
s173,transition,r09,10.33,"glossy holographic sphere (globe) with tiny city/flag chips orbiting; letter-to-globe; sphere gradient, white highlight"
s174,logo-end,r09,11.17,'Meet' (gradient-filled) -> 'holo' logo black on white; word-to-logo; black on white
s175,3d-camera,r09,14.75,3D white robot mascot with jetpack flies in carrying 'domain.com' chip; mascot-fly-in; white robot over gradient smoke
s176,data,r09,17.42,"left list Ads / Socials / Emails / SEO; right: UI card (ad, Instagram profile, email inbox, Google results) with holographic glow border; list-highlight-swap; grey #d7d3dc inactive, black active, glow border on card"
s177,map-archive,r09,22.92,'Autopilot' + green toggle framed by a ring of ad creatives; collage-frame-build; red/yellow/green creatives around white centre
s178,ui,r09,25.5,frame becomes a monitor on a desk: 'All Day' -> lights dim -> 'All Night'; screen-pullback + day-night; photo desk grey; darkens linearly
s179,data,r09,40.42,"counter '45 691' -> '45 708$' over rising gradient bar chart; counter-roll + bars-rise; black digits, bars gradient"
s180,map-archive,r10,0.58,"sunset flower-field photo graded orange/violet, 'Got an idea?' small white centred; photo-open + blur-in-caption; warm photo, white text ~3% frame height"
s181,ui,r10,2.75,"close-up of prompt box right side: Build menu, mic, orange send button, cursor; punch-in + cursor-hover-click; orange #eb4124 button only accent"
s182,3d-camera,r10,11.58,"two 3D ribbons of rounded photo cards flowing diagonally across a pastel peach/blue haze; 'Build anything' small centred; card-ribbon-flow; pastel gradient bg, saturated landscape photos"
s183,type,r13,0.92,"white stage with drifting lime liquid blobs; 'What if you could create'; words-blur-in + words-collapse; black/grey on #efeff0, lime blobs"
s184,type,r13,4.08,"'Filming Anything' normal size, lime 'Anything'; hold; black + lime"
s185,logo-end,r13,5.25,black dot grows into a thick squiggle stroke (logo glyph); lime circle iris with LED dot-matrix halo; squiggle-draw + led-iris; black stroke on lime; outer ring of lime LED dots on black
s186,logo-end,r13,6.33,lime logo badge on dark with faint green matrix grid; 'Higgsfield' wordmark slides out from badge; logo-pullback + wordmark-wipe; #a6e50f on #080f0c
s187,type,r13,20.25,white blobs; 'You can also transform'; words-blur-in + words-collapse; black/grey on white
s188,ui,r14,10.5,"'EVERY ... Product' with collage of chair posters, red chair on lime card; card-collage-throw; b/w posters + one red/lime card"
s189,transition,r14,16.75,"full lime frame, dark toggle grows, 'Different' appears as knob slides right; toggle-reveal; lime #c5f623 bg, dark #272528 toggle"
s190,logo-end,r14,17.67,"Higgsfield wordmark over giant logo-mark texture, black->lime vertical gradient; letter-scramble-in; black->lime gradient, lime type"
s191,3d-camera,r14,34.17,"3D tilted phone, 'Just drop and' on screen, purple light rays on black; viewer-push; black, purple rays, white phone"
s194,logo-end,r15,5.42,"halftone orange dot field blooms; dark blob grows from the bar; bar becomes Zapier's dash; 'Zapier' letters reveal right-to-left out of the dash; blob-iris + dash-to-logo; aubergine #1d0f14 blob, white wordmark, orange dash"
s195,data,r16,2.92,"step counter '13,101 -> 13,138 Steps', soft halo ring, two small blue data chips pop under; number-ticker; blue numerals on pale"
s196,ui,r16,7.75,"phone hero '1644' (label under it unreadable) on white; giant pale ghost '1644' behind; ghost-type; white, pale-blue phone UI"
s197,type,r17,3.25,"promo plays: 'You just got [green pill]' then 'Organic Content' with thumbnails, 'But...'; word-blur-in + pill-word; white type on #0b060d, green pill"
s198,data,r18,3.0,"dense HUD collage: dozens of tiny mono panels, tables, timers, crosshair cursors drifting on black; hud-data-storm; white/grey on #050505"
s199,data,r18,20.25,"tree list of sessions with status chips expands row by row; list-stagger; grey, green status chips"
s200,ui,r18,27.92,chat card with a green diff block slides up; device-card-entrance; dark green diff
s201,type,r19,6.33,"giant blurred caps words slide through the frame, then a row of thumbnails scrolls with a big arrow; giant-word-pan; white + magenta"
s202,ui,r19,7.75,"'But, what if' + app icon on a dark dotted LED-grid stage; word-blur-in + icon pop; black dot grid, magenta glow"
s203,other,r19,14.42,"notification banners stack and slide in; notification-stack; white, app gradient icon"
s204,ui,r19,15.58,"post card with a big button word, then a tutorial post on a white feed; device-card-entrance; white"
s205,map-archive,r20,1.5,torn-paper cutout words 'Launch is on Friday' / '47 tabs open' slam in over a dark scene; cutout-type-collage; white paper on dark teal
s206,logo-end,r20,2.92,"logo mark on dark teal with light rays, wordmark slides out; logo-resolve; teal glow on black"
s207,ui,r20,5.25,"big prompt box, question typed, cursor clicks send; prompt-macro-type; white box, black send button"
s208,logo-end,r22,4.42,wordmark big; a blue '+ New doc' pill is dragged by a cursor across it; pill-toggle + cursor drag; blue pill
s209,ui,r22,5.92,document card on aerial road footage; device-card-entrance; green aerial + white card
s210,data,r22,10.92,coloured timeline bars slide past like an editor timeline; timeline-bars-slide; purple/blue/yellow bars on black
s211,transition,r22,12.58,"'Meet [mascot cards] Goose' with 3D mascot tiles, then 'Goose is an AI coworker'; card-stack-fan + mascot; iridescent gradient -> light grey"
s212,ui,r22,23.92,"kanban board columns, cursor drags a green card; pill drag; navy + green"
s213,ui,r22,25.42,brand-board collage cards fly into a stack; card-stack-fan; cream + blue + purple
s214,other,r23,3.17,car configurator page with grids of car shots in grey; website-scroll; grey
s215,other,r23,5.5,"vertical mono list of car parts scrolls, active item bold with a marker; scroll-list-highlight; grey on grey"
s216,other,r23,8.75,blurred car silhouette sharpens into a car on a mountain road; colour-develop / focus pull; grey -> natural
s217,ui,r23,26.58,button turns black on press; pill-toggle; black/white
s218,logo-end,r23,30.67,script logo over white with thumbnails flying past; logo + thumbnails; white
s219,ui,r23,37.83,music-app UI with colour wheel and gradient picker; cursor drags hue; ui-control-drag; peach-pink gradient
s220,ui,r23,39.75,music-app UI with colour wheel and gradient picker; cursor drags hue; ui-control-drag; peach-pink gradient
s221,data,r23,53.83,"big countdown timer over landscape, digits roll; counter-data; navy + white"
s222,data,r23,54.83,"big countdown timer over landscape, digits roll; counter-data; navy + white"
s223,transition,r23,64.42,generated car page with blurred car and yellow dot hotspot; result reveal; white + yellow dot
s224,other,r23,67.33,"Design/Code toggle, then code next to car close-ups; pill-toggle + split; dark"
s225,ui,r23,74.92,"product grid, brand cards in big round brackets, grid of 30 thumbnails; bracket-frame + grid; white/black"
s226,map-archive,r23,78.67,"architecture, art and photo-grid sites in quick cuts; website-scroll; mixed"
s227,logo-end,r23,83.83,"studio logo on white, then on black; logo-resolve; white/black"
s228,3d-camera,r24,5.67,3D moss sphere in a ring on green; 'More customers mean more tasks'; task chips burst out around it; orb-ring-bloom + chip burst; green #8fb83a + yellow
s229,type,r25,3.67,"dot-matrix dollar sign becomes a green coin pushed into a slot, pixel hand drops a coin into a pixel house; pixel-dot-resolve + object-journey; black + green"
s230,type,r25,28.58,chips connect with green lines into one node: 'Every income type.'; connector-lines merge; green lines
s231,data,r25,35.25,'Hours of work.' then a rolling time counter 00:02:23 with green mins; counter-data; white + green
s232,data,r25,42.75,"line chart draws, steps 'analyze -> calculate -> understand income' chain; line-chart-draw + step-chain; green on black"
s233,other,r25,43.58,glowing green horizon of a dotted globe; 'just getting started'; globe-horizon; green glow
s234,logo-end,r25,66.25,'We're not upgrading mortgage technology. We're reinventing it.' then huge name sweeps; type-on + giant-word-pan; white
s235,data,r26,7.42,app button pulses inside concentric blue rings with 'Listening' and a bar meter; orb-ring-bloom (pulse); blue rings on black
s236,logo-end,r27,10.08,"orange ball drops and becomes the logo tile, wordmark slides out; logo-resolve (object becomes logo); white + orange"
s237,3d-camera,r27,14.08,"phone with map screen, 'you can share it', an orange light ring orbits around the phone; orbit-light-ring; navy + orange ring"
s238,3d-camera,r27,15.42,"phone with map screen, 'you can share it', an orange light ring orbits around the phone; orbit-light-ring; navy + orange ring"
s239,logo-end,r28,1.42,"title card over jungle: partner logos and big serif product title with a purple tag, then the title blurs to fly through; title-zoom-through; jungle green + white title"
s240,ui,r28,9.08,"filmed man in a blue jacket climbs past a waterfall, phone shows a chat bubble overlay; live-action + ui-overlay; green, teal water, blue jacket"
s241,ui,r28,13.42,"yellow cartoon cat mascot appears in the footage; simple shapes (cube, triangle) appear in the air with labels; mascot-in-footage; jungle + yellow"
s242,ui,r28,15.67,"yellow cartoon cat mascot appears in the footage; simple shapes (cube, triangle) appear in the air with labels; mascot-in-footage; jungle + yellow"
s243,logo-end,r28,22.75,white card: 'Promo brief received. Starting with the reserve logo.'; agent-status-card; white + coral asterisk
s244,logo-end,r28,27.5,"dark editor UI: a logo badge builds with glowing rings, mascot badge with speech bubble, timeline; editor-window ui; dark UI + jungle"
s245,data,r28,34.0,"green map/board UI assembling, timeline lanes of colour bars; timeline-bars-slide; green + colour bars"
s246,ui,r28,48.5,"cartoon trail map on green; pins, photo cards and route animate in; map-build; bright green map"
s247,ui,r28,59.17,"generated page: temple photo in a green frame, 'THE SUN GATE' title, badges; result-card build; green + gold"
```

## Files (download into the project, under assets/style/saas-launch/; links expire in 60 minutes, don't share them)
- cases/aggregate.json (183 KB): https://motionsmith.miftahul.com/api/files/d22c0c3c-3428-4a4f-b523-bb939f30573b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=bhIMqoBgeg2GSH9rt4KoUTlbKjXQ7Ub-rJSzkHdhGjU
- cases/r01.json (14 KB): https://motionsmith.miftahul.com/api/files/11aeb394-8ab6-414b-8327-ee37a4657897?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=35vHeBw4C2aQHGyRb2oCGnkwE_skMRz4NqP-zbXhxkU
- cases/r02.json (17 KB): https://motionsmith.miftahul.com/api/files/1f4451a0-5002-4ebe-b5b8-a5422745915a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=nWe11Pj_zCPjmtxqYNTdqElGJQdojiFWTrMYkqJMC30
- cases/r03.json (19 KB): https://motionsmith.miftahul.com/api/files/fbffdad6-ed3c-459d-a4e7-f0a28fae6bd3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=SGXuFVEjhdLQmEVQNnJQpCGRPIZsXutRGqMAA9x9-Yg
- cases/r04.json (19 KB): https://motionsmith.miftahul.com/api/files/2cfdbb0a-e84f-489b-beea-0524e8c496b0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=w1_Npad0HlpiR0OJ7fpYVWLmUkKvhB2cED_SOCMrszE
- cases/r05.json (12 KB): https://motionsmith.miftahul.com/api/files/a73b27a5-d408-4db2-910a-04c33972ffa9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=i9MJatonSXsTaBolTvuGPcRVudykzavt6wrCyRNoOac
- cases/r06.json (20 KB): https://motionsmith.miftahul.com/api/files/61be123a-be03-446e-a808-1af66373499f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=arEeT6Yrbd5GWgfuPl-FyR4Jbpp8sYb4fwxjzi5rQaA
- cases/r07.json (19 KB): https://motionsmith.miftahul.com/api/files/4cf4531b-d75c-470c-a28f-4d7efe1a2232?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=IlzmscS1ba1eJJZTYZHl60mykYwXXei_Xr7zVY58mkg
- cases/r08.json (20 KB): https://motionsmith.miftahul.com/api/files/30716ff6-6435-4669-94e9-b3955b065969?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=_ec30QoL6HDIT6yNpu4VVdrqHy_gphgd-vCrpS8uEJ0
- cases/r09.json (22 KB): https://motionsmith.miftahul.com/api/files/22658a84-102c-4fc4-aa71-77d028932d3b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=ih0ZD5QO5nVW1hKQ4XpGEsxrIxsYnSIXEa5-8QwnDEw
- cases/r10.json (17 KB): https://motionsmith.miftahul.com/api/files/578561a1-e1bc-4258-9e98-6cd1b16782f1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Wl3xJ1kjekJp_-B3mrjjRMLu0SzT4WWBHEerfOu8CEY
- cases/r11.json (13 KB): https://motionsmith.miftahul.com/api/files/a0190f57-b60c-4fe5-a63a-1507f90391a1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=6i8bSx7cPiVtr3sfsq3_FQUTLf5-yvpC9f18qbOjzHE
- cases/r12.json (15 KB): https://motionsmith.miftahul.com/api/files/7f1d33f1-20a2-438e-8a78-a52c2df3175f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=cwBxE2mH2wR1_Dn2cX__N25L7Ljz_GvOJTYZf9DaLK8
- cases/r13.json (20 KB): https://motionsmith.miftahul.com/api/files/5f7f5a1d-6db2-4bf4-8586-5e4dcf6d9a89?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=zox4BREdO4_jeAd4B1nkuBTt2X8jO-u7XvG1C3fpglk
- cases/r14.json (18 KB): https://motionsmith.miftahul.com/api/files/ac507048-526e-4817-92bb-6334e443a899?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Uab4NkPat0u1udwKhliWreD8deBP5rrGJ56JjH2W6qA
- cases/r15.json (16 KB): https://motionsmith.miftahul.com/api/files/acb701a9-901c-4c8a-ac29-a0bcd53abd5d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=phEAvLB6flZFYwJs0EgjW7rwAOuAM3-vE0vGlsK9i40
- cases/r16.json (36 KB): https://motionsmith.miftahul.com/api/files/6e1ce1cd-c5a5-44ee-b289-97f773707450?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=BY6Fy_bs4q0EmL0rKDJ7rQZA6gtoI7egMLTSb2viX7M
- cases/r17.json (16 KB): https://motionsmith.miftahul.com/api/files/d1a3a782-fd13-4217-bcd6-f69b8f7b8133?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=XjxNKbO8mbKelXoZeiaQs-8Lr99E2SG7cDOjMDCP5FQ
- cases/r18.json (19 KB): https://motionsmith.miftahul.com/api/files/e9877614-9689-41b4-8c5d-4bc869b629e1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=TyimyT-VmiDekXTWbA9UMPI107DqHWNYgaaoGys4g90
- cases/r19.json (13 KB): https://motionsmith.miftahul.com/api/files/b4c15453-3df4-4178-9805-c8948ad79558?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=tHGgon3gSXnSEygz44bOUaul0KWf2SEDDCGTWi3lMBU
- cases/r20.json (11 KB): https://motionsmith.miftahul.com/api/files/1d75e643-5412-4d9e-82a5-fb489bc06559?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=x_SgzBE-xSvEdM7V0oH5UtK-StJ5tKooJlDv_GYzJqQ
- cases/r21.json (7 KB): https://motionsmith.miftahul.com/api/files/c1b9057f-16bc-4e34-819a-727accad4c4e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=OfNCXpIdIz_8P-OL9mazTMVGi-tp2CdAexxdYDPBlEM
- cases/r22.json (15 KB): https://motionsmith.miftahul.com/api/files/b860b674-4e50-4ab4-ad2b-655ad989ff87?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=xeBA8VeDOITjTuIQ2eSEOj004KI1dhKYB_gFeS9WjaY
- cases/r23.json (21 KB): https://motionsmith.miftahul.com/api/files/8dd72992-a32b-4b10-bf10-d351fcbab7fd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=I4hdB50gtYgJDuAN2ckbASpvI1C0lHVeS4arD2OHUD0
- cases/r24.json (7 KB): https://motionsmith.miftahul.com/api/files/4b52ae29-eb14-4693-9a8e-637749303493?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=QG8UISbV0ifRbQyS7LkT5ZDjpQOND6JPRxm4gQn_ZB0
- cases/r25.json (19 KB): https://motionsmith.miftahul.com/api/files/418215eb-85b8-484c-a8e4-1e9758e5a6af?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=pNjmyqwnPWGPG3puO_LCaxdO16F4u0MOEuordWm_c8E
- cases/r26.json (8 KB): https://motionsmith.miftahul.com/api/files/a0d62698-2fb7-4b85-ad91-bf48e67a4f5f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=wsW-t1AWf9piR28mGjwvtsxn_Xt9D0VsRp8t40abyxk
- cases/r27.json (11 KB): https://motionsmith.miftahul.com/api/files/ca62b111-6499-4647-8dee-18023b539ca6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=KF46ZvEpc1RZKn1VhNcvB1VgIQEby4wD5Tjh_qeXiXo
- cases/r28.json (18 KB): https://motionsmith.miftahul.com/api/files/cec6707c-4a4a-43b2-93a2-3568e1bf587e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=GpgC5tj76LYxe6PxaJvaQFBb0oiccaMjFxGNvRYEZRw
- fonts/Inter-Variable.woff2 (40 KB): https://motionsmith.miftahul.com/api/files/409a699a-5105-4c9f-a046-59c61f2848af?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=frEdeMwrsWUhUbOIP0q8QPAah2qBFmnoApf6vo_nbY0
- fonts/InterTight-Variable.woff2 (45 KB): https://motionsmith.miftahul.com/api/files/8de9e848-34d7-498b-b01b-2c140f0176e9?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=_DRmCCf7DOAaPp-Qb8ed95-A_IjcGFGaD2uXwkF4jR8
- fonts/OFL.txt (4 KB): https://motionsmith.miftahul.com/api/files/6ee65116-3fad-42f3-a257-5bc40f2936af?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=ZzCUMNjo7GN9rk0lXDnbJvm_sgvAk_8Vhyt3Ne6eBhE
- lib/core.js (4 KB): https://motionsmith.miftahul.com/api/files/8890b8c4-9ea0-4b70-9ccc-cca7ef096f4a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=lr828eNUfNmMSBs7AuPYApPUnxsQUAzWqhfFU80WLls
- lib/draw.js (5 KB): https://motionsmith.miftahul.com/api/files/8a40a5c2-d8c5-4839-b020-d2204af4cbfb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=T1c01qhpILLgi_YLdSl5Z22CX3SZEvbEk7Zd72qq6K0
- lib/package.json (1 KB): https://motionsmith.miftahul.com/api/files/9c4af85a-64f3-4197-9a67-53231c0e72f6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=_JqNHDLQ6xppMaHLzzwdpNPrjOllmn6hA95E796Y7ig
- lib/render.mjs (6 KB): https://motionsmith.miftahul.com/api/files/26f0a292-7b5e-4c6c-80fa-3b896164ef62?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=K-tnD3cqe8fhF7kwhimXO9sDuP_FzF3h1WgkUcTlm7g
- lib/review.mjs (2 KB): https://motionsmith.miftahul.com/api/files/53a1b86a-9d75-478d-9c44-94b4a3572067?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=PmzhGiaYnc7hi2UZPNgozv0lK5VDpwBJsoJCxqzApoY
- lib/sfx_mix.mjs (3 KB): https://motionsmith.miftahul.com/api/files/f09fb4f0-d826-4101-b3c2-8072fbf1a2f6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=b4pkuLPNUdDX4DqXNpHyIu4fEyKOfWzSfniYMRdgkpc
- lib/techniques/accent-flood.js (1 KB): https://motionsmith.miftahul.com/api/files/055a6d03-d60a-4d23-8005-81e78033b0b6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Dvb8S-8xe2-uihp8l2IyzeZmqYvUIf6uaggEq4q3CRY
- lib/techniques/camera-ride.js (1 KB): https://motionsmith.miftahul.com/api/files/bdc8146d-aa4e-4b81-9fa7-aed51345bbfa?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Wa_QRPIoEi9HTo1q72nbKbJdwztD29L_95ZQi7NY24Q
- lib/techniques/check.mjs (2 KB): https://motionsmith.miftahul.com/api/files/3c98de7a-bb9f-4a79-9eb2-89afaa380122?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=FIJuxsRYD8uarn5U0OCShVrY20vDMzU5f8Qro4atgt0
- lib/techniques/counter-data.js (2 KB): https://motionsmith.miftahul.com/api/files/c2f8b2bb-c396-43a3-b118-9144cb199979?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=O-D1yP1SE0fh1YwnWl9DUDmjqWqXuAHSmW4Qst2sfvk
- lib/techniques/giant-word-pan.js (2 KB): https://motionsmith.miftahul.com/api/files/5c9822d7-700c-4244-8305-969f680a3264?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=O4mOK21HyZe3kB6FMKVC-hgNSdJIQTuAdGT6WKIOmxI
- lib/techniques/hero-word-rise.js (2 KB): https://motionsmith.miftahul.com/api/files/98f6fa19-4e5c-48b1-b948-b3d59f49a272?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=wctcoqo48g0K24keD23YaPSXC3HJvLWEw882Z5Dy1kQ
- lib/techniques/iris-mask.js (2 KB): https://motionsmith.miftahul.com/api/files/bb24238c-8f20-45a9-ba24-4234c606e45b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=kE4yJnu8SIF9R7OLeODVIUNdtp1Vho-ih4KWndT5JGo
- lib/techniques/living-background.js (1 KB): https://motionsmith.miftahul.com/api/files/8a824ba8-70f6-4498-ba46-1509377da6c7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=YDrbK5b0sZDpz4kclEqenEj277JB8JXa9JlJMVDOZXM
- lib/techniques/logo-resolve.js (1 KB): https://motionsmith.miftahul.com/api/files/5d35f28c-e59f-4151-8ceb-48ef33f91412?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=j9Tb0keRRfbOdf7n2aJ1OyYLhkdDkL9QgAojFhdv7lk
- lib/techniques/match-morph-chain.js (2 KB): https://motionsmith.miftahul.com/api/files/bba41522-a333-474e-bebc-072084b43b65?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=5eMgVeG7lgyHeUk44mpdP5CECl6nycUXyvCK5Sfw_9U
- lib/techniques/pill-toggle.js (2 KB): https://motionsmith.miftahul.com/api/files/d5c6ee1e-6662-4379-b057-91a0a471c271?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=53ZT_hq5ZRiCSJLIug1Lcer8ryjSN_L5Tt2ZlXOhG6k
- lib/techniques/pixel-dot-resolve.js (4 KB): https://motionsmith.miftahul.com/api/files/48db6301-99e5-4276-8df6-72721097a0f0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=5W8C7MrjdNVCqFYIbReFvDjp9bDrqOVeYv8gJWN8bpM
- lib/techniques/prompt-macro-type.js (5 KB): https://motionsmith.miftahul.com/api/files/c6a3b076-8aa4-44be-8095-e7f2ee12d1dd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=byZPTm4JIC2PQNQmCld7ZC0o5EbSQ-FA5FmbkSdeaoQ
- lib/techniques/pull-back-to-device.js (2 KB): https://motionsmith.miftahul.com/api/files/85f514b6-8259-4d92-b3b0-7cab8bc6b26f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=V072juopxufr2UUA7-IFLMrSfrt4mhpwgOIJvMd_Dcs
- lib/techniques/tokens.js (2 KB): https://motionsmith.miftahul.com/api/files/f3b217d7-0502-4430-930e-962281bc3321?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=ORb_sNhYFZcsdFJ8NQ0ets9l8FiEFb06H0NFpT0m1SI
- lib/techniques/type-on.js (2 KB): https://motionsmith.miftahul.com/api/files/d3a2ee50-fcc9-4b2e-b963-2d3d451ac0dc?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=NVV7n8MERqPGgWX9sLGRxujkQo-x8bPqq-Df6MH1WCg
- lib/techniques/word-blur-in.js (2 KB): https://motionsmith.miftahul.com/api/files/4e29e035-1b41-439d-ade5-29a430362a9e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=0SMuDejg6gAt1XsY4movpdyhqIf-6bvWcfRz5B8_GNA
- refs/r01/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/2e1ceb76-dbe7-49ce-bf4c-ff6041ce94cc?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=MT1zhst5apcB3IegJjuccZXFjppmKEHTuIIo22WFtV4
- refs/r01/info.json (1 KB): https://motionsmith.miftahul.com/api/files/a258f006-a705-48f0-bec1-0db793eaf127?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=od2mP55zdiI-PuSMKwJPHDTVdV66mmDozSiTNfZKFD8
- refs/r01/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/bc46a833-976a-460b-a8dd-6f1ef5ecdb5f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=VXg7BTfxN-8fijiQ74l5B6jZbw9WcY83EoENigF-g7M
- refs/r01/sheet.jpg (273 KB): https://motionsmith.miftahul.com/api/files/15894912-a883-45b2-9027-6c8afdc0e060?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=vlpozY1FIWkkpfRSkdrdZ3vbMXhba9gADajMMXKK1B4
- refs/r01/strips_only.jpg (156 KB): https://motionsmith.miftahul.com/api/files/fcbdb0c0-8183-428d-891a-228f5c5fbfc6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Qdqz1AuECvVe9zKItf1hKtRzMWSwlgwQ7ob2eFKG5UU
- refs/r01/strips.jpg (407 KB): https://motionsmith.miftahul.com/api/files/b191fafb-2445-49ee-9c8f-7a5e926b4c4b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=R32IbJCH5ykyPsrsCrDapGg0uPucqHJiNYJSJjDb1Dw
- refs/r01/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/1b3e53c8-a29f-45a6-b1db-b6e8533122bd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=vTI59i8eb2fgjuAOl7xWh0xgTwlH7rXoaa3hgfPmoMw
- refs/r02/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/95b8a787-3403-406d-8f5a-1e4c7a27a166?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Q8pSlAJTR8sAs1NYcLYysVQUHyBTMuQoHcmiqJA4itA
- refs/r02/info.json (1 KB): https://motionsmith.miftahul.com/api/files/f6d559bf-32a1-4d79-983f-f19a9ff19811?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Qu_C1Dow8nohMW4yqt6DLxFVdtv6GETDDClePDxCnPI
- refs/r02/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/121d9cb0-a7b7-458c-822b-194db5e8da16?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=W4IDaUAqZ502FhHTdEUqdefIXGEF-TR2slemDy4_y54
- refs/r02/sheet.jpg (311 KB): https://motionsmith.miftahul.com/api/files/3979502d-60b7-44f5-b057-14edf86dc066?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Ge4zKlcATDub08NVnzW39B9Ae5I3NRWRiiGEKQgNmFM
- refs/r02/strips_a.jpg (51 KB): https://motionsmith.miftahul.com/api/files/b3a04858-1e9a-4cae-b798-1aeb4f6a66c7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=bhNUXafK8NPcbSpo3vba24Os_hf_D4UjrpmHgv5aEa0
- refs/r02/strips_b.jpg (58 KB): https://motionsmith.miftahul.com/api/files/703aad58-c34b-451e-9200-b0fb51cd4f3f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=QVPP1KDodi-c4dHhjFOI3BYph2oNjBdtIblPFCA-_Ag
- refs/r02/strips_only.jpg (251 KB): https://motionsmith.miftahul.com/api/files/10fe29e0-adf1-456e-9715-d3d7477ad5e6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=5g_bHUm9Fpa85lTTg5sSbpAvu2syQQOnMeLiftvfMpg
- refs/r02/strips.jpg (251 KB): https://motionsmith.miftahul.com/api/files/8f5359b1-3a28-4033-b6e0-a619ef816952?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=SH9USNJVrc3k5T3_bzqj14SJhFK32n4dtDFOhwYD25Q
- refs/r02/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/db762410-9590-4c27-bc75-b3445063035e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=eAFUIXpwtjQHiJP7g0VK0aru7LNr0K4XZB8dbSDxQjM
- refs/r02/track.json (4 KB): https://motionsmith.miftahul.com/api/files/64ca3496-facf-4256-bd85-cfceda53e7d1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=o-0onGlS4343ReayskWxXfel6QYbRNKUW4lHoKWEidg
- refs/r02/track2.json (2 KB): https://motionsmith.miftahul.com/api/files/b5f496fc-13cd-407a-ad84-9455e5227206?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=AqfAPG6ZuQkDTPzQTg70P0a53mDILgZlvobwA1agnEI
- refs/r03/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/0eccb6d3-401c-4cd6-b72a-35bbc6dd83d7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Afwhu1mUxr0SGg6fmu22VSnS1Pk51VqDRR3E-NwaKKc
- refs/r03/info.json (1 KB): https://motionsmith.miftahul.com/api/files/1e1a7325-e633-46d8-9422-0d26ba5b17b6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=7OS-I7zzKewK7ayt_YSf-XMYjfT-d5XloKyzGm_lB_c
- refs/r03/motion.json (7 KB): https://motionsmith.miftahul.com/api/files/4b2d38e3-95b7-48f1-bfa0-71e22a8ed511?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=YRnwbdJvDkm_0nUk1fscCgqWkbgCZcLjFIn_bVZq1Xg
- refs/r03/sheet.jpg (779 KB): https://motionsmith.miftahul.com/api/files/5b0c8c81-f37c-486c-80cf-a2d98601a7e1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=qfTpsAEjy6mJyYt_diYgABnnGhrBOkaYl6Wor05LKd8
- refs/r03/strips_only.jpg (102 KB): https://motionsmith.miftahul.com/api/files/86600401-c26a-4bc6-9866-75b6cfe91041?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=xX7Ew0-qSUgzbknOXccxziau_4HcXeH_WG_W1lXdoAs
- refs/r03/strips.jpg (419 KB): https://motionsmith.miftahul.com/api/files/f46fcc41-1248-420e-a597-9740ff116b26?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=9ukR4Wi8AZWrvKOjPrBTH4CYyuikkasHDh3WS-BlvcI
- refs/r03/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/d973eb27-55d7-4bb6-923c-4566abc46142?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=uPaSepc6wQFhelwUp128vaUn5VjIMpjXR14k7UOBtdo
- refs/r04/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/186c32fb-f7df-4047-8437-34ba05fc687c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=LW0o_xT6leQavwae0STOOpQVJH4-V4gcsSU4072-tZg
- refs/r04/info.json (1 KB): https://motionsmith.miftahul.com/api/files/1e2d9a52-53e4-4b18-b19b-74165889ed20?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=izVAS_AA2fQtHFy_kYZn5LdqktRfjY1ui4AqRdXf14M
- refs/r04/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/83f25039-ca91-4976-903e-aa39cdb2482e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Im4Gi31CS903XyY5kkM36GZ-OuLlXcvNnIZT3ZZyies
- refs/r04/sheet.jpg (244 KB): https://motionsmith.miftahul.com/api/files/44fdd7f1-03a1-4ad8-971e-f852a53a1039?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=4-yFtFAK3qHCHL79SHSEVvx2xyGazhrVmfuzNcXCyYQ
- refs/r04/strips_only.jpg (128 KB): https://motionsmith.miftahul.com/api/files/f2531e47-e0a9-4bcb-af5e-fc83eb85970b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=m4vJgMk12hc5JgjhWJEkjiOYZBwEQQw5eBl6Usf9cWc
- refs/r04/strips.jpg (347 KB): https://motionsmith.miftahul.com/api/files/f25cf0f3-7592-43e0-90bb-7e443b2efccd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=NnGu3HZKljDp9CTh5KC3_a-Bj4mIpjV7oi9pLlpU63o
- refs/r04/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/2f3f82b8-921a-41eb-897e-cf9f690db22f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=jEPKyE4HO3qy_FsJrYokUGl4YDp74dcslmi0k4CjvZ8
- refs/r05/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/89da9057-358b-49e0-8f2f-ab5260e00035?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=uK8Dz16d_bTBsrAOtJd6XR9AeotmH_0F5ZdLZ-talHA
- refs/r05/info.json (1 KB): https://motionsmith.miftahul.com/api/files/a304e77b-f7ce-4857-a411-1f541273f019?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=lLF2A2wJtD7BChyFkpR-JQnGhil5BijZLZ7uhngswGA
- refs/r05/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/8bf6ace7-afe2-454a-9c99-464ba2f22499?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=A2J3NDlTQufxl7LjQkeZEyWYmlP5PA3TGip1OnF4jZ8
- refs/r05/sheet.jpg (241 KB): https://motionsmith.miftahul.com/api/files/503486e7-c9c0-4b96-9e39-058713110e2c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=5vpCHKhLYHPgGXNYaelkuW_TyobEJ4xlBGhv532vbq0
- refs/r05/strips_only.jpg (119 KB): https://motionsmith.miftahul.com/api/files/fe7d9e30-0bf7-480f-b735-83a3b24b190f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=vITaIrYWBV9JjuXKw5EKHlJLFvEzq69yseBZw-ZZnek
- refs/r05/strips.jpg (325 KB): https://motionsmith.miftahul.com/api/files/b8360c63-548e-4d41-9094-c2ffc6d2d90a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=hSUqU9R-KcF1gNvwwImVgyJViQD6XLuBUskaPm_t8EE
- refs/r05/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/84c51c06-2fe2-43c6-a2ca-ee262a1b759a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=k3ix_WMOFSYrP1bq8GmNvWue1mQP3NjlTm0Rm2mKKsc
- refs/r06/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/747c1178-5af9-4deb-bebe-c0f93176c000?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=_2JIGYHlIKe7LVfX4eqx46LmFaKwa5ygjBXlShu04FM
- refs/r06/info.json (1 KB): https://motionsmith.miftahul.com/api/files/6a5af528-09cd-4281-90ec-324eed82d079?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=WOiiilZ_3HhuDTe6Zv8GdfUOi4bCsM897bsp2KVN2FE
- refs/r06/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/41cf231d-48bf-4bd1-94f6-88d02624bec4?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=E_0gfP4QfULVentleNvuN1Bk5aAZL7HtYGIvfOxJVdQ
- refs/r06/sheet.jpg (551 KB): https://motionsmith.miftahul.com/api/files/8d397982-2625-456f-9d59-313aaa71631f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=p1HbobdbXpkP-4ytLrMuATZPudl8ZAZG_vCLDxMEMY4
- refs/r06/strips_only.jpg (168 KB): https://motionsmith.miftahul.com/api/files/3059be7b-2f78-4646-9f29-adad26d5d933?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=ePqEqM-NuVTiSMgf_T13Rz76uy7o15CXJAHJG60yUBg
- refs/r06/strips.jpg (627 KB): https://motionsmith.miftahul.com/api/files/cacaac55-929d-4a85-9a62-6d010f1fd299?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=NY6gZj3MkM5pfSD27l4h52BqyKVJ54L7nsplgXWEJNQ
- refs/r06/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/c8c38dd6-b42c-47df-b5a3-d3e3cdf57191?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Ud5l_9lAtVrIkN-ZCWCrr6UKJYwE1WAgEOwWpLHEUIc
- refs/r07/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/9bb1e104-208e-4636-8242-d368199e413f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=K6kMookGShlz0oT00sFYlY3vyh9woqhY1QuPNS59NUs
- refs/r07/info.json (1 KB): https://motionsmith.miftahul.com/api/files/745bbb9c-a196-4a5d-964a-b3dd3e9b0330?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=jsYuQK4AgMBZaCv93vE9BAehLvjmIj8uaKZBk0ua-wo
- refs/r07/motion.json (5 KB): https://motionsmith.miftahul.com/api/files/af767f39-6df2-4a91-87ab-e849223f8fde?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=ja8Mq7TZFqbYja__Ta2UPUV2g40Sde-ol3HozTxHUBE
- refs/r07/sheet.jpg (575 KB): https://motionsmith.miftahul.com/api/files/4192c94d-711d-4824-96aa-973d6a3e75c7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=oKKw8asPnkPQqDchmuWcDeVUCFO1xt6ppeQtsS4VTXk
- refs/r07/strips_only.jpg (84 KB): https://motionsmith.miftahul.com/api/files/90b81b60-a042-4637-a055-4a4e4116f874?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Y1SMaF7hfZF8KVpH5ah_ZckwM2nccwiiZ-nXW21lPdU
- refs/r07/strips.jpg (301 KB): https://motionsmith.miftahul.com/api/files/48d2d77f-92f8-4db5-9da9-3da9a29829e4?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=_M8wiRB0YIv6uQt0SJoFR1r-hi6-g-cv5OKuEP9r98o
- refs/r07/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/12e2c778-b6e3-49ba-859a-af163557a568?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=XevZqxRyICIqEZ39CHwg7NWOuwgz4fFc0fT1CVP-Ozw
- refs/r08/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/11d0f74e-644d-45d7-bd77-b770d4adfc2c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=w97X0B_H7iTHILwVIl666sRqHCgvbdUcGtCpY7v69-Q
- refs/r08/info.json (1 KB): https://motionsmith.miftahul.com/api/files/012348db-1bcf-46bc-a8e2-4354e86de522?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=gn9AVRQQ0rG2IeYlyYLjUUFDq8SWNOkmK0_9yISauU0
- refs/r08/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/b98a2706-e679-49f1-816e-21ac14c08d79?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=lWzNNLgfu84V7ucH_7DUOQuQvlirxIzWGhVHOLtGMcQ
- refs/r08/sheet.jpg (149 KB): https://motionsmith.miftahul.com/api/files/497e21a9-ccc6-4fff-bce3-bd049db911ed?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=1X1L4NziTu2zJKI129c0r435JIY5YpH65wIO2HGTqaw
- refs/r08/strips.jpg (146 KB): https://motionsmith.miftahul.com/api/files/3cb97479-9ffd-48ce-b297-2730240a8c06?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=9R5hL9az358JFvz1M2AkjbQpUJqDWB75hFO12nup-Yo
- refs/r08/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/1f08cb39-9781-4c3f-a38b-9c52d8ffb3d5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=QBm595JJvo7Ai-g0bjIy9JRvPsWv2kT9Ex20vpQBNLI
- refs/r09/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/336600dc-1135-4e55-b200-83db1b6c3858?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Nz78abuVmCXAvOPEOBMA9wEVi-jkKfL8NukBBp2WBqY
- refs/r09/info.json (1 KB): https://motionsmith.miftahul.com/api/files/0b468b72-da0b-4027-bae0-4fe9351a130d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=WktBlLzeAGi2orkBzisAeSn3BLm8iDGxUmleb4xHs-c
- refs/r09/motion.json (7 KB): https://motionsmith.miftahul.com/api/files/213fec9a-64af-455a-83fb-dc37f484aed3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=0NZ_72dZTm17A0ddkUUCidp7alGVCkx21xoGR3UYznw
- refs/r09/sheet.jpg (1.0 MB): https://motionsmith.miftahul.com/api/files/14862f0a-b9ee-456d-b0fd-d0c6f38716ab?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=wpkVA7kKr8kA9Ee6qvVGqX4txXacyqwMtmo-536IT1Q
- refs/r09/strips_full.jpg (518 KB): https://motionsmith.miftahul.com/api/files/ae654036-a483-4adf-8641-5477af2e46ad?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Yms5i06x-EIwTj-SDkDZoUFMmXOO4TNvYkKoWh3X3eg
- refs/r09/strips_only.jpg (128 KB): https://motionsmith.miftahul.com/api/files/a0dfa0c2-ebd9-4d2f-a703-22733a054bbf?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=knNUu9fAlHxXZryKj-3qJ6XLhoDYX6nXUKeZrczdTmM
- refs/r09/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/18b48820-64dc-45d9-9d02-751b3f09b684?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=dbJt8a3SmQJ75CWJj46nPn56McWc8DZ04QOIXhwvZiA
- refs/r09/track1.json (6 KB): https://motionsmith.miftahul.com/api/files/2b70f032-df5f-446a-89eb-d709ef0ebb31?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=7fmFTn01SrcHB5ePrQklapFPZaB7b1v9MieJ7SGk6qo
- refs/r10/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/09ef36f5-d1f5-433c-b534-e3da28a4e9cb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=lQB2DVP4FTKwV5wSIP-ra2ixJ4acl4kid4kz0RHWV8k
- refs/r10/info.json (1 KB): https://motionsmith.miftahul.com/api/files/aee5a44f-fa9f-40b3-b908-55aa45f09a1d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=h6QGt-qM6GjZEx7NwYIgA8JDNNv57k12-IRvsKHCcNw
- refs/r10/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/5ff34cbd-e06c-4be6-bb8f-9694ab248825?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Pi02ig4etuG1aZY7FYZ5wB3Aunc8GyIf2DluojRPhE0
- refs/r10/sheet.jpg (312 KB): https://motionsmith.miftahul.com/api/files/c152bf4a-3114-4288-a1dd-c06e0a309876?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=94SCexjVmNErkLnu2ukpwQwUwRGUqv16E5jpU_TrTqs
- refs/r10/strips_only.jpg (83 KB): https://motionsmith.miftahul.com/api/files/efc00b8a-34a6-4d9e-a2ee-e14220714216?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Nwe7ZoMc5b-jY2ouaEuiEeDpKQFswox-78YKQ1gMOWk
- refs/r10/strips.jpg (212 KB): https://motionsmith.miftahul.com/api/files/a3fc0eaa-c4e9-4a20-9f60-e74a89088c55?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=NmDzbjNS0Rbh4jsn7H5UT09yJHUIc6mb3po8NEoMKBQ
- refs/r10/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/ba1c4b91-b259-41ee-9fef-83a6fb3692fd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=x3c-n9Mi-sO0TpKXZtQZ7Q4a4SfIMwKcLFY2RuCSLN4
- refs/r10/track.json (4 KB): https://motionsmith.miftahul.com/api/files/b72149ac-e7f6-4c24-ab8b-57d0f316224e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=muTKmGdrRG1Z-hKcQz_EikfOV3_OPT2L9XPrNFfwazg
- refs/r10/track2.json (2 KB): https://motionsmith.miftahul.com/api/files/4bfb7d76-fd70-4fa0-8979-7b8077124cfd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=vjZlverPM8yMBRTeUiRGzsalvp10aqko2owAEve1GhU
- refs/r11/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/5ed32db0-12a0-4a54-ae27-254e7049a1dc?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=gU_8zn1XES4gGosr1OV2O3ryuxXQWJonbI6k9aBnBRM
- refs/r11/info.json (1 KB): https://motionsmith.miftahul.com/api/files/43d81ec8-d193-460e-b7c0-5b59cf32d20d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=JoSBu71HUH7WCmVZEbwkie_BwnjfwJHV7UNb2Ps8bQs
- refs/r11/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/8054b3e4-5dd8-4e0f-a8bf-5cad1f9440f4?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=S36ur7ECxkitXzJoGlGFQxmPIpvW6B2l_rJrhNu0iws
- refs/r11/sheet.jpg (188 KB): https://motionsmith.miftahul.com/api/files/bccfa834-e604-4adb-807e-4c7d28d4583b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=5opUMKTRAAIeyvzHggQsGLal90Yj-yrQikkURJmO-8Y
- refs/r11/strips.jpg (218 KB): https://motionsmith.miftahul.com/api/files/4c0d5bfe-f8e7-43bf-910b-98faaf4cff6b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=WsiGdjHfTN_YP5s2cXi1N2te9VPIDxVZsZcdBvbJaYk
- refs/r11/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/5a98acfc-3bdc-47bc-80be-b49c6e56904f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=N8NcwFpMV6VGVtOPQnKbd2NPDfKLxm9bnWp-B_wjk0U
- refs/r11/track.json (5 KB): https://motionsmith.miftahul.com/api/files/272949c6-07b0-4b07-bdf8-251508fc60f4?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=R5-uJtyS3oS2L3eE7BAOGuVtV-yPoj_SZLjreuWKfwg
- refs/r11/track2.json (1 KB): https://motionsmith.miftahul.com/api/files/d3e5f200-b4da-4e3b-a061-972e9df13974?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=pJ9Ku4jIcyuIfe8kbnmUp86ohuLfK_RkQ-DpV9uRR90
- refs/r12/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/ddd3511d-6479-402a-bc9f-ee0d4d8d1e80?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=gVXmv1D7JSa8_ji3dj-EJGbJ_hLt69PrgkNtY9-86DU
- refs/r12/info.json (1 KB): https://motionsmith.miftahul.com/api/files/f767cc9b-7262-4836-bc68-0efa3b6f241c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=ePkuYPtbJe3moT3VVzCFdNtCjgvTnMmamN-BaRxDTeE
- refs/r12/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/6dcbd018-4759-471e-8005-46d7b67cf3ee?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=uww-h_6HQNa0Tfik5ERiA45DRRNTBGj8BxqGe-5F17k
- refs/r12/sheet.jpg (201 KB): https://motionsmith.miftahul.com/api/files/4cfde627-231a-4c82-8e51-7917934c282a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=MNJhGZMw_nmTqzmZCMTu64dGRL0wAXxFA-HIqHKgsRQ
- refs/r12/strips_only.jpg (154 KB): https://motionsmith.miftahul.com/api/files/173883ec-6c15-48ad-b6f0-234494e560b2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=n_bwX2ti2FjXZHK9Lu5Te8U6WwJ4YP5zHVVogfQO5Fg
- refs/r12/strips.jpg (311 KB): https://motionsmith.miftahul.com/api/files/32c85f5d-697e-4e81-91f4-7fdb35edc903?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=f-hoREag914yTfPIsKqX1o6uuFgjAEQRTuA2BaYBvFo
- refs/r12/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/558257f9-9fcf-4ea4-96de-90475e44ae5c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=EvhzUpg3mUWZnvrZ2z3k2_jvW3Vr0bgHCBv-MWgDhTI
- refs/r12/track.json (6 KB): https://motionsmith.miftahul.com/api/files/e7392a7e-61eb-4786-b2ed-fd33e6c8593f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=negfngseFNZBEkuIIIJcfVOw6IctblUpjXiqhStvf70
- refs/r12/track2.json (5 KB): https://motionsmith.miftahul.com/api/files/095ff60e-0549-4740-aa20-77c58ac30b9d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=vWosSgma9WHju5PNoeiC0pJ1KpSArApRF1wxpgmbStM
- refs/r13/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/57dcaa92-cc71-4298-a944-a4fcb02b73fd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Jj7DXC1np6dbSvPuAh5plfuBQppufGfbfxEse6gqn7A
- refs/r13/info.json (1 KB): https://motionsmith.miftahul.com/api/files/54afb0ed-287b-427f-b019-dc6e791d8cb2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=XO2qRGutcJ5aHg-JXt3XJCCSvrOwogMNdVUPre-zpBg
- refs/r13/motion.json (4 KB): https://motionsmith.miftahul.com/api/files/00f4623f-700a-428e-b4e7-d9593906c21b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=y6QrB2oZzIrFtpf9kLXslYWjaUlMTpvC4eEB_A3or08
- refs/r13/sheet.jpg (467 KB): https://motionsmith.miftahul.com/api/files/39b79b24-2c00-4f15-9ad2-009ad7e79459?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=9bU3lFtiJ0iZdNbwzx1bwow-GqfbQG3R19X8RzbUZLw
- refs/r13/strips_only.jpg (101 KB): https://motionsmith.miftahul.com/api/files/a93e60fc-7253-4462-a6fc-b7d156fe6ddd?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=LSCtBJg0LLAtFJIFpgfGEp8KveeIylsIeizQnwwpSMw
- refs/r13/strips.jpg (299 KB): https://motionsmith.miftahul.com/api/files/03e08348-7fec-4069-b80b-5b7c0a452ed3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=6Zt2igRYzmGf2RpsM09eo544wZYzccp9DxWZdXB5X_0
- refs/r13/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/66d66859-c735-4f5b-b42f-fb7005c43398?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=qfRb7uNBQDSqTpX-vy5awXTkfB8h9nolilUpmuu5mNw
- refs/r14/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/1b825fc2-2d25-4e68-8b2c-73f49b789ab0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=j3EvhDegFmRm4habWIuR8psNZC-FtsEJueLo7Hzs1vo
- refs/r14/info.json (1 KB): https://motionsmith.miftahul.com/api/files/13849a44-5690-4c95-b36a-8f59f9d3fbcc?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=tBwonONobXoOAeil7MZJPWaHUbsCXjQnKvc9teU2AOc
- refs/r14/motion.json (6 KB): https://motionsmith.miftahul.com/api/files/9b817e4e-9c3e-4862-90d7-7e29f619ba37?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=wkjNybbSw_ucNSIyRMhM6vdBwcDmFAPBg5w9nu09C7Q
- refs/r14/sheet.jpg (792 KB): https://motionsmith.miftahul.com/api/files/a4c0784d-8bae-4d01-bdc2-d762dd20307f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Eb6DuYQiO0NsTrz1OrU1zksTSg8WJwekIl0SAHVtR5I
- refs/r14/strips_only.jpg (131 KB): https://motionsmith.miftahul.com/api/files/b2d1c36a-f6e4-4a2b-921b-eab3e745b148?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Gr3BbIHaPBsmvv5No4dhUVmimMF62vf3AnkmzV1h_GU
- refs/r14/strips.jpg (390 KB): https://motionsmith.miftahul.com/api/files/ead86fee-c43a-4ed6-af7b-8575ff6eab37?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=yi17cy-RKQ-Z_GWWa4z7OxISCosn8FBxleHnuk2mqm0
- refs/r14/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/e2d0e82f-ee72-428e-a467-1fb4e3d7ddbc?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=TwjLVKGdvjZwiKsitYh_wZFRdoaI8Dh5re0olzAtER0
- refs/r15/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/9787782a-a28a-4449-829b-87b39ee779aa?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=fOUNAMhtwEO1a9tAPZ7ac2gxAThIO4eUYDrTKYJMRNI
- refs/r15/info.json (1 KB): https://motionsmith.miftahul.com/api/files/c1cb1214-2621-4498-a2ed-ae490e42673d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=TPQeyT7M4XySyklpePX002pz5sSyl9yFUw9UJKP5WTc
- refs/r15/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/df037fee-6483-4699-92c0-db8bb3a1e6e4?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=hlYjPSugWhLoA6ChWFMWdbxBoWmyNNVZv8_yQ56c1Fw
- refs/r15/sheet.jpg (359 KB): https://motionsmith.miftahul.com/api/files/6b2d102e-84c8-476f-9901-490ab7823ede?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=rTkLOPV3c_UIFKqS-MWcaNMNb1gI9mlf9TA4TDf07Jo
- refs/r15/strips_only.jpg (82 KB): https://motionsmith.miftahul.com/api/files/21510946-f19f-4292-b9f8-a035e9eae116?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=5msiOA0pYywZUq0hvFm9zIBn_CVfLdcjtsq_Ocj3_zY
- refs/r15/strips.jpg (229 KB): https://motionsmith.miftahul.com/api/files/9e3a1735-5a62-428b-b193-db516badfdbb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=y06o6rs14MOMcu4qh3sy2gBpxemKiUQsUIEb_p6m5qM
- refs/r15/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/a6ef4369-ed19-498d-9566-d89c1a16e213?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=heVoNxlpH6QkOnKEflAlem0PF0MoUnAxBzmJ_QOsUEA
- refs/r15/track.json (4 KB): https://motionsmith.miftahul.com/api/files/638a17fc-3110-4d46-b63e-930ebf23a142?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=5aeo1htkUxkdU5tIruFoUq9ZelX321vP5W17K-6Preo
- refs/r16/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/ab0d45e4-08c4-4d49-a291-5a627447e6c1?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=mQWDkGEE3IGdDYidzcy87QUMEmlbvPRYs_ovnBjbNsA
- refs/r16/info.json (1 KB): https://motionsmith.miftahul.com/api/files/77e1237f-b05f-4156-9b3b-0cf4f9d50a7d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=tB-uGpHmF8pKOTv3c4hH5yMI75zACpLNuFAxit2ZcNA
- refs/r16/motion.json (4 KB): https://motionsmith.miftahul.com/api/files/c95b6eb6-51a0-409e-8ea9-18da0215e52e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=pom3k4KcA7cpLTZmZ1nitEMBzEVNMwDhkDhRRUEQmzs
- refs/r16/sheet.jpg (267 KB): https://motionsmith.miftahul.com/api/files/2d06870c-d9f0-4a8e-99c9-4f5068e1cd55?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=3UHBvwn0RMvBNwiWvaJTFw7XtrpgXjPvTVbr_lPvZrg
- refs/r16/strips_only.jpg (148 KB): https://motionsmith.miftahul.com/api/files/78c9fff2-5835-4e1b-bfa1-280d22ac4adb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=KuRJqAEUHJSK2-8AVhxpPP6zX3u0KY94NFcHIWsLklE
- refs/r16/strips.jpg (266 KB): https://motionsmith.miftahul.com/api/files/d95f355f-a25b-48c6-9681-8479cdc9446e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=MA9AVu0u1x_-Kl0sxtuLavk62m7pKM3uC6UjRbWTmtw
- refs/r16/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/1b1226bd-0d4f-41aa-83e6-d9eee71fa39f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Bd7necqTmtrhmNsr_r3kaBnKolHFdaLVvHMzHg_D5i8
- refs/r17/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/92dea034-ba2b-4455-b30a-167b195755a3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=zaE5VpTGDEn8rw9My-RPsMEq1OTVKoSr8f-Q5KUeGZw
- refs/r17/info.json (1 KB): https://motionsmith.miftahul.com/api/files/ef91f9ce-29eb-4f32-b157-8493138a69aa?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=DZVIxjJo3p0HhFO5ZVeaxwgyHQjAtXShnv8sG2bxaJA
- refs/r17/motion.json (5 KB): https://motionsmith.miftahul.com/api/files/08cf95ae-34e7-4b49-9910-20ec72f6ac7d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=OX8mSa4MtQ3YOrqpp9Q7L6VyAGnlAfxVXEdL2SrgjH8
- refs/r17/sheet.jpg (1.5 MB): https://motionsmith.miftahul.com/api/files/5f3d69b0-99e8-4b63-a6c2-2536e44fa83c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=eZ7Hx34FyrnpvJyhi_4ZtoJp00f06_bxmIjThIYXNfA
- refs/r17/strips_only.jpg (115 KB): https://motionsmith.miftahul.com/api/files/fdd8f582-8601-41c2-9f96-ea5e1473b607?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=KJ4Dz_0idMccbrF5qiXXcduewZscvnCtz20Mhazf2y0
- refs/r17/strips.jpg (1.4 MB): https://motionsmith.miftahul.com/api/files/eb448138-e51c-4bfb-9ba5-afc69abc2081?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=ij-nXX-Ijy0qtmHSDtyAqSQb44mFop9ZpbXpBKFWC9w
- refs/r17/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/5cce0ae1-6ab3-4652-808f-49518783d035?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=qhi1BGFBgHLUqI3la7QUoshFle1XyNtRKbD0X1MfHfI
- refs/r18/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/62e2c868-068a-4a27-b47e-c368a1dbdfeb?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=9yyfLPaS41wHs0d0CqDWe2ieCePsQXDtKbq4VAXpReY
- refs/r18/info.json (1 KB): https://motionsmith.miftahul.com/api/files/e89b808e-c28c-4a52-aeb4-093b2a638e92?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=7leCpR6G_N2dKwSr8vskd8Z5MwSbBkC8OqwoPjLyO2s
- refs/r18/motion.json (16 KB): https://motionsmith.miftahul.com/api/files/90e8c30c-9872-4fe4-8b9c-ec3b6dd14299?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=VWwYq2wZFwm9_tSZdWHQFLtSKzO6EJuq5R7ydWTapbs
- refs/r18/sheet.jpg (675 KB): https://motionsmith.miftahul.com/api/files/5f53bd00-b8be-4e67-b9ac-ab71d66ed850?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=4-EihmIVrYzMsEriv-8aHT7o2KYCM0WiBLxFmWIklss
- refs/r18/strips_only.jpg (41 KB): https://motionsmith.miftahul.com/api/files/c0695155-415d-412d-8381-bd125da19208?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=7E5GBKaHGgzwb012hWjDdFxF8NZifKjZ2lZEv6WJjxo
- refs/r18/strips.jpg (300 KB): https://motionsmith.miftahul.com/api/files/94220452-016d-4b50-a955-f954187c6b7a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=zVdbwO0bJYhiq-H8dFBZNeLv1draM2E450LD4kTGUBQ
- refs/r18/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/875d64b9-935f-49c0-aed2-1c5d1ca29a35?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=naHfLNHmB6WArfR2QIULBw6HxJCfM_wTNgeyDvMc3O0
- refs/r19/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/bdc34d40-b97e-40e0-8536-44908f503ad4?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=lP1qxxAQlhiczZaFKSKihwGTI_gzbxebCKaa79L1f_U
- refs/r19/info.json (1 KB): https://motionsmith.miftahul.com/api/files/7abb708a-f725-4bf1-849f-0ff6c21b8c96?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=8NJ2DbBLeTUWdXU2MNcbkc1zfq1kOYFoP_ggOCn14vc
- refs/r19/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/dc8c6b2c-8fe3-4593-b2fd-f305ad5560ea?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=DFu9EQJY6tA4U5D0-RqLd6T2ycEOtYeGLQ9lKp8pvlc
- refs/r19/sheet.jpg (460 KB): https://motionsmith.miftahul.com/api/files/2bd4c0a3-e54b-46ac-9bfa-b75f09648b2f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=HZuwS9IV3HTkPYhxg63L1opaW-5PInMph0cX-mkJsR0
- refs/r19/strips_only.jpg (72 KB): https://motionsmith.miftahul.com/api/files/36d96c56-83e5-44c3-9beb-4cb0af6ace1a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=IzcAd3_tjX7QSSGhtmJJQpbJTxo1J1hpO_jlMw5n6Ik
- refs/r19/strips.jpg (281 KB): https://motionsmith.miftahul.com/api/files/3d5885e0-4a86-49c4-ba66-5801c90bef52?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=1Fm7SQGodj8EoXf1pq9W9LLN_NhsQYNrOxDlVWjmb5M
- refs/r19/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/2627690a-9e6e-40bc-80cf-596c82feca4e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=siVAy58uMtoUPzzgyTI5FXEqy8URBj8xFvBonSMqkcg
- refs/r20/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/4d3f24c8-3af8-4d7a-b4b9-d004fc605c10?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=E9bxMkiOsQ-U5w8oPpNU48j-AUn0Uco8HjiCxRxGVfA
- refs/r20/info.json (1 KB): https://motionsmith.miftahul.com/api/files/d8627ff3-2256-43c6-9924-39d2213ee92c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=l_poMVyQP5Ip6hH-lYFRWASDFD2JPYeDueBBeA-t1Q8
- refs/r20/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/e33f43ac-69fc-4497-823f-b22c690bdc18?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=_I839ArDt0p5eb-m0P7yc1lEVUPumK-u1IdQXVIdSAM
- refs/r20/sheet.jpg (204 KB): https://motionsmith.miftahul.com/api/files/8048d722-9d7f-4e67-a9d7-587150a97889?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=5CjYDzlfC_5tpRkXAvhv0pG6H43r9GzEGh3V6osGgi8
- refs/r20/strips_only.jpg (87 KB): https://motionsmith.miftahul.com/api/files/f32c4e3b-ff6c-41b5-b608-2ab3bf747fbe?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=iKjXDHvrygep8Hcu1WVe7vGGg1qRM4Ilrg0fOBG9D-M
- refs/r20/strips.jpg (291 KB): https://motionsmith.miftahul.com/api/files/226d642a-4d1c-409d-b102-cab440e91969?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=3pYsI0217UHexveYqe6OnDE94yPzKo65ddIkhGHAVLc
- refs/r20/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/ebb21dca-c9a6-458b-a128-26393e46599e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=-sLer6vBuadhoU0kOWxgEWkyMEci_PEmtjTv2wifLg0
- refs/r21/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/75837c2a-14a3-4b2d-9473-710fe215acf3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=wZS-G5tUswZmA6uyhVT0SwaoycpYLBgqIcNjj6Yxj_I
- refs/r21/info.json (1 KB): https://motionsmith.miftahul.com/api/files/3b461823-3b69-4976-9b63-00fd8684b825?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=g0qbu1BMiM9Z__T7WwHIOHYOZxo7GGwyRZNzlSjz4bc
- refs/r21/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/eb7d8426-d212-467d-8626-d10904f51e91?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=KZ73YgcWN8T2vzYc7C9Wp2flKqkcoyuDdiweFnKJAoE
- refs/r21/sheet.jpg (182 KB): https://motionsmith.miftahul.com/api/files/989a6472-65f7-4415-bad8-0772539558c3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=vVtXlcwhI5twMs7nVC6GlwXbR2M-OsMWCVq4cmiP8CY
- refs/r21/strips_only.jpg (122 KB): https://motionsmith.miftahul.com/api/files/dfc4bf31-c219-43e2-85fc-6aff7b089373?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=VJHG3bgtUkJ_H-YHDJ5_ltzyCR3c1PaUsr1qtEgm8Ck
- refs/r21/strips.jpg (304 KB): https://motionsmith.miftahul.com/api/files/d6078084-0dfe-4280-9104-85b45d3999b0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=zog5FiN_PypA_9StyonbEpAHWOk_qXtkdhRYicQtNjE
- refs/r21/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/1e041dbb-d40d-413d-9b2c-53ed5955a5e8?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=rOnDvJG9OiKu4UGAOgwPCK8amH7QxIZGwrSKElGR4k4
- refs/r22/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/d974a86a-3bc9-4136-8a18-f7eb86800d3a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=We8GS62lQzZrJ25NyLyQi9xu09inGGDe63Qp6UwXkRg
- refs/r22/info.json (1 KB): https://motionsmith.miftahul.com/api/files/c895b0f4-8d50-4c36-935c-46457108f65a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=gb6FKat0L_T1gPMvxkaiH6fcfCCCjDDbI9-_jU0tK0o
- refs/r22/motion.json (4 KB): https://motionsmith.miftahul.com/api/files/c2766290-c5b7-4baa-b71b-1e6ffca49d6b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=iDWJm8RaefWdAa2IcMHU1GxDdhJ_KMsgazzGMdRApfw
- refs/r22/sheet.jpg (504 KB): https://motionsmith.miftahul.com/api/files/10653401-71e1-4095-97ab-f4af27578bb6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=qrtX-dx9scwZq5SenXkhUI1q1uPJKjWy4NizmtSEde4
- refs/r22/strips_only.jpg (33 KB): https://motionsmith.miftahul.com/api/files/fc14f7a3-d8a5-46fc-9ba8-9a9cd9fd60cf?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=6okKft5lGhLz0cOeTsp9yKIfqaS3ivJGJ93TdL-ubrQ
- refs/r22/strips.jpg (263 KB): https://motionsmith.miftahul.com/api/files/b66d9a68-d552-47dc-bfc6-368556d56378?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=JQw234sJmWqqhAoUEL53z4SqRgbrXkzdFvJ6vffUFCA
- refs/r22/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/369691bd-1511-4697-a704-fb053215e1a7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=AktY6e7s-2RW6uexEJL0roBqmou0aqd9WE1xgaLP_nk
- refs/r23/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/3b594fde-d54b-4249-b146-02e360e7bb70?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=3CWhjmBLzj3rV1yAY803redwFRfrvefxfqAvIMBRCmc
- refs/r23/info.json (1 KB): https://motionsmith.miftahul.com/api/files/ca3d1f54-11ba-412a-a06c-5f74cd012de5?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=QoEMtVvWpVcOLT-gTKqcCHJThBITp8NQDRp8P-_ONRQ
- refs/r23/motion.json (23 KB): https://motionsmith.miftahul.com/api/files/bbe9e8f2-f505-4e79-9a52-0204df84ddd2?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=ZO-MbIPjmVs3N1mSVs2Mi1Je8UpEnslp4Q4l4XeRGuE
- refs/r23/sheet.jpg (1.2 MB): https://motionsmith.miftahul.com/api/files/6ac6cb3d-6af5-46a2-b6e5-81c9e3949d67?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Hrf37f0429GwNDVL6WyCBWmhcQjz72YCDO-0k0keN7c
- refs/r23/strips_only.jpg (46 KB): https://motionsmith.miftahul.com/api/files/d0ad0f58-9dda-4e08-87ab-d89fa3519f85?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=dSIoTiH1UeByCqAaDovT7MeWR9WMe2ghFU5CVZlptA8
- refs/r23/strips.jpg (574 KB): https://motionsmith.miftahul.com/api/files/dc57e6d6-4a1c-43f7-8f9a-1e9beb7f41d3?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=DJ_yNp8-85in4THkfYtg6xalvS8ua2ydxEmQZ053rLI
- refs/r23/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/e7c7a550-22e6-4921-8dd6-403c8c4165b0?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=o51cWu_S4urZrV9A_g2pKGIx3H7XhkgUFUA6W739YDo
- refs/r24/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/9e0b1f75-53ef-4ffb-9274-a7fb0c362d2f?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=1JAm7KvLTE8LZFeZ5rywkHxq-VJc40527WCKsAOUhpA
- refs/r24/info.json (1 KB): https://motionsmith.miftahul.com/api/files/a1b34984-6ca1-4b14-aca9-403ee07efb75?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=HN5IrzywTTPlHgfKPY-QTo_PkQ7yPuYVAK10dUtT--k
- refs/r24/motion.json (2 KB): https://motionsmith.miftahul.com/api/files/b479450d-27ee-4b4a-bac4-387327ff7648?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=SduldE-hBt0w2GRl-iGkZ6dItzWmDvURwTKUvj--tG0
- refs/r24/sheet.jpg (149 KB): https://motionsmith.miftahul.com/api/files/bf3e6a52-c740-4329-9cb4-3c814d10b405?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=bLf_ysMzNVHC8TkAI4ylUTJSYhktyGoKmEhOd5r1KE4
- refs/r24/strips_only.jpg (83 KB): https://motionsmith.miftahul.com/api/files/18b79f6e-d714-4eac-8727-02db2831703c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=TU5eM0s-ynaCwAjNtha-sbvpwYpicbZDk4mgwcOcnjY
- refs/r24/strips.jpg (231 KB): https://motionsmith.miftahul.com/api/files/ead72741-8957-4128-9d63-eb3151dd9a62?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=VGRUr8CvL7l8opq-98J4XrDZPOXhaXjQUp2A1g3exPg
- refs/r24/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/d9ff5bb7-8092-49e3-94e1-b7f32b9d5eee?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=lJjveBv9mTiy-0nyuPn_a9qDFTIWMXe_oqRvd2MYaPI
- refs/r25/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/c09bad63-bc79-4da4-aee4-46ae727a03bf?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=qGxc9Z5n6tpWAFgr13LkQ8GeEXyFzVNjZuV5p7AcW9Y
- refs/r25/info.json (1 KB): https://motionsmith.miftahul.com/api/files/c767130a-e8af-477f-8969-6c68e2c67741?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=BZ-OlOlmO1t6IeJ8dk0790c4cKcwVJLt-_KErkVISDg
- refs/r25/motion.json (7 KB): https://motionsmith.miftahul.com/api/files/f8c2289a-70cc-430e-af9a-3d0abf8fc435?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=j1n1UpkmUlYJ8tuKCa0SWQZ8tZ4mKlJDojmczTWAHaU
- refs/r25/sheet.jpg (1.1 MB): https://motionsmith.miftahul.com/api/files/19b4f6ed-0c0e-41aa-a66c-1678d76c6e5b?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=3CI4M-EspuSMHLsObh3glIsRN59fuXlYRd-0SG52S84
- refs/r25/strips_only.jpg (53 KB): https://motionsmith.miftahul.com/api/files/1e7cd9ba-d5c0-4015-850b-9f351810bf1d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=mYpUdKAvvjx0wwu5MS-Nbyp-dSxyQvN0PvZT2CEqK9w
- refs/r25/strips.jpg (497 KB): https://motionsmith.miftahul.com/api/files/b83a19f4-ee54-4e05-a2bd-081f184969ef?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=jIlteeSIeEq2w1l3i4J-hRzBJjcYZr2TxGnoBvIcvTU
- refs/r25/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/a57085d8-423b-491a-ae8c-7d8928c41aea?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=_B_M4CamxIFu8QdEF1luJgTAMVsCKEHfwlpBeEgrAIg
- refs/r26/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/3d792044-d5c7-485b-9c0b-3c311ecd1927?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=xpo3KAgnuFDcNrt6MJsz1Fw28YSZOXAtfcecdRHu7ao
- refs/r26/info.json (1 KB): https://motionsmith.miftahul.com/api/files/b73c3b75-c229-4f2c-bdb5-1d9092140b5e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=jj-8ci5kdh5wGApcvRbPWA8bV3DI2n6ntIpJqMgfA8A
- refs/r26/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/4304cf5a-3286-40aa-91a1-1ea91661a276?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=E_evj3Ks7EtRcCot2jhRUjQLo0Ueg2XnwsfbJVBu9p0
- refs/r26/sheet.jpg (317 KB): https://motionsmith.miftahul.com/api/files/ce64e958-0156-48d8-8fa9-33a5e143df35?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=hUBQmf6Qr089SBy9yL5LrIs-spExaJ9pDXTrYTb9Hzs
- refs/r26/strips_only.jpg (92 KB): https://motionsmith.miftahul.com/api/files/6e6904b2-eeaf-4f26-b501-9da2c78cb11a?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=wlqc88CDjIr4NWTTDF1D8AmW_AWdeDmSxMCwVQdrPEk
- refs/r26/strips.jpg (409 KB): https://motionsmith.miftahul.com/api/files/9afcc270-1a69-48c7-9d29-4eca8f7eab4c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=hBmYobLXG6jSwpV7LeiQFhNUt1QiRoDcTMAAWhILGTs
- refs/r26/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/9c49ecd0-e90d-4e9d-8b56-217c5f1b510d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=Xx2m7EYbWhf1J635W-62qG6FPnZdGrGTY7A_Ukd0heU
- refs/r27/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/52260c48-d8a4-4bf9-aad1-dc97e03a79aa?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=HVD0lz7hE3Bu7Zfoj2XYtuDMj_eZ5l5VzTacCVaXxJA
- refs/r27/info.json (1 KB): https://motionsmith.miftahul.com/api/files/cdd44d74-42de-4991-9a9a-aceabf40092d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=_yh2msPdmQJFM16sHqSWYSg7yEcfy-IFyk8s-M3jgDc
- refs/r27/motion.json (3 KB): https://motionsmith.miftahul.com/api/files/46a1c87a-bfa0-47d7-b7d2-747786c56d30?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=zL2VyWU9qM3pMOHeLd53LqoEWm09uiYsA6-v7w3j5Lw
- refs/r27/sheet.jpg (191 KB): https://motionsmith.miftahul.com/api/files/38aed749-d86b-4a80-acca-c9d9b655ebc6?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=yjPWzqVp8sJMLuvwMlQTQuBDHwgxL6wRFeLXmXTkARo
- refs/r27/strips_only.jpg (84 KB): https://motionsmith.miftahul.com/api/files/0b5856ce-099c-4246-9f71-0fe11c317087?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=DXlMyClw1a8ak4BhbIZo997hnCXQFakKKyM_e6rXE4w
- refs/r27/strips.jpg (275 KB): https://motionsmith.miftahul.com/api/files/af7301b7-aab9-4f52-b072-976f4fcd259e?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=YZvJ9nYs6zkusbV_s20m7_h1GOwQGlNzU_xz2mvKi6U
- refs/r27/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/eca485ac-8690-49cc-b4cd-807e3f32321c?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=WacHjyLQDU5F20zVrRf4ZUn0slqbbCicWGePW_dQQOA
- refs/r28/cuts.txt (1 KB): https://motionsmith.miftahul.com/api/files/61af707f-ecd2-406e-865e-1a5a4bb0e585?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=iNxSj4BjBMKlmwhvEdcDHbvFR94r3h3OLK-ZYRsSrVg
- refs/r28/info.json (1 KB): https://motionsmith.miftahul.com/api/files/9778cb4c-acad-4126-8c0d-a8e7efc6c6db?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=RwL0Xm3UIvmOyI47P7waYBs261RW1QuBNKbeEdFmIMQ
- refs/r28/motion.json (10 KB): https://motionsmith.miftahul.com/api/files/d27ef616-9232-488b-be25-0b42ed364bbc?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=P46bphyh6rprQ_vx8MbipSqipcrYk2LF4VpNNqX0-54
- refs/r28/sheet.jpg (1.9 MB): https://motionsmith.miftahul.com/api/files/b8c9e853-b78f-4424-a26f-de3ec3f3be32?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=btOwdcRpCt6tWwasBk7t_CIGnBFHD5C2PqgfKMzBYRo
- refs/r28/strips_only.jpg (66 KB): https://motionsmith.miftahul.com/api/files/04b3ecf0-9fa1-4a31-a377-c408226bcb2d?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=8VRhstYnYREJk1kuFiN_1O4a4_Jlx_VUA-Vq6xdIn3w
- refs/r28/strips.jpg (819 KB): https://motionsmith.miftahul.com/api/files/1c1b6a99-0e7c-44ff-8368-1cc13f183a77?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=DQ3Gsmks1M94DqfchYQGDLlYy7IXtxKdcKsHK1TSo6Q
- refs/r28/strips.json (1 KB): https://motionsmith.miftahul.com/api/files/50f060d0-f2e7-4873-a76a-0910ea3072f7?u=97fa189e-453a-436e-ae92-dda0f115b885&exp=1796862447&sig=trjs1qNuOPi32PgG5tPvNlWOaiiRvFm5y6wauc4PnXU

macOS / Linux: curl -fsSL "<link>" --create-dirs -o "assets/style/saas-launch/<path>"
Windows: New-Item -ItemType Directory -Force (Split-Path "assets/style/saas-launch/<path>") | Out-Null; Invoke-WebRequest "<link>" -OutFile "assets/style/saas-launch/<path>"
Companion: download_file with the link and that path.

Gallery page for the user: https://motionsmith.miftahul.com/styles#saas-launch
