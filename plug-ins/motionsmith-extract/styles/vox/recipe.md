# Vox Explainer

Voice-led explainers of 15-40 s, vertical first. The story is told with paper and print: archival photos and
polaroids that fly onto a desk, numbers on paper labels, torn name tags, chart cards that draw themselves, a
highlighter on the key words, and one red word per line. Scenes pass through each other (a window, a dot, a
painting), the camera always leans in, and designed shots move on 2s for a handmade feel. Sound is effects only (no
music): low hits on new worlds, paper and air for objects, nothing under the words.

## Taste library (show it first)
`taste/` holds small stills of the strongest shots from this style's reference reels; `taste/index.csv` lists each one
(id, category, reel, time, what it shows). Categories: 3d-camera, data, logo-end, map-archive, other, transition, type, ui
(v001-v035) and, from v2.2.0 (v036+, picked by eye), hook-title, ai-scene, paper-desk, news-doc, flat-colour, data, end.
1. Before planning, pick 3–5 frames whose category and look fit the user's brief, show them (full paths, numbered, one
   line each on why) and ask which one is the main look. Wait for the pick.
2. Write the picked ids in TASTE.md §2 with what to take from each: light, colour, type, density, camera, transition.
3. When building, open the picked frames again and compare the storyboard frames against them.
They are taste targets only: never copy their text, people, logos, products or topics.

Built from 22 analysed reference explainers (history and origin stories, art backstories, money stories, news-documentaries, AI-scene and flat-colour list promos; r07-r22 added in v2.2.0).

## The contact sheet (frames.jpg)
20 settled frames from the reference reels, each labelled with reel, time and the technique family it shows. It is
the quality bar: match its picture richness (real-looking period pictures, depth, light, one red accent, type set in
the scene). Never copy its topics, people, compositions or text; make your own for the user's topic. Some refs show
real people; that is not a licence to generate a real person's likeness (ASSETS.md). For motion, read the family's
technique file and `refs/rNN/` (full 4 fps sheets, strips, tracked curves).

## Looks
- **paper-desk**: top-down grid paper or themed cloth, props, window light.
- **cinematic-archive**: period scenes, a lit wood corridor, sepia and black-and-white archive photos.
- **editorial-poster**: dark posters and cream paper posters, condensed caps, red serif.

## Typical story
hook -> who/when -> context -> mechanism -> scale/data -> twist -> payoff line.

## Where to start (for the AI)
1. Read `DIRECTION.md` fully (principles, beat guide with frequencies, twist menu, never-list, planning steps).
2. Write the voice-over first; its word timings drive everything.
3. Open `techniques/INDEX.md`, pick 6-9 techniques, read their files.
4. Use the numbers in `style.json` (palette, fonts, easing, timing, rhythm, sfx events).
5. Plan the pictures with `ASSETS.md`: write the prompts, the user generates them, cut them into layers with
   `lib/layerize.py`. Plan sound with `sound.md`; build with `lib/`.
6. Check the result with `review.md` before showing anything. `cases/` has the 22 reference breakdowns.
