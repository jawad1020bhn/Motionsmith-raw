// whip-spin-wipe: fast moves that jump between worlds (contrast cuts, never inside a chapter, max 2 per video).
//   whip(ctx, t, { t0, W, H, dur = 0.267, dir = [1, 0], copies = 10 }, drawOut, drawIn) -> phase 0..1
//     outgoing slides out (ease in) and incoming slides in from the other side (ease out), smeared along the move.
//   spinCarry(t, { t0, degPerS = 40, swap = 0.1 }) -> deg: 180 deg whip over ~3-4 frames, then the new scene keeps turning
//     at the same angular speed (no stop at the cut).
//   tiltAway(t, { t0, dur = 0.733 }) -> { z, roll, dy } accelerating exit: zoom 1->0.59, roll 0->-21 deg, drop 36% of H.
// Numbers: whip-blur 267 ms ~8 frames (r02); spin carry ~40 deg/s (r06, ~50 deg over 1.25 s); tilt-away 733 ms 'tilt_away' (r02).
// Source: techniques/whip-spin-wipe.md
import { seg, clamp, lerp } from '../core.js';
import { ez } from './tokens.js';

export function whip(ctx, t, { t0, W, H, dur = 0.267, dir = [1, 0], copies = 10 }, drawOut, drawIn) {
  const u = clamp((t - t0) / dur);
  if (t < t0) { drawOut(ctx); return 0; }
  if (u >= 1) { drawIn(ctx); return 1; }
  const D = [dir[0] * W * 1.2, dir[1] * H * 1.2], speed = Math.sin(Math.PI * u);   // smear peaks mid-whip
  const layer = (draw, off) => {
    for (let k = 0; k < copies; k++) {
      const s = (k / (copies - 1) - 0.5) * 0.35 * speed;
      ctx.save(); ctx.globalAlpha = 1 / copies * 2.2; ctx.translate(off[0] + D[0] * s, off[1] + D[1] * s); draw(ctx); ctx.restore();
    }
  };
  const pOut = ez('in'), pIn = ez('out');
  ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore();
  if (u < 0.5) layer(drawOut, [-D[0] * seg(u, 0, 0.5, pOut), -D[1] * seg(u, 0, 0.5, pOut)]);
  else layer(drawIn, [D[0] * (1 - seg(u, 0.5, 0.5, pIn)), D[1] * (1 - seg(u, 0.5, 0.5, pIn))]);
  return u;
}

export function spinCarry(t, { t0, degPerS = 40, swap = 0.1 }) {
  if (t < t0) return 0;
  if (t < t0 + swap) return 180 * seg(t, t0, swap, 'inOut');
  return 180 + degPerS * (t - t0 - swap);
}

export function tiltAway(t, { t0, dur = 0.733 }) {
  const p = seg(t, t0, dur, ez('tilt_away'));
  return { z: lerp(1, 0.59, p), roll: lerp(0, -21, p), dy: 0.36 * p };
}
