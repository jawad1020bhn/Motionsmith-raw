// Scene 6 — the system, 3 pillars as physical blocks, 17.8–21.8 s.
// قوة 4 أيام / جرعة يومية 5–8 دقائق / كسر الجلوس كل 30–45 دقيقة. Drop at 17.8, 19.1, 20.45. impact ×3.
import { P, bg, arabic, latin, card, capsule, q2, ease, inv, printFinish, lerp } from '../lib/art.js';

const PILLARS = [
  { at: 0.0, big: '4', unit: 'أيام', sub: 'قوة', bigLatin: '4 DAYS' },
  { at: 1.3, big: '5–8', unit: 'دقائق', sub: 'جرعة يومية', bigLatin: '5–8 MIN' },
  { at: 2.65, big: '30–45', unit: 'دقيقة', sub: 'كسر الجلوس', bigLatin: '30–45 MIN' },
];

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  bg(ctx, W, H, u, 'paper');

  arabic(ctx, 'النظام: ثلاثة دعائم', W * .5, H * .11, 62, { color: P.ink, weight: 900 });

  // Desk line
  ctx.save(); ctx.strokeStyle = P.inkSoft; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(W * .08, H * .86); ctx.lineTo(W * .92, H * .86); ctx.stroke(); ctx.restore();

  PILLARS.forEach((p, i) => {
    const on = ease(inv(t - p.at, .4), 'card');
    if (on <= 0) return;
    const drop = (1 - on) * H * .5;
    const x = W * .5, y = H * .50 + drop;
    const s = lerp(.7, 1.0, ease(inv(t - p.at, .5), 'slap'));
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);

    // Physical block
    card(ctx, x, y, W * .56, H * .30, { rot: (i - 1) * .02, fill: P.cream, tape: true });

    // Big number
    latin(ctx, p.big, x, y - H * .02, 120, { font: P.numFont, color: P.accent });
    arabic(ctx, p.unit, x, y + H * .10, 46, { color: P.ink, weight: 900 });
    arabic(ctx, p.sub, x, y + H * .215, 44, { color: P.inkSoft, weight: 700 });

    // impact ring on drop
    ctx.save(); ctx.globalAlpha = ease(inv(t - p.at, .18), 'card') * .5;
    ctx.strokeStyle = P.accent; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(x, H * .86, W * .30, H * .03, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    ctx.restore();

    // Latin tag
    ctx.save(); ctx.globalAlpha = ease(inv(t - p.at - .15, .4), 'card');
    latin(ctx, p.bigLatin, W * (i === 1 ? .5 : i === 0 ? .18 : .82), H * .925, 30,
      { font: P.metaFont, color: P.inkSoft, tracking: 3 });
    ctx.restore();
  });

  printFinish(ctx, W, H, .35);
}
