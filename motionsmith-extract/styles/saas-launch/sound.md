# Sound design: SFX only (no music)

Music is forbidden in this style. Every sound is a short designed effect placed on a picture event. Sound FILES are
not part of the style: they come from a separate SFX resource pack. This file is the sound DESIGN: which kind of sound
each event gets, how loud, how early, how dense. Event ids, gains and leads are in style.json -> sfx.events.

## Philosophy

- The UI makes the sound. Clicks, pops, keys and ticks are dry and close; whooshes are short and low; sparkles are rare.
- Sound leads, picture lands. A whoosh peaks ~130 ms before the cut or settle; clicks and keys land on the frame.
- Fewer, better hits. Without music, a missing sound is felt, but a cluttered mix is worse. One sound per event.
- One climax per video: the loudest hit, then ~150 ms of silence (r04 lock).
- Calm ends: the logo gets a hit on bloom start or a sparkle tail, then silence (r04: no hit on the logo, let the tail decay).

## What the refs tell us (and what is uncertain)

- 15 of 17 refs have music (r04 has none, r01 is unclear); only 6 (r04, r05, r06, r08, r12, r16) had picture-linked
  sound events we could count. Their SFX maps are partly proposals (marked
  "unclear" in the cases). Treat sound numbers as guidance, not ground truth.
- Hits per second (n=6): median 1.1, p75 1.5, max 4.2 (r16, three panels at once).
- Lead offsets measured: whooshes pre-lapped 130-190 ms before cuts (r13 measured ~132 ms), impact -45 ms and riser
  -60 ms before picture (r04), r09 cuts had a whoosh within ~15 ms, click on a toggle ~50 ms after its start (r08).
- Note: the aggregate's per-category "lead_s" values partly mix in each file's internal peak position (r14 says so), so
  the leads below come from the case notes above, not from those medians.

## Density target

- **1.4 hits/s, tolerance 1.0-2.0** (choice). Reason: refs median 1.1 and p75 1.5 were measured WITH music carrying
  energy; with SFX only we sit slightly above the median, but never at r16's 4.2 (that is three videos at once).
- Count only distinct events (a typing burst = 1 event; a 3-pop stagger = 1 event).
- Leave at least one 300-600 ms gap with no sound per 5 s; silence makes the next hit land.

## How to pick the right sound (match the sound to what the picture DOES)

Ask what the object does, then pick by that, not by "it's a transition":
- **Grows / opens** (dot -> bar, pill -> card, window bloom) -> `transform` (rising tone). **Shrinks / closes** (iris to a
  dot, bar -> dot, ring -> logo dot) -> `collapse` (falling tone). Never use a power-down for a shape shrinking.
- **Flies or slides** -> whoosh sized to the move: `whoosh_mini` (short UI moves), `whoosh_deep` (scale cut, zoom-through,
  giant word), `whoosh_bright` (full-frame colour flood or wipe; airy, rising).
- **Lands with weight** -> `impact` (colour slam, hero word), `impact_low` (chapter landing), `climax_hit` once (final logo).
- **Is pressed / switched** -> `ui_click` (cursor click), `toggle` (switch knob, checkbox). **Appears with a pop** -> `ui_pop`.
- **Types** -> `type_run`: one real keyboard take per burst, trimmed to the typing length (pick the take whose keys/s is
  nearest the on-screen rate). Single `type_key` only for slow typing or one key.
- **Words reveal** -> `text_tick`. **Data / AI builds** -> `granular` (scan texture under the build). **Counts up** -> `count_bed`.
- **Shines / resolves** -> `shimmer` (logo from blur), `sparkle` (magic moment, tail). **Succeeds** -> `approve`.
- **Literal power states only** -> `power_down` / `power_up`.

## Event -> sound map

`lead` = how much earlier than the visual event the sound's peak lands. `sfx_mix.mjs` places the file so its peak_s sits
on `t`; set the cue's `t = event_time - lead`. Events marked "attack" or "first key/count" align the START of the sound (its attack / first key), not its loudest point.

| event | gain dB | lead | when |
|---|---|---|---|
| ui_click | -10 | 0 ms (attack) | cursor click, send button press; on the frame |
| toggle | -10 | 0 ms (attack) | switch/toggle flips, checkbox ticks; peak on the frame the knob lands |
| ui_pop | -10 | 30 ms (attack) | pill/card/chip/icon/bubble appears with a scale pop; stagger pops 55 ms apart (r08) |
| pop_big | -8 | 30 ms (attack) | one playful spring (pill split, bubbly pop) |
| text_tick | -16 | 0 ms (attack) | word-by-word text reveal (blur-in, rise): one tick per word or every other word |
| type_run | -11 | 0 ms (first key/count) | a typing burst in a prompt bar: ONE real keyboard take per burst, first key on the first letter, trimmed (cue "trim") to the typing length; type_run_01 = 12.7 keys/s (fast), type_run_02 = 9.3 keys/s (slow) |
| type_key | -15 | 0 ms (attack) | single keystrokes when typing is slow (< 6 chars/s) or for Enter-like accents; real keys, rotate files |
| whoosh_mini | -12 | 130 ms | short moves: card slides, whips, camera nudges, small pull-backs |
| whoosh_deep | -10 | 130 ms | scale cuts between chapters, big zoom-throughs, giant-word entrances (pre-lap) |
| whoosh_bright | -10 | 130 ms | colour floods, full-frame wipes, object wipes, phone whip-ins (rising, airy; peak at frame fill) |
| sparkle | -12 | 0 ms | magic/AI moments and logo settle tails; let the tail ring after the event |
| granular | -12 | 0 ms | AI/data building: pixel or dot-grid resolve, scan, generated card assembling (texture under the build) |
| glitch | -12 | 0 ms | glitch/flicker burst, text scramble |
| impact | -8 | 45 ms (attack) | colour slam, hero word landing, card snapping into place |
| impact_low | -9 | 45 ms (attack) | chapter landing, giant word settling, weight under a reveal (sub drop) |
| climax_hit | -3 | 45 ms (attack) | the ONE loudest event per video (final logo lock-up); built-in rise then bang; ~150 ms silence after |
| riser | -12 | 60 ms | build into a reveal; peak just before the bloom |
| shimmer | -12 | 0 ms | logo resolves from blur, glow/gleam on a logo or success state |
| transform | -12 | 0 ms | something GROWS or opens: dot -> bar, pill -> card, card blooms into a window (rising tone) |
| collapse | -12 | 0 ms | something SHRINKS or closes: iris to a dot, bar -> dot, ring -> logo dot, card -> pill (falling tone) |
| power_down | -14 | 0 ms | only a literal off/mute/sleep state (screen turns off, mic muted) - not for shapes shrinking |
| power_up | -10 | 0 ms | only a literal on/boot/charge moment, or a bloom flash opening a filter (r08) |
| list_tick | -12 | 0 ms (attack) | list rows, checklist items, slot swaps, funnel nodes (rising ticks) |
| count_bed | -15 | 0 ms (first key/count) | under a number counting UP: one count-up take trimmed to the count length, not one tick per digit |
| approve | -10 | 0 ms (attack) | success: check mark, task done, item dropped into the right place |
| background drift, blobs | | | none: the background is silent |

## Layering

- Max 2 layers per event: a body (whoosh/pop) + a detail (tick/sparkle). Example: accent flood = impact + whoosh_mini
  pre-lap; logo = impact on bloom start + sparkle tail.
- Never stack two whooshes within 250 ms; drop the weaker one.
- Repeats: vary pitch 0.94-1.06 (sfx_mix `pitch`) and alternate the 2-3 files of an id so ticks don't machine-gun.
- Pan: keep centred; small pans (+-0.2) only for objects moving across the frame.
- Typing: one `type_run` take per burst with `trim` = typing length (+80 ms fade); never machine-gun one key file.

## Levels and master

- Gains above are relative (medians from the case SFX maps: pop -10, click -10, typing -11/-15, texter -16, whoosh -10 to -12,
  count bed -15, climax -3). The climax stays at least 5 dB above everything else.
- Master: `lib/sfx_mix.mjs` mixes all cues and runs loudnorm to **-16 LUFS integrated, -1.5 dB true peak**.
- Levels assume every file peaks near -6 dB RMS; normalise pack files first if they are not.
- If a voiceover exists: SFX peaks sit ~6-10 dB under VO peaks (choice); duck nothing, just leave VO-free gaps for hits.

## Cue sheet (cues.json for lib/sfx_mix.mjs)

`{ "duration": 18, "lufs": -16, "cues": [ { "t": 2.17, "file": "<pack sound>", "gain_db": -10, "peak_s": 0.216 } ] }`
`t` is where the sound's sync point (peak, or attack / first key for those events) lands, already minus the lead:
a cut at 2.30 s gets its whoosh at 2.17 s. `peak_s` = where that sync point sits inside the file (measure it).
