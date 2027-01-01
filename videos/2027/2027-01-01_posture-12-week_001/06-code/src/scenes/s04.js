// Scene 4 — truth: dumbbell rises, spine straightens degree by degree, 11.4–14.6 s. v002.
// «العلاج الحقيقي: تقوية تدريجية». Dumbbell rise + spine straightens; riser.
// Fix v002 #2: removed invented «+38°» counter and the i*12 degree tick numbers.
import { P, bg, arabic, latin, dumbbell, capsule, sideFigure, q2, ease, inv, lerp, printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  const prog = ease(inv(t, 3.2), 'inout');          // 0→1 across the scene
  const slouch = lerp(1, .34, prog);                 // spine straightens
  const dbRise = ease(inv(t, 3.2), 'card');

  bg(ctx, W, H, u, 'paper');

  // Center: straightening figure — larger, fills the frame
  ctx.save();
  ctx.translate(W * .5, H * .60);
  ctx.scale(1.15, 1.15); ctx.translate(-W * .5, -H * .60);
  sideFigure(ctx, W * .5, H * .62, 1.15, {
    slouch, fill: P.heroFill, bone: P.bone, accent: P.accent,
  });
  ctx.restore();

  // Left: dumbbell rising bar (the "treatment")
  const baseY = H * .88, topY = H * .30;
  ctx.save(); ctx.strokeStyle = P.inkSoft; ctx.lineWidth = 3; ctx.setLineDash([6, 8]);
  ctx.beginPath(); ctx.moveTo(W * .12, baseY); ctx.lineTo(W * .12, topY); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  const dbY = lerp(baseY, topY, dbRise);
  ctx.save();
  ctx.translate(W * .12, dbY); ctx.rotate(-.5 + dbRise * .15);
  dumbbell(ctx, 0, 0, .95, { color: P.accent });
  ctx.restore();

  // Truth card (no degree number) — honest progressive-strength label
  ctx.save();
  ctx.fillStyle = P.cream;
  ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 10;
  ctx.beginPath(); ctx.roundRect(W * .66, H * .20, W * .56, H * .22, 20); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(W * .66, H * .20, W * .56, H * .22, 20); ctx.stroke();
  ctx.restore();
  arabic(ctx, 'تقوية تدريجية', W * .66, H * .20 + H * .08, 52, { color: P.ink, weight: 900, maxWidth: W * .5 });
  arabic(ctx, 'العمود يعود تدريجياً', W * .66, H * .20 + H * .175, 34, { color: P.inkSoft, weight: 700, maxWidth: W * .5 });

  // Spine arc tick marks (no numbers) — progressive straightening
  ctx.save(); ctx.globalAlpha = ease(inv(t - .8, 2), 'card');
  for (let i = 0; i <= 5; i++) {
    const f = i / 5;
    const x = lerp(W * .38, W * .62, f);
    const y = H * .40 + Math.sin(f * Math.PI) * H * .07;
    ctx.strokeStyle = P.accent; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 34, y); ctx.stroke();
  }
  ctx.restore();

  arabic(ctx, 'العلاج الحقيقي', W * .5, H * .12, 80, { color: P.ink, weight: 900 });
  latin(ctx, 'REAL FIX · PROGRESSIVE STRENGTH', W * .5, H * .935, 32, { font: P.metaFont, color: P.ink, tracking: 3 });
  printFinish(ctx, W, H, .35);
}
