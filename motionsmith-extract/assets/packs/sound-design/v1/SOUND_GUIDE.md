# Sound Design Guide for Motion Graphics

Read this before you place a single sound. It tells you **which sound goes with which movement, exactly when it
lands, how loud it sits, and when to use nothing at all**. It works with the CC0 starter set (installed into `~/.framewright/sfx/starter/<role>/`, see `sounds.json`)
and with any library the user already owns: you sort their sounds into the roles below and the rules stay the same.

No music. Sound design here is sound effects only, plus an optional quiet bed (room tone or a soft drone).

---

## 1. The one idea behind good motion sound

Sound is not decoration. **A sound marks a moment the eye should notice.** A top designer gives maybe one sound to
every two or three movements, and makes the important ones (the reveal, the number, the logo) clearly bigger than
the rest. AI sound design fails in two ways: a sound on every single movement (busy, cheap, tiring) or one generic
whoosh repeated everywhere. Avoid both.

Ask for each movement: *would the viewer miss something if this were silent?* If not, leave it silent.

---

## 2. Roles: sort every sound into one

Every library, whatever its folder names, can be mapped onto these roles. When a user has their own library,
build an index first (section 8) that gives each file one role.

| Role | What it sounds like | Typical folder names in other libraries |
|---|---|---|
| `ui-click` | short dry tap, under 0.3 s | Button, Click, Cursor, Select, UI Kit, Mouse |
| `pop` | round bubbly appear sound | Pop, Bubble, Appear, Cartoon, Texter (word pops) |
| `notification` | short tonal ding or two-note chime | Notification, Chime, Alert, Approve, Correct, Melody |
| `error` | short low or dissonant buzz | Error, Negative, Wrong, Deny |
| `typing` | real keyboard strokes | Typing, Keyboard, Texting |
| `tick` | one dry tick, or a run of them | Countdown, List, Count-up, Clock |
| `whoosh` | air moving past, 0.3 to 1 s | Whoosh, Swoosh, Swish, Transition, Wipe |
| `slide` | soft friction of a panel moving | Slide, Swipe, Panel, Drawer |
| `transform` | morphing, stretching, mechanical shift | Transform, Morph, Shape, Mechanical |
| `tonal-sweep` | pitched, airy, harmonic swell (brand feel) | Granular, Granular combo, tonal transitions, Musical transition |
| `sparkle` | bright glittering shimmer | Sparkle, Shimmer, Magic, Twinkle |
| `glitch` | digital crackle, data stutter | Glitch, Flicker, Digital, Data, Corruption |
| `power` | spool up or power down | Power, Charge, Engine, Boot |
| `riser` | builds tension over 1 to 4 s | Riser, Build-up, Swell, Tension |
| `impact` | a hit with weight | Impact, Hit, Slam, Punch, Logo |
| `sub-boom` | very low thump you feel more than hear | Sub, Boom, Bass drop, Low hit |
| `shutter` | camera shutter click | Shutter, Camera, Snapshot |
| `paper` | paper flips, rustles, tears | Paper, Foley, Page |
| `foley` | real objects: wood knock, glass, cloth | Foley, Object, Handling |
| `bed` | room tone, soft drone, ambience | Ambience, BG, Atmosphere, Room tone |

---

## 3. Movement → sound map

Use this as the default. The style you're working in can override it (section 6).

| What happens on screen | Role | Notes |
|---|---|---|
| Cursor clicks a button, toggle flips | `ui-click` | Every real click in a UI demo, but not every hover |
| Icon, badge, sticker or card pops in with a spring | `pop` | Pitch up slightly for each item in a fast sequence |
| Word-by-word or line-by-line text reveal | `pop` (soft) or `tick` | One sound per word only if words land slower than 4 per second; otherwise one sound per line |
| Text types itself / code writes itself | `typing` | Real keystrokes, matched to how fast characters appear |
| List items or bullet points appear one by one | `tick` or soft `pop` | Same sound each time, rising pitch is fine |
| Number counts up (odometer, stat) | `tick` run, then `notification` or `impact` on the final number | Tick density follows the count speed and slows with it |
| Graph line draws itself | `tonal-sweep` or a soft rising `whoosh` | Small `pop` when the dot lands on the end |
| Panel or card slides in | `slide` or short `whoosh` | Sound length about the length of the move |
| Scene transition, wipe, fast pan, zoom-through | `whoosh` | The biggest moves get the biggest whooshes |
| Shape morphs, card unfolds, 2.5D flip | `transform` | |
| Success state, tick mark, "done", approval | `notification` | Bright and short |
| Error, warning, wrong answer | `error` | |
| Logo reveal, title slam, key word lands hard | `impact` + `sub-boom` layered | The one place the mix gets loud |
| Build-up before a reveal | `riser` into `impact` | The riser ends exactly where the impact starts |
| Magical/premium reveal, product shine | `sparkle` or `tonal-sweep` | |
| Digital/AI/tech glitch, data scramble, hacker text | `glitch` | Short. Long glitches tire the ear |
| Freeze frame, snapshot, screenshot | `shutter` | Often with a white flash |
| Paper cut-out, collage, Vox-style map or document | `paper` | Real paper beats any synthetic sound for this look |
| Device turns on, loading starts | `power` | |
| Whole video | optional `bed` | Very quiet, it only stops the gaps sounding dead |

---

## 4. Timing: frame accurate

At 30 fps one frame is 33 ms. Viewers notice a sound that is 2 frames late.

- **Hits, pops, clicks and ticks** land on the frame where the movement *arrives*: the frame the card reaches full size,
  the cursor touches the button, the word appears. Not the frame the movement starts.
- **Whooshes peak at the cut or the fastest point** of the move. Most whooshes build up first, so start the file
  2 to 6 frames *before* the cut. Measure where the file's peak is and align that peak, not the file start.
- **Risers end on the impact.** Place the riser so its loudest end touches the impact's first frame. Cut it there,
  don't let its tail hang over the hit.
- **Typing** follows the characters. If 30 characters appear in a second, use a fast typing run, not 30 separate
  key sounds. Stop the typing on the frame the last character appears.
- **Count-ups**: ticks get further apart as the number eases out. The last tick is the final number.
- **Sequences** (5 icons popping in a row): give each its own pop on its own frame. Never paste one long "multiple
  pops" file and hope it lines up.
- **On a talking voice**, sounds go *between* words or under unstressed syllables, never on top of a stressed word.

Check timing by rendering stills of the frames where sounds land and looking at what is on screen there.

---

## 5. Levels: how loud

Aim the finished video at about **-14 LUFS integrated** with true peak below **-1 dBTP** (Instagram, TikTok and
YouTube all turn louder videos down anyway).

With a voice-over, the voice is king:
- Voice: about -16 to -14 LUFS short-term.
- Small UI sounds (clicks, ticks, pops, typing): **18 to 24 dB below the voice**. Felt, not heard.
- Whooshes and transitions: **10 to 14 dB below the voice**.
- Impacts on a logo or key reveal: up to **6 dB below the voice**, and only where the voice pauses.
- Bed: **28 to 35 dB below the voice**, or none.

Without a voice-over, the effects carry the video: make the impacts and big whooshes the loudest moments, keep UI
sounds about 10 dB under them, and make sure the loudest moment is the most important moment.

Other rules:
- Cut low end (high-pass around 100 to 150 Hz) on clicks, pops and ticks so they don't muddy the mix. Only
  `sub-boom` and `impact` keep their lows.
- Fade every sound's tail out (5 to 20 ms) so nothing ends with a click.
- When two sounds overlap, turn the less important one down 3 to 6 dB rather than letting them fight.
- Vary repeated sounds: pick a different file, or shift pitch by ±1 to 2 semitones and level by ±2 dB.

---

## 6. Density and silence by genre

| Genre | How busy | Signature sounds | Avoid |
|---|---|---|---|
| **SaaS / product launch** | Medium. Clean and precise | `ui-click`, soft `pop`, `slide`, short `whoosh`, `notification`, one `impact` + `sub-boom` on the logo | Cartoon sounds, long risers, glitches unless the product is about AI/data |
| **Vox-style explainer** | Low to medium. Documentary feel | `paper`, `shutter`, `foley`, soft `whoosh` on map moves, `tick` on data, a quiet `bed` | UI clicks, sparkles, big impacts |
| **Flat 2D explainer** | Medium to high, playful | `pop`, `slide`, `whoosh`, `sparkle`, light `transform` | Heavy sub-booms, harsh glitches |
| **3D / 2.5D product** | Low, premium | `tonal-sweep`, `transform`, `sparkle`, deep `whoosh`, `sub-boom` on the hero shot | Lots of small UI sounds, cartoon pops |
| **Ad / promo / hook** | High in the first 2 seconds, then medium | `riser` → `impact` in the hook, fast `whoosh` cuts, `pop` on text | A quiet first second: the hook must sound like something |
| **Talking head with graphics** | Low. The voice carries it | soft `pop` on cards, `whoosh` on zooms, `shutter` on freeze frames | Anything during a stressed word |
| **AI / tech / data** | Medium | `glitch` (short), `typing`, `tick`, `power`, `ui-click` | Paper, organic foley |

**Silence is a tool.** Drop everything for 0.3 to 1 second right before the biggest reveal, then hit it. The
contrast makes the reveal feel twice as big. A video with no silent moments sounds amateur.

---

## 7. Building the track

1. **List the moments.** Go through the composition frame by frame (or its cue list / timeline) and write every
   movement with its frame number.
2. **Choose which get a sound.** Mark the 3 to 5 key moments (hook, main reveal, logo, final call to action) first.
   Then give a sound to every other movement only if it passes the "would they miss it" test.
3. **Pick the role**, then the file (section 3 and the index).
4. **Place by frame**, aligning hits to arrival frames and whoosh peaks to cuts (section 4).
5. **Mix** to the levels in section 5. Duck the effects wherever the voice is speaking.
6. **Render a separate SFX track** (WAV) as well as the final MP4, so the user can change the balance later.
7. **Check**: listen-free checks you can do yourself:
   - measure loudness with `ffmpeg -i out.mp4 -af ebur128 -f null -` (look for about -14 LUFS, peak below -1);
   - export stills at every sound's frame and confirm the right thing is on screen;
   - count sounds per 10 seconds (SaaS: about 8 to 15; Vox: 4 to 8; ad hook: up to 20 in the first 2 seconds);
   - then tell the user exactly which moments to listen to, because you can't hear the result.

---

## 8. Using the user's own sound library

Most users have a library (a paid pack, their own recordings, downloads). Use it before the starter set:

1. Ask where it is, or look for folders of WAV / MP3 / AIFF files.
2. Build an index once, saved next to the project (not inside the user's library):
   `sound_index.json` = a list of `{ file, role, duration_s, tags }`.
   - Use the folder and file names to choose the role (section 2's right column).
   - Read the duration with `ffprobe`.
   - If a name is unclear, measure it: very short with a sharp start is a click/tick/pop; long and rising is a riser;
     strong energy below 100 Hz is an impact or sub-boom.
3. Pick from that index with the rules above. Never copy the user's library files into anything you publish or
   share; only use them inside their own video.

---

## 9. When you need more sounds

In this order:
1. **The user's own library** (section 8).
2. **The starter set**: 69 CC0 sounds listed in `sounds.json` (role, duration, tags, credit, download `url`).
   Install them once into `~/.framewright/sfx/starter/<role>/` (the get_sound_guide tool gives the commands) and reuse.
3. **More sounds from Openverse**: call the `find_sounds` tool (e.g. "short soft whoosh"); it returns CC0 sounds
   with download links. Save them into `~/.framewright/sfx/openverse/<role>/` so later videos can reuse them, and
   add each to `~/.framewright/sfx/sound_index.json` with its credit.
4. **Generate a sound** with the user's own ElevenLabs key (sound effects API) when nothing fits. Describe the
   sound precisely ("short soft UI pop, rounded, 0.3 seconds, no reverb").
5. **Make it in code** with earshot (MIT licence, github.com/Leonxlnx/earshot): it ships about 250 sounds stored as
   code (`earshot sfx list`, `earshot sfx render ID -o x.wav`) and can describe and critique a finished sound track
   (`earshot critique film.mp4`). Useful because you can't listen.
6. For screen recordings and complex motion films, the open "real-sfx" approach (github.com/Clipwing/skills,
   skill `real-sfx`) is a good model: find the moments from the video, place real recordings frame-accurately, and
   output a separate SFX track plus a cue report.

Never use sounds ripped from other people's videos, and never present a pick as "listened to".

---

## 10. Final checklist

- [ ] The 3 to 5 key moments have the strongest sounds, and the logo/reveal is the loudest moment.
- [ ] Hits land on arrival frames, whoosh peaks on cuts, risers end on impacts.
- [ ] No sound on top of a stressed spoken word.
- [ ] At least one deliberate silence before the biggest reveal.
- [ ] No identical sound repeated more than 3 times in a row without variation.
- [ ] About -14 LUFS, true peak below -1 dBTP.
- [ ] SFX track delivered separately; credits listed for any CC0/CC-BY sounds used.
