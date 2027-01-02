// shape-chain: the next scene lives inside a shape of this one (iris from a dot / gap / object centre, zoom-through, eyepiece).
//   iris(ctx, t, { t0, cx, cy, W, H, kind = 'dot' | 'hole' | 'object', feather = 3, ring }, drawNext) -> { r, done }
//     radius r0 -> r1 as fractions of frame height; after the move the next scene is drawn full frame (edge has left frame).
//     (cx, cy) = the door shape's centre in SCREEN space (follow the camera). ring = colour of a thin glow ring (optional).
//   zoomThrough(t, { t0, dur = 1.4, z1 = 7.6 }) -> z (exponential, 'zoom_through'); crossfade the interior at z > ~5.
//   eyepiece(ctx, t, { t0, cx, cy, r, W, H, dur = 0.27, from = 'right' }, drawNext)   black ring slides in and frames the image
// Numbers: dot-iris 800 ms 0.18->0.84 'dot_iris' (r03); hand-hole 567 ms 0.12->0.83 'hole_iris' (r03); object 733 ms
// 0.08->0.63 'object_iris' (r04); zoom-through 1400 ms 1->7.6x (r03); eyepiece ring ~270 ms ease-out (r03).
// Source: techniques/shape-chain.md
import { seg, clamp } from '../core.js';
import { ez } from './tokens.js';

export const IRIS = {
  dot: { dur: 0.8, r0: 0.18, r1: 0.84, ease: 'dot_iris' },
  hole: { dur: 0.567, r0: 0.12, r1: 0.83, ease: 'hole_iris' },
  object: { dur: 0.733, r0: 0.08, r1: 0.63, ease: 'object_iris' },
};

export function iris(ctx, t, { t0, cx, cy, W, H, kind = 'dot', feather = 3, ring, r0, r1 }, drawNext) {
  const I = IRIS[kind], p = seg(t, t0, I.dur, ez(I.ease));
  if (t < t0) return { r: 0, done: false };
  const done = t >= t0 + I.dur;
  const r = H * ((r0 ?? I.r0) + ((r1 ?? I.r1) - (r0 ?? I.r0)) * p);
  if (done || r > Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy))) { drawNext(ctx); return { r, done: true }; }
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, Math.max(0, r), 0, Math.PI * 2); ctx.clip(); drawNext(ctx); ctx.restore();
  // feather: a soft dark rim just inside the edge sells a lens/paper hole instead of a vector circle
  if (feather > 0) { ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.filter = `blur(${feather}px)`; ctx.lineWidth = feather * 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
  if (ring) { ctx.save(); ctx.strokeStyle = ring; ctx.lineWidth = Math.max(2, H * 0.003); ctx.shadowColor = ring; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
  return { r, done };
}

export const zoomThrough = (t, { t0, dur = 1.4, z1 = 7.6 }) => Math.pow(z1, seg(t, t0, dur, ez('zoom_through')));

export function eyepiece(ctx, t, { t0, cx, cy, r, W, H, dur = 0.27, from = 'right' }, drawNext) {
  const p = seg(t, t0, dur, 'out'), dx = (from === 'right' ? 1 : -1) * (1 - p) * (W / 2 + r * 1.2);
  const x = cx + dx;
  ctx.save(); ctx.beginPath(); ctx.arc(x, cy, r, 0, Math.PI * 2); ctx.clip(); drawNext(ctx); ctx.restore();
  ctx.save(); ctx.fillStyle = '#050505'; ctx.beginPath(); ctx.rect(-W, -H, 3 * W, 3 * H); ctx.arc(x, cy, r, 0, Math.PI * 2);
  ctx.globalAlpha = clamp(p * 1.5); ctx.fill('evenodd'); ctx.restore();
}
