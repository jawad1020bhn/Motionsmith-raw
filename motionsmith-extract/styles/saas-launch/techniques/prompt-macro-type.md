# prompt-macro-type: Prompt bar macro: type, caret follow, send

category: **ui** · cost: **medium** · seen in: r03 r06 r08 r10 r12 r13 r15 r18 r20 r23 r28 · impl: lib/techniques/prompt-macro-type.js

Merged from per-reel ids: caret-follow-type, macro-prompt-track, type-on-prompt, ui-prompt-type, punch-in-cursor-glide, prompt-punch, send-ripple.

## What it looks like (frame by frame)
1. Wide: an input bar appears (often via a morph or pill pop).
2. Hard zoom cut (~70 ms, r12) or fast push to ~2-2.5x on the bar; camera tracks the caret as text types.
3. Cursor glides to the send button with a 4% overshoot, presses (button shrinks ~20%).
4. Send: a ripple ring in the accent colour grows past the frame (~533 ms) and becomes the transition into the 'AI working' beat.

## When to use
Any AI / generative product: the prompt is the story's turning point. 7 of 17 refs have a prompt beat.

## When not to
A small static input box typed in a wide shot (screen-recording feel); prompts longer than one line.

## Numbers (measured in the refs)
- zoom ~2x (r13), ~2.5x punch-in (r10)
- type rate ~15 ms/char (r10), ~67 ms (r03), ~100 ms (r13), ~10 chars/s (r06)
- punch-in settle 500 ms (r10), push 750 ms (r15)
- cursor glide 533 ms, 4% overshoot (r12)
- send ripple ~533 ms, ring largest at +200-350 ms, gone by +500 ms (r13)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r10 punch-in-settle | 500 | cubic-bezier(0.08, 0.0, 0.04, 0.91) | 0.0, 0.29, 0.52, 0.66, 0.76, 0.84, 0.89, 0.94, 0.97, 0.99, 1.0 | pan_x -1.9% -> -13.2% after a hard zoom cut onto the send button |
| r15 prompt-punch | 750 | cubic-bezier(0.06, 0.03, 0.12, 0.89) | -0.0, 0.27, 0.48, 0.63, 0.74, 0.82, 0.88, 0.93, 0.96, 0.99, 1.0 | pan_x -1.6% -> -15% |
| r12 cursor-glide | 533 | cubic-bezier(0.13, 0.26, 0.0, 1.16) | 0.0, 0.4, 0.71, 0.84, 0.91, 0.96, 1.02, 1.04, 1.01, 0.99, 1.0 | x 53.8% -> 59.0% |

## Variations
- photo thumbnail dragged into the prompt (r12)
- prompt bar sits inside a giant word scene (r13)
- macro with glowing caret on dark (r13)

## Combines with
type-on, collapse/pixel-dot-resolve (after send), checklist-agent

## Sound (see sound.md)
- `type_run` at -11 dB, peak lands 0 ms before the event: ONE keyboard take per typing burst, first key on the first letter, cue `trim` = typing length
- `ui_click` at -10 dB, peak lands 0 ms before the event: on press, on the frame
- `shimmer` at -12 dB, peak lands 0 ms before the event: send ripple (a gleam, not a whoosh: nothing flies)

## Build notes
Camera: translate/scale the whole scene so the caret x stays at ~60% width: camX = lerp(camX, caretX, seg(...,'out_snap')). Ripple: arc radius = R*seg(t, tSend, 0.35, 'iris'), alpha = 1 - seg(t, tSend+0.2, 0.3).
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
