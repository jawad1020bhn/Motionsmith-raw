// Scene 5 — honest expectation: angle gauge moves a few degrees, 14.6–17.8 s. v002.
// «درجات قليلة… لكن حقيقية» + «8–12 أسبوعاً». tick + pop.
// Fix v002 #2: removed invented «14°» degree number. Gauge needle moves a small honest amount;
// labels only «درجات قليلة… لكن حقيقية» + «8–12 أسبوعاً». No degree numbers anywhere.
import { P, bg, arabic, latin, angleGauge, tape, q2, ease, inv, lerp, printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  const ent = ease(inv(t, .6), 'card');
  // Gauge needle ramps a SMALL honest amount (a few degrees) then settles
  const ramp = ease(inv(t, 2.4), 'inout');
  const frac = lerp(.10, .20, ramp);                 // small movement, no number shown
  const pop = ease(inv(t - 1.0, .4), 'slap');

  bg(ctx, W, H, u, 'paper');

  arabic(ctx, 'درجات قليلة… لكن حقيقية', W * .5, H * .12, 72, { color: P.ink, weight: 900, maxWidth: W - 80 });

  // Angle gauge hero (center) — larger, fills the frame
  ctx.save();
  ctx.translate(W * .5, H * .46);
  ctx.scale(ent, ent);
  angleGauge(ctx, 0, 0, W * .30, frac * 40, { color: P.accent, track: P.inkSoft, max: 40 });
  // needle
  const a = Math.PI * .75 + frac * Math.PI * 1.5;
  ctx.save(); ctx.rotate(a);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W * .24, 0); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = P.ink;
  ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Honest note card (no degree number)
  ctx.save(); ctx.globalAlpha = pop;
  ctx.fillStyle = P.cream;
  ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  ctx.beginPath(); ctx.roundRect(W * .28, H * .74, W * .44, H * .13, 18); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(W * .28, H * .74, W * .44, H * .13, 18); ctx.stroke();
  ctx.restore();
  arabic(ctx, 'تغيير حقيقي، ليس سريعاً', W * .5, H * .805, 46, { color: P.ink, weight: 900, maxWidth: W * .4 });

  // 8–12 weeks red tape stamp
  const stamp = ease(inv(t - 1.5, .5), 'slap');
  ctx.save(); ctx.globalAlpha = stamp;
  tape(ctx, '8–12 أسبوعاً', W * .5, H * .935, 340, 80, {
    rot: -.04, color: P.accent, size: 46, arabic: true, textColor: P.cream,
  });
  ctx.restore();

  printFinish(ctx, W, H, .35);
}
