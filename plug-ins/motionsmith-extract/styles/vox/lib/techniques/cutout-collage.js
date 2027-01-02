// cutout-collage: the user's AI pictures (keyed PNG layers from lib/layerize.py, see ASSETS.md) drawn as paper cut-outs.
//   drawCutout(ctx, img, pose, { anchor = 'bottom' | 'center', border = 10, borderColor = '#f4f1ea', shadow = true,
//     tint, tintAmount = 1, boil = 0, t = 0, seed = 1 })
//     sticker border (img alpha dilated, 16 offsets), contact shadow, optional duotone tint (greyscale x colour),
//     optional boil: tiny seeded offset + rotation that changes every 2.5 frames (r05 scribble boil cadence).
//   layerSlide(t, { t0, i = 0, gap = 0.1, dur = 0.52, from: [x, y], to: [x, y], rot = 0 }) -> pose {x, y, s, rot, p}
//     layer i of a collage arrives from its own side, i * gap later (r04).
// Numbers: layer slide settle ~520 ms, offsets ~100 ms (r04); sticker border 8-14 px (r06); boil every 2-3 frames (r05).
// Ease: 'curtain' (r04 cloud-part-reveal, same collage moment; the slide itself has no fitted curve).
// Source: techniques/cutout-collage.md, ASSETS.md
import { seg, mix, hash } from '../core.js';
import { ez } from './tokens.js';
import { withShadow } from './print-finish.js';

const OC = (w, h) => new OffscreenCanvas(w, h);
const cache = new WeakMap();

function sticker(img, border, borderColor, tint, tintAmount) {
  const key = `${border}${borderColor}${tint}${tintAmount}`;
  let m = cache.get(img); if (!m) cache.set(img, m = new Map());
  if (m.has(key)) return m.get(key);
  const w = img.width + 2 * border, h = img.height + 2 * border, c = OC(w, h), g = c.getContext('2d');
  if (border > 0) {
    for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8; g.drawImage(img, border + Math.cos(a) * border, border + Math.sin(a) * border); }
    g.globalCompositeOperation = 'source-in'; g.fillStyle = borderColor; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'source-over';
  }
  if (tint) {
    const o = OC(img.width, img.height), q = o.getContext('2d');
    q.filter = `grayscale(${tintAmount})`; q.drawImage(img, 0, 0); q.filter = 'none';
    q.globalCompositeOperation = 'multiply'; q.globalAlpha = tintAmount; q.fillStyle = tint; q.fillRect(0, 0, img.width, img.height);
    q.globalCompositeOperation = 'destination-in'; q.globalAlpha = 1; q.drawImage(img, 0, 0);   // keep the cut-out's alpha
    g.drawImage(o, border, border);
  } else g.drawImage(img, border, border);
  m.set(key, c); return c;
}

export function drawCutout(ctx, img, P, { anchor = 'bottom', border = 10, borderColor = '#f4f1ea', shadow = true, tint, tintAmount = 1, boil = 0, t = 0, seed = 1 } = {}) {
  const c = sticker(img, border, borderColor, tint, tintAmount), q = Math.floor(t * 12);   // boil steps every 2.5 frames at 30 fps
  const jx = boil ? (hash(q + seed) - 0.5) * boil : 0, jy = boil ? (hash(q + seed + 7.3) - 0.5) * boil : 0, jr = boil ? (hash(q + seed + 3.1) - 0.5) * boil * 0.15 : 0;
  ctx.save(); ctx.translate(P.x + jx, P.y + jy); ctx.rotate(((P.rot || 0) + jr) * Math.PI / 180); ctx.scale(P.s ?? 1, P.s ?? 1);
  const draw = () => ctx.drawImage(c, -c.width / 2, anchor === 'bottom' ? -c.height + border : -c.height / 2);
  if (shadow) withShadow(ctx, { blur: 18, dx: 10, dy: 14, a: 0.38 }, draw); else draw();
  ctx.restore();
}

export function layerSlide(t, { t0, i = 0, gap = 0.1, dur = 0.52, from, to, rot = 0 }) {
  const p = seg(t, t0 + i * gap, dur, ez('curtain')), [x, y] = mix(from, to, p);
  return { x, y, s: 1, rot, p };
}
