# live-insert: Live inserts (hands, actions, cutaways)

category: **composition** · cost: **high** · seen in: r02 r03 r07 r10 r18 (2/6) · impl: none planned (build from the notes below)

Merged from per-reel ids: one-word-caption-table (hands), topdown-live-insert, side-scroll-walk (character), fisheye-today-cutaway, rack-focus-gate.

## What it looks like (frame by frame)
1. Top-down hands doing the described action on a table, small italic serif word captions swapping under them (r02 hands with a bone and bristles, 4.5 s).
2. Top-down sink, hands rubbing together; ends in a black iris growing from between the hands (r03).
3. Courtyard gates swing open with a rack focus to the subject (r02).
4. Modern man brushing his teeth in fisheye as a funny 'today' cutaway (r02; use once at most).

## When to use
The mechanism beat ('how he did it'), and one 'today' cutaway if the story needs it.

## When not to
As filler. More than one cutaway in a different camera language.

## Numbers (measured in the refs)
- hands insert 2.8-4.5 s (r02, r03)
- gate 1330 ms push + rack (r02)
- fisheye cutaway 2.2 s (r02)

No fitted curve in the refs for this family (marked unclear); use the timings above and the nearest easing token in style.json.

## Variations
- top-down hands
- action insert ending in a shape-chain door (hands -> hole)
- period action with rack focus

## Combines with
vo-word-reveal (one word at a time under the hands), shape-chain, mixed-frame-rate (live on 1s)

## Sound (see sound.md)
- `live_foley` at -12 dB, lead 0 ms: the insert's own sound, bright, on the cut (r03 water splash 20.51)
- `first_word_thump` at -10 dB, lead 0 ms: low thumps under the hands (r02, unclear vs voice)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Needs footage (AI video or stock; prompts.md). Composite in code: video frame as a layer, captions in screen space, iris out from a tracked point (keyframe the point by hand every 0.25 s).
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Different grade from the paper world; grade inserts warm and slightly desaturated to match.
- AI hands with wrong finger counts: check every frame.
