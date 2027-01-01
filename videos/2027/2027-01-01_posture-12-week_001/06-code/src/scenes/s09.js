// Scene 9 — daily dose clock ring 5–8 min, 30.8–34.0 s.
// Chin Tuck + Thoracic Extension + Hip Flexor Stretch. «كل يوم. حتى أيام الراحة.» tick ×3 + pop.
import { P, bg, arabic, latin, capsule, q2, ease, inv, lerp, printFinish } from '../lib/art.js';

const DOSES = [
  { at: 0.0, name: 'Chin Tuck', ar: 'سحب الذقن' },
  { at: 1.0, name: 'Thoracic Extension', ar: 'تمديد صدر' },
  { at: 2.0, name: 'Hip Flexor Stretch', ar: 'تمديد المثنية' },
];

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  bg(ctx, W, H, u, 'paper');

  arabic(ctx, 'كل يوم. حتى أيام الراحة', W * .5, H * .12, 58, { color: P.ink, weight: 900, maxWidth: W - 80 });

  // Clock ring (5–8 min arc)
  const cx = W * .5, cy = H * .50, r = W * .27;
  const sweep = ease(inv(t, 3.2), 'inout');
  ctx.save(); ctx.translate(cx, cy);
  // track
  ctx.strokeStyle = P.inkSoft; ctx.lineWidth = 22; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI * .5, Math.PI * 1.5); ctx.stroke();
  // progress
  ctx.strokeStyle = P.accent; ctx.lineWidth = 22;
  ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI * .5, -Math.PI * .5 + sweep * Math.PI * 2); ctx.stroke();
  // ticks
  for (let i = 0; i <= 8; i++) {
    const a = -Math.PI * .5 + (i / 8) * Math.PI * 2;
    ctx.strokeStyle = P.ink; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * (r - 30), Math.sin(a) * (r - 30));
    ctx.lineTo(Math.cos(a) * (r - 14), Math.sin(a) * (r - 14)); ctx.stroke();
  }
  // center label
  arabic(ctx, '5–8 د', 0, -10, 64, { color: P.ink, weight: 900 });
  latin(ctx, 'MIN / DAY', 0, 36, 34, { font: P.metaFont, color: P.inkSoft, tracking: 4 });
  ctx.restore();

  // Three dose labels around the ring, each ticking in
  DOSES.forEach((d, i) => {
    const on = ease(inv(t - d.at, .45), 'card');
    if (on <= 0) return;
    const a = -Math.PI * .5 + (i / 3) * Math.PI * 2;
    const lx = cx + Math.cos(a) * (r + W * .12);
    const ly = cy + Math.sin(a) * (r + W * .12);
    // connector
    ctx.save(); ctx.globalAlpha = on * .5; ctx.strokeStyle = P.accent; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.lineTo(lx, ly); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    // chip
    const pop = ease(inv(t - d.at - .15, .3), 'slap');
    ctx.save(); ctx.translate(lx, ly); ctx.scale(lerp(.7, 1, pop), lerp(.7, 1, pop));
    ctx.fillStyle = P.cream;
    ctx.shadowColor = 'rgba(0,0,0,.16)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
    ctx.beginPath(); ctx.roundRect(-W * .20, -H * .075, W * .40, H * .15, 14); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(-W * .20, -H * .075, W * .40, H * .15, 14); ctx.stroke();
    arabic(ctx, d.ar, 0, -H * .022, 30, { color: P.ink, weight: 900 });
    latin(ctx, d.name, 0, H * .032, 26, { font: P.metaFont, color: P.inkSoft, tracking: 1 });
    ctx.restore();
  });

  latin(ctx, 'DAILY DOSE · EVERY DAY', W * .5, H * .925, 30, { font: P.metaFont, color: P.inkSoft, tracking: 3 });
  printFinish(ctx, W, H, .35);
}
