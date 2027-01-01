// s03 — «لا حزام. لا تمديد وحده.» 8.4–11.4 s.
// Belt + stretching diagram crossed out by red slash. pop + whoosh.
import { P, bg, hud, maskBand, arabic, arabicParts, latin, ease, inv, clamp,
  printFinish, slash, capsule, dumbbell } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  hud(ctx, W, H, 3, 12);
  const ent = ease(inv(t, .4), 'card');
  const dy = (1 - ent) * 60;

  // Two pictogram cards: belt (left) + stretch-alone (right), both crossed out
  const cardW = W * .34, cardH = H * .3;
  const cy = H * .5;
  // left card — belt
  ctx.save(); ctx.globalAlpha = ease(inv(t, .3), 'card');
  ctx.fillStyle = P.darkNeutral; ctx.fillRect(W * .16 - cardW / 2, cy - cardH / 2, cardW, cardH);
  ctx.strokeStyle = P.toneL1; ctx.lineWidth = 3; ctx.strokeRect(W * .16 - cardW / 2, cy - cardH / 2, cardW, cardH);
  // belt pictogram: a strap around a waist
  capsule(ctx, W * .16 - 40, cy - 30, W * .16 + 40, cy - 30, 14, 14, P.toneL1);
  capsule(ctx, W * .16 - 40, cy + 30, W * .16 + 40, cy + 30, 14, 14, P.toneL1);
  capsule(ctx, W * .16 - 30, cy - 30, W * .16 - 30, cy + 30, 12, 12, P.toneL1);
  capsule(ctx, W * .16 + 30, cy - 30, W * .16 + 30, cy + 30, 12, 12, P.toneL1);
  slash(ctx, W * .16 - cardW / 2 + 20, cy - cardH / 2 + 20, W * .16 + cardW / 2 - 20, cy + cardH / 2 - 20);
  latin(ctx, 'BELT', W * .16, cy + cardH / 2 + 34, 28, { font: P.metaFont, color: P.toneL1, tracking: 4 });
  ctx.restore();

  // right card — stretching alone
  ctx.save(); ctx.globalAlpha = ease(inv(t - .15, .3), 'card');
  ctx.fillStyle = P.darkNeutral; ctx.fillRect(W * .84 - cardW / 2, cy - cardH / 2, cardW, cardH);
  ctx.strokeStyle = P.toneL1; ctx.lineWidth = 3; ctx.strokeRect(W * .84 - cardW / 2, cy - cardH / 2, cardW, cardH);
  // stretch pictogram: a figure leaning
  capsule(ctx, W * .84 - 20, cy - 40, W * .84 - 20, cy + 40, 14, 14, P.toneL1);
  capsule(ctx, W * .84 - 20, cy - 40, W * .84 + 30, cy - 60, 12, 10, P.toneL1);
  ctx.beginPath(); ctx.arc(W * .84 - 20, cy - 56, 12, 0, Math.PI * 2); ctx.fillStyle = P.toneL1; ctx.fill();
  slash(ctx, W * .84 - cardW / 2 + 20, cy - cardH / 2 + 20, W * .84 + cardW / 2 - 20, cy + cardH / 2 - 20);
  latin(ctx, 'STRETCH ALONE', W * .84, cy + cardH / 2 + 34, 28, { font: P.metaFont, color: P.toneL1, tracking: 3 });
  ctx.restore();

  // statement
  maskBand(ctx, W * .08, H * .13 + dy - 70, W * .84, 150);
  arabicParts(ctx, [{ text: 'لا حزام.', color: P.cream }, { text: 'لا تمديد وحده.', color: P.accent }],
    W * .5, H * .18 + dy, 92, { weight: 900 });
  printFinish(ctx, W, H, .35);
}
