// s12 — «ابدأ اليوم: صور + اختبارات» then «احفظ الخطة» 40.8–45.4 s.
// Figure tall, spine straight; line 1 at 40.8, line 2 at 44.0, final hold 44.0–45.4.
import { P, bg, hud, sunDisc, maskBand, arabic, latin, ease, inv, clamp, lerp,
  printFinish, loadImg, drawImg } from '../lib/art.js';

let img = null;
export function init() { return loadImg('v003_cta.png').then(i => { img = i; }); }

export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  hud(ctx, W, H, 12, 12);

  const second = t >= 3.2; // 44.0s
  const slide = ease(inv(t, .5), 'card');
  const yOff = (1 - slide) * 60;
  ctx.save();
  ctx.translate(W * .5, H * .58 + yOff);
  sunDisc(ctx, W * .5, H * .58, W * .34);
  drawImg(ctx, img, W * .5, H * .58, W * .5, H * .5, { alpha: slide });
  ctx.restore();

  if (!second) {
    const dy = (1 - ease(inv(t, .5), 'card')) * 60;
    maskBand(ctx, W * .08, H * .12 + dy - 80, W * .84, 160);
    arabic(ctx, 'ابدأ اليوم:', W * .5, H * .16 + dy, 80, { color: P.cream, weight: 900 });
    arabic(ctx, 'صور + اختبارات', W * .5, H * .31 + dy, 64, { color: P.accent, weight: 900 });
  } else {
    const lp = t - 3.2;
    const dy = (1 - ease(inv(lp, .5), 'card')) * 60;
    maskBand(ctx, W * .08, H * .12 + dy - 80, W * .84, 160);
    arabic(ctx, 'احفظ الخطة', W * .5, H * .17 + dy, 84, { color: P.accent, weight: 900 });
    latin(ctx, 'SAVE THE PLAN', W * .5, H * .93, 32, { font: P.metaFont, color: P.toneL1, tracking: 5 });
  }
  printFinish(ctx, W, H, .35);
}
