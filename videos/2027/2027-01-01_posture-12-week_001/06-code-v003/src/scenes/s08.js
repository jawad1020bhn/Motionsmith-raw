// s08 — 5-exercise montage, 24.8–30.8 s. ~1.2 s each (24.8,26.0,27.2,28.4,29.6). whoosh x5.
// Performed pictogram cards, counter 01/05..05/05, English name large, hero fills card.
import { P, bg, hud, sunDisc, maskBand, arabic, latin, ease, inv, clamp, lerp,
  printFinish, loadImg, drawImg } from '../lib/art.js';

const EXERCISES = [
  { at: 0.0,  img: 'v003_ex1_row.png',    name: 'Chest-Supported Row' },
  { at: 1.2,  img: 'v003_ex2_rdl.png',    name: 'Romanian Deadlift' },
  { at: 2.4,  img: 'v003_ex3_yraise.png', name: 'Prone Y Raise' },
  { at: 3.6,  img: 'v003_ex4_thrust.png', name: 'Hip Thrust' },
  { at: 4.8,  img: 'v003_ex5_deadbug.png', name: 'Dead Bug' },
];
const imgs = {};
export function init() {
  return Promise.all(EXERCISES.map(e => loadImg(e.img).then(i => { imgs[e.img] = i; })));
}

export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  hud(ctx, W, H, 8, 12);

  // determine active exercise
  let idx = 0;
  for (let i = 0; i < EXERCISES.length; i++) { if (t >= EXERCISES[i].at) idx = i; }
  const ex = EXERCISES[idx];
  const lp = t - ex.at;
  const slide = ease(inv(lp, .35), 'card');
  const out = lp > 1.0 ? clamp((lp - 1.0) / .18) : 0; // exit slide

  ctx.save();
  ctx.globalAlpha = 1 - out;
  ctx.translate((1 - slide) * -60 * (idx % 2 ? 1 : -1), 0);
  // card
  const cw = W * .7, ch = H * .5;
  ctx.fillStyle = P.darkNeutral; ctx.fillRect(W * .5 - cw / 2, H * .4 - ch / 2, cw, ch);
  ctx.strokeStyle = P.accent; ctx.lineWidth = 4; ctx.strokeRect(W * .5 - cw / 2, H * .4 - ch / 2, cw, ch);
  // hero image fills the card (top), sun disc behind
  sunDisc(ctx, W * .5, H * .4, W * .26);
  drawImg(ctx, imgs[ex.img], W * .5, H * .4, cw * .9, ch * .78, { alpha: slide });
  ctx.restore();

  // counter 01/05 .. 05/05 + English name large
  const cnt = String(idx + 1).padStart(2, '0');
  latin(ctx, `${cnt} / 05`, W * .5, H * .74, 44, { font: P.displayFont, color: P.accent, tracking: 4 });
  latin(ctx, ex.name, W * .5, H * .82, 46, { font: P.displayFont, color: P.cream, tracking: 1 });
  arabic(ctx, 'تمرين', W * .5, H * .88, 30, { color: P.toneL1, weight: 700 });
  printFinish(ctx, W, H, .35);
}
