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
