// s10 — «تعلّم 1–3» / «بناء 4–8» / «تكثيف 9–11» / «إعادة اختبار 12» 34.0–38.0 s.
// 12-week calendar strip, 4 blocks ticked at 34.0, 35.0, 36.0, 37.0. tick x4.
import { P, bg, hud, maskBand, arabic, arabicParts, latin, ease, inv, clamp,
  printFinish } from '../lib/art.js';

const BLOCKS = [
  { at: 0.0, weeks: '1–3',  text: 'تعلّم' },
  { at: 1.0, weeks: '4–8',  text: 'بناء' },
  { at: 2.0, weeks: '9–11', text: 'تكثيف' },
  { at: 3.0, weeks: '12',   text: 'إعادة اختبار' },
];

export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  hud(ctx, W, H, 10, 12);
  const ent = ease(inv(t, .4), 'card');
  const dy = (1 - ent) * 50;

  // 12-week calendar strip: 12 cells, 4 grouped blocks
  const cellW = W * .062, cellH = 90;
  const stripY = H * .42;
  const startX = W * .5 - (12 * cellW) / 2;
  for (let i = 0; i < 12; i++) {
    const x = startX + i * cellW;
    const blockIdx = i < 3 ? 0 : i < 8 ? 1 : i < 11 ? 2 : 3;
    const lit = t >= BLOCKS[blockIdx].at;
    ctx.fillStyle = lit ? (blockIdx === 3 ? P.accent : P.toneBase) : P.darkNeutral;
    ctx.fillRect(x, stripY, cellW - 6, cellH);
    ctx.strokeStyle = P.toneL1; ctx.lineWidth = 2; ctx.strokeRect(x, stripY, cellW - 6, cellH);
  }

  // 4 block labels tick in
  BLOCKS.forEach((b, i) => {
    const lp = t - b.at;
    if (lp < 0) return;
    const pop = ease(inv(lp, .35), 'slap');
    const y = H * (.62 + i * .075);
    ctx.save(); ctx.globalAlpha = clamp(pop);
    ctx.fillStyle = P.darkNeutral; ctx.fillRect(W * .5 - 220, y - 36, 440, 72);
    ctx.strokeStyle = i === 3 ? P.accent : P.toneBase; ctx.lineWidth = 3;
    ctx.strokeRect(W * .5 - 220, y - 36, 440, 72);
    arabic(ctx, b.text, W * .5 - 130, y, 40, { color: P.cream, weight: 900 });
    latin(ctx, b.weeks + ' WK', W * .5 + 130, y, 36, { font: P.displayFont, color: i === 3 ? P.accent : P.toneL1, tracking: 2 });
    ctx.restore();
  });

  maskBand(ctx, W * .08, H * .1 + dy - 60, W * .84, 120);
  latin(ctx, '12-WEEK PLAN', W * .5, H * .15 + dy, 38, { font: P.displayFont, color: P.toneL1, tracking: 6 });
  printFinish(ctx, W, H, .35);
}
