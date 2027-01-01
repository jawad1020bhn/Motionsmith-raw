// Scene 3 — myth kill: belt + stretching crossed out, 8.4–11.4 s.
// «لا حزام. لا تمديد وحده.» Belt + stretching diagram, paper-card strike-through, pop + whoosh.
import { P, bg, arabic, arabicParts, latin, card, slash, tape, q2, ease, inv, printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  const card1 = ease(inv(t, .55), 'card');
  const card2 = ease(inv(t - .6, .55), 'card');
  const strike1 = ease(inv(t - .9, .5), 'slap');
  const strike2 = ease(inv(t - 1.35, .5), 'slap');

  bg(ctx, W, H, u, 'paper');

  arabicParts(ctx, [{ text: 'لا حزام', color: P.ink }, { text: 'لا تمديد وحده', color: P.accent }],
    W * .5, H * .13, 66, { weight: 900 });

  // Belt card (left) — struck out
  const drop1 = (1 - card1) * 80;
  card(ctx, W * .28, H * .52 + drop1, W * .44, H * .30, { rot: -.03, fill: P.cream });
  drawBelt(ctx, W * .28, H * .50 + drop1, W * .38, H * .10);
  latin(ctx, 'NO BELT', W * .28, H * .66 + drop1, 40, { font: P.metaFont, color: P.inkSoft, tracking: 3 });
  if (strike1 > 0) slash(ctx, W * .08, H * .40 + drop1, W * .48, H * .64 + drop1, 16, P.accent);

  // Stretching card (right) — struck out
  const drop2 = (1 - card2) * 80;
  card(ctx, W * .72, H * .52 + drop2, W * .44, H * .30, { rot: .03, fill: P.cream });
  drawStretches(ctx, W * .72, H * .50 + drop2, W * .36, H * .12);
  latin(ctx, 'NO STRETCHING ALONE', W * .72, H * .66 + drop2, 38, { font: P.metaFont, color: P.inkSoft, tracking: 2 });
  if (strike2 > 0) slash(ctx, W * .52, H * .40 + drop2, W * .92, H * .64 + drop2, 16, P.accent);

  // Truth strip rising at the bottom
  const rise = ease(inv(t - 1.9, .7), 'card');
  ctx.save(); ctx.globalAlpha = rise;
  ctx.fillStyle = P.accentDeep;
  ctx.fillRect(W * .10, H * .82 - rise * H * .12, W * .80, rise * H * .12);
  arabic(ctx, 'العلاج الحقيقي: تقوية تدريجية', W * .5, H * .82, 52,
    { color: P.cream, weight: 900, maxWidth: W * .78 });
  ctx.restore();

  printFinish(ctx, W, H, .35);
}

function drawBelt(ctx, cx, cy, w, h) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = P.inkSoft;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
  // buckle
  ctx.fillStyle = P.ink; ctx.fillRect(w / 2 - h * .7, -h * .42, h * .5, h * .84);
  // latch lines
  ctx.strokeStyle = P.cream; ctx.lineWidth = 3;
  for (let i = -2; i <= 1; i++) {
    ctx.beginPath(); ctx.moveTo(i * w * .18, -h / 2 + h * .2);
    ctx.lineTo(i * w * .18, h / 2 - h * .2); ctx.stroke();
  }
  ctx.restore();
}

function drawStretches(ctx, cx, cy, w, h) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.strokeStyle = P.inkSoft; ctx.lineWidth = 8; ctx.lineCap = 'round';
  // forward-bend stretch line
  ctx.beginPath(); ctx.moveTo(-w * .34, -h * .5); ctx.lineTo(0, h * .2); ctx.lineTo(w * .34, h * .5); ctx.stroke();
  // hands reaching
  ctx.beginPath(); ctx.arc(w * .34, h * .5, 8, 0, Math.PI * 2); ctx.fillStyle = P.inkSoft; ctx.fill();
  // arc indicating stretch
  ctx.strokeStyle = P.accent; ctx.setLineDash([8, 8]);
  ctx.beginPath(); ctx.arc(0, h * .2, w * .22, -Math.PI * .8, -Math.PI * .3); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}
