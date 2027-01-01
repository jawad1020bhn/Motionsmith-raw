// s11 — «ألم حاد أو تنميل؟ تقييم طبي أولاً.» 38.0–40.8 s.
// Calm flat field, red medical-cross tag, no alarm graphics. paper (soft).
import { P, bg, hud, maskBand, arabic, latin, ease, inv, clamp,
  printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  hud(ctx, W, H, 11, 12);
  const ent = ease(inv(t, .5), 'card');
  const dy = (1 - ent) * 60;

  // medical cross tag (red accent only)
  const cx = W * .5, cy = H * .5;
  const cross = W * .16;
  ctx.save(); ctx.globalAlpha = ease(inv(t, .5), 'card');
  ctx.fillStyle = P.darkNeutral;
  ctx.fillRect(cx - cross, cy - cross, cross * 2, cross * 2);
  ctx.fillStyle = P.accent;
  ctx.fillRect(cx - cross * .35, cy - cross * .75, cross * .7, cross * .3);
  ctx.fillRect(cx - cross * .75, cy - cross * .35, cross * .3, cross * .7);
  ctx.restore();

  maskBand(ctx, W * .08, H * .13 + dy - 70, W * .84, 160);
  arabic(ctx, 'ألم حاد أو تنميل؟', W * .5, H * .17 + dy, 64, { color: P.cream, weight: 900 });
  arabic(ctx, 'تقييم طبي أولاً.', W * .5, H * .3 + dy, 52, { color: P.accent, weight: 900 });
  latin(ctx, 'SEE A PROFESSIONAL FIRST', W * .5, H * .93, 28, { font: P.metaFont, color: P.toneL1, tracking: 4 });
  printFinish(ctx, W, H, .35);
}
