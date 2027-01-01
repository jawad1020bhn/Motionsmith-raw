# lib/techniques: exports

Pure functions of time `t` (seconds) that draw on a Canvas 2D `ctx`. Import with RELATIVE paths from your composition
(`../<style>/lib/techniques/x.js`); absolute `/D:/...` imports fail in render.mjs. Easing names are style.json tokens
(`tokens.js` mirrors them; `node lib/techniques/check.mjs` asserts they match). Call `await loadFonts()` in `setup()`.

| file | exports | notes |
|---|---|---|
| tokens.js | `EZ`, `ez(name)`, `ezf(name)`, `mixColor(a,b,p)`, `alpha(c,a)`, `FONT`, `loadFonts()` | easing tokens, colour mix, Inter Tight + Inter |
| living-background.js | `livingBackground(ctx,t,{W,H,bg,blobs,...})` | draw first every frame |
| word-blur-in.js | `wordBlurIn(ctx,t,text,{x,y,font,color,t0,accent,exitAt})`, `wordBlurInCues(t0,n)` | default text entrance |
| type-on.js | `typeOn(ctx,t,text,{x,y,font,color,t0,rate,glow})`, `typeOnCues(t0,text,rate)` | caret + cooling glow |
| hero-word-rise.js | `heroWordRise(ctx,t,word,{cx,y,W,widthFrac,t0,color})` | letters rise from a baseline mask |
| giant-word-pan.js | `giantWordPan(ctx,t,word,{W,H,t0,dur,from,to,color})` | caller picks the cut window |
| accent-flood.js | `accentFlood(ctx,t,{W,H,t0,color,bg,mode})` -> p | draw the new scene once p >= 1 |
| iris-mask.js | `iris(ctx,t,{cx,cy,R,t0,mode,rEnd},drawInside)`, `ringRipple(ctx,t,{cx,cy,r,t0,color})` | open / close to a dot |
| match-morph-chain.js | `morphChain(ctx,t,states,opts)`, `morphState(t,states)` | returns the live box for content |
| prompt-macro-type.js | `promptMacro(ctx,t,{W,H,box,t0,text,...})`, `promptTimes(o)` | punch-in, type, glide, send ripple |
| pixel-dot-resolve.js | `pixelDotResolve(ctx,t,{t0,from,target,drawTarget,color})`, `dotTimes(t0)` | draw the live result after tDone |
| pull-back-to-device.js | `pullBack(ctx,t,{W,H,t0,zTo,drawScreen,drawRoom})` | screen fills the frame at z = 1 |
| camera-ride.js | `cameraAt(t,frames)`, `applyCamera(ctx,cam,W,H)` | frames: `[time,[x,y,z,rotDeg],ease]` |
| pill-toggle.js | `pillPop(ctx,t,{cx,cy,w,h,t0,label,...})`, `toggle(ctx,t,{x,y,w,h,t0,offColor,onColor})` | |
| logo-resolve.js | `logoResolve(ctx,t,{cx,cy,t0,drawLogo,seed})` | grows out of the through-line dot |
| counter-data.js | `counterRing(ctx,t,{cx,cy,r,t0,to,...})`, `bars(ctx,t,{x,y,w,h,values,t0,color})` | pair with the count_bed sound |

`*Cues` / `*Times` helpers are pure and run in Node, so a cue sheet for `sfx_mix.mjs` can be built from the same beat
times as the picture. A worked example (Shiplog demo) used every file except pull-back-to-device.js and the pill pop.
