// type-on-write-on: typewriter facts, museum-label annotations, one script write-on flourish.
//   typewriter(ctx, t, text, { x, y, t0, rate = 0.05, font, color, cursor = true, align = 'left' }) -> { n, done, end }
//     floor((t - t0)/rate) characters + a cursor dash (blinks 530 ms after the line is done). end = time the line finishes.
//   labels(ctx, t, items: [{ text, x, y, leader?: [x, y] }], { t0, rate = 0.07, gap = 0.3, font, color }) typed one after
//     another (~300 ms between labels), optional thin leader line to the object.
//   scriptWriteOn(ctx, t, text, { x, y, t0, dur = 1.062, font, color, soft = 20, align = 'left' }) clip reveal on 'write_on'
//     (fast start) with a 20 px soft edge.
//   typeTimes(t0, text, rate) -> { tType: t0, tEnd } (pure; for cue sheets)
// Numbers: typewriter ~50 ms/letter (r03); labels ~70 ms/letter, ~300 ms gap (r04); neon 40-60 ms/letter (r02);
// script 1062 ms fast start (r06); letter fade ~40 ms (r03, r04).
// Source: techniques/type-on-write-on.md
import { seg, clamp } from '../core.js';
import { ez } from './tokens.js';

export const typeTimes = (t0, text, rate = 0.05) => ({ tType: t0, tEnd: t0 + [...text].length * rate });

export function typewriter(ctx, t, text, { x, y, t0, rate = 0.05, font, color, cursor = true, align = 'left' }) {
  const chars = [...text], n = clamp(Math.floor((t - t0) / rate), 0, chars.length), end = t0 + chars.length * rate;
  if (t < t0) return { n: 0, done: false, end };
  ctx.save(); ctx.font = font; ctx.fillStyle = color; ctx.textBaseline = 'alphabetic';
  const full = ctx.measureText(text).width, x0 = align === 'center' ? x - full / 2 : align === 'right' ? x - full : x;
  ctx.textAlign = 'left'; const s = chars.slice(0, n).join(''); ctx.fillText(s, x0, y);
  const done = n >= chars.length;
  if (cursor && (!done || Math.floor((t - end) / 0.53) % 2 === 0)) {
    const size = parseFloat(font.match(/(\d+(?:\.\d+)?)px/)[1]); ctx.fillRect(x0 + ctx.measureText(s).width + size * 0.05, y + size * 0.08, size * 0.5, Math.max(2, size * 0.07));
  }
  ctx.restore(); return { n, done, end };
}

export function labels(ctx, t, items, { t0, rate = 0.07, gap = 0.3, font, color, leaderWidth = 1.5 }) {
  let tt = t0;
  for (const it of items) {
    const r = typewriter(ctx, t, it.text, { x: it.x, y: it.y, t0: tt, rate, font, color, cursor: false });
    if (it.leader && t > tt) {
      const p = seg(t, tt, 0.2, 'out'); ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = leaderWidth; ctx.beginPath();
      ctx.moveTo(it.x, it.y + 6); ctx.lineTo(it.x + (it.leader[0] - it.x) * p, it.y + 6 + (it.leader[1] - it.y - 6) * p); ctx.stroke(); ctx.restore();
    }
    tt = r.end + gap;
  }
  return tt - gap;
}

export function scriptWriteOn(ctx, t, text, { x, y, t0, dur = 1.062, font, color, soft = 20, align = 'left' }) {
  const p = seg(t, t0, dur, ez('write_on')); if (p <= 0) return 0;
  ctx.save(); ctx.font = font; const w = ctx.measureText(text).width, size = parseFloat(font.match(/(\d+(?:\.\d+)?)px/)[1]);
  const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x, edge = x0 - soft + (w + soft * 2) * p;
  const c = new OffscreenCanvas(Math.ceil(w + size * 2), Math.ceil(size * 2.2)), g = c.getContext('2d');
  g.font = font; g.fillStyle = color; g.textBaseline = 'alphabetic'; g.fillText(text, size, size * 1.4);
  g.globalCompositeOperation = 'destination-in';
  const lx = edge - x0 + size, gr = g.createLinearGradient(lx - soft, 0, lx, 0); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(c, x0 - size, y - size * 1.4); ctx.restore(); return p;
}
