// Scene 1 — full-bleed side-profile hook, 0.0–4.2 s (vox paper-desk / flat-colour-3d).
// 0.0–2.1: «ظهرك منحني؟» impact; 2.1–4.2: «12 أسبوعاً بالدمبل» impact, spine begins to straighten.
import { P, bg, arabic, arabicParts, latin, tape, sideFigure, q2, ease, inv, clamp, lerp,
  printFinish, capsule, slash } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  const second = t >= 2.1;
  const local = second ? t - 2.1 : t;
  const ent = ease(inv(local, .55), 'card');
  // Front-loaded pull-back on line 1, slow push on line 2 (vox doc-camera).
  const zoom = second ? lerp(1.07, 1.0, ease(inv(local, 1.6), 'pullback')) : lerp(.94, 1.03, ease(inv(t, 2.1)));
  const slouch = second ? lerp(1, .52, ease(inv(local, 1.5), 'inout')) : 1;

  bg(ctx, W, H, u, 'chalk');

  // Full-bleed anatomical plate: circular lit paper field, measurement rings, no void
  ctx.save();
  ctx.translate(W / 2, H * .55); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H * .55);

  ctx.save(); ctx.globalAlpha = .16; ctx.fillStyle = P.cream;
  ctx.beginPath(); ctx.arc(W * .52, H * .52, W * .50, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(244,242,238,.24)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(W * .52, H * .52, W * .50, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 1.5; ctx.globalAlpha = .55;
  ctx.beginPath(); ctx.arc(W * .52, H * .52, W * .57, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

  // Measurement ticks around the plate (paper-desk evidence)
  ctx.save(); ctx.translate(W * .52, H * .52);
  for (let i = 0; i < 36; i++) {
    const a = i * Math.PI / 18;
    const r = i % 3 ? W * .50 : W * .48;
    ctx.strokeStyle = i % 3 ? 'rgba(244,242,238,.25)' : P.accent;
    ctx.lineWidth = i % 3 ? 2 : 4;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.lineTo(Math.cos(a) * (r + (i % 3 ? 10 : 18)), Math.sin(a) * (r + (i % 3 ? 10 : 18))); ctx.stroke();
  }
  ctx.restore();

  // Hero: performed anatomical side-profile figure (~58% of frame height)
  sideFigure(ctx, W * .52, H * .675, 1.02, {
    slouch, fill: '#252724', bone: P.bone, accent: P.accent,
  });

  // Spine correction arc + callout nodes
  ctx.save();
  ctx.strokeStyle = P.accent; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
  ctx.beginPath(); ctx.arc(W * .58, H * .50, 190, -.75, .85); ctx.stroke();
  ctx.setLineDash([]);
  const nodes = [[W * .27, H * .375], [W * .24, H * .49], [W * .32, H * .61]];
  nodes.forEach(([x, y], i) => {
    const pop = ease(inv(local - i * .12, .3));
    ctx.fillStyle = P.accent; ctx.globalAlpha = .25 + pop * .75;
    ctx.beginPath(); ctx.arc(x, y, 7 + pop * 3, 0, Math.PI * 2); ctx.fill();
  });
  ctx.restore();
  ctx.restore();

  // Line 1: «ظهرك منحني؟» — whole words, RTL, one red word, huge hook readable at thumbnail
  if (!second) {
    const dy = (1 - ent) * 48;
    arabicParts(ctx, [{ text: 'ظهرك', color: P.cream }, { text: 'منحني؟', color: P.accent }],
      W * .5, H * .172 + dy, 118, { weight: 900 });
    ctx.save(); ctx.strokeStyle = P.accent; ctx.lineWidth = 12; ctx.lineCap = 'round';
    const sw = 440 * ease(inv(t - .25, .65));
    ctx.beginPath(); ctx.moveTo(W * .5 - sw / 2, H * .232 + dy);
    ctx.lineTo(W * .5 + sw / 2, H * .232 + dy); ctx.stroke(); ctx.restore();
    // Small evidence label at bottom, never a caption bar
    latin(ctx, 'SPINE / SIDE PROFILE', W * .5, H * .925, 34, { font: P.metaFont, color: P.cream, tracking: 5 });
  } else {
    // Line 2: «12 أسبوعاً بالدمبل» + huge 12 stamp
    const dy = (1 - ent) * 56;
    const pop = ease(inv(local, .42), 'slap');
    ctx.save(); ctx.translate(W * .5, H * .145 + dy); ctx.scale(.7 + .3 * pop, .7 + .3 * pop);
    tape(ctx, '12', 0, 0, 250, 142, { rot: -.05, color: P.accent, size: 112, font: P.numFont });
    ctx.restore();
    arabic(ctx, '12 أسبوعاً بالدمبل', W * .5, H * .285 + dy, 92, {
      color: P.cream, weight: 900, maxWidth: W - 110,
    });
    // Spine straightening indicator: angle ticks fade in as slouch reduces
    ctx.save(); ctx.globalAlpha = ease(inv(local - .35, .6));
    capsule(ctx, W * .18, H * .89, W * .82, H * .89, 2, 2, 'rgba(244,242,238,.45)');
    capsule(ctx, W * .18, H * .89, W * .18 + W * .64 * (1 - slouch), H * .89, 4, 4, P.accent);
    latin(ctx, 'PROGRESSIVE STRENGTH · 12 WEEKS', W * .5, H * .935, 30,
      { font: P.metaFont, color: P.cream, tracking: 3 });
    ctx.restore();
  }
  printFinish(ctx, W, H, .35);
}
