// Scene 7 — balance scale tips to 2:1, 21.8–24.8 s.
// «سحب: دفع = 2: 1». Red weight on pull side. impact + tick.
import { P, bg, arabic, latin, capsule, q2, ease, inv, lerp, printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  // Balance tilt 0→1 (pull side heavier)
  const tilt = ease(inv(t, 2.2), 'inout');
  const angle = lerp(0, .34, tilt);
  const pop = ease(inv(t - 1.4, .4), 'slap');

  bg(ctx, W, H, u, 'paper');

  arabic(ctx, 'سحب : دفع = 2 : 1', W * .5, H * .12, 70, { color: P.ink, weight: 900 });

  // Scale: fulcrum triangle + beam + two pans
  const cx = W * .5, topY = H * .46, baseY = H * .78;
  ctx.save(); ctx.translate(cx, topY); ctx.rotate(angle);

  // beam
  ctx.strokeStyle = P.ink; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-W * .30, 0); ctx.lineTo(W * .30, 0); ctx.stroke();
  // pivot
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, baseY - topY + H * .12); ctx.stroke();
  // pans
  for (const side of [-1, 1]) {
    const px = side * W * .30, py = W * .075;
    ctx.strokeStyle = P.inkSoft; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, py); ctx.stroke();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(px, py + W * .075, W * .11, Math.PI, 0); ctx.stroke();
  }

  // Weights: pull side (left) = 2 units red, push side (right) = 1 unit
  // left pan heavier
  const pullY = lerp(W * .05, W * .05, tilt);
  ctx.save();
  // left (pull) — two stacked weights
  drawWeight(ctx, -W * .30, W * .05 + pullY + W * .075, 1.0, P.accent);
  drawWeight(ctx, -W * .30, W * .05 + pullY + W * .075 + W * .05, 1.0, P.accentDeep);
  // right (push) — one weight
  ctx.globalAlpha = .7;
  drawWeight(ctx, W * .30, W * .05 + pullY + W * .075 + W * .03, 1.0, P.inkSoft);
  ctx.restore();

  // ratio chips on the pans
  ctx.save();
  ctx.globalAlpha = pop;
  latin(ctx, '2', -W * .30, W * .05 + pullY + W * .075 - W * .16, 54, { font: P.numFont, color: P.cream });
  latin(ctx, '1', W * .30, W * .05 + pullY + W * .075 - W * .16, 54, { font: P.numFont, color: P.cream });
  ctx.restore();

  ctx.restore(); // un-rotate

  // Base shadow
  ctx.save(); ctx.fillStyle = P.inkSoft; ctx.globalAlpha = .25;
  ctx.beginPath(); ctx.ellipse(cx, baseY, W * .34, H * .02, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();

  latin(ctx, 'PULL : PUSH = 2 : 1', W * .5, H * .925, 32, { font: P.metaFont, color: P.inkSoft, tracking: 3 });
  printFinish(ctx, W, H, .35);
}

function drawWeight(ctx, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(-26, -26, 52, 52, 8); ctx.fill();
  ctx.restore();
}
