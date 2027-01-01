// Deterministic Canvas2D art library for the vox explainer (no state between frames).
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
  if (kind === 'curtain') { return u * u * (3 - 2 * u); }
  if (kind === 'in') { return 1 - Math.pow(1 - u, 2.4); }
  if (kind === 'inout') { return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  return 1 - Math.pow(1 - u, 3);
};
// Designed camera/graphic moves on 2s (15 fps) inside the 30 fps container (vox mixed-frame-rate).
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
  g.putImageData(img, 0, 0);
  grainTile = c;
  return c;
}

export function printFinish(ctx, W, H, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const tile = grain();
  for (let y = 0; y < H; y += 160) for (let x = 0; x < W; x += 160) ctx.drawImage(tile, x, y);
  ctx.restore();
}

export function bg(ctx, W, H, t, variant = 'paper') {
  ctx.save();
  if (variant === 'dark' || P.bgMode === 'poster') {
    ctx.fillStyle = variant === 'dark' ? P.dark : P.paper;
    ctx.fillRect(0, 0, W, H);
    // Lighting beam, never an empty void (vox DIRECTION §8).
    const cx = W * .52, cy = H * .42;
    const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, H * .68);
    grad.addColorStop(0, variant === 'dark' ? 'rgba(244,242,238,.14)' : 'rgba(255,255,255,.09)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = variant === 'dark' ? 'rgba(244,242,238,.07)' : 'rgba(255,255,255,.06)';
    ctx.lineWidth = 1.5;
    for (let x = -H; x < W + H; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + H * .45, H); ctx.stroke(); }
    if (P.bgMode === 'poster') {
      ctx.save(); ctx.translate(W * .5, H * .5); ctx.rotate(-.19);
      ctx.font = `900 ${W * .46}px '${P.numFont}'`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(210,3,15,.16)'; ctx.fillText('12', 0, 0); ctx.restore();
    }
  } else {
    ctx.fillStyle = P.paper; ctx.fillRect(0, 0, W, H);
    // Grid mat (paper-desk sub-look)
    const step = 54, drift = (q2(t) * 6) % step;
    ctx.strokeStyle = P.grid; ctx.lineWidth = 1.1; ctx.globalAlpha = .34;
    for (let x = -step + drift; x < W + step; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = -step + drift; y < H + step; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.globalAlpha = .45;
    for (let x = -step * 5 + drift; x < W + step * 5; x += step * 5) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    ctx.globalAlpha = 1;
    // Window-light diagonal shadow
    const wx = W * .62 + Math.sin(t * .4) * 14;
    ctx.save(); ctx.globalAlpha = .10; ctx.fillStyle = P.ink;
    ctx.beginPath(); ctx.moveTo(wx, 0); ctx.lineTo(wx + W * .38, 0);
    ctx.lineTo(wx - W * .12, H); ctx.lineTo(wx - W * .5, H); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Resting light wash top-left
    const grad = ctx.createRadialGradient(W * .2, H * .12, 20, W * .2, H * .12, H * .75);
    grad.addColorStop(0, 'rgba(255,255,255,.30)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  }
  // Editorial registration marks and paper grain
  ctx.strokeStyle = P.bgMode === 'poster' || variant === 'dark' ? 'rgba(244,242,238,.28)' : 'rgba(22,23,23,.28)';
  ctx.lineWidth = 2;
  const m = 30, l = 20;
  for (const [x, y, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sx * l, y); ctx.moveTo(x, y); ctx.lineTo(x, y + sy * l); ctx.stroke();
  }
  printFinish(ctx, W, H, .55);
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
  ctx.fillText(text, x, y, o.maxWidth || W_MAX);
  ctx.restore();
}
const W_MAX = 1000;

// Draw a sequence of whole Arabic words/lines in correct RTL order, each with its own colour.
export function arabicParts(ctx, parts, x, y, size, o = {}) {
  ctx.save();
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.textBaseline = o.baseline || 'middle';
  ctx.font = `${o.weight || 900} ${size}px '${P.arabicFont}'`;
  const gap = o.gap ?? size * .24;
  const widths = parts.map(p => ctx.measureText(p.text).width);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  let right = x + total / 2; // RTL: parts[0] sits on the right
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
  // torn-paper ends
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

export function card(ctx, x, y, w, h, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  ctx.shadowColor = 'rgba(0,0,0,.22)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12;
  ctx.fillStyle = o.fill || P.cream;
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = o.stroke || P.ink; ctx.lineWidth = o.border || 2.5;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  if (o.tape !== false) {
    ctx.fillStyle = 'rgba(176,168,150,.55)';
    ctx.fillRect(-w * .18, -h / 2 - 11, w * .36, 24);
  }
  ctx.restore();
}

export function slash(ctx, x1, y1, x2, y2, width = 14, color = P.accent) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2 + 12, (y1 + y2) / 2 - 14, x2, y2); ctx.stroke();
  ctx.restore();
}

export function capsule(ctx, x1, y1, x2, y2, r1, r2, color) {
  // Tapered limb: smooth filled outline + round caps (no joint seams, no dark discs).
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

// Performed anatomical side-profile figure: filled volumes + articulated limbs + spine cutaway.
// slouch 0 = tall/straight, 1 = rounded shoulders / forward head / anterior pelvic tilt.
export function sideFigure(ctx, cx, cy, s, o = {}) {
  const sl = o.slouch ?? 1;
  const fill = o.fill || P.heroFill;
  const bone = o.bone || P.bone;
  const red = o.accent || P.accent;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s * (o.flip ? -1 : 1), s);
  const yOff = o.yOff || 0; ctx.translate(0, yOff);

  // Points (hip = 0,0; subject faces right)
  const hip = { x: 0, y: 0 };
  const knee = { x: 34 + sl * 12, y: 255 };
  const ankle = { x: 18 + sl * 8, y: 505 };
  const knee2 = { x: -36, y: 255 }, ankle2 = { x: -52, y: 505 };
  const lumbar = { x: -8 - sl * 18, y: -155 };
  const thoracic = { x: -18 - sl * 95, y: -320 + sl * 16 };
  const shoulder = { x: -6 - sl * 128, y: -455 + sl * 28 };
  const neck = { x: 12 - sl * 132, y: -520 + sl * 20 };
  const head = { x: 44 - sl * 168, y: -600 + sl * 26 };
  const elbow = { x: 132 - sl * 72, y: -268 + sl * 18 };
  const hand = { x: 186 - sl * 58, y: -118 + sl * 20 };
  const elbow2 = { x: 90 - sl * 92, y: -272 + sl * 18 };
  const hand2 = { x: 146 - sl * 84, y: -128 + sl * 20 };

  // Far leg & arm (slightly lighter via opacity)
  ctx.save(); ctx.globalAlpha = .72;
  capsule(ctx, hip.x - 14, hip.y + 10, knee2.x, knee2.y, 46, 30, fill);
  capsule(ctx, knee2.x, knee2.y, ankle2.x, ankle2.y, 30, 18, fill);
  capsule(ctx, shoulder.x - 10, shoulder.y + 14, elbow2.x, elbow2.y, 28, 21, fill);
  capsule(ctx, elbow2.x, elbow2.y, hand2.x, hand2.y, 21, 14, fill);
  ctx.restore();

  // Near leg + foot
  capsule(ctx, hip.x + 12, hip.y + 10, knee.x, knee.y, 50, 32, fill);
  capsule(ctx, knee.x, knee.y, ankle.x, ankle.y, 32, 18, fill);
  capsule(ctx, ankle.x - 6, ankle.y, ankle.x + 68, ankle.y + 8, 16, 11, fill);

  // Torso volume (filled silhouette, kyphotic back when slouching)
  ctx.save(); ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(shoulder.x - 24, shoulder.y - 22);
  ctx.bezierCurveTo(shoulder.x + 66, shoulder.y - 52, shoulder.x + 108, shoulder.y + 68,
    lumbar.x + 96, lumbar.y + 12);
  ctx.bezierCurveTo(hip.x + 96, hip.y - 40, hip.x + 74, hip.y + 36, hip.x + 22, hip.y + 44);
  ctx.bezierCurveTo(hip.x - 54, hip.y + 46, hip.x - 80, hip.y - 10, lumbar.x - 76, lumbar.y + 24);
  ctx.bezierCurveTo(thoracic.x - 86 - sl * 40, thoracic.y + 90, thoracic.x - 76 - sl * 54, thoracic.y - 40,
    shoulder.x - 24, shoulder.y - 22);
  ctx.closePath(); ctx.fill();
  // Pelvis
  ctx.beginPath(); ctx.ellipse(hip.x, hip.y - 10, 76, 58, -sl * .22, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Near arm
  capsule(ctx, shoulder.x + 18, shoulder.y + 20, elbow.x, elbow.y, 32, 23, fill);
  capsule(ctx, elbow.x, elbow.y, hand.x, hand.y, 23, 15, fill);
  ctx.beginPath(); ctx.arc(hand.x + 8, hand.y + 4, 17, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();

  // Neck
  capsule(ctx, shoulder.x + 8, shoulder.y - 8, neck.x, neck.y, 28, 24, fill);

  // Head with human profile (jaw, nose, brow, crown)
  ctx.save(); ctx.fillStyle = fill; ctx.translate(head.x, head.y); ctx.rotate(sl * .34);
  ctx.beginPath();
  ctx.moveTo(-42, -62);
  ctx.bezierCurveTo(-12, -104, 62, -94, 72, -34);
  ctx.lineTo(94, -8); ctx.lineTo(74, 6); ctx.lineTo(76, 28);
  ctx.lineTo(54, 36); ctx.lineTo(52, 66); ctx.bezierCurveTo(26, 88, -34, 72, -48, 30);
  ctx.bezierCurveTo(-60, -2, -60, -36, -42, -62); ctx.closePath(); ctx.fill();
  ctx.restore();

  // Anatomical cutaway: spine vertebrae + ribcage + pelvis line
  if (o.spine !== false) {
    const spine = [];
    for (let i = 0; i <= 14; i++) {
      const u = i / 14;
      const x = lerp(hip.x - 18, neck.x - 6, u) - Math.sin(u * Math.PI) * (34 + sl * 88);
      const y = lerp(hip.y - 34, neck.y + 18, u);
      spine.push({ x, y });
    }
    ctx.save();
    ctx.strokeStyle = o.spineColor || (sl > .45 ? red : bone);
    ctx.lineWidth = o.spineWidth || 9; ctx.lineCap = 'round';
    ctx.beginPath(); spine.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke();
    for (let i = 1; i < spine.length - 1; i += 2) {
      ctx.fillStyle = o.spineColor || (sl > .45 ? red : bone);
      ctx.beginPath(); ctx.ellipse(spine[i].x, spine[i].y, 10, 6, .3, 0, Math.PI * 2); ctx.fill();
    }
    // Ribcage arcs
    ctx.strokeStyle = bone; ctx.globalAlpha = .55; ctx.lineWidth = 3.5;
    for (let r = 0; r < 5; r++) {
      const y = thoracic.y + 30 + r * 34;
      const x = lerp(thoracic.x, lumbar.x, r / 5) - 24;
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 92, y - 12, x + 124, y + 22); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

// Performed exercise pictogram for the montage — filled silhouette quality matching the
// hook figure (filled torso volume, articulated limbs, dumbbell where used, red muscle highlight).
// Local space ~ 320 tall; subject faces right unless noted. s scales the whole figure.
export function exerciseFigure(ctx, x, y, s, pose, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const fill = o.fill || P.heroFill, red = o.accent || P.accent, grid = o.grid || P.inkSoft;
  // limb: thick round-capped capsule
  const limb = (ax, ay, bx, by, r1, r2) => capsule(ctx, ax, ay, bx, by, r1, r2, fill);
  // torso: filled volume between hip and shoulder (tapered)
  const torso = (hip, sho, r1, r2) => {
    ctx.save(); ctx.fillStyle = fill;
    const dx = sho[0] - hip[0], dy = sho[1] - hip[1], len = Math.hypot(dx, dy) || 1;
    const a = Math.atan2(dy, dx), nx = Math.cos(a + Math.PI / 2), ny = Math.sin(a + Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(hip[0] + nx * r1, hip[1] + ny * r1);
    ctx.lineTo(sho[0] + nx * r2, sho[1] + ny * r2);
    ctx.arc(sho[0], sho[1], r2, a + Math.PI / 2, a - Math.PI / 2, true);
    ctx.lineTo(hip[0] - nx * r1, hip[1] - ny * r1);
    ctx.arc(hip[0], hip[1], r1, a - Math.PI / 2, a + Math.PI / 2, true);
    ctx.closePath(); ctx.fill(); ctx.restore();
  };
  const head = (hx, hy, r = 30) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(hx, hy, r, 0, Math.PI * 2); ctx.fill(); };
  // red muscle / movement highlight arc
  const highlight = (cx, cy, r, a0, a1) => {
    ctx.save(); ctx.strokeStyle = red; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.setLineDash([13, 10]);
    ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
  };
  // ground line
  ctx.strokeStyle = grid; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-230, 195); ctx.lineTo(235, 195); ctx.stroke();

  const P = {
    // Chest-Supported Row: prone on incline bench, pulling dumbbell to chest
    row: { hip: [-30, 45], sho: [-95, -10], head: [-130, -55],
      el: [-60, 8], hand: [-125, 48], el2: [-78, 30], hand2: [-110, 62],
      bench: [-185, 70, 190, 26], db: [-125, 48], hl: () => highlight(-90, 24, 70, -1.0, 0.4) },
    // Romanian Deadlift: standing hinged at hips, dumbbell held in front of legs
    rdl: { hip: [-15, 15], sho: [-75, -95], head: [-105, -150],
      el: [-45, -58], hand: [-95, -108], el2: [-32, -70], hand2: [-80, -120],
      knee: [-22, 115], ankle: [-24, 192], knee2: [-72, 115], ankle2: [-78, 192],
      db: [-95, -108], hl: () => highlight(-48, 60, 75, 0.2, 1.4) },
    // Prone Y Raise: face-down, arms raised in Y
    yraise: { hip: [0, 45], sho: [0, -28], head: [0, -92],
      el: [72, -92], hand: [150, -132], el2: [-72, -92], hand2: [-150, -132],
      knee: [0, 112], ankle: [0, 192], db: null,
      hl: () => highlight(0, -30, 95, -2.4, -0.6) },
    // Hip Thrust: supine, hips thrust up, dumbbell on hips
    thrust: { hip: [0, -22], sho: [0, -95], head: [0, -150],
      el: [-52, -72], hand: [-52, -40], el2: [52, -72], hand2: [52, -40],
      knee: [-62, 118], ankle: [-72, 192], knee2: [62, 118], ankle2: [72, 192],
      bench: [-130, 150, 260, 32], db: [0, -22], hl: () => highlight(0, -22, 60, -2.6, -0.4) },
    // Dead Bug: supine, opposite arm + leg extended
    deadbug: { hip: [0, 22], sho: [0, -42], head: [0, -104],
      el: [62, -92], hand: [128, -132], el2: [-52, -72], hand2: [-108, -58],
      knee: [72, 92], ankle: [128, 58], knee2: [-62, 112], ankle2: [-118, 152],
      db: null, hl: () => highlight(0, 22, 58, -2.4, -0.6) },
  };
  const p = P[pose] || P.row;
  // bench / pad
  if (p.bench) {
    ctx.fillStyle = grid;
    ctx.beginPath(); ctx.roundRect(p.bench[0], p.bench[1], p.bench[2], p.bench[3], 8); ctx.fill();
    ctx.fillRect(p.bench[0] + 24, p.bench[1] + p.bench[3], 12, 195 - (p.bench[1] + p.bench[3]));
    ctx.fillRect(p.bench[0] + p.bench[2] - 36, p.bench[1] + p.bench[3], 12, 195 - (p.bench[1] + p.bench[3]));
  }
  // legs
  if (p.knee) { limb(p.hip[0], p.hip[1], p.knee[0], p.knee[1], 30, 22); limb(p.knee[0], p.knee[1], p.ankle[0], p.ankle[1], 22, 14); }
  if (p.knee2) { limb(p.hip[0] - 10, p.hip[1] + 6, p.knee2[0], p.knee2[1], 26, 20); limb(p.knee2[0], p.knee2[1], p.ankle2[0], p.ankle2[1], 20, 13); }
  // torso + head
  torso(p.hip, p.sho, 40, 46);
  head(p.head[0], p.head[1]);
  // arms
  limb(p.sho[0] + 14, p.sho[1] + 8, p.el[0], p.el[1], 22, 17); limb(p.el[0], p.el[1], p.hand[0], p.hand[1], 17, 13);
  limb(p.sho[0] - 8, p.sho[1] + 10, p.el2[0], p.el2[1], 20, 15); limb(p.el2[0], p.el2[1], p.hand2[0], p.hand2[1], 15, 11);
  // dumbbell where used
  if (p.db) dumbbell(ctx, p.db[0], p.db[1], .42, { color: red });
  // red muscle highlight
  if (p.hl) p.hl();
  ctx.restore();
}

export function angleGauge(ctx, cx, cy, r, angleDeg, o = {}) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.strokeStyle = o.track || P.inkSoft; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(0, 0, r, Math.PI * .75, Math.PI * 2.25); ctx.stroke();
  const a = Math.PI * .75 + clamp(angleDeg / (o.max || 40)) * Math.PI * 1.5;
  ctx.strokeStyle = o.color || P.accent; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, r, Math.PI * .75, a); ctx.stroke();
  for (let i = 0; i <= 8; i++) {
    const t = Math.PI * .75 + (i / 8) * Math.PI * 1.5;
    ctx.strokeStyle = P.ink; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(Math.cos(t) * (r - 20), Math.sin(t) * (r - 20));
    ctx.lineTo(Math.cos(t) * (r + 16), Math.sin(t) * (r + 16)); ctx.stroke();
  }
  ctx.restore();
}

export function sceneEnter(t, dur = .55) { return ease(inv(t, dur), 'card'); }
