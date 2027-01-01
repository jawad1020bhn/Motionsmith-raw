// Scene 4 — truth: dumbbell rises, spine straightens degree by degree, 11.4–14.6 s.
// «العلاج الحقيقي: تقوية تدريجية». Dumbbell rise + spine straightens; riser counter.
import { P, bg, arabic, latin, dumbbell, capsule, sideFigure, q2, ease, inv, lerp, printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  const prog = ease(inv(t, 3.2), 'inout');          // 0→1 across the scene
  const slouch = lerp(1, .34, prog);                 // spine straightens
  const dbRise = ease(inv(t, 3.2), 'card');
  const counter = Math.round(prog * 60);

  bg(ctx, W, H, u, 'paper');

  // Center: straightening figure
  ctx.save();
  ctx.translate(W * .5, H * .62);
  ctx.scale(.95, .95); ctx.translate(-W * .5, -H * .62);
  sideFigure(ctx, W * .5, H * .64, 1.0, {
    slouch, fill: P.heroFill, bone: P.bone, accent: P.accent,
  });
  ctx.restore();

  // Left: dumbbell rising bar (the "treatment")
  const baseY = H * .86, topY = H * .30;
  ctx.save(); ctx.strokeStyle = P.inkSoft; ctx.lineWidth = 3; ctx.setLineDash([6, 8]);
  ctx.beginPath(); ctx.moveTo(W * .12, baseY); ctx.lineTo(W * .12, topY); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  const dbY = lerp(baseY, topY, dbRise);
  ctx.save();
  ctx.translate(W * .12, dbY); ctx.rotate(-.5 + dbRise * .15);
  dumbbell(ctx, 0, 0, .8, { color: P.accent });
  ctx.restore();

  // Angle counter (degree) hero
  ctx.save();
  ctx.fillStyle = P.cream;
  ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 10;
  ctx.beginPath(); ctx.roundRect(W * .70, H * .20, W * .52, H * .20, 20); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(W * .70, H * .20, W * .52, H * .20, 20); ctx.stroke();
  ctx.restore();
  arabic(ctx, 'تقوية تدريجية', W * .70, H * .20 + H * .075, 44, { color: P.ink, weight: 900 });
  latin(ctx, `+${counter}°`, W * .70, H * .20 + H * .155, 86, { font: P.numFont, color: P.accent });

  // Spine arc degree tick marks along the figure
  ctx.save(); ctx.globalAlpha = ease(inv(t - .8, 2), 'card');
  for (let i = 0; i <= 5; i++) {
    const f = i / 5;
    const x = lerp(W * .40, W * .60, f);
    const y = H * .42 + Math.sin(f * Math.PI) * H * .06;
    ctx.strokeStyle = P.accent; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 34, y); ctx.stroke();
    ctx.fillStyle = P.ink;
    ctx.font = `900 28px '${P.numFont}'`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(i * 12), x + 17, y - 26);
  }
  ctx.restore();

  arabic(ctx, 'العلاج الحقيقي', W * .5, H * .135, 74, { color: P.ink, weight: 900 });
  latin(ctx, 'REAL FIX · PROGRESSIVE STRENGTH', W * .5, H * .925, 30, { font: P.metaFont, color: P.inkSoft, tracking: 3 });
  printFinish(ctx, W, H, .35);
}
