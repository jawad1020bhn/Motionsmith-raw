// Scene 5 — honest expectation: angle gauge moves a few degrees, 14.6–17.8 s.
// «درجات قليلة… لكن حقيقية» + «8–12 أسبوعاً». tick + pop.
import { P, bg, arabic, latin, angleGauge, tape, q2, ease, inv, lerp, printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  const ent = ease(inv(t, .6), 'card');
  // Gauge angle ramps from ~8° to ~14° then settles (a few degrees, honest)
  const ramp = ease(inv(t, 2.4), 'inout');
  const deg = lerp(8, 14, ramp);
  const pop = ease(inv(t - 1.0, .4), 'slap');

  bg(ctx, W, H, u, 'paper');

  arabic(ctx, 'درجات قليلة… لكن حقيقية', W * .5, H * .13, 64, { color: P.ink, weight: 900, maxWidth: W - 80 });

  // Angle gauge hero (center)
  ctx.save();
  ctx.translate(W * .5, H * .50);
  ctx.scale(ent, ent);
  angleGauge(ctx, 0, 0, W * .24, deg, { color: P.accent, track: P.inkSoft, max: 40 });
  // needle
  const a = Math.PI * .75 + (deg / 40) * Math.PI * 1.5;
  ctx.save(); ctx.rotate(a);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W * .20, 0); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = P.ink;
  ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Degree number
  ctx.save(); ctx.globalAlpha = pop;
  ctx.fillStyle = P.cream;
  ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  ctx.beginPath(); ctx.roundRect(W * .34, H * .74, W * .32, H * .15, 18); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(W * .34, H * .74, W * .32, H * .15, 18); ctx.stroke();
  ctx.restore();
  latin(ctx, `${Math.round(deg)}°`, W * .5, H * .815, 84, { font: P.numFont, color: P.accent });

  // 8–12 weeks red tape stamp
  const stamp = ease(inv(t - 1.5, .5), 'slap');
  ctx.save(); ctx.globalAlpha = stamp;
  tape(ctx, '8–12 أسبوعاً', W * .5, H * .935, 300, 74, {
    rot: -.04, color: P.accent, size: 40, arabic: true, textColor: P.cream,
  });
  ctx.restore();

  latin(ctx, 'SMALL · REAL · 8–12 WEEKS', W * .5, H * .88, 30, { font: P.metaFont, color: P.inkSoft, tracking: 3 });
  printFinish(ctx, W, H, .35);
}
