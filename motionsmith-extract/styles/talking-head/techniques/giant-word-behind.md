# giant-word-behind: Giant word behind the talker

category: **text** · cost: **medium** · seen in: r04 r05 r07 r01 (4/9) · impl: -

Merged from per-reel ids: giant-word-behind, word-card-behind, 2026 behind.

## What it looks like (frame by frame)
1. The hook word (or the year/number) fills the frame BEHIND the talker, who is cut out in front.
2. It scales down from ~1.3x and settles in ~0.5 s, then holds while he talks.
3. Variant: a dark card behind the talker that swaps one word per beat (r05).

## When to use
The hook, and once more on the main turn.

## When not to
More than twice per video; without a clean cut-out (edges ruin it).

## Numbers (read from the refs' sheets, strips and tracked curves)
- word 40-60% of frame height (r04 WHAT, r07 2026)
- settle ~500-700 ms ease-out
- swap rate on word cards ~0.3 s/word (r05)

## Build notes
- needs a person matte (rotoscope or AI segmentation); render word layer between background plate and person

## Combines with
caption-system, presenter-cutout-stage

## Sound (see sound.md)
- low hit on the settle
