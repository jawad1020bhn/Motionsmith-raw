// photo-card-entrance: photos, prints and frames arrive physically (fly-in, slam, swing-hang, flip) and keep a slight tilt.
//   cardFly(t, { t0, dur = 0.733, from: [x, y, scale, rot], to: [x, y, scale, rot] }) -> pose {x, y, s, rot, p}  ('card_fly', r02)
//   frameSlam(t, { t0, dur = 0.967, from, to }) -> pose  ('frame_slam', r01: zoom 0.97->0.61 of the camera, roll 0.7->12.6 deg)
//   swingHang(t, { t0, x, y, s = 1, enterDeg = 30, hangDeg = -12 }) -> pose: from the frame edge at +30 deg, in place by +330 ms,
//     crooked angle kept (r04; damped swing after landing, a choice since the fit was rejected)
//   flipX(t, { t0, dur = 0.8, turns = 1.5 }) -> { sx, back }: scaleX = cos(angle); back = showing the other photo (r02 spin)
//   drawCard(ctx, pose, { w, h, kind = 'polaroid' | 'print', caption, captionFont, drawPhoto(c, w, h), sx = 1, seed })
//     white border (polaroid: 6% sides, 22% bottom with caption), paper texture, contact shadow, optional glint.
//   glint(ctx, t, { t0, dur = 0.6, w, h }) light band sweeping across (call inside the card transform)
// Numbers: polaroid fly 733 ms y 95%->53% size 12%->34% (r02); spin ~800 ms, exit ~200 ms; frame slam 967 ms; paper flutter
// ~600 ms (r03); portrait rise ~930 ms with overshoot (r05).
// Source: techniques/photo-card-entrance.md
import { seg, lerp, mix } from '../core.js';
import { ez } from './tokens.js';
import { withShadow, paper } from './print-finish.js';

const pose = (from, to, p) => { const [x, y, s, rot] = mix(from, to, p); return { x, y, s, rot, p }; };
export const cardFly = (t, { t0, dur = 0.733, from, to }) => pose(from, to, seg(t, t0, dur, ez('card_fly')));
export const frameSlam = (t, { t0, dur = 0.967, from, to }) => pose(from, to, seg(t, t0, dur, ez('frame_slam')));

export function swingHang(t, { t0, x, y, s = 1, enterDeg = 30, hangDeg = -12, fromX }) {
  const u = t - t0, land = 0.33, p = seg(t, t0, land, 'out');
  const settle = u > land ? Math.exp(-(u - land) * 5) * Math.sin((u - land) * 14) * 4 : 0;   // small swing after landing
  return { x: lerp(fromX ?? x - 900, x, p), y, s, rot: lerp(enterDeg, hangDeg, p) + settle, p };
}

export function flipX(t, { t0, dur = 0.8, turns = 1.5 }) {
  const a = Math.PI * 2 * turns * seg(t, t0, dur, 'inOut');
  return { sx: Math.cos(a), back: Math.floor((a + Math.PI / 2) / Math.PI) % 2 === 1 };
}

export function drawCard(ctx, P, { w, h, kind = 'polaroid', caption, captionFont, captionColor = '#161717', drawPhoto, sx = 1, seed = 1, shadow = true }) {
  const side = kind === 'polaroid' ? w * 0.06 : w * 0.035, bottom = kind === 'polaroid' ? h * 0.22 : side;
  ctx.save(); ctx.translate(P.x, P.y); ctx.rotate(P.rot * Math.PI / 180); ctx.scale(P.s * sx, P.s);
  const draw = () => { ctx.fillStyle = '#f4f1ea'; ctx.fillRect(-w / 2, -h / 2, w, h); };
  if (shadow) withShadow(ctx, { blur: 18, dx: 10, dy: 14, a: 0.38 }, draw); else draw();
  ctx.globalAlpha *= 0.5; ctx.drawImage(paper(Math.ceil(w), Math.ceil(h), { base: '#f4f1ea', seed }), -w / 2, -h / 2); ctx.globalAlpha /= 0.5;
  const pw = w - 2 * side, ph = h - side - bottom;
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + side, -h / 2 + side, pw, ph); ctx.clip(); ctx.translate(-w / 2 + side, -h / 2 + side);
  drawPhoto?.(ctx, pw, ph); ctx.restore();
  if (caption && kind === 'polaroid') { ctx.font = captionFont; ctx.fillStyle = captionColor; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(caption, 0, h / 2 - bottom / 2); }
  ctx.restore();
}

export function glint(ctx, t, { t0, dur = 0.6, w, h }) {
  const p = seg(t, t0, dur, 'inOut'); if (p <= 0 || p >= 1) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.rotate(20 * Math.PI / 180);
  const x = lerp(-w, w, p), g = ctx.createLinearGradient(x - w * 0.15, 0, x + w * 0.15, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(-w * 1.5, -h * 1.5, w * 3, h * 3); ctx.restore();
}
