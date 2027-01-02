// chart-map-draw: one chart, one claim; the chart is an object on the desk and its line draws on (hand wobble, marker ink).
//   lineChart(ctx, t, { x, y, w, h, points: [[u, v], ...] (0..1, v up), t0, dur = 2.0, color = red, width = 7, seed = 1,
//             area = false, areaColor, ease = 'truck' }) -> { p, tip: [x, y] }  draws the polyline up to arc length L*p
//   axes(ctx, { x, y, w, h, color = ink, ticks = 0, labels: [{ u, text }], font })   pre-drawn axes (visible before the draw)
//   route(ctx, t, { points: [[x, y], ...], t0, dur = 2.0, color = red, width = 6, dash = [18, 12], pin = true, seed })
//     dashed map route + pin drop at the end (choice: no ref animates a map)
// Numbers: line draw ~2 s with a transient as it starts (r03; fit rejected, so 'truck' is the nearest token); line 6-8 px at
// 1080 wide, round caps, 0.5-1 px seeded wobble; area chart board #1b1c19, fill #004b00 (r03).
// Source: techniques/chart-map-draw.md
import { seg } from '../core.js';
import { ez, PAL } from './tokens.js';
import { wobble } from './print-finish.js';

function partial(pts, p) {
  const seglen = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), L = seglen.reduce((a, b) => a + b, 0);
  let left = L * p; const out = [pts[0]];
  for (let i = 0; i < seglen.length && left > 0; i++) {
    const k = Math.min(1, left / (seglen[i] || 1)); out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]); left -= seglen[i];
  }
  return out;
}
const densify = (pts, n = 12) => pts.slice(1).flatMap((q, i) => Array.from({ length: n }, (_, k) => [pts[i][0] + (q[0] - pts[i][0]) * (k + 1) / n, pts[i][1] + (q[1] - pts[i][1]) * (k + 1) / n])).reduce((a, q) => (a.push(q), a), [pts[0]]);

export function lineChart(ctx, t, { x, y, w, h, points, t0, dur = 2.0, color = PAL['paper-desk'].accent_red, width = 7, seed = 1, area = false, areaColor, ease = 'truck' }) {
  const p = seg(t, t0, dur, ez(ease));
  const pts = densify(points.map(([u, v]) => [x + u * w, y + h - v * h])).map(([px, py], i) => [px, py + wobble(i * 0.05, seed, 1)]);
  const drawn = partial(pts, p); if (p <= 0) return { p, tip: pts[0] };
  ctx.save();
  if (area) { ctx.fillStyle = areaColor || color; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.moveTo(drawn[0][0], y + h); drawn.forEach(q => ctx.lineTo(q[0], q[1])); ctx.lineTo(drawn.at(-1)[0], y + h); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.globalCompositeOperation = 'multiply'; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); drawn.forEach((q, i) => ctx[i ? 'lineTo' : 'moveTo'](q[0], q[1])); ctx.stroke(); ctx.restore();
  return { p, tip: drawn.at(-1) };
}

export function axes(ctx, { x, y, w, h, color = PAL['paper-desk'].ink, labels = [], font, width = 3, seed = 9 }) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 0; i <= 20; i++) ctx[i ? 'lineTo' : 'moveTo'](x + wobble(i * 0.1, seed, 0.8), y + h * i / 20);
  for (let i = 0; i <= 30; i++) ctx.lineTo(x + w * i / 30, y + h + wobble(i * 0.1, seed + 1, 0.8));
  ctx.stroke();
  if (font) { ctx.font = font; ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; labels.forEach(l => { ctx.fillText(l.text, x + l.u * w, y + h + parseFloat(font.match(/(\d+)px/)[1]) * 0.5); ctx.beginPath(); ctx.moveTo(x + l.u * w, y + h - 8); ctx.lineTo(x + l.u * w, y + h + 8); ctx.stroke(); }); }
  ctx.restore();
}

export function route(ctx, t, { points, t0, dur = 2.0, color = PAL['paper-desk'].accent_red, width = 6, dash = [18, 12], pin = true, seed = 3 }) {
  const p = seg(t, t0, dur, ez('truck')); if (p <= 0) return 0;
  const drawn = partial(densify(points).map(([px, py], i) => [px + wobble(i * 0.07, seed, 1), py]), p);
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.setLineDash(dash);
  ctx.beginPath(); drawn.forEach((q, i) => ctx[i ? 'lineTo' : 'moveTo'](q[0], q[1])); ctx.stroke(); ctx.setLineDash([]);
  if (pin && p >= 1) { const [px, py] = points.at(-1), d = seg(t, t0 + dur, 0.25, ez('word_drop')); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(px, py - 40 * (1 - d) - 22, 14, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.moveTo(px - 10, py - 40 * (1 - d) - 16); ctx.lineTo(px, py - 40 * (1 - d)); ctx.lineTo(px + 10, py - 40 * (1 - d) - 16); ctx.fill(); }
  ctx.restore(); return p;
}
