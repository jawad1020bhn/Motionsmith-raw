// A/B hook — VOX baseline (v002 look). 0.0–10.0 s.
// Same posture content as the pictogram/flatspace hooks; vox paper-desk collage language.
// 0.0–2.1: «ظهرك منحني؟» impact; 2.1–7.0: hero image with doc-camera push; 7.0–10.0: «12 أسبوعاً بالدمبل».
import { P, bg, arabic, arabicParts, latin, tape, ease, inv, clamp, lerp, q2,
  printFinish, capsule, loadHero, hero } from '../lib/art.js';

let img = null;
export function init({ W, H }) {
  img = null;
  return loadHero('/assets/images/hook-hero-cutout.png').then(i => { img = i; });
}

export function draw(ctx, t, { W, H }) {
  const second = t >= 7.0;
  const heroPhase = t >= 2.1;
  const ent = ease(inv(t, .55), 'card');
  bg(ctx, W, H, t);

  if (heroPhase) {
    // Doc-camera push into the hero cutout (slouched -> tall), on 2s stepping.
    const lp = t - 2.1;
    const push = lerp(.86, 1.12, ease(inv(lp, 3.2), 'pullback'));
    const slouch = lerp(1, .45, ease(inv(lp, 3.0), 'inout'));
    const lift = (1 - ease(inv(lp, .6), 'card')) * 60;
    ctx.save();
    ctx.translate(W * .5, H * .58 + lift);
    ctx.scale(push, push);
    ctx.translate(-W * .5, -(H * .58 + lift));
    // soft contact shadow under the hero
    ctx.save(); ctx.globalAlpha = .18; ctx.fillStyle = P.ink;
    ctx.beginPath(); ctx.ellipse(W * .5, H * .9, W * .4, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    hero(ctx, img, W * .5, H * .58, W * .62, H * .62, { alpha: ease(inv(lp, .5), 'card') });
    ctx.restore();
    // slouch indicator line (red) fading as it straightens
    ctx.save(); ctx.globalAlpha = clamp(1 - ease(inv(lp, 2.6), 'inout'));
    ctx.strokeStyle = P.accent; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(W * .28, H * .5); ctx.quadraticCurveTo(W * .5, H * .6, W * .72, H * .5); ctx.stroke();
    ctx.restore();
  }

  if (!second) {
    const dy = (1 - ent) * 48;
    arabicParts(ctx, [{ text: 'ظهرك', color: P.ink }, { text: 'منحني؟', color: P.accent }],
      W * .5, H * .15 + dy, 175, { weight: 900 });
    ctx.save(); ctx.strokeStyle = P.accent; ctx.lineWidth = 14; ctx.lineCap = 'round';
    const sw = 560 * ease(inv(t - .25, .65));
    ctx.beginPath(); ctx.moveTo(W * .5 - sw / 2, H * .23 + dy);
    ctx.lineTo(W * .5 + sw / 2, H * .23 + dy); ctx.stroke(); ctx.restore();
    latin(ctx, 'SPINE / SIDE PROFILE', W * .5, H * .93, 36, { font: P.metaFont, color: P.ink, tracking: 5 });
  } else {
    const lp = t - 7.0;
    const pop = ease(inv(lp, .42), 'slap');
    const dy = (1 - ease(inv(lp, .5), 'card')) * 56;
    ctx.save(); ctx.translate(W * .5, H * .13 + dy); ctx.scale(.7 + .3 * pop, .7 + .3 * pop);
    tape(ctx, '12', 0, 0, 280, 160, { rot: -.05, color: P.accent, size: 128, font: P.numFont });
    ctx.restore();
    arabic(ctx, '12 أسبوعاً بالدمبل', W * .5, H * .27 + dy, 128, { color: P.ink, weight: 900, maxWidth: W - 110 });
    latin(ctx, 'PROGRESSIVE STRENGTH · 12 WEEKS', W * .5, H * .945, 32, { font: P.metaFont, color: P.ink, tracking: 3 });
  }
  printFinish(ctx, W, H, .35);
}
