// A/B hook — FLAT-SPACE EXPLAINER (Scale Zoom Explainer). 0.0–10.0 s.
// Night-blue ground, hero subject with one shade step + two hard rings, lens-eye guide,
// scale ribbon, type rising through a clip (spring overshoot). Log-space zoom.
import { P, bg, arabic, arabicParts, latin, ease, inv, clamp, lerp, q2,
  printFinish, capsule, loadHero, hero, halo } from '../lib/art.js';

let img = null;
export function init({ W, H }) {
  img = null;
  return loadHero('/assets/images/hook-hero-cutout.png').then(i => { img = i; });
}

// One-shade-step copy: base colour on a copy shifted toward light (upper-left), clipped.
function shaded(ctx, cx, cy, w, h, base, shade) {
  ctx.save();
  ctx.fillStyle = shade;
  ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
  ctx.save();
  ctx.beginPath(); ctx.rect(cx - w / 2, cy - h / 2, w, h); ctx.clip();
  ctx.translate(-10, -12);
  ctx.fillStyle = base;
  ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
  ctx.restore();
  ctx.restore();
}

// Lens-eye guide: round character, single eye = zoom lens, dotted sight line.
function guide(ctx, x, y, r, t, look) {
  ctx.save(); ctx.translate(x, y);
  // body (sun-yellow body, never a background)
  ctx.fillStyle = P.sun;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  // lens eye: iris bends into upward arch for a smile
  const ir = r * .42;
  ctx.fillStyle = P.ground;
  ctx.beginPath(); ctx.arc(look * r * .2, -r * .05, ir, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.cream;
  ctx.beginPath(); ctx.arc(look * r * .2, -r * .05 - ir * .18, ir * .55, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function draw(ctx, t, { W, H }) {
  const second = t >= 7.0;
  const heroPhase = t >= 2.1;
  const ent = ease(inv(t, .5), 'spring');
  bg(ctx, W, H, t); // night-blue ground + stars

  // Scale ribbon (corner instrument): log track + stops + field-of-view number
  const ribY = H * .9;
  ctx.save();
  ctx.font = `600 22px '${P.displayFont}'`; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
  ctx.fillStyle = P.mist || P.toneL1; ctx.globalAlpha = .8;
  ctx.fillText('FIELD OF VIEW', W * .06, ribY - 18);
  const ribX = W * .06, ribW = W * .34, ribH = 10;
  ctx.fillStyle = P.groundRing2; ctx.fillRect(ribX, ribY, ribW, ribH);
  const stops = 4;
  for (let i = 0; i < stops; i++) {
    const done = heroPhase ? (second ? i < 3 : i < 1) : 0;
    ctx.fillStyle = done ? P.sun : P.groundRing1;
    ctx.beginPath(); ctx.arc(ribX + (i + .5) * ribW / stops, ribY + ribH / 2, 8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.font = `700 28px '${P.displayFont}'`; ctx.fillStyle = P.cream;
  ctx.fillText(second ? '12 WK' : heroPhase ? 'SPINE' : 'HOOK', ribX + ribW + 16, ribY + 10);
  ctx.restore();

  if (heroPhase) {
    const lp = t - 2.1;
    // log-space zoom into the subject (parallax: subject ~0.75 of the zoom)
    const zoom = lerp(.82, 1.12, ease(inv(lp, 3.4), 'pullback'));
    const yOff = (1 - ease(inv(lp, .5), 'card')) * 70;
    ctx.save();
    ctx.translate(W * .5, H * .6 + yOff);
    ctx.scale(zoom, zoom);
    ctx.translate(-W * .5, -(H * .6 + yOff));
    // two hard rings (halo) behind the subject
    halo(ctx, W * .5, H * .6, W * .32, P.groundRing1, P.groundRing2);
    // subject with one shade step
    const base = P.toneBase, shade = P.toneD2;
    ctx.save(); ctx.globalAlpha = ease(inv(lp, .5), 'card');
    shaded(ctx, W * .5, H * .6, W * .5, H * .5, base, shade);
    // hero image as the subject on top of the shaded form
    hero(ctx, img, W * .5, H * .6, W * .46, H * .46, { alpha: ease(inv(lp, .6), 'card') });
    ctx.restore();
    ctx.restore();
    // next-stop ring: sun-yellow circle + dashed outer ring + leader
    ctx.save();
    const ringA = ease(inv(lp, .4), 'spring');
    ctx.globalAlpha = ringA;
    ctx.strokeStyle = P.sun; ctx.lineWidth = 6; ctx.setLineDash([14, 10]);
    ctx.beginPath(); ctx.arc(W * .5, H * .6, W * .34, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = P.sun; ctx.beginPath(); ctx.arc(W * .5, H * .6, W * .34, 0, Math.PI * 2);
    ctx.globalCompositeOperation = 'destination-out'; ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
    // lens-eye guide firing a sight line toward the subject
    const gx = W * .16, gy = H * .7;
    guide(ctx, gx, gy, 46, t, 1);
    ctx.save(); ctx.globalAlpha = ease(inv(lp, .3), 'card');
    ctx.strokeStyle = P.sun; ctx.lineWidth = 3; ctx.setLineDash([10, 10]);
    ctx.beginPath(); ctx.moveTo(gx + 46, gy); ctx.lineTo(W * .34, H * .6); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
    // red correction accent on the slouched spine, fading as it straightens
    ctx.save(); ctx.globalAlpha = clamp(1 - ease(inv(lp, 2.6), 'inout'));
    ctx.strokeStyle = P.accent; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(W * .38, H * .56); ctx.quadraticCurveTo(W * .5, H * .66, W * .62, H * .56); ctx.stroke();
    ctx.restore();
  }

  // Type: big words rise from below their own baseline through a clip (spring, small overshoot)
  if (!second) {
    const rise = ease(inv(t, .6), 'spring');
    const dy = (1 - rise) * 90;
    arabicParts(ctx, [{ text: 'ظهرك', color: P.cream }, { text: 'منحني؟', color: P.accent }],
      W * .5, H * .16 + dy, 150, { weight: 900 });
    latin(ctx, 'SPINE · SIDE PROFILE', W * .5, H * .24 + dy, 28, { font: P.displayFont, color: P.mist || P.toneL1, tracking: 4 });
  } else {
    const lp = t - 7.0;
    const pop = ease(inv(lp, .42), 'slap');
    const rise = ease(inv(lp, .5), 'spring');
    const dy = (1 - rise) * 90;
    ctx.save(); ctx.translate(W * .5, H * .12 + dy); ctx.scale(.7 + .3 * pop, .7 + .3 * pop);
    ctx.font = `700 130px '${P.displayFont}'`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = P.accent; ctx.fillText('12', 0, 0); ctx.restore();
    arabic(ctx, '12 أسبوعاً بالدمبل', W * .5, H * .26 + dy, 108, { color: P.cream, weight: 700, maxWidth: W - 110 });
    latin(ctx, 'PROGRESSIVE STRENGTH · 12 WEEKS', W * .5, H * .86, 26, { font: P.displayFont, color: P.mist || P.toneL1, tracking: 3 });
  }
  printFinish(ctx, W, H, .3);
}
