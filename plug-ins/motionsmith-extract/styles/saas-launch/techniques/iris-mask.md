# iris-mask: Iris / circle mask and ripple

category: **transition** · cost: **low** · seen in: r01 r07 r13 r16 · impl: lib/techniques/iris-mask.js

Merged from per-reel ids: pixel-iris, iris-close, check-iris, iris-to-dot, ring-ripple-reveal, send-ripple.

## What it looks like (frame by frame)
1. A circle mask opens from a small shape (check icon, dot, button) to the full frame, revealing the next scene; or closes a scene to a dot that becomes a bullet/logo.
2. Fast start: ~70% done by 35% of the time, long tail to the final 1-2% dot (r16).
3. Ripple variant: a thick translucent ring overshoots to 1.57x then thins and contracts while text is revealed inside (r16).

## When to use
Bookends (open on an iris, close on an iris - r01), 'one tap' payoffs (check -> iris, r07), closing a scene to a bullet dot.

## When not to
Iris on off-centre subjects where the circle crosses text; plain hard-edged irises on premium dark looks (soften the edge 2-4 px or pixelate it like r01).

## Numbers (measured in the refs)
- iris-to-dot 620 ms (r16)
- check-iris 733 ms, full in ~400 ms (r07)
- pixel-iris open 467 ms radius 0.10 -> 0.97 (r01)
- ring-ripple 340 ms, peak 1.57x, fade 150 ms (r16)
- iris close 500 ms + ~350 ms blur resolve (r01)

Measured curves (11 samples of progress at t = 0, 0.1 ... 1; values > 1 = overshoot):

| ref / move | ms | easing | samples | from -> to |
|---|---|---|---|---|
| r16 iris-to-dot (map -> bullet) | 620 | cubic-bezier(0.27, 0.47, 0.06, 1.12) | 0.0, 0.25, 0.58, 0.82, 0.92, 0.98, 1.0, 1.0, 1.0, 1.0, 1.0 | circle mask radius full -> 0 (reported as reveal 0->1 of the blue) |
| r07 check-iris | 733 | cubic-bezier(0.6, 0.64, 0.0, 1.13) | 0.0, 0.12, 0.26, 0.57, 0.93, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0 | reveal radius 5% -> 100% |
| r01 pixel-iris-logo | 467 | cubic-bezier(0.16, 0.14, 0.11, 1.01) | 0.0, 0.22, 0.5, 0.68, 0.78, 0.87, 0.93, 0.97, 0.99, 1.0, 1.0 | reveal radius 0.10->0.97 |
| r16 ring-ripple-reveal (check out SECONDS) | 340 | cubic-bezier(0.92, 2.65, 0.82, 0.79) | 0.0, 0.21, 0.56, 0.81, 1.02, 1.22, 1.42, 1.57, 1.53, 1.12, 1.0 | ring radius 0 -> 0.29 of ROI (peaks at 1.57x then contracts as it thins out) |
| r01 iris-close-hax | 500 | cubic-bezier(0.56, 0.93, 0.0, 0.29) | 0.0, 0.11, 0.35, 0.56, 0.64, 0.67, 0.69, 0.78, 0.91, 0.97, 1.0 | full frame -> end title |

## Variations
- pixelated/chromatic edge (r01)
- close to dot -> dot becomes list bullet (r16)
- ring ripple on send (r13)

## Combines with
match-morph-chain, pixel-dot-resolve, logo-resolve

## Sound (see sound.md)
- `whoosh_mini` at -12 dB, peak lands 130 ms before the event: on opens, peak 130 ms early
- `collapse` at -12 dB, peak lands 0 ms before the event: on closes to a dot (falling tone; r16)
- `shimmer` at -12 dB, peak lands 0 ms before the event: ring ripples (r16 gratonal shimmer)

## Build notes
ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R*seg(t,t0,0.62,'iris'), 0, 2*Math.PI); ctx.clip(); drawNextScene(); ctx.restore(). R = hypot(W, H)/2.
Easing names (out_settle, morph, iris ...) are tokens in style.json -> easing; pass their bezier array or samples to seg(t, t0, dur, e) / ease() from lib/core.js (core.js EASE only has linear/out/in/inOut/pop/snap built in). Render fast moves with --blur 6.
