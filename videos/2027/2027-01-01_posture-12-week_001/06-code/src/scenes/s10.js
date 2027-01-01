// Scene 10 — 12-week calendar strip, 4 blocks, 34.0–38.0 s.
// تعلّم 1–3 / بناء 4–8 / تكثيف 9–11 / إعادة اختبار 12. Tick each at 34.0, 35.0, 36.0, 37.0.
import { P, bg, arabic, latin, q2, ease, inv, lerp, printFinish } from '../lib/art.js';

const BLOCKS = [
  { at: 0.0, weeks: '1–3', label: 'تعلّم', en: 'LEARN' },
  { at: 1.0, weeks: '4–8', label: 'بناء', en: 'BUILD' },
  { at: 2.0, weeks: '9–11', label: 'تكثيف', en: 'INTENSIFY' },
  { at: 3.0, weeks: '12', label: 'إعادة اختبار', en: 'RETEST' },
];

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  bg(ctx, W, H, u, 'paper');

  arabic(ctx, 'خطة 12 أسبوعاً', W * .5, H * .115, 66, { color: P.ink, weight: 900 });
  latin(ctx, '12-WEEK PLAN', W * .5, H * .185, 32, { font: P.metaFont, color: P.inkSoft, tracking: 4 });

  // Calendar strip: 4 blocks in a row
  const gap = W * .02;
  const bw = (W - gap * 5) / 4;
  const bh = H * .46;
  const top = H * .36;
  BLOCKS.forEach((b, i) => {
    const on = ease(inv(t - b.at, .5), 'card');
    if (on <= 0) return;
    const drop = (1 - on) * H * .3;
    const x = W * .04 + i * (bw + gap) + bw / 2;
    const y = top + bh / 2 + drop;
    ctx.save(); ctx.translate(x, y); ctx.scale(lerp(.8, 1, ease(inv(t - b.at, .5), 'slap')), 1); ctx.translate(-x, -y);

    // block
    ctx.fillStyle = on > .3 ? P.cream : P.paper;
    ctx.shadowColor = 'rgba(0,0,0,.16)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
    ctx.beginPath(); ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, 14); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, 14); ctx.stroke();

    // weeks big
    latin(ctx, b.weeks, x, y - H * .04, 78, { font: P.numFont, color: P.accent });
    arabic(ctx, b.label, x, y + H * .07, 40, { color: P.ink, weight: 900, maxWidth: bw - 20 });
    latin(ctx, b.en, x, y + H * .15, 26, { font: P.metaFont, color: P.inkSoft, tracking: 2 });

    // tick on drop
    ctx.save(); ctx.globalAlpha = ease(inv(t - b.at - .15, .3), 'slap') * .8;
    ctx.fillStyle = P.accent;
    ctx.beginPath();
    ctx.moveTo(x - bw * .4, y + bh / 2 + 10);
    ctx.lineTo(x - bw * .4 + 16, y + bh / 2 - 4);
    ctx.lineTo(x - bw * .4 + 26, y + bh / 2 + 10);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.restore();
  });

  // progress dots row
  for (let i = 0; i < 12; i++) {
    const f = i / 11;
    const x = W * .06 + f * W * .88;
    const on = ease(inv(t - f * 3.0, .3), 'card');
    if (on <= 0) continue;
    ctx.fillStyle = on > .5 ? P.accent : P.inkSoft;
    ctx.beginPath(); ctx.arc(x, H * .86, 6 * on + 2, 0, Math.PI * 2); ctx.fill();
  }
  // week counter
  const done = BLOCKS.filter(b => t > b.at).length;
  latin(ctx, `${done} / 4`, W * .5, H * .925, 34, { font: P.numFont, color: P.ink });
  printFinish(ctx, W, H, .35);
}
