// s09 — «كل يوم. حتى أيام الراحة.» + Chin Tuck / Thoracic Extension / Hip Flexor Stretch 30.8–34.0 s.
// Daily dose clock ring 5–8 min, three labels around the ring. tick x3 + pop.
import { P, bg, hud, maskBand, arabic, arabicParts, latin, ease, inv, clamp,
  printFinish } from '../lib/art.js';

const LABELS = [
  { at: 0.0, text: 'Chin Tuck', ar: 'الرأس للخلف' },
  { at: .8, text: 'Thoracic Extension', ar: 'تمديد الظهر' },
  { at: 1.6, text: 'Hip Flexor Stretch', ar: 'تمديد مقدم الفخذ' },
];

export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  hud(ctx, W, H, 9, 12);
  const ent = ease(inv(t, .4), 'card');
  const dy = (1 - ent) * 50;

  // clock ring: 5–8 min dose
  const cx = W * .5, cy = H * .5, r = W * .24;
  const sweep = ease(inv(t, 2.0), 'pullback') * Math.PI * 1.5;
  ctx.save();
  ctx.strokeStyle = P.toneD2; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * .75, Math.PI * 2.25); ctx.stroke();
  ctx.strokeStyle = P.accent; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * .75, Math.PI * .75 + sweep); ctx.stroke();
  // clock hands (pictogram)
  ctx.strokeStyle = P.cream; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - r * .6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * .4, cy); ctx.stroke();
  ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // center number
  latin(ctx, '5–8', W * .5, H * .46, 70, { font: P.displayFont, color: P.cream, tracking: 2 });
  latin(ctx, 'MIN', W * .5, H * .54, 32, { font: P.metaFont, color: P.toneL1, tracking: 6 });

  // three labels around the ring (tick in one by one)
  const angles = [-Math.PI / 2, 0, Math.PI / 2];
  LABELS.forEach((l, i) => {
    const lp = t - l.at;
    if (lp < 0) return;
    const pop = ease(inv(lp, .3), 'slap');
    const a = angles[i];
    const lx = cx + Math.cos(a) * (r + 90);
    const ly = cy + Math.sin(a) * (r + 90);
    ctx.save(); ctx.globalAlpha = clamp(pop);
    ctx.fillStyle = P.darkNeutral; ctx.fillRect(lx - 90, ly - 30, 180, 60);
    ctx.strokeStyle = P.accent; ctx.lineWidth = 3; ctx.strokeRect(lx - 90, ly - 30, 180, 60);
    latin(ctx, l.text, lx, ly - 8, 22, { font: P.metaFont, color: P.cream, tracking: 1 });
    arabic(ctx, l.ar, lx, ly + 18, 20, { color: P.toneL1, weight: 700 });
    ctx.restore();
  });

  maskBand(ctx, W * .08, H * .1 + dy - 60, W * .84, 130);
  arabicParts(ctx, [{ text: 'كل يوم.', color: P.cream }, { text: 'حتى أيام الراحة.', color: P.accent }],
    W * .5, H * .155 + dy, 64, { weight: 900 });
  printFinish(ctx, W, H, .35);
}
