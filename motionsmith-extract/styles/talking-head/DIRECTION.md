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
