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
