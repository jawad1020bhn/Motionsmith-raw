# Sound design: SFX only (no music)

Music is forbidden. Sound = short designed effects on picture events, plus an optional quiet ambience bed (room air,
paper) that is NOT music. This file is the design: which kind of sound each event gets, how loud, how early, how
dense. Event ids, gains and leads are in style.json -> sfx.events. Sound files are not part of the style: pick any
sound of the right kind for each event.

## Philosophy

- **The voice carries the words.** No sound under each word, typed letter or caption (r02, r04). Only the FIRST word of
  a new text layout may get a low thump (r02 33.8).
- **Dip, then hit.** Before each new world, pull the bed (and nothing else plays) down for ~300 ms, then land a low hit
  on the cut. r03 does it five times (3.3, 15.4, 20.5, 25.1, 32.5, dips to -27..-29 dB); r04 twice (2.45 after -26.7 dB,
  9.43 after -33 dB). The silence is what makes the hit big.
- **Low for worlds, bright for things.** Low booms/thumps = new place, landing, weight. Bright ticks/swishes = paper,
  metal, tags, splashes (r02, r03). Airy whooshes = objects swinging or sliding (r04).
- **Hits sit on the picture.** Most hits land on the frame (0-30 ms, r04). Only things that fly lead: cards ~250 ms
  (r02), spins, digits and irises ~140 ms (r06, r05, r03), marker ~200 ms (r03, unclear).
- **The twist is the loudest moment.** One bright twist_hit after a dip (r05 2.05) or the whip boom (r02 2.64 was the
  strongest transient in its reel). Nothing else within 3 dB of it.
- **Every sound needs a picture event.** r04's strong hit at 14.35 lands on nothing: never.

## Density

- With VO: **0.5 hits/s, tolerance 0.4-0.8** (refs median 0.435, p25 0.4, p75 0.69, max 0.8, all with VO + bed).
- Without VO: ~0.9 hits/s (choice): add soft paper/air details so the picture is not silent (r02 case advice).
- Count distinct events only (a highlighter sweep = 1, a 3-tag pop = 1).
- Leave at least one 1-2 s stretch per 10 s with only voice and bed.

## How to pick (match the sound to what the picture DOES)

- **Enters a new world** (hard cut, iris into an archive, blur cut, return to home base) -> `world_hit` after the dip.
- **Whips between worlds** -> `whip_boom`. **Flashes white** -> `flash_hit`. **Inverts** -> `invert_boom`.
- **Turns the story** (colour drain, "he said no") -> `twist_hit`, once.
- **Flies in** (polaroid, card, frame) -> `card_whoosh` early, `card_land` when it lands.
- **Slides on paper** -> `paper_swish`. **Swings/slides into place** -> `air_whoosh`.
- **Zooms through / pulls back mid-video** -> `zoom_whoosh`. **Spins** -> `spin_whoosh`. **Drops** -> `drop_whoosh`.
- **Iris** -> `iris_tick` or just the dip; if it enters a new world use `world_hit`.
- **End of a push before a cut** -> `push_end`.
- **Marks** -> `marker`. **Tags pop / chart line starts** -> `tag_tick`. **Stamps** -> `stamp_thud` (choice; unclear).
- **Digits roll** -> `digit_tick`. **Word flips** -> `word_flip_tick`. **New text layout** -> `first_word_thump`.
- **Caption on a photo** -> `caption_tick`. **Script writes** -> `write_scratch`. **Typewriter** -> `type_keys`
  (unclear in refs; r03 pulls the bed down instead, which is also a good choice).
- **Detail moving inside a still scene** (planes, microbes, fluttering bills) -> `detail_air`.
- **Cut into a collage world** -> `swell` (lands ~150 ms after the cut, r06).
- **Live insert** -> `live_foley`: the action's own sound (water, door) on the cut (r03 splash).
- **Slow pushes, drifts, word reveals, grain, light** -> silence.

## Event map

`lead` = how much earlier than the picture event the sound's sync point lands (negative = after). Sync "attack" aligns
the sound's start; "peak" its loudest point; "first key" the first keystroke.

| event | gain dB | lead | sync | when |
|---|---|---|---|---|
| world_hit | -8 | 0 ms | attack | new world after a cut / iris / blur cut, after a ~300 ms dip |
| whip_boom | -6 | 0 ms | attack | whip-blur world change (low boom + short air) |
| flash_hit | -8 | 0 ms | attack | white bloom / flash frame into a new paper scene |
| invert_boom | -6 | 0 ms | attack | one-frame invert flash mood change |
| twist_hit | -8 | 50 ms | attack | the turn; loudest hit of the video, after a dip |
| card_whoosh | -10 | 250 ms | peak | photo / polaroid / frame flying in |
| card_land | -10 | 0 ms | attack | card or paper lands on the desk |
| paper_swish | -14 | 0 ms | peak | photo slides, page turns, drop-outs |
| air_whoosh | -16 | 0 ms | peak | object swings or slides into place |
| zoom_whoosh | -10 | 0 ms | peak | zoom-through, push-through, mid-video pull-back |
| spin_whoosh | -10 | 140 ms | peak | spin wipe |
| drop_whoosh | -12 | 0 ms | attack | word or prop drop |
| iris_tick | -12 | 140 ms | attack | iris (or just the dip) |
| push_end | -14 | 260 ms | attack | end of a push, before the cut |
| marker | -16 | 200 ms | attack | highlighter / marker (unclear) |
| tag_tick | -16 | 0 ms | attack | tag pops, chart line starts |
| stamp_thud | -12 | 0 ms | attack | ink stamp (choice; unclear in refs) |
| digit_tick | -14 | 140 ms | attack | number / date rolls in |
| word_flip_tick | -18 | 30 ms | attack | split-flap word flip (unclear) |
| first_word_thump | -10 | 0 ms | attack | first word of a new text layout, display word slam |
| caption_tick | -16 | 0 ms | attack | caption on a photo (unclear) |
| write_scratch | -18 | 0 ms | attack | script / pen write-on (unclear) |
| type_keys | -18 | 0 ms | first key | typewriter burst, one take per burst (choice; unclear) |
| detail_air | -18 | 0 ms | peak | moving detail in a still scene (unclear) |
| swell | -10 | -150 ms | peak | cut into a new collage world (lands after the cut) |
| live_foley | -12 | 0 ms | attack | live insert's own sound on the cut |

## Bed and voice

- Bed (optional): a quiet non-musical ambience matching the world (room air, paper room, wind in a field). Dip ~12 dB
  (choice) for 300 ms before each world_hit / twist_hit, then back over ~150 ms with the hit.
- Change the bed's character with the world (warm room -> cold stone) on the hard cuts.
- VO stays on top: effect peaks ~6-10 dB under VO peaks (choice). Place hits in VO gaps where possible; never duck the
  voice for an effect.

## Layering and mix

- Max 2 layers per event (e.g. card_whoosh + card_land; whip_boom = boom + air).
- Never two whooshes within 250 ms; drop the weaker.
- Repeated paper/tag sounds: vary pitch 0.94-1.06 and rotate 2-3 sounds.
- Master -16 LUFS integrated, -1.5 dB true peak.
