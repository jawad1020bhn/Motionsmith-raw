# mixed-type-stack: Mixed-type stack with one red key word

category: **text** · cost: **low** · seen in: r01 r02 r03 r04 (4/6) · impl: lib/techniques/mixed-type-stack.js

Merged from per-reel ids: mixed-serif-word-stack, glow-serif-title, word-flip, red key word in heavy caps.

## What it looks like (frame by frame)
1. A short line set in 3-4 voices: small italic serif ('What if'), huge red heavy italic key word ('Fear'), tiny sans connector ('could be turned into a'), bold italic serif payoff ('Painting?'). Each word fades/blurs up ~250 ms apart with the voice (r04).
2. Key words ~3x the connector size, italic serif with a yellow glow over a cinematic plate (r02 'Most Great Inventions come from Labs.').
3. Statement in heavy caps with the key word in red: 'DOCTORS REJECTED HIS IDEA.' (r03), 'YOU DON'T NEED!' with the last word red (r01).
4. Word flip: a big italic word rolls on the X axis like a split-flap into the next word ('rewire' -> 'think'), the line below stays (r01, ~200 ms).

## When to use
Hook lines and the claim of each beat. ONE key word per line, in the accent red.

## When not to
More than one loud display word per scene (r02's rule). Rainbow per-word colours.

## Numbers (measured in the refs)
- ~250 ms per word (r02, r04)
- key word ~3x connector size (r02, r04)
- block ~45% of frame width (r04); hook headline ~70% of width (r01)
- word flip ~200 ms (r01)
- key red #e43f16 (r04), #b32529 (r03), #8a2e1b (r01)

No fitted curve in the refs for this family (marked unclear); use the timings above and the nearest easing token in style.json.

## Variations
- glow serif over a cinematic plate
- heavy caps statement with red word on a clipboard
- split-flap word flip
- question stack ending in '?'

## Combines with
vo-word-reveal, pull-back-reveal, mood-flash-drain (red word survives the drain), type-in-scene

## Sound (see sound.md)
- no sound: voice carries it (r02, r04)
- `word_flip_tick` at -18 dB, lead 30 ms: tiny tick/paper flick on a word flip (r01, -18 dB)

## How to build (Canvas/SVG, deterministic drawFrame(t))
Layout per line: list of {text, font, size, colour}; lay words on a baseline grid with optical kerning; centre the block. Entrance per word: alpha 0->1, blur 10->0 px, y 0.2em->0 over 250 ms with ease 'card_fly'. Glow: draw the word twice, first with shadowBlur 20-40 px in the glow colour. Flip: scaleY = cos(pi*p) for word A (p<0.5) then word B; add a 1-2 px vertical motion blur.
Easing names are tokens in style.json -> easing (bezier + samples); seg(t, t0, dur) = clamp((t - t0)/dur, 0, 1). Seed all randomness; quantise motion time for on-2s shots (see mixed-frame-rate).

## Pitfalls
- Mismatched baselines between fonts; align on cap height, not em box.
- Glow on everything; only on key words over dark plates.
