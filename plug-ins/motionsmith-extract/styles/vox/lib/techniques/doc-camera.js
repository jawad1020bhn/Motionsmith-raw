// doc-camera: documentary camera over flat layers. Never stops: every hold pushes or drifts.
//   camAt(t, keys)            keys [[time, [x, y, z, rollDeg], ease?], ...] (x, y = world point at frame centre) -> {x, y, z, roll}
//   withCam(ctx, cam, W, H, draw, parallax = 1)   draws `draw()` in world space; parallax f: bg 0.3-0.6, desk 1, fg 1.2-1.4
//   holdDrift(t, t0, { rate = 0.02, amp = 10, seed = 1 }) -> {dz, dx, dy}: 1-3%/s push + slow seeded drift for holds
//   deskPush(t, t0, { dur = 1.188, z0 = 1.04, z1 = 1.4 })         -> z on 'desk_push' (r06)
//   truckAlpha(camX, wordX, W)                                       word fades up as it enters the frame (r03 truck)
// Numbers: push 1.04->1.40 in 1188 ms (r06); corridor push ~3% over ~2 s (r04); truck 123% width + 1.0->0.78 in 2233 ms on 'truck'
// (r03); parallax settle ~520 ms, layers offset ~100 ms (r04).
// Source: techniques/doc-camera.md
import { keys, seg, clamp, lerp, noise1 } from '../core.js';
import { ez } from './tokens.js';

export function camAt(t, frames) {
  const k = frames.map(([tt, v, e]) => [tt, v, e ? ez(e) : undefined]);
  const [x, y, z, roll] = keys(t, k);
  return { x, y, z, roll };
}

export function withCam(ctx, cam, W, H, draw, parallax = 1) {
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.rotate((cam.roll || 0) * Math.PI / 180);
  const z = 1 + (cam.z - 1) * parallax; ctx.scale(z, z);
  ctx.translate(-cam.x * parallax - W / 2 * (1 - parallax), -cam.y * parallax - H / 2 * (1 - parallax));
  draw(); ctx.restore();
}

export function holdDrift(t, t0, { rate = 0.02, amp = 10, seed = 1 } = {}) {
  const u = Math.max(0, t - t0);
  return { dz: rate * u, dx: noise1(u * 0.35 + seed) * amp + u * amp * 0.4, dy: noise1(u * 0.3 + seed * 7.1) * amp * 0.6 };
}

export const deskPush = (t, t0, { dur = 1.188, z0 = 1.04, z1 = 1.4 } = {}) => lerp(z0, z1, seg(t, t0, dur, ez('desk_push')));
export const truckAlpha = (camX, wordX, W) => clamp((camX + W * 0.6 - wordX) / (W * 0.15));
