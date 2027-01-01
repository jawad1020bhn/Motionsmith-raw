# Sound (effects only, no music)

In this genre the type is the drum kit. The voice stays clean; effects hit on word events.
Sound files are not part of this style; they come from a separate SFX pack. Pick the pack sound whose kind matches each
event id. Without a pack, use any sound of that kind.

## Events (style.json -> sfx.events)
| id | when | gain | lead |
|---|---|---|---|
| slam | giant word / poster word lands | -10 dB | 0 ms |
| swoosh | bending or wrapping words, branded wipe | -14 dB | 100 ms |
| paper | ransom letters, torn paper, print pages | -14 dB | 20 ms |
| click | white flash cuts, UI clicks | -14 dB | 0 ms |
| low_hit | the turn, the silhouette word | -8 dB | 0 ms |

## Rules
- Density 1.0-2.0 events per second in the hook and turn, 0.5-1.0 elsewhere (choice; refs are music-heavy).
- Effects under a spoken syllable get -4 dB; slams can sit on the stressed syllable of the same word.
- One silence (200-400 ms, voice only) right before the turn's low hit.
- No music, no risers that sound like music beds.
- -14 LUFS, true peak -1 dB.
