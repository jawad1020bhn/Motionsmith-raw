# prop-icon-on-mic: Chapter prop on the mic

category: **composition** · cost: **medium** · seen in: r08 (1/9) · impl: -

Merged from per-reel ids: prop-icon-on-mic.

## What it looks like (frame by frame)
1. A glowing 3D icon (key, brain, mic) sits on the microphone in front of the talker and swaps each chapter.
2. The caption sits just above it; the icon glow pulses once on arrival.

## When to use
Studio/podcast talking heads with 3+ points.

## When not to
Walk-and-talk or no mic in shot.

## Numbers (read from the refs' sheets, strips and tracked curves)
- icon ~12% of frame width; glow-on ~800 ms (tracked bezier 0.19,1.32,0,0.64: overshoot)

## Build notes
- track the mic position; render icon as a 3D still or sprite with additive glow

## Combines with
caption-system

## Sound (see sound.md)
- shimmer on swap
