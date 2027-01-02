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
