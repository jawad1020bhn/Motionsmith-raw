# chart-map-draw: Charts and maps as objects that draw on

category: **effect** · cost: **medium** · seen in: r03 r06 r10 r22 (2/6) · impl: lib/techniques/chart-map-draw.js

Merged from per-reel ids: chart-line-draw, typewriter-chart-reveal (area chart), map-as-prop (r06, not animated).

## What it looks like (frame by frame)
1. Line chart on a card: a black chart card sits on the desk with its axes already drawn; a red line draws left to right, rising, over ~2 s while the camera pushes in (r03 'Women Deaths' vs 'Years').
2. Area chart on chalk: a steeply falling green area chart on a dark chalk board, with typewriter caps above it and a green underline (r03 'THE DEATH RATE / DROPPED DRAMATICALLY').
3. Map: only seen as a desk prop (corner of a map on the cutting mat, r06). No ref animates a map; any map draw-on is a choice built on the chart rules.

## When to use
The scale/data beat: one chart, one claim. The chart is a printed/drawn object on a surface, never a live dashboard.

## When not to
Multiple series, legends, gridlines everywhere, UI tooltips. If there is no number in the VO, don't draw a chart.

## Numbers (measured in the refs)
- line draw ~2 s (r03; fit rejected, from frames)
- transient as the line starts drawing (r03 12.48, 20 ms early)
- area chart colours: board #1b1c19, fill #004b00 -> bright green (r03)
- map: no measurement (unclear)

No fitted curve in the refs for this family (marked unclear); use the timings above and the nearest easing token in style.json.

## Variations
- chart drawn in red marker on graph paper (choice, follows r03 colours)
- map route draws on with a dashed red line and a pin drop (choice: no ref)
- falling area fills downward for 'dropped' stories

## Combines with
paper-desk-stage, doc-camera (push in while drawing), highlighter-marks (underline the result), counter-digit-roll

## Sound (see sound.md)
- `tag_tick` at -16 dB, lead 0 ms: short transient at draw start (r03 12.48)
- `write_scratch` at -18 dB, lead 0 ms: optional pen scratch under the draw (choice; unclear in refs)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Pre-compute the polyline in chart space; length L. draw with ctx.setLineDash([L*p, L]) or by drawing the path up to the point at arc length L*p (handles round joins). p = ease(seg(t,t0,2.0),'truck') or a slight ease-in-out. Line style: 6-8 px at 1080 wide, round caps, slight wobble (seeded 0.5-1 px noise) and multiply over the card texture. Area: fill path to baseline, clipped by a rect growing with p.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Perfect vector lines = slop; marker/ink texture and wobble.
- Charts without a labelled claim; the VO number must appear on or next to the chart.
