// Scene 1 — full-bleed side-profile hook, 0.0–4.2 s (vox paper-desk / flat-colour-3d). v002.
// 0.0–2.1: «ظهرك منحني؟» impact (dark ink + red accent on paper); 2.1–4.2: «12 أسبوعاً بالدمبل».
// Fix v002 #1: hook text dark ink (was white-on-light, unreadable), type ~1.5x, hero larger.
import { P, bg, arabic, arabicParts, latin, tape, sideFigure, q2, ease, inv, clamp, lerp,
  printFinish, capsule } from '../lib/art.js';

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  const second = t >= 2.1;
  const local = second ? t - 2.1 : t;
  const ent = ease(inv(local, .55), 'card');
  const zoom = second ? lerp(1.06, 1.0, ease(inv(local, 1.6), 'pullback')) : lerp(.92, 1.04, ease(inv(t, 2.1)));
  const slouch = second ? lerp(1, .5, ease(inv(local, 1.5), 'inout')) : 1;

  bg(ctx, W, H, u, 'paper');

  // Full-bleed anatomical plate: circular lit paper field, measurement rings, no void
  ctx.save();
  ctx.translate(W / 2, H * .56); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H * .56);

  ctx.save(); ctx.globalAlpha = .18; ctx.fillStyle = P.ink;
  ctx.beginPath(); ctx.arc(W * .52, H * .52, W * .52, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(22,23,23,.18)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(W * .52, H * .52, W * .52, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 1.5; ctx.globalAlpha = .5;
  ctx.beginPath(); ctx.arc(W * .52, H * .52, W * .59, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

  // Measurement ticks around the plate (paper-desk evidence)
  ctx.save(); ctx.translate(W * .52, H * .52);
  for (let i = 0; i < 36; i++) {
    const a = i * Math.PI / 18;
    const r = i % 3 ? W * .52 : W * .50;
    ctx.strokeStyle = i % 3 ? 'rgba(22,23,23,.22)' : P.accent;
    ctx.lineWidth = i % 3 ? 2 : 4;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.lineTo(Math.cos(a) * (r + (i % 3 ? 10 : 18)), Math.sin(a) * (r + (i % 3 ? 10 : 18))); ctx.stroke();
  }
  ctx.restore();

  // Hero: performed anatomical side-profile figure — larger, fills more of the frame
  sideFigure(ctx, W * .52, H * .66, 1.32, {
    slouch, fill: '#252724', bone: P.bone, accent: P.accent,
  });

  // Spine correction arc + callout nodes
  ctx.save();
  ctx.strokeStyle = P.accent; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
  ctx.beginPath(); ctx.arc(W * .58, H * .48, 220, -.75, .85); ctx.stroke();
  ctx.setLineDash([]);
  const nodes = [[W * .26, H * .36], [W * .23, H * .48], [W * .31, H * .60]];
  nodes.forEach(([x, y], i) => {
    const pop = ease(inv(local - i * .12, .3));
    ctx.fillStyle = P.accent; ctx.globalAlpha = .25 + pop * .75;
    ctx.beginPath(); ctx.arc(x, y, 8 + pop * 3, 0, Math.PI * 2); ctx.fill();
  });
  ctx.restore();
  ctx.restore();

  if (!second) {
    // Line 1: «ظهرك منحني؟» — DARK INK + red accent on paper (was cream/white, unreadable)
    const dy = (1 - ent) * 48;
    arabicParts(ctx, [{ text: 'ظهرك', color: P.ink }, { text: 'منحني؟', color: P.accent }],
      W * .5, H * .165 + dy, 175, { weight: 900 });
    ctx.save(); ctx.strokeStyle = P.accent; ctx.lineWidth = 14; ctx.lineCap = 'round';
    const sw = 560 * ease(inv(t - .25, .65));
    ctx.beginPath(); ctx.moveTo(W * .5 - sw / 2, H * .24 + dy);
    ctx.lineTo(W * .5 + sw / 2, H * .24 + dy); ctx.stroke(); ctx.restore();
    // Small evidence label — dark, readable
    latin(ctx, 'SPINE / SIDE PROFILE', W * .5, H * .93, 36, { font: P.metaFont, color: P.ink, tracking: 5 });
  } else {
    // Line 2: «12 أسبوعاً بالدمبل» — dark ink (was cream/white), huge 12 stamp
    const dy = (1 - ent) * 56;
    const pop = ease(inv(local, .42), 'slap');
    ctx.save(); ctx.translate(W * .5, H * .135 + dy); ctx.scale(.7 + .3 * pop, .7 + .3 * pop);
    tape(ctx, '12', 0, 0, 280, 160, { rot: -.05, color: P.accent, size: 128, font: P.numFont });
    ctx.restore();
    arabic(ctx, '12 أسبوعاً بالدمبل', W * .5, H * .275 + dy, 128, {
      color: P.ink, weight: 900, maxWidth: W - 110,
    });
    // Spine straightening indicator: angle ticks fade in as slouch reduces
    ctx.save(); ctx.globalAlpha = ease(inv(local - .35, .6));
    capsule(ctx, W * .18, H * .90, W * .82, H * .90, 2, 2, 'rgba(22,23,23,.4)');
    capsule(ctx, W * .18, H * .90, W * .18 + W * .64 * (1 - slouch), H * .90, 4, 4, P.accent);
    latin(ctx, 'PROGRESSIVE STRENGTH · 12 WEEKS', W * .5, H * .945, 32,
      { font: P.metaFont, color: P.ink, tracking: 3 });
    ctx.restore();
  }
  printFinish(ctx, W, H, .35);
}
