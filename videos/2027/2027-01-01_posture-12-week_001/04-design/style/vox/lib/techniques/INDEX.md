# lib/techniques: exports

Pure functions of time `t` (seconds) that draw on a Canvas 2D `ctx` (1080x1920 pixels unless noted). Import with RELATIVE
paths from your composition (`../vox/lib/techniques/x.js`); absolute `/D:/...` imports fail in render.mjs. Easing names
are style.json tokens (`tokens.js` mirrors beziers and measured samples; `'name~'` = the samples curve). Call
`await loadFonts()` in `setup()`. Evaluate motion on `stepTime(t)` (on 2s) and words on `t`. Everything is procedural:
paper, grain, halftone, torn edges and shadows come from print-finish.js, no image files.

| file | exports | notes |
|---|---|---|
| tokens.js | `EZ`, `EZS`, `ez(name)`, `ezf(name)`, `PAL`, `TYPE`, `size(H, role)`, `MS`, `mixColor`, `alpha`, `FONT`, `loadFonts()` | 7 OFL families from fonts/ |
| print-finish.js | `grain(ctx,W,H,tq,{amount})`, `paper(w,h,{base,seed})`, `halftone(ctx,{x,y,w,h,value})`, `tornRect(ctx,x,y,w,h,{sides})`, `withShadow(ctx,o,draw)`, `windowShadow(ctx,t,{W,H,...})`, `grunge(ctx,x,y,w,h)`, `marginMeta(ctx,{W,H,lines})`, `wobble(u,seed,amp)` | grain last, every frame |
| cutout-collage.js | `drawCutout(ctx,img,pose,{anchor,border,borderColor,shadow,tint,tintAmount,boil,t,seed})`, `layerSlide(t,{t0,i,gap,dur,from,to,rot})` | AI picture layers from lib/layerize.py (ASSETS.md) |
| mixed-frame-rate.js | `stepTime(t,fps=15)`, `shotTime(t,shot)`, `SCHEME` | on 2s or 16 fps |
| doc-camera.js | `camAt(t,keys)`, `withCam(ctx,cam,W,H,draw,parallax)`, `holdDrift(t,t0,o)`, `deskPush(t,t0,o)`, `truckAlpha(camX,wordX,W)` | keys `[time,[x,y,z,rollDeg],ease]` |
| pull-back-reveal.js | `pullBack(t,{t0,kind,from,at})`, `PULLBACK` | kinds blur / slow / spin / poster / overshoot; returns a cam with `blur` |
| shape-chain.js | `iris(ctx,t,{t0,cx,cy,W,H,kind},drawNext)`, `zoomThrough(t,o)`, `eyepiece(ctx,t,o,drawNext)`, `IRIS` | kinds dot / hole / object |
| whip-spin-wipe.js | `whip(ctx,t,{t0,W,H,dir},drawOut,drawIn)`, `spinCarry(t,o)`, `tiltAway(t,o)` | whip on 1s (fast move) |
| mood-flash-drain.js | `drain(ctx,t,{t0,W,H},drawScene,drawProtected)`, `bloomFlash(ctx,t,o)`, `flashBrightness(t,t0)`, `invertFrame(t,o)` | protected layer keeps its red |
| highlighter-marks.js | `wordBoxes(ctx,text,{x,font})`, `marker(ctx,t,{boxes,y,h,steps})`, `box(...)`, `underline(...)`, `barLabel(...)` | steps on VO times |
| paper-desk-stage.js | `desk(ctx,{w,h,kind})`, `prop(ctx,{x,y,rot},draw)`, `seededRot(i)`, `pencil(...)`, `coin(...)` | grid / paper / cloth / wood |
| photo-card-entrance.js | `cardFly(t,o)`, `frameSlam(t,o)`, `swingHang(t,o)`, `flipX(t,o)`, `drawCard(ctx,pose,o)`, `glint(ctx,t,o)` | poses `{x,y,s,rot}` |
| paper-tags-stamps.js | `tornTag(ctx,t,o)`, `tagSlap(ctx,t,o)`, `tape(ctx,t,o)`, `stamp(ctx,t,o)` | stamp = offscreen ink + grunge |
| chart-map-draw.js | `lineChart(ctx,t,o)`, `axes(ctx,o)`, `route(ctx,t,o)` | route/pin is a choice (no ref) |
| vo-word-reveal.js | `voWords(ctx,t,words,{mode})`, `layoutWords(ctx,words,o)` | karaoke / build / swap / stair / pairs |
| mixed-type-stack.js | `typeStack(ctx,t,parts,o)`, `wordFlip(ctx,t,o)`, `stackFonts(H)` | one red key word |
| type-on-write-on.js | `typewriter(ctx,t,text,o)`, `labels(ctx,t,items,o)`, `scriptWriteOn(ctx,t,text,o)`, `typeTimes(t0,text,rate)` | |
| counter-digit-roll.js | `digitRoll(ctx,t,text,o)`, `countTo(t,o)`, `rollTimes(t0,text)` | corrections: `tagSlap` |

`node lib/techniques/check.mjs` asserts easing/palette/font files match style.json, the file list matches
`techniques_planned_code`, and every drawing export runs (mock canvas) before, during and after its move.
`node lib/review.mjs stats video.mp4 2` measures still ratio, first move and cuts the same way the refs were measured
(plus an on-2s aware ratio). Worked example: the acceptance demo ("The tower with an expiry date", 18.4 s) uses every file
except whip `spinCarry`/`tiltAway`, `eyepiece`, `zoomThrough`, `route`, `wordFlip`, `labels`, `scriptWriteOn`, `bloomFlash`.
