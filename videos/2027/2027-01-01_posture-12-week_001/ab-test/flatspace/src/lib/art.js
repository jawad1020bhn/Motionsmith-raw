// Deterministic Canvas2D art library for the A/B posture-hook test.
// Reads the active pack's tokens (P) from style.js. One art.js shared by all 3 looks;
// the background variant switches on P.bgMode. No state between frames.
import { PACKS } from '../style.js';
import { STYLE_ID } from '../style-choice.js';

export const P = PACKS[STYLE_ID];
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, u) => a + (b - a) * u;
export const inv = (t, d) => clamp(t / Math.max(0.0001, d));
export const ease = (u, kind = 'out') => {
  u = clamp(u);
  if (kind === 'pullback') { const c = clamp(u); return 1 - Math.pow(1 - c, 4.2); }
  if (kind === 'card') { return 1 - Math.pow(1 - u, 3.2); }
  if (kind === 'slap') { return 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2); }
  if (kind === 'in') { return 1 - Math.pow(1 - u, 2.4); }
  if (kind === 'inout') { return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  if (kind === 'spring') { const c = clamp(u); return 1 - Math.pow(1 - c, 3) * Math.cos(c * Math.PI * 2.2); }
  return 1 - Math.pow(1 - u, 3);
};
export const q2 = (t, fps = 15) => Math.round(t * fps) / fps;

let grainTile = null;
function grain() {
  if (grainTile) return grainTile;
  const c = document.createElement('canvas'); c.width = c.height = 160;
  const g = c.getContext('2d'); const img = g.createImageData(160, 160);
  let seed = 0x51a7c3;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < img.data.length; i += 4) {
    const v = rnd() > .5 ? 255 : 0;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = Math.floor(rnd() * 22);
  }
  g.putImageData(img, 0, 0); grainTile = c; return c;
}
export function printFinish(ctx, W, H, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha;
  const tile = grain();
  for (let y = 0; y < H; y += 160) for (let x = 0; x < W; x += 160) ctx.drawImage(tile, x, y);
  ctx.restore();
}

// Background per look. v002 vox = paper-desk; pictogram = grid pattern; flatspace = night-blue.
export function bg(ctx, W, H, t) {
  ctx.save();
  if (P.bgMode === 'pictogram') {
    // Square-grid core graphic: discs, half-discs, motif cells in tones of one hue,
    // whole rows that can shift sideways. Drawn wider than the screen.
    const cell = H / 6;
    const drift = (q2(t) * 8) % cell;
    const tones = [P.toneD1, P.toneD2, P.toneBase, P.toneL1, P.toneL2];
    ctx.fillStyle = P.darkNeutral; ctx.fillRect(0, 0, W, H);
    const rows = Math.ceil(H / cell) + 2;
    const cols = Math.ceil(W / cell) + 4;
    for (let r = -1; r < rows; r++) {
      const rowShift = ((r % 2) ? 1 : -1) * drift;
      for (let col = -2; col < cols; col++) {
        const cx = col * cell + cell / 2 + rowShift;
        const cy = r * cell + cell / 2;
        const tone = tones[(Math.abs(r * 7 + col * 3) % 5)];
        // base disc
        ctx.fillStyle = tone;
        ctx.beginPath(); ctx.arc(cx, cy, cell * .42, 0, Math.PI * 2); ctx.fill();
        // half-disc on alternating cells
        if ((r + col) % 2 === 0) {
          ctx.beginPath(); ctx.arc(cx, cy, cell * .42, 0, Math.PI, true); ctx.fill();
        }
        // inner motif on a fraction of cells
        if ((r * 3 + col) % 4 === 0) {
          ctx.fillStyle = P.cream;
          ctx.beginPath(); ctx.arc(cx, cy, cell * .18, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    // light sweep as the only gradient
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, 'rgba(244,237,224,.10)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  } else if (P.bgMode === 'flatspace') {
    // Deep night-blue ground + star field (no per-frame twinkle).
    ctx.fillStyle = P.ground; ctx.fillRect(0, 0, W, H);
    // stars: fixed seed, three dot colours, no flicker
    let seed = 0x9e3779b;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const starCols = [P.groundRing2, P.cream, P.sun];
    for (let i = 0; i < 90; i++) {
      const x = rnd() * W, y = rnd() * H, r = 1 + rnd() * 2.4;
      ctx.fillStyle = starCols[i % 3]; ctx.globalAlpha = .35 + rnd() * .4;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // faint far-object arcs (parallax layer)
    ctx.strokeStyle = P.groundRing1; ctx.lineWidth = 2; ctx.globalAlpha = .3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(W * .5, H * .55, W * (.2 + i * .12), 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else {
    // vox paper-desk (baseline, unchanged from v002)
    ctx.fillStyle = P.paper; ctx.fillRect(0, 0, W, H);
    const step = 54, drift = (q2(t) * 6) % step;
    ctx.strokeStyle = P.grid; ctx.lineWidth = 1.1; ctx.globalAlpha = .34;
    for (let x = -step + drift; x < W + step; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = -step + drift; y < H + step; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.globalAlpha = 1;
    const grad = ctx.createRadialGradient(W * .2, H * .12, 20, W * .2, H * .12, H * .75);
    grad.addColorStop(0, 'rgba(255,255,255,.30)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}

export function arabic(ctx, text, x, y, size, o = {}) {
  ctx.save();
  ctx.direction = 'rtl';
  ctx.textAlign = o.align || 'center';
  ctx.textBaseline = o.baseline || 'middle';
  ctx.font = `${o.weight || 900} ${size}px '${P.arabicFont}'`;
  if (o.shadow) { ctx.shadowColor = 'rgba(0,0,0,.22)'; ctx.shadowBlur = o.shadow; ctx.shadowOffsetY = 4; }
  ctx.fillStyle = o.color || P.textOnPaper;
  ctx.fillText(text, x, y, o.maxWidth || 1000);
  ctx.restore();
}
export function arabicParts(ctx, parts, x, y, size, o = {}) {
  ctx.save();
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.textBaseline = o.baseline || 'middle';
  ctx.font = `${o.weight || 900} ${size}px '${P.arabicFont}'`;
  const gap = o.gap ?? size * .24;
  const widths = parts.map(p => ctx.measureText(p.text).width);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  let right = x + total / 2;
  parts.forEach((p, i) => {
    ctx.fillStyle = p.color || o.color || P.textOnPaper;
    ctx.fillText(p.text, right, y);
    right -= widths[i] + gap;
  });
  ctx.restore();
}
export function latin(ctx, text, x, y, size, o = {}) {
  ctx.save();
  ctx.textAlign = o.align || 'center';
  ctx.textBaseline = o.baseline || 'middle';
  ctx.font = `${o.weight || 400} ${size}px '${o.font || P.displayFont}'`;
  if (o.shadow) { ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = o.shadow; }
  ctx.fillStyle = o.color || P.textOnPaper;
  if (o.tracking && o.tracking !== 0) {
    const chars = [...text]; const widths = chars.map(c => ctx.measureText(c).width);
    const total = widths.reduce((a, b) => a + b, 0) + o.tracking * (chars.length - 1);
    let cx = x - (o.align === 'right' ? 0 : o.align === 'left' ? total : total / 2);
    ctx.textAlign = 'left';
    chars.forEach((c, i) => { ctx.fillText(c, cx, y); cx += widths[i] + o.tracking; });
  } else ctx.fillText(text, x, y, o.maxWidth || 1000);
  ctx.restore();
}
export function tape(ctx, text, x, y, w, h, o = {}) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(o.rot || 0);
  ctx.shadowColor = 'rgba(0,0,0,.24)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.fillStyle = o.color || P.accent;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 9, -h / 2); ctx.lineTo(w / 2 - 9, -h / 2);
  ctx.lineTo(w / 2, -h / 2 + h * .22); ctx.lineTo(w / 2 - 7, -h / 2 + h * .5);
  ctx.lineTo(w / 2, h / 2 - h * .18); ctx.lineTo(w / 2 - 10, h / 2);
  ctx.lineTo(-w / 2 + 10, h / 2); ctx.lineTo(-w / 2, h / 2 - h * .2);
  ctx.lineTo(-w / 2 + 6, 0); ctx.lineTo(-w / 2, -h / 2 + h * .2); ctx.closePath(); ctx.fill();
  ctx.shadowColor = 'transparent';
  if (o.arabic) arabic(ctx, text, 0, 2, o.size || h * .48, { color: o.textColor || P.cream, weight: 900 });
  else latin(ctx, text, 0, 2, o.size || h * .5, { font: o.font || P.displayFont, color: o.textColor || P.cream, tracking: o.tracking || 0 });
  ctx.restore();
}
export function capsule(ctx, x1, y1, x2, y2, r1, r2, color) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
  const a = Math.atan2(dy, dx), nx = Math.cos(a + Math.PI / 2), ny = Math.sin(a + Math.PI / 2);
  ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1 + nx * r1, y1 + ny * r1);
  ctx.lineTo(x2 + nx * r2, y2 + ny * r2);
  ctx.arc(x2, y2, r2, a + Math.PI / 2, a - Math.PI / 2, true);
  ctx.lineTo(x1 - nx * r1, y1 - ny * r1);
  ctx.arc(x1, y1, r1, a - Math.PI / 2, a + Math.PI / 2, true);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
export function dumbbell(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  const col = o.color || P.ink;
  capsule(ctx, -70, 0, 70, 0, 7, 7, col);
  for (const side of [-1, 1]) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(side < 0 ? -104 : 64, -30, 40, 60, 8); ctx.fill();
    ctx.beginPath(); ctx.roundRect(side < 0 ? -124 : 104, -22, 22, 44, 6); ctx.fill();
  }
  ctx.restore();
}
// Load the generated hero image once per scene init; draws with a parallax-free camera push.
let heroImg = null;
export function loadHero(url) {
  heroImg = new Image();
  heroImg.src = url;
  return new Promise(res => { heroImg.onload = () => res(heroImg); heroImg.onerror = () => res(null); });
}
export function hero(ctx, img, cx, cy, w, h, o = {}) {
  if (!img) return;
  ctx.save();
  ctx.globalAlpha = o.alpha ?? 1;
  if (o.rot) { ctx.translate(cx, cy); ctx.rotate(o.rot); ctx.translate(-cx, -cy); }
  ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h);
  ctx.restore();
}
// Two hard-ring halo (flat-space-explainer): two concentric solid discs.
export function halo(ctx, cx, cy, r, col1, col2) {
  ctx.save();
  ctx.fillStyle = col2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = col1; ctx.beginPath(); ctx.arc(cx, cy, r * .78, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
export function sceneEnter(t, dur = .55) { return ease(inv(t, dur), 'card'); }
