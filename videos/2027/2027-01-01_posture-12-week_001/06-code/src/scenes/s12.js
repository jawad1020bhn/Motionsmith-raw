// Scene 12 — CTA, 40.8–45.4 s. Figure tall, spine straight.
// line 1 «ابدأ اليوم: صور + اختبارات» at 40.8; line 2 «احفظ الخطة» at 44.0; final hold 44.0–45.4 (1.4 s).
import { P, bg, arabic, arabicParts, latin, sideFigure, tape, q2, ease, inv, lerp, printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  const ent = ease(inv(t, .7), 'card');
  // Tall, straight figure (slouch ~0)
  const slouch = lerp(.35, 0, ease(inv(t, 1.6), 'inout'));
  const line2 = ease(inv(t - 3.2, .6), 'slap');
  const pulse = .5 + .5 * Math.sin(t * 3.4);

  bg(ctx, W, H, u, 'paper');

  // Hero tall figure (center), full-bleed
  ctx.save();
  ctx.translate(W * .5, H * .60); ctx.scale(.92, .92); ctx.translate(-W * .5, -H * .60);
  sideFigure(ctx, W * .5, H * .62, 1.0, {
    slouch: 0, fill: P.heroFill, bone: P.bone, accent: P.accent,
  });
  // straight spine highlight glow
  ctx.save(); ctx.globalAlpha = .5 + pulse * .4;
  ctx.strokeStyle = P.accent; ctx.lineWidth = 5; ctx.setLineDash([10, 8]);
  ctx.beginPath(); ctx.arc(W * .58, H * .46, 210, -.75, .85); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  ctx.restore();

  // Line 1: ابدأ اليوم: صور + اختبارات
  ctx.save(); ctx.globalAlpha = ent;
  const dy = (1 - ent) * 50;
  arabicParts(ctx, [{ text: 'ابدأ اليوم', color: P.ink }, { text: 'صور + اختبارات', color: P.accent }],
    W * .5, H * .15 + dy, 72, { weight: 900 });
  ctx.restore();

  // Line 2: احفظ الخطة (stamp, pops in)
  if (line2 > 0) {
    ctx.save(); ctx.globalAlpha = line2;
    const s = lerp(.7, 1.0, ease(inv(t - 3.2, .5), 'slap'));
    ctx.translate(W * .5, H * .86); ctx.scale(s, s); ctx.translate(-W * .5, -H * .86);
    tape(ctx, 'احفظ الخطة', W * .5, H * .86, 420, 104, {
      rot: .03, color: P.accent, size: 64, arabic: true, textColor: P.cream,
    });
    ctx.restore();
  }

  latin(ctx, 'START TODAY · SAVE THE PLAN', W * .5, H * .945, 30, { font: P.metaFont, color: P.inkSoft, tracking: 3 });
  printFinish(ctx, W, H, .35);
}
