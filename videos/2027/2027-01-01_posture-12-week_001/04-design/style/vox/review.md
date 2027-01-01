# Self-review (before showing anything to the owner)

Make contact sheets (beats / every-N / motion strips) and measure the render. Fix and re-render until the score is >= 80
and no anti-slop item is hit.

## 1. Contact-sheet checklist

Beats sheet (one frame per beat):
- [ ] Each beat has ONE hero object and at most ONE loud display word; say both in 3 words.
- [ ] Red appears on one thing per frame; yellow/gold only as a mark; no other accent.
- [ ] Facts are objects (tag, label, card, chart, date on a wall), not floating captions.
- [ ] Narration >= 3.2% of frame height (9:16) / 4.5% (16:9) (choice); key word ~3x connectors; blocks 45-70% of width.
- [ ] Every string spelled right, labels included (r04 "paster").
- [ ] The video ends on a held card with the payoff line (not black, not mid-sentence, not a product card).
- [ ] Sub-look consistent; the other look visited for at most 1-2 beats.
- [ ] Pictures match each other (one STYLE LOCK, same light side and grade); no AI text/letters inside any picture.
- [ ] Every cut-out clean on dark and light: no green fringe, halo or holes; shots move 3+ layers at different
      parallax, not one flat image zoomed.
- [ ] Props have contact shadows, slight rotation, consistent light direction; grain on every frame.

Every-N sheet and motion strips:
- [ ] Moving by 0.3 s (6/6 refs).
- [ ] Inside chapters scenes change through a shape (window, dot, hands, object); hard cuts only between worlds.
- [ ] Every hold has a push or drift; no static frame > 1.5 s.
- [ ] Designed shots step on 2s (or whole reel at 16 fps); live inserts on 1s; fast moves have motion blur.
- [ ] Pull-backs and card flights are front-loaded (60-75% done by ~30% of the time), not linear.
- [ ] Words appear within 2 frames of their VO timestamp.
- [ ] Highlighter steps land on spoken words.

Sound:
- [ ] No music. Bed (if any) is non-musical ambience.
- [ ] Every world change has the dip-then-hit; no sound without a picture event.
- [ ] No per-word ticks; twist_hit is the loudest event, 3 dB+ above the rest.
- [ ] -16 LUFS (+-1), true peak <= -1.5 dB.

## 2. Target stats

| stat | target | tolerance | refs (6) |
|---|---|---|---|
| duration | 20-30 s | 15-40 s | median 15.7 (r05 once), p25 12.3, p75 34.1, max 40.9 |
| first move | <= 0.3 s | | 6/6 by 0.3 s |
| move median | 700 ms | 600-950 ms | median 700, p25 630, p75 933 |
| signature move | 767 ms | 667-1000 ms | n=33, median 767, min 330, max 2233 |
| still ratio | 0.17 | 0.06-0.40 | median 0.174, p25 0.08, p75 0.398 |
| shot length median | 2.3 s | 1.7-3.2 s | median 2.26, p25 1.71, p75 3.22 (n=53); max 5.67 |
| shots per second | 0.42 | 0.34-0.50 | median 0.42 |
| hits per second (with VO) | 0.5 | 0.4-0.8 | median 0.435, p75 0.69, max 0.8 |
| hits per second (no VO) | 0.9 | 0.7-1.1 | choice |
| world-change dip | 300 ms before the hit | | r03 x5, r04 x2 |
| loud display words per scene | 1 | max 1 | r02 rule |
| accent colours | 1 red (+ marker yellow) | | 6/6 red |

Measure the render with the skill's analyze script (motion.json: moves, still ratio, cuts); count sound events from the
cue sheet.

## 3. Anti-slop list (any hit = fix)

- Music, or a bed that sounds like music.
- AI-image slideshow: flat plates with a subtitle bar and cross-dissolves.
- Floating digital text where a paper object should be (no tag, no label, no light).
- Perfect vector marks: highlighter, tape, stamps and chart lines without texture/wobble.
- Smooth 60 fps everything; linear Ken Burns zooms; dead holds.
- Two loud words in one frame; rainbow type; second accent colour.
- Product plug / CTA card in another look, subscribe buttons, glowing eyes, clip-art caricatures.
- Typos, tiny unreadable narration, ending on black or mid-sentence.
- Ticks under every word; hits with no picture event.
- AI fakes of real people as "archival" photos; copied artwork or copy from refs.

## 4. Scoring rubric (100 points)

| area | points | full marks when |
|---|---|---|
| Story clarity | 20 | the VO's point is clear with sound off from the on-screen words and objects alone; twist lands |
| Facts as objects | 15 | dates, numbers, names, proof are physical (tags, cards, charts, lit walls, marks) |
| Continuity | 15 | shape-chain doors inside chapters, hard cuts only for worlds, camera never dead |
| Motion and texture | 15 | easing matches tokens, on-2s scheme consistent, blur on fast moves, grain/light/shadows |
| Typography | 15 | two voices, one red word, sizes above minimums, words on VO timing, no typos |
| Sound | 10 | dip-then-hit on worlds, density in range, twist loudest, no music, -16 LUFS |
| Originality | 10 | 1-2 twists from DIRECTION.md section 7; not a copy of any single ref |

80+ = show the owner. 65-79 = fix the lowest area first. < 65 = re-plan the beats.
