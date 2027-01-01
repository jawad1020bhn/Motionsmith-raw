// paper-desk-stage: a top-down surface themed by the subject; props at the corners frame the centre; window light.
//   desk(ctx, { x = 0, y = 0, w, h, kind = 'grid' | 'paper' | 'cloth' | 'wood', color, line, cell = 60, seed = 1 })
//     cached procedural surface (grid cutting mat / plain paper / woven cloth / dark wood).
//   prop(ctx, { x, y, rot = 0 (deg), shadow = { blur: 10, dx: 6, dy: 8, a: 0.35 } }, draw)   draws `draw()` at (x,y) rotated,
//     with a soft contact shadow toward the light (top-left light => shadow lower right).
//   seededRot(i, seed = 1, max = 8) -> deg in [-max, max] (deterministic -8..+8 deg rotations)
//   pencil(ctx, { x, y, len, rot, color }) / coin(ctx, { x, y, r }) simple procedural props for framing type blocks
// Numbers: push 1.04->1.40 in 1188 ms 'desk_push' (r06); photos slide in ~600 ms rotated (r03); type block framed by pens
// ~45% of frame width (r06); grid paper #b3b0aa (r03), #e0e1df (r06). Shadows 6-12 px blur, rgba(0,0,0,0.35), 4-8 px offset.
// Source: techniques/paper-desk-stage.md
import { hash } from '../core.js';
import { PAL } from './tokens.js';
import { paper, withShadow } from './print-finish.js';

const cache = new Map();
export function desk(ctx, { x = 0, y = 0, w, h, kind = 'grid', color, line, cell = 60, seed = 1 }) {
  const D = PAL['paper-desk'], key = [w, h, kind, color, line, cell, seed].join();
  if (!cache.has(key)) {
    const base = color || (kind === 'grid' ? D.paper : kind === 'wood' ? PAL['cinematic-archive'].wood_dark : D.paper);
    const c = new OffscreenCanvas(Math.ceil(w), Math.ceil(h)), g = c.getContext('2d');
    g.drawImage(paper(Math.ceil(w), Math.ceil(h), { base, seed, mottle: kind === 'wood' ? 0.1 : 0.06 }), 0, 0);
    if (kind === 'grid') {
      g.strokeStyle = line || D.grid_paper;
      for (let i = 0, k = 0; i <= Math.max(w, h); i += cell / 5, k++) {
        g.lineWidth = k % 5 ? 1 : 2.2; g.globalAlpha = k % 5 ? 0.35 : 0.7;
        g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.moveTo(0, i); g.lineTo(w, i); g.stroke();
      }
      g.globalAlpha = 1;
    } else if (kind === 'cloth') {
      g.globalAlpha = 0.12; g.strokeStyle = '#000';
      for (let i = 0; i < Math.max(w, h); i += 4) { g.lineWidth = 1 + hash(i) ; g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
      g.globalAlpha = 1;
    } else if (kind === 'wood') {
      g.globalAlpha = 0.18;
      for (let i = 0; i < h; i += 3) { g.strokeStyle = hash(i * 0.13 + seed) < 0.5 ? '#000' : '#6b4a36'; g.lineWidth = 1 + hash(i) * 2; g.beginPath(); g.moveTo(0, i); for (let u = 0; u <= w; u += 40) g.lineTo(u, i + Math.sin(u * 0.004 + i * 0.05) * 6); g.stroke(); }
      g.globalAlpha = 1;
    }
    cache.set(key, c);
  }
  ctx.drawImage(cache.get(key), x, y);
}

export function prop(ctx, { x, y, rot = 0, shadow = {} }, draw) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180);
  withShadow(ctx, { blur: 10, dx: 6, dy: 8, a: 0.35, ...shadow }, () => draw(ctx));
  ctx.restore();
}

export const seededRot = (i, seed = 1, max = 8) => (hash(i * 3.17 + seed * 11.3) * 2 - 1) * max;

export function pencil(ctx, { x, y, len, rot = 0, color = '#c9a227', w = len * 0.045 }) {
  prop(ctx, { x, y, rot, shadow: { blur: 6, dx: 4, dy: 6, a: 0.3 } }, c => {
    c.fillStyle = color; c.fillRect(-len / 2, -w / 2, len * 0.86, w);
    c.fillStyle = '#e8c9a0'; c.beginPath(); c.moveTo(len * 0.36, -w / 2); c.lineTo(len / 2, 0); c.lineTo(len * 0.36, w / 2); c.fill();
    c.fillStyle = '#222'; c.beginPath(); c.moveTo(len * 0.46, -w * 0.14); c.lineTo(len / 2, 0); c.lineTo(len * 0.46, w * 0.14); c.fill();
    c.fillStyle = '#b8b8b8'; c.fillRect(-len / 2, -w / 2, len * 0.06, w);
  });
}

export function coin(ctx, { x, y, r, color = '#b08d57' }) {
  prop(ctx, { x, y, shadow: { blur: 6, dx: 3, dy: 5, a: 0.35 } }, c => {
    c.fillStyle = color; c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = r * 0.08; c.beginPath(); c.arc(0, 0, r * 0.82, 0, Math.PI * 2); c.stroke();
  });
}
