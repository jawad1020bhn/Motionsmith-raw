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
