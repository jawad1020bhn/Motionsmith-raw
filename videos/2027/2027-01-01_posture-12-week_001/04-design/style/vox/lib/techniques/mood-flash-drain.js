// mood-flash-drain: the turn. Colour drain (only the red words keep colour), white bloom flash, one-frame invert.
//   drain(ctx, t, { t0, W, H, dur = 0.833, to = 'grey' | 'sepia' }, drawScene, drawProtected) -> p
//     scene is rendered offscreen and composited desaturated; drawProtected (the red words/objects) is drawn after, in colour.
//   bloomFlash(ctx, t, { t0, W, H, fps = 30, color = '#fff' }) -> alpha: 1-frame spikes at t0 and t0+167 ms, then a ~300 ms wash
//   flashBrightness(t, t0) -> css brightness factor for the outgoing frame under the flash (1..1.8)
//   invertFrame(t, { t0, fps = 30 }) -> true on the single negative frame
// Numbers: drain 833 ms 'drain~' (measured samples: hangs, last 30% in the final ~170 ms, r05); spikes 167 ms apart, wash
// 250-350 ms (r01, r02); invert 1 frame (r05).
// Source: techniques/mood-flash-drain.md
import { seg, clamp } from '../core.js';
import { ez } from './tokens.js';

let off;
export function drain(ctx, t, { t0, W, H, dur = 0.833, to = 'grey' }, drawScene, drawProtected) {
  const p = clamp(seg(t, t0, dur, ez('drain~')));
  if (p <= 0) { drawScene(ctx); drawProtected?.(ctx); return 0; }
  const cw = ctx.canvas?.width || W, ch = ctx.canvas?.height || H;
  if (!off || off.width !== cw || off.height !== ch) off = new OffscreenCanvas(cw, ch);
  const g = off.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cw, ch);
  g.setTransform(ctx.getTransform ? ctx.getTransform() : new DOMMatrix()); drawScene(g);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.filter = to === 'sepia' ? `grayscale(${p}) sepia(${0.6 * p})` : `grayscale(${p}) contrast(${1 + 0.1 * p})`;
  ctx.drawImage(off, 0, 0); ctx.restore();
  drawProtected?.(ctx);
  return p;
}

export function bloomFlash(ctx, t, { t0, W, H, fps = 30, color = '#fff' }) {
  const f = Math.round((t - t0) * fps), gap = Math.round(0.167 * fps), wash = 0.3;
  let a = 0;
  if (f === 0 || f === gap) a = 1;
  else if (f > gap) a = 0.6 * (1 - clamp((t - t0 - gap / fps) / wash));
  else if (f > 0) a = 0.15;
  if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = color; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  return a;
}
export const flashBrightness = (t, t0) => 1 + 0.8 * clamp(1 - Math.abs(t - t0) / 0.2);
export const invertFrame = (t, { t0, fps = 30 }) => Math.round((t - t0) * fps) === 0;
