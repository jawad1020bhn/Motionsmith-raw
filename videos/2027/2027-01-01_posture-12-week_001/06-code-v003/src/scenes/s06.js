// s06 — «قوة 4 أيام» / «جرعة يومية 5–8 دقائق» / «كسر الجلوس كل 30–45 دقيقة» 17.8–21.8 s.
// Three physical blocks drop onto the grid desk (17.8, 19.1, 20.45). impact x3.
import { P, bg, hud, maskBand, arabic, latin, ease, inv, clamp,
  printFinish } from '../lib/art.js';

const BLOCKS = [
  { at: 0.0,  text: 'قوة 4 أيام', sub: '4 DAYS' },
  { at: 1.3,  text: 'جرعة يومية 5–8 دقائق', sub: '5–8 MIN/DAY' },
  { at: 2.65, text: 'كسر الجلوس كل 30–45 دقيقة', sub: 'BREAK EVERY 30–45 MIN' },
];

export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  hud(ctx, W, H, 6, 12);

  BLOCKS.forEach((b, i) => {
    const lp = t - b.at;
    if (lp < 0) return;
    const drop = ease(inv(lp, .4), 'slap');
    const y = H * (.32 + i * .18) + (1 - drop) * -120;
    const a = clamp(drop);
    ctx.save(); ctx.globalAlpha = a;
    // block card on the grid desk
    const bw = W * .7, bh = 120;
    ctx.fillStyle = P.darkNeutral; ctx.fillRect(W * .5 - bw / 2, y - bh / 2, bw, bh);
    ctx.strokeStyle = i === 0 ? P.accent : P.toneBase; ctx.lineWidth = 4;
    ctx.strokeRect(W * .5 - bw / 2, y - bh / 2, bw, bh);
    // accent tab
    ctx.fillStyle = i === 0 ? P.accent : P.toneBase;
    ctx.fillRect(W * .5 - bw / 2, y - bh / 2, 14, bh);
    arabic(ctx, b.text, W * .5 + 20, y - 8, 40, { color: P.cream, weight: 900 });
    latin(ctx, b.sub, W * .5 + 20, y + 34, 24, { font: P.metaFont, color: P.toneL1, tracking: 3 });
    ctx.restore();
  });

  const ent = ease(inv(t, .4), 'card');
  const dy = (1 - ent) * 50;
  maskBand(ctx, W * .08, H * .1 + dy - 60, W * .84, 130);
  latin(ctx, 'DAILY DOSE', W * .5, H * .15 + dy, 40, { font: P.displayFont, color: P.toneL1, tracking: 6 });
  printFinish(ctx, W, H, .35);
}
