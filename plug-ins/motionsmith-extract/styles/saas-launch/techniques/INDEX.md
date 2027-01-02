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
