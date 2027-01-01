// s05 — «درجات قليلة… لكن حقيقية» + «8–12 أسبوعاً» 14.6–17.8 s.
// Honest small angle gauge (no degree numbers), number 8–12 hero. tick + pop.
import { P, bg, hud, maskBand, arabic, arabicParts, latin, ease, inv, clamp,
  printFinish, tape } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  hud(ctx, W, H, 5, 12);
  const ent = ease(inv(t, .4), 'card');
  const dy = (1 - ent) * 60;

  // honest small angle gauge: needle moves a small honest fraction, NO degree numbers
  const cx = W * .5, cy = H * .5, r = W * .2;
  const frac = clamp(inv(t, 2.0), 0, 1); // small honest amount (10%->20% of arc)
  ctx.save();
  // gauge track
  ctx.strokeStyle = P.toneD2; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * .75, Math.PI * 2.25); ctx.stroke();
  // needle (small honest sweep, red)
  const a0 = Math.PI * .75, a1 = a0 + frac * Math.PI * .3;
  ctx.strokeStyle = P.accent; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r); ctx.stroke();
  // ticks (unlabelled)
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI * .75 + (i / 6) * Math.PI * 1.5;
    ctx.strokeStyle = P.toneL1; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (r - 18), cy + Math.sin(a) * (r - 18));
    ctx.lineTo(cx + Math.cos(a) * (r + 14), cy + Math.sin(a) * (r + 14)); ctx.stroke();
  }
  ctx.restore();

  maskBand(ctx, W * .08, H * .13 + dy - 70, W * .84, 160);
  arabicParts(ctx, [{ text: 'درجات قليلة…', color: P.cream }, { text: 'لكن حقيقية', color: P.accent }],
    W * .5, H * .175 + dy, 76, { weight: 900 });
  // hero 8–12 on red tape
  const pop = ease(inv(t - 1.0, .42), 'slap');
  ctx.save(); ctx.translate(W * .5, H * .82); ctx.scale(.8 + .2 * pop, .8 + .2 * pop);
  tape(ctx, '8–12', 0, 0, 360, 150, { rot: -.03, color: P.accent, size: 100, font: P.displayFont, arabic: false });
  ctx.restore();
  arabic(ctx, '8–12 أسبوعاً', W * .5, H * .92, 44, { color: P.cream, weight: 900 });
  printFinish(ctx, W, H, .35);
}
