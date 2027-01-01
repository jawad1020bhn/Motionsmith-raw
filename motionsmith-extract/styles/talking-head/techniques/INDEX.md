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
