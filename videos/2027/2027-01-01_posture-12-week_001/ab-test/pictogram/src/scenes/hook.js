// A/B hook — PICTOGRAM MOTION. 0.0–10.0 s.
// Grid pattern bg, pictogram stage on a sun disc, type mask-slide-up, HUD index + ticks,
// beat-locked. Hero image used as the pictogram stage (figure on sun disc) with a row-shift push.
import { P, bg, arabic, arabicParts, latin, ease, inv, clamp, lerp, q2,
  printFinish, capsule, loadHero, hero } from '../lib/art.js';

let img = null;
export function init({ W, H }) {
  img = null;
  return loadHero('/assets/images/hook-hero-cutout.png').then(i => { img = i; });
}

export function draw(ctx, t, { W, H }) {
  const beat = 300; // ms beat grid
  const second = t >= 7.0;
  const heroPhase = t >= 2.1;
  const ent = ease(inv(t, .4), 'card');

  bg(ctx, W, H, t); // pictogram grid pattern

  // HUD: mono index + progress ticks (N=3: hook / hero / CTA)
  const idx = second ? 3 : (heroPhase ? 2 : 1);
  const N = 3;
  ctx.save();
  ctx.font = `700 26px '${P.metaFont}'`; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.fillStyle = P.cream; ctx.globalAlpha = .8;
  ctx.fillText(`0${idx} / 0${N}`, W * .06, H * .045);
  ctx.textAlign = 'right';
  ctx.fillText('POSTURE', W * .94, H * .045);
  // progress ticks
  const bx = W * .06, by = H * .095, bw = W * .16, tickW = bw / N;
  for (let i = 0; i < N; i++) {
    const done = i < idx - 1, cur = i === idx - 1;
    ctx.fillStyle = done ? P.toneL2 : cur ? P.accent : 'rgba(244,237,224,.25)';
    ctx.fillRect(bx + i * tickW, by, tickW - 8, cur ? 12 : 8);
  }
  ctx.restore();

  if (heroPhase) {
    const lp = t - 2.1;
    // row-shift push: the stage arrives as bands sliding into register, on the beat
    const slide = ease(inv(lp, .5), 'card');
    const push = lerp(.9, 1.08, ease(inv(lp, 3.4), 'pullback'));
    const yOff = (1 - slide) * 80;
    ctx.save();
    ctx.translate(W * .5, H * .62 + yOff);
    ctx.scale(push, push);
    ctx.translate(-W * .5, -(H * .62 + yOff));
    // sun disc stage (neighbouring tone) behind the pictogram
    ctx.save();
    ctx.fillStyle = P.toneL1; ctx.globalAlpha = .5;
    ctx.beginPath(); ctx.arc(W * .5, H * .62, W * .34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = P.toneBase; ctx.globalAlpha = .85;
    ctx.beginPath(); ctx.arc(W * .5, H * .62, W * .30, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // hero pictogram (the figure) on the sun disc
    hero(ctx, img, W * .5, H * .62, W * .5, H * .5, { alpha: slide });
    ctx.restore();
    // light sweep across the stage (only gradient allowed)
    ctx.save(); ctx.globalAlpha = .12;
    const g = ctx.createLinearGradient(W * .2, H * .4, W * .8, H * .85);
    g.addColorStop(0, 'rgba(244,237,224,.0)'); g.addColorStop(.5, 'rgba(244,237,224,.6)'); g.addColorStop(1, 'rgba(244,237,224,.0)');
    ctx.fillStyle = g; ctx.fillRect(0, H * .3, W, H * .6);
    ctx.restore();
    // red correction line on the slouched spine, fading as it straightens
    ctx.save(); ctx.globalAlpha = clamp(1 - ease(inv(lp, 2.6), 'inout'));
    ctx.strokeStyle = P.accent; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(W * .34, H * .56); ctx.quadraticCurveTo(W * .5, H * .66, W * .66, H * .56); ctx.stroke();
    ctx.restore();
  }

  // Type as architecture: title slides up out of a mask; second line ~0.08 s later.
  if (!second) {
    const dy = (1 - ent) * 60;
    // mask band behind the type
    ctx.save(); ctx.fillStyle = 'rgba(29,32,48,.55)';
    ctx.fillRect(W * .12, H * .12 + dy - 90, W * .76, 180); ctx.restore();
    arabicParts(ctx, [{ text: 'ظهرك', color: P.cream }, { text: 'منحني؟', color: P.accent }],
      W * .5, H * .165 + dy, 168, { weight: 900 });
    latin(ctx, 'SPINE · SIDE PROFILE', W * .5, H * .24 + dy, 30, { font: P.metaFont, color: P.toneL1, tracking: 4 });
  } else {
    const lp = t - 7.0;
    const pop = ease(inv(lp, .42), 'slap');
    const dy = (1 - ease(inv(lp, .5), 'card')) * 60;
    // huge 12 stamp (count-up slam feel) + Arabic line
    ctx.save(); ctx.translate(W * .5, H * .12 + dy); ctx.scale(.7 + .3 * pop, .7 + .3 * pop);
    ctx.font = `900 150px '${P.displayFont}'`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = P.accent;
    ctx.fillText('12', 0, 0); ctx.restore();
    arabic(ctx, '12 أسبوعاً بالدمبل', W * .5, H * .26 + dy, 120, { color: P.cream, weight: 900, maxWidth: W - 110 });
    latin(ctx, 'PROGRESSIVE STRENGTH · 12 WEEKS', W * .5, H * .945, 30, { font: P.metaFont, color: P.toneL1, tracking: 3 });
  }
  printFinish(ctx, W, H, .4);
}
