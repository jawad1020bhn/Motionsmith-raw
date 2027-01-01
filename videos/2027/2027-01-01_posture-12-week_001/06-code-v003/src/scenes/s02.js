// s02 — four problems ignite along the spine, 4.2–8.4 s.
// «أكتاف مستديرة» / «رأس متقدم» / «تحدّب صدري» / «ميل حوض أمامي» — ticks at 4.2,5.25,6.3,7.35.
import { P, bg, hud, sunDisc, maskBand, arabic, latin, ease, inv, clamp, lerp,
  printFinish, loadImg, drawImg } from '../lib/art.js';

let img = null;
export function init() { return loadImg('v003_problem-world.png').then(i => { img = i; }); }

const PROBLEMS = [
  { at: 0.0,  text: 'أكتاف مستديرة' },
  { at: 1.05, text: 'رأس متقدم' },
  { at: 2.1,  text: 'تحدّب صدري' },
  { at: 3.15, text: 'ميل حوض أمامي' },
];

export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  hud(ctx, W, H, 2, 12);

  // hero spine on sun disc (problem world)
  const slide = ease(inv(t, .4), 'card');
  const yOff = (1 - slide) * 60;
  ctx.save();
  ctx.translate(W * .5, H * .58 + yOff);
  sunDisc(ctx, W * .5, H * .58, W * .3);
  drawImg(ctx, img, W * .5, H * .58, W * .42, H * .42, { alpha: slide });
  ctx.restore();

  // problem tags ignite along the spine, one by one on the tick
  PROBLEMS.forEach((p, i) => {
    const lp = t - p.at;
    if (lp < 0) return;
    const pop = ease(inv(lp, .35), 'slap');
    const y = H * (.32 + i * .075);
    const alpha = clamp(pop);
    ctx.save(); ctx.globalAlpha = alpha;
    // tag card
    const tw = W * .5, th = 78;
    ctx.fillStyle = P.darkNeutral; ctx.globalAlpha = alpha * .7;
    ctx.fillRect(W * .5 - tw / 2, y - th / 2, tw, th);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = P.accent; ctx.lineWidth = 3;
    ctx.strokeRect(W * .5 - tw / 2, y - th / 2, tw, th);
    arabic(ctx, p.text, W * .5, y, 42, { color: P.cream, weight: 900 });
    ctx.restore();
    // red tick marker on the spine
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.fillStyle = P.accent;
    ctx.beginPath(); ctx.arc(W * .5, H * .58, 16 + pop * 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });
  printFinish(ctx, W, H, .35);
}
