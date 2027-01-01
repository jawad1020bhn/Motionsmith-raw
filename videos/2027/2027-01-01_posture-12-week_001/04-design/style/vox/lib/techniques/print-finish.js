// print-finish: procedural paper/print textures (no image files). Grain on every frame, paper fibre, halftone, torn
// edges, contact shadows, window-light shadow, grunge wear, tiny margin metadata.
//   grain(ctx, W, H, tq, { amount = 0.08, fps = 15 })         overlay grain, 4 seeded tiles, picks tile floor(tq*fps)%4
//   paper(W, H, { base, seed, mottle = 0.06, fibres = 1 })   -> cached OffscreenCanvas of a paper sheet
//   halftone(ctx, { x, y, w, h, cell = 9, color, value(u,v) -> 0..1, angle = 15 })   dot screen of a tone function
//   tornRect(ctx, x, y, w, h, { seed, step = 8, amp = 4, sides = 'tb' })   path with jagged torn sides (then fill/clip)
//   withShadow(ctx, { blur = 10, dx = 6, dy = 8, a = 0.35 }, draw)          contact shadow toward lower right (light top-left)
//   windowShadow(ctx, t, { W, H, x, y, w, h, angle = -18, drift = 12, a = 0.22, blur = 16 })   4-pane shadow, multiply
//   grunge(ctx, x, y, w, h, { seed, amount = 0.2 })          destination-out speckle wear (call right after drawing ink)
//   marginMeta(ctx, { W, H, lines, color, side = 'left' })   4-6 px print metadata (decorative)
// Numbers: grain 6-10% overlay, window shadow blur 12-20 px at 20-35% darkening, margin text 4-6 px at 1080 (r01, r02, r03).
// Source: techniques/print-finish.md
import { hash, noise1, clamp } from '../core.js';

const OC = (w, h) => new OffscreenCanvas(Math.max(1, Math.ceil(w)), Math.max(1, Math.ceil(h)));
const rnd = seed => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
const cache = new Map();
const memo = (key, make) => { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); };

let tiles;
export function grain(ctx, W, H, tq, { amount = 0.08, fps = 15 } = {}) {
  if (amount <= 0) return;
  tiles ??= [0, 1, 2, 3].map(k => {
    const c = OC(256, 256), g = c.getContext('2d'), img = g.createImageData(256, 256), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const v = hash(i * 0.731 + k * 917.3) * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    g.putImageData(img, 0, 0); return c;
  });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const s = ctx.canvas ? ctx.canvas.width / W : 1;
  ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = amount;
  const pat = ctx.createPattern(tiles[((Math.floor(tq * fps) % 4) + 4) % 4], 'repeat');
  if (pat && pat.setTransform) pat.setTransform(new DOMMatrix().scale(s * 1.5));
  ctx.fillStyle = pat; ctx.fillRect(0, 0, W * s, H * s); ctx.restore();
}

export const paper = (W, H, { base = '#e0e1df', seed = 1, mottle = 0.06, fibres = 1 } = {}) => memo(`p${W}x${H}${base}${seed}${mottle}${fibres}`, () => {
  const c = OC(W, H), g = c.getContext('2d'), r = rnd(seed);
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  // low-frequency mottling: big soft blotches, light and dark
  for (let i = 0; i < 40; i++) {
    const x = r() * W, y = r() * H, rad = (0.1 + r() * 0.3) * Math.max(W, H), dark = r() < 0.5;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, dark ? `rgba(60,50,40,${mottle})` : `rgba(255,255,250,${mottle})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
  // fibres: short faint strokes
  g.lineWidth = 1;
  for (let i = 0; i < W * H / 900 * fibres; i++) {
    const x = r() * W, y = r() * H, a = r() * Math.PI, l = 4 + r() * 14;
    g.strokeStyle = r() < 0.5 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.08)';
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  for (let i = 0; i < W * H / 2500; i++) { g.fillStyle = `rgba(30,25,20,${0.05 + r() * 0.12})`; g.fillRect(r() * W, r() * H, 1 + r() * 1.5, 1 + r() * 1.5); }
  return c;
});

export function halftone(ctx, { x, y, w, h, cell = 9, color = '#161717', value, angle = 15 }) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = color;
  const a = angle * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), R = Math.hypot(w, h);
  const cx = x + w / 2, cy = y + h / 2;
  ctx.beginPath();
  for (let i = -R / 2; i < R / 2; i += cell) for (let j = -R / 2; j < R / 2; j += cell) {
    const px = cx + i * ca - j * sa, py = cy + i * sa + j * ca;
    if (px < x - cell || px > x + w + cell || py < y - cell || py > y + h + cell) continue;
    const v = clamp(value((px - x) / w, (py - y) / h)), r = Math.sqrt(v) * cell * 0.62;
    if (r > 0.3) { ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, Math.PI * 2); }
  }
  ctx.fill(); ctx.restore();
}

export function tornRect(ctx, x, y, w, h, { seed = 1, step = 8, amp = 4, sides = 'tb' } = {}) {
  const r = rnd(seed), j = on => on ? (r() - 0.5) * 2 * amp : 0;
  ctx.beginPath(); ctx.moveTo(x, y);
  for (let u = step; u < w; u += step) ctx.lineTo(x + u, y + j(sides.includes('t')));
  ctx.lineTo(x + w, y);
  for (let v = step; v < h; v += step) ctx.lineTo(x + w + j(sides.includes('r')), y + v);
  ctx.lineTo(x + w, y + h);
  for (let u = w - step; u > 0; u -= step) ctx.lineTo(x + u, y + h + j(sides.includes('b')));
  ctx.lineTo(x, y + h);
  for (let v = h - step; v > 0; v -= step) ctx.lineTo(x + j(sides.includes('l')), y + v);
  ctx.closePath();
}

export function withShadow(ctx, { blur = 10, dx = 6, dy = 8, a = 0.35 } = {}, draw) {
  ctx.save(); ctx.shadowColor = `rgba(0,0,0,${a})`; ctx.shadowBlur = blur; ctx.shadowOffsetX = dx; ctx.shadowOffsetY = dy; draw(); ctx.restore();
}

export function windowShadow(ctx, t, { W, H, x = W * 0.1, y = -H * 0.05, w = W * 0.9, h = H * 0.7, angle = -18, drift = 12, a = 0.22, blur = 16 }) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.filter = `blur(${blur}px)`;
  ctx.translate(x + w / 2 + drift * t, y + h / 2 + drift * 0.4 * t); ctx.rotate(angle * Math.PI / 180); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = `rgba(30,20,10,${a})`;
  ctx.beginPath(); ctx.rect(-W, -H, w + 2 * W, h + 2 * H);
  const bar = w * 0.05, pw = (w - 3 * bar) / 2, ph = (h - 3 * bar) / 2;   // 4 lit panes cut out of the shadow
  for (const [i, k] of [[0, 0], [1, 0], [0, 1], [1, 1]]) ctx.rect(bar + i * (pw + bar), bar + k * (ph + bar), pw, ph);
  ctx.fill('evenodd'); ctx.restore();
}

export function grunge(ctx, x, y, w, h, { seed = 1, amount = 0.2 } = {}) {
  const r = rnd(seed); ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000';
  const n = Math.round(w * h / 60 * amount);
  for (let i = 0; i < n; i++) { const s = 0.6 + r() * r() * 5; ctx.globalAlpha = 0.4 + r() * 0.6; ctx.fillRect(x + r() * w, y + r() * h, s, s * (0.5 + r())); }
  ctx.restore();
}

export function marginMeta(ctx, { W, H, lines = [], color = '#716a5f', side = 'left', px = 6 }) {
  ctx.save(); ctx.font = `500 ${px}px "Inter"`; ctx.fillStyle = color; ctx.textAlign = 'left';
  ctx.translate(side === 'left' ? 18 : W - 18, H * 0.75); ctx.rotate(-Math.PI / 2);
  lines.forEach((l, i) => ctx.fillText(l, 0, i * px * 1.4)); ctx.restore();
}

// Slight hand wobble for "perfect vector" marks (seeded, px).
export const wobble = (u, seed, amp = 1) => noise1(u * 6 + seed * 13.7) * amp;
