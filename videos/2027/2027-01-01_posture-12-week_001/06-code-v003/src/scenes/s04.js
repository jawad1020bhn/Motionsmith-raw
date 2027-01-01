// s04 — «العلاج الحقيقي: تقوية تدريجية» 11.4–14.6 s.
// Dumbbell rises, spine straightens degree by degree. riser.
import { P, bg, hud, sunDisc, maskBand, arabic, arabicParts, latin, ease, inv, clamp, lerp,
  printFinish, dumbbell, capsule } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  hud(ctx, W, H, 4, 12);
  const ent = ease(inv(t, .4), 'card');
  const dy = (1 - ent) * 60;

  // dumbbell rising (count-up slam feel) + spine straightening ticks
  const rise = ease(inv(t, 2.2), 'pullback');
  const dbY = lerp(H * .78, H * .58, rise);
  ctx.save();
  ctx.globalAlpha = rise;
  dumbbell(ctx, W * .5, dbY, 1.5, { color: P.cream });
  ctx.restore();

  // spine straightening: a vertical teal line that grows, vertebrae ticks
  const spineLen = H * .3 * rise;
  ctx.save();
  ctx.strokeStyle = P.toneBase; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(W * .5, H * .5); ctx.lineTo(W * .5, H * .5 - spineLen); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const uy = i / 5;
    if (uy > rise) break;
    ctx.fillStyle = P.toneL1;
    ctx.beginPath(); ctx.ellipse(W * .5, H * .5 - spineLen * uy, 14, 8, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  // ticks along the spine (degree-by-degree, honest small amount — no invented numbers)
  for (let i = 0; i < 5; i++) {
    const lp = t - .3 - i * .35;
    if (lp < 0) continue;
    const pop = ease(inv(lp, .25), 'slap');
    ctx.save(); ctx.globalAlpha = clamp(pop);
    ctx.fillStyle = P.accent;
    ctx.beginPath(); ctx.arc(W * .5 - 40, H * .5 - spineLen * (i / 4), 8 + pop * 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  maskBand(ctx, W * .08, H * .13 + dy - 70, W * .84, 150);
  arabicParts(ctx, [{ text: 'العلاج الحقيقي:', color: P.cream }, { text: 'تقوية تدريجية', color: P.accent }],
    W * .5, H * .18 + dy, 80, { weight: 900 });
  latin(ctx, 'REAL FIX · PROGRESSIVE STRENGTH', W * .5, H * .93, 28, { font: P.metaFont, color: P.toneL1, tracking: 3 });
  printFinish(ctx, W, H, .35);
}
