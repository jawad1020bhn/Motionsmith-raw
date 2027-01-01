// Scene 11 — safety, calm, 38.0–40.8 s. v002.
// «ألم حاد أو تنميل؟ تقييم طبي أولاً.» Calm flat paper field, red medical-cross tag. paper (soft).
// Fix v002 #3: card + cross scaled up to fill >=60% of frame height; labels readable, microtext cut.
import { P, bg, arabic, latin, card, q2, ease, inv, printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  const ent = ease(inv(t, .8), 'card');
  const pop = ease(inv(t - .7, .5), 'slap');

  bg(ctx, W, H, u, 'paper');

  // Calm: minimal, no alarm graphics. Large central medical-cross card filling the frame.
  ctx.save(); ctx.translate(W * .5, H * .50); ctx.scale(ent, ent);

  // large soft paper card
  card(ctx, 0, 0, W * .80, H * .56, { rot: 0, fill: P.cream, tape: false });

  // large medical cross (red, rounded)
  ctx.save();
  ctx.fillStyle = P.accent;
  ctx.shadowColor = 'rgba(0,0,0,.16)'; ctx.shadowBlur = 28; ctx.shadowOffsetY = 10;
  const cs = 64, cx = -W * .24, cy = -H * .04;
  ctx.beginPath();
  ctx.roundRect(cx - cs, cy - cs * .34, cs * 2, cs * .68, 12); ctx.fill();
  ctx.beginPath();
  ctx.roundRect(cx - cs * .34, cy - cs, cs * .68, cs * 2, 12); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.restore();

  arabic(ctx, 'تقييم طبي أولاً', 0, H * .05, 64, { color: P.ink, weight: 900, maxWidth: W * .6 });
  ctx.restore();

  // Question line (large, readable)
  ctx.save(); ctx.globalAlpha = ease(inv(t - .3, .6), 'card');
  arabic(ctx, 'ألم حاد أو تنميل؟', W * .5, H * .18, 78, { color: P.ink, weight: 900, maxWidth: W - 80 });
  ctx.restore();

  // soft underline (never a bar)
  ctx.save(); ctx.globalAlpha = pop * .6; ctx.strokeStyle = P.accent; ctx.lineWidth = 9; ctx.lineCap = 'round';
  const w = W * .46 * pop;
  ctx.beginPath(); ctx.moveTo(W * .5 - w / 2, H * .25); ctx.lineTo(W * .5 + w / 2, H * .25); ctx.stroke();
  ctx.restore();

  printFinish(ctx, W, H, .35);
}
