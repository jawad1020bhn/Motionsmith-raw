// highlighter-marks: the mark on THE point of the beat, stepped with the voice (never a smooth wipe).
//   wordBoxes(ctx, text, { x, y, font, align = 'left' }) -> [{word, x, w}] measured once (baseline y)
//   marker(ctx, t, { boxes, y, h, steps: [{ t, to }] , color = highlighter, seed = 1, stepDur = 0.12, mode = 'multiply' })
//     yellow marker: step k covers words up to index `to` at VO time t with a fast ~120 ms ease; ragged seeded ends.
//   box(ctx, t, { boxes, y, h, steps, color = '#040201', paper = '#f9eed7', font, text }) black box, text knocks out to paper.
//   underline(ctx, t, { x, y, w, t0, dur = 0.25, color, width = 6, seed }) hand-drawn underline (wobble, round caps).
//   barLabel(ctx, t, { x, y, w, h, t0, dur = 0.75, color, words: [{ text, t }], font, textColor }) red bar grows L->R,
//     small caps appear inside word by word.
// Numbers: marker ~250 ms per word-step, ~1 s for 3 lines (r03); box ~550 ms in 2 steps with a hold (r01); bar ~750 ms (r01);
// date bar ~40% of numeral width (r04); highlighter #e0a704 (r03). Steps follow the voice, not an ease.
// Source: techniques/highlighter-marks.md
import { seg, clamp, lerp } from '../core.js';
import { PAL } from './tokens.js';
import { wobble } from './print-finish.js';

export function wordBoxes(ctx, text, { x, font, align = 'left' }) {
  ctx.save(); ctx.font = font; ctx.letterSpacing = '0px';
  const words = text.split(' '), sp = ctx.measureText(' ').width, ws = words.map(w => ctx.measureText(w).width);
  const total = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  const out = words.map((w, i) => { const b = { word: w, x: cx, w: ws[i] }; cx += ws[i] + sp; return b; });
  ctx.restore(); return out;
}

// covered width at time t: steps jump with a fast ease to the right edge of word `to`
function coverX(t, boxes, steps, stepDur) {
  const x0 = boxes[0].x; let x = x0;
  for (const s of steps) { const end = boxes[s.to].x + boxes[s.to].w; x = lerp(x, end, seg(t, s.t, stepDur, 'out')); }
  return x - x0;
}

function raggedRect(ctx, x, y, w, h, seed) {
  const n = Math.max(2, Math.round(w / 14));
  ctx.beginPath(); ctx.moveTo(x + wobble(0, seed, 3), y + wobble(0.1, seed, 2));
  for (let i = 1; i <= n; i++) ctx.lineTo(x + w * i / n, y + wobble(i * 0.37, seed, 1.6));
  ctx.lineTo(x + w + wobble(0.5, seed + 3, 4), y + h / 2); ctx.lineTo(x + w + wobble(0.9, seed + 5, 3), y + h);
  for (let i = n - 1; i >= 0; i--) ctx.lineTo(x + w * i / n, y + h + wobble(i * 0.41 + 9, seed, 1.6));
  ctx.lineTo(x + wobble(0.3, seed + 7, 3), y + h / 2); ctx.closePath();
}

export function marker(ctx, t, { boxes, y, h, steps, color = PAL['paper-desk'].highlighter, seed = 1, stepDur = 0.12, mode = 'multiply', pad = 0.08 }) {
  const w = coverX(t, boxes, steps, stepDur); if (w < 1) return 0;
  ctx.save(); ctx.globalCompositeOperation = mode; ctx.fillStyle = color; ctx.globalAlpha = 0.85;
  raggedRect(ctx, boxes[0].x - h * pad, y - h * 0.82, w + h * pad * 2, h * 1.02, seed); ctx.fill(); ctx.restore();
  return w;
}

export function box(ctx, t, { boxes, y, h, steps, color = PAL['editorial-poster'].black, paper = PAL['editorial-poster'].cream, font, text, stepDur = 0.12, seed = 2 }) {
  const w = coverX(t, boxes, steps, stepDur); if (w < 1) return 0;
  const bx = boxes[0].x - h * 0.08, by = y - h * 0.86, bw = w + h * 0.16, bh = h * 1.12;
  ctx.save(); ctx.fillStyle = color; raggedRect(ctx, bx, by, bw, bh, seed); ctx.fill();
  ctx.clip(); ctx.font = font; ctx.fillStyle = paper; ctx.textAlign = 'left'; ctx.fillText(text, boxes[0].x, y); ctx.restore();
  return w;
}

export function underline(ctx, t, { x, y, w, t0, dur = 0.25, color = PAL['paper-desk'].accent_red, width = 6, seed = 3 }) {
  const p = seg(t, t0, dur, 'out'); if (p <= 0) return 0;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  const n = 24;
  for (let i = 0; i <= n * p; i++) { const u = i / n; ctx[i ? 'lineTo' : 'moveTo'](x + w * u, y + wobble(u, seed, width * 0.35) + u * width * 0.4); }
  ctx.stroke(); ctx.restore(); return p;
}

export function barLabel(ctx, t, { x, y, w, h, t0, dur = 0.75, color = PAL['paper-desk'].accent_red, words = [], font, textColor = '#fff' }) {
  const p = seg(t, t0, dur * 0.6, 'out'); if (p <= 0) return 0;
  ctx.save(); ctx.fillStyle = color; raggedRect(ctx, x, y, w * p, h, 5); ctx.fill(); ctx.clip();
  ctx.font = font; ctx.fillStyle = textColor; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  let cx = x + h * 0.35;
  for (const wd of words) { const a = clamp((t - wd.t) / 0.06); if (a > 0) { ctx.globalAlpha = a; ctx.fillText(wd.text, cx, y + h / 2); } cx += ctx.measureText(wd.text + ' ').width; }
  ctx.restore(); return p;
}
