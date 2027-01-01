# mood-flash-drain: Mood flashes and colour drain

category: **effect** · cost: **low** · seen in: r01 r02 r05 r11 (3/6) · impl: lib/techniques/mood-flash-drain.js

Merged from per-reel ids: white-bloom-flash, invert-flash-cut, two-frame-word-flash, colour-drain, exposure-fade-up (red-eye-glow rejected).

## What it looks like (frame by frame)
1. White bloom flash: two 1-frame overexposed spikes ~167 ms apart, then a white wash (~250-350 ms) dissolving into the next poster; used to jump dark -> cream (r01, r02 17.83).
2. Invert flash: one negative (cyan) frame marks a mood change before the new scene (r05).
3. Two-frame word flash: the full phrase on black for 2 frames (67 ms) between scenes, like a subliminal title card (r05).
4. Colour drain: on the twist line the whole scene desaturates to grey while the red words stay in colour; slow start, the last ~30% lands in the final ~170 ms as the key word lands (r05 'he said NO', 833 ms).
5. Exposure fade-up: a scene rises from near-black over ~400 ms with a slow push (r01 brain).

## When to use
The twist / turn ('but...', 'he said no', 'rejected'), switching between dark and paper worlds, and the moment bad news lands.

## When not to
Max one drain per video and ~2 flashes per 15 s. Never glowing eyes or meme menace effects (r05 red-eye-glow is on the never-list).

## Numbers (measured in the refs)
- white spikes 167 ms apart, wash ~250-350 ms (r01)
- invert flash 1 frame (33 ms at 30 fps) (r05)
- word flash 2 frames = 67 ms (r05)
- colour drain 833 ms, slow start (r05)
- exposure fade-up ~400-517 ms (r01)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot, < 0 = anticipation):

| ref / move | ms | easing | samples | from -> to | fit |
|---|---|---|---|---|---|
| r05 colour-drain | 833 | cubic-bezier(0.52, 0.43, 0.67, -0.13) | 0.0, 0.06, 0.16, 0.16, 0.18, 0.21, 0.26, 0.34, 0.42, 0.72, 1.0 | full colour (green bag, green grass) -> greyscale except the red words | settle mode, rmse 0.026; slow start, the last 30% happens in the final ~170 ms as 'NO' lands |

## Variations
- drain to sepia instead of grey for history pieces (choice)
- flash frame tinted paper-cream instead of pure white
- drain everything except the one red accent and the hero object

## Combines with
mixed-type-stack (red key word survives the drain), whip-spin-wipe, counter-digit-roll

## Sound (see sound.md)
- `flash_hit` at -8 dB, lead 0 ms: hit with a bright top on the flash (r02 17.83, +9.2 dB)
- `invert_boom` at -6 dB, lead 0 ms: low boom on the invert frame (r05 8.97)
- `twist_hit` at -8 dB, lead 50 ms: bright hit after a ~300 ms dip at the drain start (r05 2.05, 50 ms early)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Drain: draw the scene to an offscreen canvas, then ctx.filter = `saturate(${1-ease(p,'drain')})` (or grayscale) when compositing; draw the protected red type AFTER the filter. Flash: overlay rect fill '#fff' with alpha [1,0,1,0.6->0] over frames n..n+10 (spikes on n and n+5 at 30 fps), plus ctx.filter brightness(1.8) on the outgoing frame. Invert: one frame with ctx.filter 'invert(1)'.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- A drain that is too fast reads as a cut; it must hang, then fall with the word.
- Flash frames strobe on some phones: keep spikes to 1 frame and <= 2 per flash.
