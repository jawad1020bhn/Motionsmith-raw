// Scene 11 — safety, calm, 38.0–40.8 s.
// «ألم حاد أو تنميل؟ تقييم طبي أولاً.» Calm flat paper field, red medical-cross tag. paper (soft).
import { P, bg, arabic, latin, card, q2, ease, inv, printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  const ent = ease(inv(t, .8), 'card');
  const pop = ease(inv(t - .7, .5), 'slap');

  bg(ctx, W, H, u, 'paper');

  // Calm: minimal, no alarm graphics. Central medical-cross tag.
  ctx.save(); ctx.translate(W * .5, H * .46); ctx.scale(ent, ent);

  // soft paper card
  card(ctx, 0, 0, W * .62, H * .34, { rot: 0, fill: P.cream, tape: false });

  // medical cross (red, rounded)
  ctx.save();
  ctx.fillStyle = P.accent;
  ctx.shadowColor = 'rgba(0,0,0,.14)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
  const cs = 46, cx = -W * .22, cy = 0;
  ctx.beginPath();
  ctx.roundRect(cx - cs, cy - cs * .34, cs * 2, cs * .68, 10); ctx.fill();
  ctx.beginPath();
  ctx.roundRect(cx - cs * .34, cy - cs, cs * .68, cs * 2, 10); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.restore();

  arabic(ctx, 'تقييم طبي أولاً', 0, H * .03, 46, { color: P.ink, weight: 900, maxWidth: W * .5 });
  latin(ctx, 'SEE A PROFESSIONAL FIRST', 0, H * .12, 26, { font: P.metaFont, color: P.inkSoft, tracking: 2 });
  ctx.restore();

  // Question line
  ctx.save(); ctx.globalAlpha = ease(inv(t - .3, .6), 'card');
  arabic(ctx, 'ألم حاد أو تنميل؟', W * .5, H * .24, 60, { color: P.ink, weight: 900, maxWidth: W - 80 });
  ctx.restore();

  // soft underline (never a bar)
  ctx.save(); ctx.globalAlpha = pop * .6; ctx.strokeStyle = P.accent; ctx.lineWidth = 8; ctx.lineCap = 'round';
  const w = W * .4 * pop;
  ctx.beginPath(); ctx.moveTo(W * .5 - w / 2, H * .29); ctx.lineTo(W * .5 + w / 2, H * .29); ctx.stroke();
  ctx.restore();

  latin(ctx, 'SAFETY FIRST · CALM', W * .5, H * .925, 30, { font: P.metaFont, color: P.inkSoft, tracking: 3 });
  printFinish(ctx, W, H, .35);
}
