// Scene 2 — four problems ignite along the spine, 4.2–8.4 s.
// Ticks at 4.2, 5.25, 6.3, 7.35. Rounded shoulders / forward head / chest kyphosis / anterior pelvic tilt.
import { P, bg, arabic, arabicParts, latin, card, capsule, tape, q2, ease, inv, lerp, printFinish } from '../lib/art.js';

const PROBLEMS = [
  { at: 0.0, label: 'أكتاف مستديرة', y: .33 },
  { at: 1.05, label: 'رأس متقدم', y: .46 },
  { at: 2.1, label: 'تحدّب صدري', y: .58 },
  { at: 3.15, label: 'ميل حوض أمامي', y: .70 },
];

export function draw(ctx, t, { W, H }) {
  const u = q2(t);
  bg(ctx, W, H, u, 'paper');

  // Left: spine diagram plate; right: problems list
  const px = W * .30, py = H * .55;
  ctx.save();
  ctx.translate(px, py); ctx.scale(.82, .82); ctx.translate(-px, -py);

  // Paper plate with spine column
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.16)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
  ctx.fillStyle = P.cream; ctx.fillRect(W * .08, H * .16, W * .44, H * .70);
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5;
  ctx.strokeRect(W * .08, H * .16, W * .44, H * .70);
  ctx.restore();

  // Spine curve (slouching) with 4 marker nodes
  const spine = [];
  for (let i = 0; i <= 20; i++) {
    const f = i / 20;
    const x = lerp(W * .16, W * .26, f) - Math.sin(f * Math.PI) * W * .07;
    const y = lerp(H * .24, H * .76, f);
    spine.push({ x, y });
  }
  ctx.save(); ctx.strokeStyle = P.ink; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); spine.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); ctx.restore();

  PROBLEMS.forEach((p, i) => {
    const node = spine[Math.round(i * (spine.length - 1) / 3)];
    const on = ease(inv(t - p.at, .45), 'slap');
    if (on <= 0) return;
    ctx.save();
    // Ignite ring + tick
    ctx.fillStyle = P.accent; ctx.globalAlpha = .2 + on * .7;
    ctx.beginPath(); ctx.arc(node.x, node.y, 16 + on * 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = P.accent;
    ctx.beginPath(); ctx.arc(node.x, node.y, 9, 0, Math.PI * 2); ctx.fill();
    // Tick mark
    ctx.strokeStyle = P.accent; ctx.lineWidth = 7; ctx.lineCap = 'round';
    const tx = node.x + (i % 2 ? 34 : 40), ty = node.y;
    ctx.beginPath(); ctx.moveTo(node.x + 12, ty);
    ctx.lineTo(tx - on * 6, ty - on * 10); ctx.lineTo(tx - on * 6, ty + on * 10); ctx.stroke();
    ctx.restore();
  });
  ctx.restore();

  // Right: problem label cards, each pops in with a red tick on the spine
  PROBLEMS.forEach((p, i) => {
    const on = ease(inv(t - p.at, .55), 'card');
    if (on <= 0) return;
    const drop = (1 - on) * 60;
    card(ctx, W * .66, H * p.y + drop, W * .62, H * .118, {
      rot: (i % 2 ? .012 : -.012), fill: P.cream, border: P.ink, tape: false,
    });
    arabic(ctx, p.label, W * .66, H * p.y + drop, 62, { color: P.ink, weight: 900, maxWidth: W * .58 });
    // Tick chip
    ctx.save();
    const tc = ease(inv(t - p.at - .2, .3), 'slap');
    ctx.fillStyle = P.accent;
    ctx.beginPath();
    ctx.moveTo(W * .66 - W * .29, H * p.y + drop - H * .058);
    ctx.lineTo(W * .66 - W * .29 + 34 * tc, H * p.y + drop - H * .058 - 22 * tc);
    ctx.lineTo(W * .66 - W * .29 + 44 * tc, H * p.y + drop - H * .058);
    ctx.lineTo(W * .66 - W * .29 + 34 * tc, H * p.y + drop - H * .058 + 22 * tc);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  });

  // Header + tick counter
  arabicParts(ctx, [{ text: 'أربع علامات', color: P.ink }, { text: 'على العمود', color: P.accent }],
    W * .30, H * .115, 60, { weight: 900 });
  tape(ctx, `${PROBLEMS.filter(p => t > p.at).length} / 4`, W * .80, H * .12, 150, 60,
    { rot: .04, color: P.ink, size: 38, font: P.numFont });
  latin(ctx, 'POSTURE CHECKLIST', W * .30, H * .915, 30, { font: P.metaFont, color: P.inkSoft, tracking: 4 });
  printFinish(ctx, W, H, .35);
}
