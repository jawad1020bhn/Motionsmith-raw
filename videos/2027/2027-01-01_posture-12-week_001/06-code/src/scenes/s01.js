// Scene 1 — full-bleed side-profile hook, 0.0–4.2 s
import { P, bg, arabic, arabicParts, latin, tape, sideFigure, q2, ease, inv, lerp, printFinish } from '../lib/art.js';

export function draw(ctx, t, { W, H, dur }) {
  const poster = P.bgMode === 'poster';
  const u = q2(t);
  const second = t >= 2.1;
  const local = second ? t - 2.1 : t;
  const ent = ease(inv(local, .55), 'card');
  // Front-loaded pull-back on first line, slow push on second (vox doc-camera).
  const zoom = second ? lerp(1.12, 1.0, ease(inv(local, 1.6), 'pullback')) : lerp(.92, 1.02, ease(inv(t, 2.1)));
  const slouch = second ? lerp(1, .48, ease(inv(local, 1.4), 'inout')) : 1;

  bg(ctx, W, H, u, poster ? 'poster' : 'chalk');
  ctx.save();
  ctx.translate(W / 2, H * .55); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H * .55);

  // Paper plate / poster frame behind the hero — no empty void
  if (!poster) {
    ctx.save(); ctx.globalAlpha = .17; ctx.fillStyle = P.cream;
    ctx.beginPath(); ctx.arc(W * .52, H * .52, W * .49, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(244,242,238,.22)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(W * .52, H * .52, W * .49, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  } else {
    ctx.save(); ctx.translate(W * .5, H * .62); ctx.rotate(-.18);
    latin(ctx, '12', 0, 0, W * .78, { font: P.numFont, color: P.accent, align: 'center' });
    ctx.restore();
  }

  // Hero: performed anatomical side profile fills ~55% of the frame
  sideFigure(ctx, W * .52, H * .67, 1.02, { slouch, fill: poster ? P.cream : '#2b2d29', bone: poster ? P.paper : P.bone, accent: P.accent });

  // Spine callout arcs
  ctx.save(); ctx.strokeStyle = P.accent; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
  ctx.beginPath(); ctx.arc(W * .58, H * .50, 190, -.7, .8); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  ctx.restore();

  // Huge Arabic hook lines — whole lines only, RTL
  if (!second) {
    const dy = (1 - ent) * 48;
    arabicParts(ctx, [{ text: 'ظهرك', color: P.textOnPaper }, { text: 'منحني؟', color: P.accent }],
      W * .5, H * .185 + dy, 118, { weight: 900, shadow: poster ? 0 : 0 });
    // red underline sweep
    ctx.save(); ctx.strokeStyle = P.accent; ctx.lineWidth = 12; ctx.lineCap = 'round';
    const sw = 420 * ease(inv(t - .3, .6));
    ctx.beginPath(); ctx.moveTo(W * .5 - sw / 2, H * .245 + dy); ctx.lineTo(W * .5 + sw / 2, H * .245 + dy); ctx.stroke(); ctx.restore();
  } else {
    const dy = (1 - ent) * 60;
    tape(ctx, '12', W * .5, H * .145 + dy, 250, 150, { rot: -.055, color: P.accent, size: 118, font: P.numFont });
    arabic(ctx, '12 أسبوعاً بالدمبل', W * .5, H * .285 + dy, 96, {
      color: P.textOnPaper, weight: 900, maxWidth: W - 120,
    });
    if (!poster) {
      tape(ctx, '12 WEEKS', W * .5, H * .905, 420, 74, { rot: .025, color: P.accentDeep, size: 44, font: P.displayFont, tracking: 3 });
    } else {
      latin(ctx, '12 WEEKS · DUMBBELL PLAN', W * .5, H * .905, 40, { font: P.metaFont, color: P.accent });
    }
  }
  printFinish(ctx, W, H, .35);
}
