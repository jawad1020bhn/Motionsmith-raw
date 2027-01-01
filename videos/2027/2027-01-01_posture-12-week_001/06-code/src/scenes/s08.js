// Scene 8 — exercise montage, 24.8–30.8 s, 5 × 1.2 s performed diagrams
import { P, bg, latin, card, exerciseFigure, tape, q2, ease, inv, printFinish, lerp } from '../lib/art.js';

const ITEMS = [
  { name: 'Chest-Supported Row', pose: 'row', num: '01' },
  { name: 'Romanian Deadlift', pose: 'rdl', num: '02' },
  { name: 'Prone Y Raise', pose: 'yraise', num: '03' },
  { name: 'Hip Thrust', pose: 'thrust', num: '04' },
  { name: 'Dead Bug', pose: 'deadbug', num: '05' },
];

export function draw(ctx, t, { W, H }) {
  const poster = P.bgMode === 'poster';
  const i = Math.min(4, Math.floor(t / 1.2));
  const lt = t - i * 1.2;
  const item = ITEMS[i];
  const ent = ease(inv(lt, .32), 'card');
  const slide = (1 - ent) * (i % 2 ? -180 : 180);
  const zoom = lerp(.94, 1.03, ease(inv(lt, 1.2)));
  const wipe = inv(lt, .16);

  bg(ctx, W, H, q2(t), poster ? 'poster' : 'paper');

  // Giant background number hero + diagonal red strip
  ctx.save(); ctx.globalAlpha = poster ? .30 : .20;
  latin(ctx, item.num, W * .5, H * .49, W * .82, { font: P.numFont, color: P.accent });
  ctx.restore();
  ctx.save(); ctx.translate(W * .5, H * .5); ctx.rotate(-.14);
  ctx.fillStyle = poster ? P.accent : P.accent; ctx.globalAlpha = poster ? .9 : .95;
  ctx.fillRect(-W, H * .36, W * 2, 10); ctx.restore();

  // Diagram plate: full-bleed hero, alternate left/right composition per cut
  const cx = W * (i % 2 ? .45 : .55) + slide * .6;
  const cy = H * .55;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(zoom, zoom); ctx.translate(-cx, -cy);
  if (!poster) {
    card(ctx, cx, cy, W * .78, H * .56, { rot: (i % 2 ? .018 : -.022), fill: P.cream, tape: true });
  } else {
    ctx.save(); ctx.fillStyle = i % 2 ? P.accent : '#1b1014';
    ctx.fillRect(0, H * .24, W, H * .58); ctx.restore();
  }
  exerciseFigure(ctx, cx, cy + 34, 1.18, item.pose, {
    fill: poster ? P.cream : P.ink, accent: P.accent, grid: poster ? P.cream : P.inkSoft,
  });
  ctx.restore();

  // English exercise name (never translated) + sequence tape
  const nameSize = item.name.length > 17 ? 76 : 92;
  latin(ctx, item.name, W * .5, H * .175 + (1 - ent) * -40, nameSize, {
    font: P.displayFont, color: poster ? P.cream : P.ink, tracking: 1, maxWidth: W - 100,
  });
  tape(ctx, item.num + ' / 05', W * (i % 2 ? .74 : .26), H * .875, 230, 72, {
    rot: i % 2 ? .045 : -.04, color: P.accent, size: 42, font: P.displayFont, tracking: 2,
  });

  // Whoosh-cut paper wipe over the first 160 ms of each exercise
  if (wipe < 1) {
    ctx.save(); ctx.fillStyle = poster ? P.paper : P.grid; ctx.globalAlpha = 1 - wipe;
    const w = W * (1 - wipe) * .5;
    ctx.fillRect(i % 2 ? 0 : W - w, 0, w, H); ctx.restore();
  }
  printFinish(ctx, W, H, .35);
}
