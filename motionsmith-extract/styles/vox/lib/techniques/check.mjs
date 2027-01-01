// Self-check: node lib/techniques/check.mjs
// Asserts: easing tokens + samples match style.json; the technique list matches style.json techniques_planned_code; every
// file loads with its exports; every drawing export runs at several t against a mock canvas without throwing and draws once
// its move has started; pure helpers return sane numbers.
import fs from 'node:fs';
import assert from 'node:assert/strict';

// --- mock Canvas 2D (Node has none): records draw calls, measures text at 0.55 em per char ---
let draws = 0;
const grad = () => ({ addColorStop() {} });
function mockCtx(w = 1080, h = 1920) {
  const st = { font: '10px x', canvas: { width: w, height: h } };
  return new Proxy(st, {
    get(o, k) {
      if (k in o) return o[k];
      if (k === 'measureText') return s => ({ width: [...String(s)].length * 0.55 * parseFloat((o.font.match(/(\d+(?:\.\d+)?)px/) || [0, 10])[1]) });
      if (k === 'createImageData' || k === 'getImageData') return (a, b) => ({ width: a, height: b, data: new Uint8ClampedArray(a * b * 4) });
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return grad;
      if (k === 'createPattern') return () => ({ setTransform() {} });
      if (k === 'getTransform') return () => new DOMMatrix();
      if (['fill', 'stroke', 'fillText', 'fillRect', 'drawImage', 'strokeRect'].includes(k)) return () => { draws++; };
      return () => {};
    },
    set(o, k, v) { o[k] = v; return true; },
  });
}
globalThis.OffscreenCanvas = class { constructor(w, h) { this.width = w; this.height = h; this.ctx = mockCtx(w, h); } getContext() { return this.ctx; } };
globalThis.DOMMatrix = class { scale() { return this; } };

const { EZ, EZS, ez, ezf, PAL } = await import('./tokens.js');
const style = JSON.parse(fs.readFileSync(new URL('../../style.json', import.meta.url), 'utf8'));
for (const [k, v] of Object.entries(style.easing)) { assert.deepEqual(EZ[k], v.bezier, 'easing ' + k); assert.deepEqual(EZS[k], v.samples, 'samples ' + k); }
assert.equal(Object.keys(EZ).length, Object.keys(style.easing).length, 'no extra easing tokens');
for (const [look, pal] of Object.entries(PAL)) for (const [k, v] of Object.entries(pal)) assert.equal(style.palette[look][k], v, `palette ${look}.${k}`);
assert.throws(() => ez('nope'));
assert.ok(Math.abs(ezf('drain~')(0.5) - 0.21) < 0.01, 'measured drain curve');
for (const f of style.fonts) for (const file of [].concat(f.file)) assert.ok(fs.existsSync(new URL('../../' + file, import.meta.url)), 'font file ' + file);

const expected = {
  'doc-camera': ['camAt', 'withCam', 'holdDrift', 'deskPush', 'truckAlpha'], 'pull-back-reveal': ['pullBack'],
  'shape-chain': ['iris', 'zoomThrough', 'eyepiece'], 'whip-spin-wipe': ['whip', 'spinCarry', 'tiltAway'],
  'mood-flash-drain': ['drain', 'bloomFlash', 'flashBrightness', 'invertFrame'],
  'highlighter-marks': ['wordBoxes', 'marker', 'box', 'underline', 'barLabel'], 'paper-desk-stage': ['desk', 'prop', 'seededRot', 'pencil', 'coin'],
  'photo-card-entrance': ['cardFly', 'frameSlam', 'swingHang', 'flipX', 'drawCard', 'glint'],
  'paper-tags-stamps': ['tornTag', 'tagSlap', 'tape', 'stamp'], 'chart-map-draw': ['lineChart', 'axes', 'route'],
  'vo-word-reveal': ['voWords', 'layoutWords'], 'mixed-type-stack': ['typeStack', 'wordFlip', 'stackFonts'],
  'type-on-write-on': ['typewriter', 'labels', 'scriptWriteOn', 'typeTimes'], 'counter-digit-roll': ['digitRoll', 'countTo', 'rollTimes'],
  'mixed-frame-rate': ['stepTime', 'shotTime'], 'cutout-collage': ['drawCutout', 'layerSlide'], 'print-finish': ['grain', 'paper', 'halftone', 'tornRect', 'withShadow', 'windowShadow', 'grunge', 'marginMeta', 'wobble'],
};
assert.deepEqual(Object.keys(expected).sort(), [...style.techniques_planned_code].sort(), 'technique list vs style.json');
const M = {};
for (const [id, names] of Object.entries(expected)) {
  M[id] = await import(`./${id}.js`);
  for (const n of names) assert.equal(typeof M[id][n], 'function', `${id}.${n}`);
}

// --- run every drawing export at t before / during / after its move ---
const W = 1080, H = 1920, T = [0, 0.95, 1.2, 1.6, 3.5], font = '60px "Archivo Black"', ctx = mockCtx();
const words = [{ text: 'Built', t: 1 }, { text: 'for', t: 1.3 }, { text: 'the', t: 1.5 }, { text: 'fair', t: 1.8 }];
const noop = () => { draws++; };
const calls = {
  'doc-camera.withCam': t => M['doc-camera'].withCam(ctx, M['doc-camera'].camAt(t, [[0, [540, 960, 1, 0]], [2, [600, 900, 1.3, -3], 'desk_push']]), W, H, noop, 0.5),
  'pull-back-reveal.withCam': t => M['doc-camera'].withCam(ctx, M['pull-back-reveal'].pullBack(t, { t0: 1, kind: 'spin', at: [540, 960], from: [500, 300] }), W, H, noop),
  'shape-chain.iris': t => M['shape-chain'].iris(ctx, t, { t0: 1, cx: 300, cy: 400, W, H, kind: 'hole', ring: '#fff' }, noop),
  'shape-chain.eyepiece': t => M['shape-chain'].eyepiece(ctx, t, { t0: 1, cx: 540, cy: 960, r: 400, W, H }, noop),
  'whip-spin-wipe.whip': t => M['whip-spin-wipe'].whip(ctx, t, { t0: 1, W, H }, noop, noop),
  'mood-flash-drain.drain': t => M['mood-flash-drain'].drain(ctx, t, { t0: 1, W, H }, noop, noop),
  'mood-flash-drain.bloomFlash': t => M['mood-flash-drain'].bloomFlash(ctx, t, { t0: 1, W, H }) >= 0 && draws++,
  'highlighter-marks.marker': t => M['highlighter-marks'].marker(ctx, t, { boxes: M['highlighter-marks'].wordBoxes(ctx, 'twenty years only', { x: 100, font }), y: 500, h: 60, steps: [{ t: 1, to: 0 }, { t: 1.25, to: 2 }] }),
  'highlighter-marks.box': t => M['highlighter-marks'].box(ctx, t, { boxes: M['highlighter-marks'].wordBoxes(ctx, 'the point', { x: 100, font }), y: 500, h: 60, steps: [{ t: 1, to: 1 }], font, text: 'the point' }),
  'highlighter-marks.underline': t => M['highlighter-marks'].underline(ctx, t, { x: 100, y: 500, w: 300, t0: 1 }),
  'highlighter-marks.barLabel': t => M['highlighter-marks'].barLabel(ctx, t, { x: 100, y: 500, w: 400, h: 50, t0: 1, font, words }),
  'paper-desk-stage.desk': t => ['grid', 'paper', 'cloth', 'wood'].forEach(kind => M['paper-desk-stage'].desk(ctx, { w: 400, h: 300, kind })),
  'paper-desk-stage.pencil': t => { M['paper-desk-stage'].pencil(ctx, { x: 100, y: 100, len: 300 }); M['paper-desk-stage'].coin(ctx, { x: 10, y: 10, r: 30 }); },
  'photo-card-entrance.drawCard': t => { const P = M['photo-card-entrance'].cardFly(t, { t0: 1, from: [540, 1800, 0.3, 20], to: [540, 1000, 1, -4] }); M['photo-card-entrance'].drawCard(ctx, P, { w: 500, h: 600, caption: 'Paris', captionFont: font, drawPhoto: noop, sx: M['photo-card-entrance'].flipX(t, { t0: 1 }).sx }); M['photo-card-entrance'].glint(ctx, t, { t0: 1, w: 500, h: 600 }); },
  'photo-card-entrance.swingHang': t => M['photo-card-entrance'].swingHang(t, { t0: 1, x: 540, y: 900 }).rot < 40 && draws++,
  'paper-tags-stamps.tornTag': t => M['paper-tags-stamps'].tornTag(ctx, t, { x: 300, y: 300, t0: 1, text: 'Paris, 1889', font }),
  'paper-tags-stamps.tagSlap': t => M['paper-tags-stamps'].tagSlap(ctx, t, { x: 300, y: 300, t0: 1, text: '81', font }),
  'paper-tags-stamps.tape': t => M['paper-tags-stamps'].tape(ctx, t, { x: 100, y: 300, w: 700, h: 70, t0: 1, font, words }),
  'paper-tags-stamps.stamp': t => M['paper-tags-stamps'].stamp(ctx, t, { x: 300, y: 300, t0: 1, text: 'KEPT', font }),
  'chart-map-draw.lineChart': t => { M['chart-map-draw'].axes(ctx, { x: 100, y: 100, w: 800, h: 500, font, labels: [{ u: 0, text: '1889' }] }); M['chart-map-draw'].lineChart(ctx, t, { x: 100, y: 100, w: 800, h: 500, t0: 1, points: [[0, 0], [0.5, 0.4], [1, 1]], area: true }); },
  'chart-map-draw.route': t => M['chart-map-draw'].route(ctx, t, { t0: 1, dur: 0.3, points: [[100, 100], [400, 300], [600, 200]] }),
  'vo-word-reveal.voWords': t => ['karaoke', 'build', 'swap', 'stair', 'pairs'].forEach(mode => M['vo-word-reveal'].voWords(ctx, t, words, { x: 540, y: 900, font, mode, maxWidth: 800, accent: { index: 3, color: '#b32529' } })),
  'mixed-type-stack.typeStack': t => { const F = M['mixed-type-stack'].stackFonts(H); M['mixed-type-stack'].typeStack(ctx, t, [{ text: 'This tower had an', font: F.narration, color: '#000', t: 1 }, { text: 'EXPIRY', font: F.key, color: '#b32529', t: 1.25, line: true }], { x: 540, y: 700, maxWidth: 900 }); M['mixed-type-stack'].wordFlip(ctx, t, { x: 540, y: 900, t0: 1, from: 'a', to: 'b', font, color: '#000' }); },
  'type-on-write-on.typewriter': t => { M['type-on-write-on'].typewriter(ctx, t, 'Permit: 20 years', { x: 100, y: 500, t0: 1, font, color: '#000' }); M['type-on-write-on'].labels(ctx, t, [{ text: 'iron', x: 100, y: 200, leader: [200, 300] }], { t0: 1, font, color: '#000' }); M['type-on-write-on'].scriptWriteOn(ctx, t, 'Saved', { x: 100, y: 800, t0: 1, font, color: '#e0a704' }); },
  'counter-digit-roll.digitRoll': t => M['counter-digit-roll'].digitRoll(ctx, t, '1889', { x: 540, y: 900, t0: 1, font, color: '#000' }),
  'cutout-collage.drawCutout': t => { const img = { width: 300, height: 500 }; M['cutout-collage'].drawCutout(ctx, img, M['cutout-collage'].layerSlide(t, { t0: 1, i: 1, from: [-300, 1500], to: [540, 1500] }), { tint: '#c9a46a', boil: 3, t }); M['cutout-collage'].drawCutout(ctx, img, { x: 540, y: 960 }, { anchor: 'center', border: 0, shadow: false }); },
  'print-finish.grain': t => { const P = M['print-finish']; P.grain(ctx, W, H, t); P.halftone(ctx, { x: 0, y: 0, w: 200, h: 200, value: (u, v) => u * v }); P.tornRect(ctx, 0, 0, 100, 40, { sides: 'tblr' }); ctx.fill(); P.windowShadow(ctx, t, { W, H }); P.grunge(ctx, 0, 0, 100, 100); P.marginMeta(ctx, { W, H, lines: ['PLATE 1'] }); ctx.drawImage(P.paper(64, 64), 0, 0); },
};
for (const [name, fn] of Object.entries(calls)) {
  draws = 0; for (const t of T) fn(t);
  assert.ok(draws > 0, name + ' drew nothing');
  draws = 0; fn(3.5); assert.ok(draws > 0, name + ' drew nothing after its move');
}

// --- pure numbers ---
const { pullBack } = M['pull-back-reveal'];
const pb = t => pullBack(t, { t0: 0, kind: 'blur', at: [0, 0] });
assert.ok(pb(0).z > 2.3 && Math.abs(pb(2).z - 1) < 1e-9, 'pull-back z range ' + pb(0).z);
const zEnd = pb(1.217).z, z30 = pb(0.365).z, prog = (Math.log(pb(0).z) - Math.log(z30)) / (Math.log(pb(0).z) - Math.log(zEnd));
assert.ok(prog > 0.6 && prog < 0.85, 'pull-back front-loaded (60-75% by 30%): ' + prog.toFixed(2));
assert.ok(Math.abs(M['shape-chain'].zoomThrough(1.4, { t0: 0 }) - 7.6) < 1e-9, 'zoom-through 7.6x');
assert.equal(M['mixed-frame-rate'].stepTime(0.1), 1 / 15, 'on 2s');
assert.equal(M['mixed-frame-rate'].stepTime(2 / 30), 1 / 15, 'on 2s exact frame');
assert.equal(M['mixed-frame-rate'].shotTime(0.1, { fps16: true }), 1 / 16);
assert.ok(Math.abs(M['counter-digit-roll'].rollTimes(0, '2008').tEnd - 0.8) < 1e-9, 'digit roll 4 digits');
assert.equal(M['counter-digit-roll'].countTo(1, { t0: 0, to: 381 }), 381);
const ls = M['cutout-collage'].layerSlide; assert.ok(ls(0.1, { t0: 0, i: 1, from: [0, 0], to: [100, 0] }).p === 0 && ls(0.62, { t0: 0, i: 1, from: [0, 0], to: [100, 0] }).x === 100, 'layer slide: 100 ms offset, 520 ms settle');
const ta = M['whip-spin-wipe'].tiltAway(0.733, { t0: 0 }); assert.ok(Math.abs(ta.z - 0.59) < 1e-9 && Math.abs(ta.roll + 21) < 1e-9, 'tilt-away end');
assert.ok(M['whip-spin-wipe'].spinCarry(1.35, { t0: 0 }) - M['whip-spin-wipe'].spinCarry(0.35, { t0: 0 }) === 40, 'spin carry 40 deg/s');
assert.ok(M['mood-flash-drain'].invertFrame(1, { t0: 1 }) && !M['mood-flash-drain'].invertFrame(1.04, { t0: 1 }));
assert.ok(Math.abs(M['doc-camera'].deskPush(1.188, 0) - 1.4) < 1e-9);
assert.ok(Math.abs(M['type-on-write-on'].typeTimes(0, 'abcd').tEnd - 0.2) < 1e-9);
console.log(`ok: ${Object.keys(expected).length} techniques, ${Object.keys(calls).length} draw checks, easing/palette/fonts match style.json`);
