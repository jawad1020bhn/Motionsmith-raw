# Sound (effects only, no music)

The voice is the bed. Sound effects mark visual events and never sit under words at full level.
Sound files are not part of this style; they come from a separate SFX pack. Pick the pack sound whose kind matches each
event id. Without a pack, use any sound of that kind.

## Events (style.json -> sfx.events)
| id | when | gain | lead (peak before picture) |
|---|---|---|---|
| pop | tags, logo pop, keyword pop, sticker | -12 dB | 30 ms |
| whoosh | into an insert, whip between rooms, stage switch | -14 dB | 130 ms |
| low_hit | giant word settles, cold open cuts to the talker | -10 dB | 0 ms |
| click | UI clicks in a screen demo | -14 dB | 0 ms |
| shimmer | prop glow on the mic, logo sparkle | -16 dB | 50 ms |

## Rules
- Duck every effect 4-6 dB if it lands under a spoken word; move it to a breath when possible.
- Density: 0.5-1.2 designed events per second (choice; the refs' 2.8 onsets/s are mostly music, which we never use).
- One low hit per video section, max 3 per video.
- Podcast clips: no effects on multicam cuts; effects only on the title build and inserts.
- Room tone/ambience allowed very low (-30 dB) to glue cut-out stages; never music.
- Loudness -14 LUFS, true peak -1 dB; voice -16 to -14 LUFS short-term.
