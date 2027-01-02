# Self-review (before showing anything to the owner)

Make contact sheets with `node lib/review.mjs` (beats / every / scrub modes) and measure the render. Fix and re-render until
the score is >= 80 and no anti-slop item is hit.

## 1. Contact-sheet checklist

Beats sheet (one frame per beat):
- [ ] Every beat has ONE clear focal point; you can say what it is in 3 words.
- [ ] Accent colour appears only on the thing that matters in each frame; no second accent.
- [ ] Body text >= 4.5% of frame height (16:9) / >= 3.2% (9:16); hero words 45-65% (16:9) or 60-85% (9:16) of width.
- [ ] Copy is spelled right (read every string aloud).
- [ ] The through-line object is visible in the hook, the middle and the logo.
- [ ] Sub-look is consistent: same stage colours, same type family, sentence case.

Every-N sheet (every 4th frame) and motion strips:
- [ ] Scene changes are morphs / camera moves / floods; hard cuts only between chapters.
- [ ] Fast moves have motion blur; nothing teleports without blur.
- [ ] Each move reaches ~70-90% by a third of its time, then settles (no linear UI moves).
- [ ] No frame is fully static for > 2 s mid-video or > 1.5 s at the end (background drift counts).
- [ ] Text never overlaps a transition edge mid-read (iris/flood edges cross text only while it is leaving).

Sound:
- [ ] No music anywhere.
- [ ] Every designed event has a sound or a deliberate silence; whooshes lead, clicks on the frame.
- [ ] One climax, at least 5 dB louder, with ~150 ms of silence after.
- [ ] Master measures -16 LUFS (+-1), true peak <= -1.5 dB (`ffmpeg -af ebur128`).

## 2. Target stats (with tolerances)

| stat | target | tolerance | refs (17) |
|---|---|---|---|
| duration | 12-25 s | up to 30 s if the brief needs it | median 17.8, p25 12.3, p75 40.1 |
| move median | 250 ms | 200-400 ms | median 250, p25 200, p75 396 |
| still ratio | 0.35 | 0.25-0.50 | median 0.38, p25 0.27, p75 0.55 |
| shot length median | 1.2 s | 0.8-2.0 s | median 1.2, p25 0.78, p75 2.0 (n=272) |
| longest hold | <= 3.5 s (choice) | no static frame > 2 s | refs up to 10.8 s (flagged dead) |
| shots per second | 0.75 | 0.5-0.95 | median 0.77 |
| hits per second | 1.4 | 1.0-2.0 | median 1.1, p75 1.5 (n=6) |
| signature move length | 450-900 ms | | median 620, p25 458, p75 875 (n=101) |
| hook first change | <= 1.3 s | | median first shot 1.27 s |

Measure: `python <skill>/scripts/analyze_ref.py renders/previews/<file>.mp4` on our own render gives motion.json (move and
still stats) and cuts; count SFX events from the cue sheet.

## 3. Anti-slop list (any hit = fix before showing)

- Music, or SFX that sound like a music loop.
- Template slideshow: fade/cut between flat slides with centred text.
- Two or more accent colours; rainbow gradients on UI.
- Generic SaaS clichés: floating random 3D blobs with no meaning, fake dashboards full of lorem ipsum, stock handshake.
- Tiny captions, long sentences on screen (> ~6 words at once), typos.
- Every line animated the same way (alternate blur-in / type-on / hero rise).
- Bouncy springs on everything (> 2 big overshoots per video).
- Spinner for "AI working".
- Logo fades up from nothing at the end, unlinked to the story; dead end-card hold.
- Glow and bloom on non-active elements.
- Whooshes on every move (no whoosh on slow pans, r04).
- Copied artwork, logos or copy from a reference (copy techniques, never artwork).

## 4. Scoring rubric (100 points)

| area | points | full marks when |
|---|---|---|
| Story clarity | 20 | the product's one job is obvious with sound off; beats in a sensible order |
| Continuity | 15 | morph chain / camera ride carries scenes; through-line object reads |
| Motion quality | 15 | easing matches the style tokens; blur on fast moves; settles feel calm |
| Typography and readability | 15 | sizes above minimums, one accent word per line, no typos, clean hierarchy |
| Colour discipline | 10 | one accent, sub-look consistent, alert colour at most once |
| Sound design | 15 | density in range, leads correct, one climax + silence, -16 LUFS, no music |
| Originality | 10 | at least one twist from DIRECTION.md section 7; not a copy of any single ref |

80+ = show the owner. 65-79 = fix the lowest area first. < 65 = re-plan the beat sheet.
