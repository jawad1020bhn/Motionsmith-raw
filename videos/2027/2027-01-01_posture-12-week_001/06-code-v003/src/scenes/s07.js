// s07 — «سحب: دفع = 2: 1» 21.8–24.8 s.
// Literal balance scale: two pans, pull side 2 dumbbells, push side 1. 2:1 hero. impact + tick.
import { P, bg, hud, maskBand, arabic, arabicParts, latin, ease, inv, clamp, lerp,
  printFinish, dumbbell, capsule } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  hud(ctx, W, H, 7, 12);
  const ent = ease(inv(t, .4), 'card');
  const dy = (1 - ent) * 60;

  // balance beam + two pans
  const beamY = H * .42;
  const pivotX = W * .5, pivotY = H * .4;
  // tilt: pull side (left) heavier -> beam tilts left
  const tilt = lerp(0, -.16, ease(inv(t, 1.4), 'inout'));
  ctx.save();
  ctx.translate(pivotX, pivotY); ctx.rotate(tilt); ctx.translate(-pivotX, -pivotY);
  // beam
  ctx.strokeStyle = P.cream; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(W * .2, beamY); ctx.lineTo(W * .8, beamY); ctx.stroke();
  // pivot stand
  ctx.strokeStyle = P.toneL1; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(pivotX, beamY); ctx.lineTo(pivotX, H * .62); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(pivotX - 50, H * .62); ctx.lineTo(pivotX + 50, H * .62); ctx.stroke();
  // left pan (pull) — 2 dumbbells
  const lpan = W * .28;
  capsule(ctx, lpan - 70, beamY + 10, lpan + 70, beamY + 10, 10, 10, P.toneL1);
  capsule(ctx, lpan, beamY + 10, lpan, beamY + 60, 8, 8, P.toneL1);
  dumbbell(ctx, lpan - 30, beamY + 70, .7, { color: P.accent });
  dumbbell(ctx, lpan + 30, beamY + 70, .7, { color: P.accent });
  // right pan (push) — 1 dumbbell
  const rpan = W * .72;
  capsule(ctx, rpan - 70, beamY + 10, rpan + 70, beamY + 10, 10, 10, P.toneL1);
  capsule(ctx, rpan, beamY + 10, rpan, beamY + 60, 8, 8, P.toneL1);
  dumbbell(ctx, rpan, beamY + 70, .7, { color: P.toneBase });
  ctx.restore();

  // labels under each pan
  arabic(ctx, 'سحب', W * .28, H * .74, 64, { color: P.accent, weight: 900 });
  arabic(ctx, 'دفع', W * .72, H * .74, 64, { color: P.cream, weight: 900 });

  // hero 2:1
  maskBand(ctx, W * .2, H * .13 + dy - 70, W * .6, 150);
  arabicParts(ctx, [{ text: 'سحب:', color: P.cream }, { text: 'دفع = 2: 1', color: P.accent }],
    W * .5, H * .18 + dy, 80, { weight: 900 });
  printFinish(ctx, W, H, .35);
}
