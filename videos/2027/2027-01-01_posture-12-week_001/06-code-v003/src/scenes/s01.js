// s01 — hook, 0.0–4.2 s. «ظهرك منحني؟» then «12 أسبوعاً بالدمبل».
// Pictogram-motion: grid pattern, hero on sun disc, mask-slide type, HUD.
import { P, bg, hud, sunDisc, maskBand, arabic, arabicParts, latin, ease, inv, clamp, lerp,
  printFinish, loadImg, drawImg } from '../lib/art.js';

let hero = null;
export function init() { return loadImg('hook-hero-cutout.png').then(i => { hero = i; }); }

export function draw(ctx, t, { W, H }) {
  const second = t >= 2.1;
  const ent = ease(inv(t, .4), 'card');
  bg(ctx, W, H, t);
  hud(ctx, W, H, 1, 12);

  if (second) {
    const lp = t - 2.1;
    const push = lerp(.9, 1.1, ease(inv(lp, 2.0), 'pullback'));
    const slide = ease(inv(lp, .5), 'card');
    const yOff = (1 - slide) * 70;
    ctx.save();
    ctx.translate(W * .5, H * .6 + yOff); ctx.scale(push, push);
    ctx.translate(-W * .5, -(H * .6 + yOff));
    sunDisc(ctx, W * .5, H * .6, W * .32);
    drawImg(ctx, hero, W * .5, H * .6, W * .52, H * .52, { alpha: slide });
    ctx.restore();
    // red correction line fading as spine straightens
    ctx.save(); ctx.globalAlpha = clamp(1 - ease(inv(lp, 1.6), 'inout'));
    ctx.strokeStyle = P.accent; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(W * .34, H * .56); ctx.quadraticCurveTo(W * .5, H * .66, W * .66, H * .56); ctx.stroke();
    ctx.restore();
  } else {
    // hero on sun disc, slouched
    const slide = ease(inv(t, .5), 'card');
    const yOff = (1 - slide) * 70;
    ctx.save();
    ctx.translate(W * .5, H * .6 + yOff);
    sunDisc(ctx, W * .5, H * .6, W * .32);
    drawImg(ctx, hero, W * .5, H * .6, W * .5, H * .5, { alpha: slide });
    ctx.restore();
  }

  if (!second) {
    const dy = (1 - ent) * 60;
    maskBand(ctx, W * .1, H * .1 + dy - 90, W * .8, 190);
    arabicParts(ctx, [{ text: 'ظهرك', color: P.cream }, { text: 'منحني؟', color: P.accent }],
      W * .5, H * .165 + dy, 170, { weight: 900 });
    latin(ctx, 'SPINE · SIDE PROFILE', W * .5, H * .245 + dy, 30, { font: P.metaFont, color: P.toneL1, tracking: 4 });
  } else {
    const lp = t - 2.1;
    const pop = ease(inv(lp, .42), 'slap');
    const dy = (1 - ease(inv(lp, .5), 'card')) * 56;
    ctx.save(); ctx.translate(W * .5, H * .12 + dy); ctx.scale(.7 + .3 * pop, .7 + .3 * pop);
    ctx.font = `900 150px '${P.displayFont}'`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = P.accent; ctx.fillText('12', 0, 0); ctx.restore();
    arabic(ctx, '12 أسبوعاً بالدمبل', W * .5, H * .265 + dy, 120, { color: P.cream, weight: 900, maxWidth: W - 110 });
    latin(ctx, 'PROGRESSIVE STRENGTH · 12 WEEKS', W * .5, H * .945, 30, { font: P.metaFont, color: P.toneL1, tracking: 3 });
  }
  printFinish(ctx, W, H, .35);
}
