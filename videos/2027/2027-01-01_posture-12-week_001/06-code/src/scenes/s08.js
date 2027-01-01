// Scene 8 — exercise montage, 24.8–30.8 s, 5 × 1.2 s performed diagrams. v002.
// Fix v002 #5: figures redone with hook-quality filled silhouettes, figure fills card,
// English name large, counter 01/05..05/05.
import { P, bg, latin, card, exerciseFigure, tape, q2, ease, inv, printFinish, lerp } from '../lib/art.js';

const ITEMS = [
  { name: 'Chest-Supported Row', pose: 'row', num: '01' },
  { name: 'Romanian Deadlift', pose: 'rdl', num: '02' },
  { name: 'Prone Y Raise', pose: 'yraise', num: '03' },
  { name: 'Hip Thrust', pose: 'thrust', num: '04' },
  { name: 'Dead Bug', pose: 'deadbug', num: '05' },
];

export function draw(ctx, t, { W, H }) {
  const i = Math.min(4, Math.floor(t / 1.2));
  const lt = t - i * 1.2;
  const item = ITEMS[i];
  const ent = ease(inv(lt, .32), 'card');
  const slide = (1 - ent) * (i % 2 ? -160 : 160);
  const zoom = lerp(.95, 1.03, ease(inv(lt, 1.2)));
  const wipe = inv(lt, .16);

  bg(ctx, W, H, q2(t), 'paper');

  // Giant background number hero + diagonal red strip
  ctx.save(); ctx.globalAlpha = .18;
  latin(ctx, item.num, W * .5, H * .50, W * .80, { font: P.numFont, color: P.accent });
  ctx.restore();
  ctx.save(); ctx.translate(W * .5, H * .5); ctx.rotate(-.14);
  ctx.fillStyle = P.accent; ctx.globalAlpha = .9;
  ctx.fillRect(-W, H * .36, W * 2, 10); ctx.restore();

  // Diagram card: figure fills it
  const cx = W * (i % 2 ? .46 : .54) + slide * .5;
  const cy = H * .56;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(zoom, zoom); ctx.translate(-cx, -cy);
  card(ctx, cx, cy, W * .80, H * .60, { rot: (i % 2 ? .016 : -.02), fill: P.cream, tape: true });
  // figure fills the card (local space ~320 tall → scale to card height)
  exerciseFigure(ctx, cx, cy + H * .04, 1.55, item.pose, {
    fill: P.ink, accent: P.accent, grid: P.inkSoft,
  });
  ctx.restore();

  // English exercise name (large) + sequence tape 01/05..05/05
  const nameSize = item.name.length > 17 ? 88 : 104;
  latin(ctx, item.name, W * .5, H * .165 + (1 - ent) * -40, nameSize, {
    font: P.displayFont, color: P.ink, tracking: 1, maxWidth: W - 90,
  });
  tape(ctx, item.num + ' / 05', W * (i % 2 ? .74 : .26), H * .885, 250, 78, {
    rot: i % 2 ? .045 : -.04, color: P.accent, size: 46, font: P.displayFont, tracking: 2,
  });

  // Whoosh-cut paper wipe over the first 160 ms of each exercise
  if (wipe < 1) {
    ctx.save(); ctx.fillStyle = P.grid; ctx.globalAlpha = 1 - wipe;
    const w = W * (1 - wipe) * .5;
    ctx.fillRect(i % 2 ? 0 : W - w, 0, w, H); ctx.restore();
  }
  printFinish(ctx, W, H, .35);
}
