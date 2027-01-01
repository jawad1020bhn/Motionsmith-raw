# caption-system: Caption system (one look per video)

category: **text** · cost: **low** · seen in: r01 r02 r04 r05 r06 r07 r08 r09 (8/9) · impl: -

Merged from per-reel ids: captions, mixed-font-captions, pop captions, small centred captions.

## What it looks like (frame by frame)
1. Spoken words appear 1-4 at a time in one fixed place (chest height over the body, or just under the mouth).
2. Each card cuts in on the syllable; one keyword per card gets the accent (colour, weight or size).
3. Variants seen: pop-scale colourful words (r07), mixed 2-3 fonts with outline keyword (r04), calm small white grotesk (r06, r09), keyword in purple/yellow (r08).

## When to use
Every talking-head video: captions are how 80% of viewers watch (sound off).

## When not to
Two caption looks in one video; captions covering the mouth or props; tiny 2-3% captions (r06, r09 were too small).

## Numbers (read from the refs' sheets, strips and tracked curves)
- 1-4 words per card; card duration = spoken phrase (~0.3-0.9 s)
- keyword accent: one per card at most
- size: 4.5-6% of frame height on 9:16 (choice above the refs, which ran 2.5-4%)
- entrance 80-150 ms pop (scale 0.9 -> 1.0) or hard cut

## Build notes
- words come from the transcript with word timestamps; group by phrase, not by fixed count
- safe area: keep captions between 55% and 75% of frame height on 9:16 (clear of the platform UI)

## Combines with
giant-word-behind, label-tags-around, graphic-beat

## Sound (see sound.md)
- none per word (voice carries it); a soft tick only on the keyword pop if the mix is sparse
