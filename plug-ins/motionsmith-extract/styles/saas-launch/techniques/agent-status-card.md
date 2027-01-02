# agent-status-card

category: **ui** · cost: **low** · seen in: r22 r28 · impl: -

Merged from per-reel ids: agent-status-card, word-swap-typing-dots, title-zoom-through.

## What it looks like (frame by frame)
1. Plain white cards with one line in the agent's voice ("Brief received. Starting with the logo.", "Mapped. Five stops.") split the chapters.
2. Variant: a "typing..." three-dot indicator beside a word that swaps every ~1 s (Design / Motion / Sound) (r22).
3. Between cards, the result builds in UI (map, badges, pages).

## When to use
The AI-working beat when the product is an agent; replaces spinners.

## When not to
More than ~4 cards; long sentences.

## Numbers (read from the refs' sheets and strips)
- one line, text ~3% of frame height (bigger on 9:16), card ~1 s
- word swap ~1 s per word, blur swap ~200 ms

## Combines with
checklist-agent, prompt-macro-type, pixel-dot-resolve

## Sound (see sound.md)
- soft tick when each line lands
