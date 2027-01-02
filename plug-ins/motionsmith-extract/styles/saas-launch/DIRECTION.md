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

