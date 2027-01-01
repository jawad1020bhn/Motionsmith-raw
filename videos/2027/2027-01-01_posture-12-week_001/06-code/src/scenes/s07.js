// Scene 7 — balance scale tips to 2:1, 21.8–24.8 s. v002.
// «سحب: دفع = 2: 1». Fix v002 #3+#4: literal redesign — two pans, pull side with 2 dumbbell
// weights, push side with 1, large «سحب»/«دفع» labels, «2:1» hero size. Fills the frame.
import { P, bg, arabic, latin, capsule, dumbbell, tape, q2, ease, inv, lerp, printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  const tilt = ease(inv(t, 2.2), 'inout');          // pull side heavier → beam tilts
  const angle = lerp(0, .30, tilt);
  const pop = ease(inv(t - 1.3, .4), 'slap');

  bg(ctx, W, H, u, 'paper');

  arabic(ctx, 'سحب : دفع = 2 : 1', W * .5, H * .10, 78, { color: P.ink, weight: 900 });

  // Scale: large literal beam + two pans, fills the frame
  const cx = W * .5, beamY = H * .42;
  ctx.save(); ctx.translate(cx, beamY); ctx.rotate(angle);

  // beam (thick)
  ctx.strokeStyle = P.ink; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-W * .34, 0); ctx.lineTo(W * .34, 0); ctx.stroke();
  // fulcrum triangle + post
  ctx.fillStyle = P.ink;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-W * .10, H * .20); ctx.lineTo(W * .10, H * .20); ctx.closePath(); ctx.fill();

  // pans — two literal hanging pans
  const panR = W * .15;
  for (const side of [-1, 1]) {
    const px = side * W * .34;
    ctx.strokeStyle = P.ink; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, W * .10); ctx.stroke();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(px, W * .10 + panR * .62, panR, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = P.inkSoft; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(px - panR, W * .10 + panR * .62); ctx.lineTo(px + panR, W * .10 + panR * .62); ctx.stroke();
  }

  // Weights: pull side (left) = 2 dumbbells, push side (right) = 1 dumbbell
  const panBottomY = W * .10 + panR * .62;
  ctx.save();
  // LEFT (pull) — two dumbbells stacked
  drawDumbbellStack(ctx, -W * .34, panBottomY + panR * .55, 2, P.accent);
  // RIGHT (push) — one dumbbell
  ctx.globalAlpha = .78;
  drawDumbbellStack(ctx, W * .34, panBottomY + panR * .55, 1, P.ink);
  ctx.restore();

  // Ratio chips on each pan (hero size)
  ctx.save(); ctx.globalAlpha = pop;
  latin(ctx, '2', -W * .34, panBottomY - panR * .95, 70, { font: P.numFont, color: P.cream });
  latin(ctx, '1', W * .34, panBottomY - panR * .95, 70, { font: P.numFont, color: P.cream });
  ctx.restore();

  ctx.restore(); // un-rotate

  // Large side labels under each pan (readable without the title)
  ctx.save();
  ctx.globalAlpha = ease(inv(t - .4, .5), 'card');
  arabic(ctx, 'سحب', W * .30, H * .74, 84, { color: P.accent, weight: 900 });
  arabic(ctx, 'دفع', W * .70, H * .74, 84, { color: P.ink, weight: 900 });
  ctx.restore();

  // Hero ratio stamp at the base
  ctx.save(); ctx.globalAlpha = pop;
  tape(ctx, '2 : 1', W * .5, H * .90, 300, 92, {
    rot: .03, color: P.accent, size: 64, font: P.numFont, tracking: 4,
  });
  ctx.restore();

  printFinish(ctx, W, H, .35);
}

function drawDumbbellStack(ctx, x, y, count, color) {
  const w = 78, h = 30;
  for (let i = 0; i < count; i++) {
    const yy = y - i * (h + 6);
    ctx.save(); ctx.translate(x, yy);
    // bar
    capsule(ctx, -w / 2, 0, w / 2, 0, 7, 7, color);
    // plates
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.roundRect(-w / 2 - 14, -h / 2, 18, h, 5); ctx.fill();
    ctx.beginPath(); ctx.roundRect(w / 2 - 4, -h / 2, 18, h, 5); ctx.fill();
    ctx.restore();
  }
}
