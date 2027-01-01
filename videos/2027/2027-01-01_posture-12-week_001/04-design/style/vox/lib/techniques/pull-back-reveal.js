// pull-back-reveal: open on a tight (often soft) detail, pull out fast to the whole picture, front-loaded.
//   pullBack(t, { t0, kind = 'blur' | 'slow' | 'spin' | 'poster' | 'overshoot', at: [x, y] (world point to land on),
//             from: [x, y] (detail), z0, z1, roll0, roll1, blur0 }) -> cam {x, y, z, roll, blur, p}
//   Use with doc-camera withCam(); apply ctx.filter = `blur(${cam.blur}px)` to the scene layer (rack soft -> sharp).
// Presets (measured): blur 1217 ms 0.99->0.42 'pullback' (r01); slow 1833 ms 0.98->0.34 roll -1.2 'pullback_slow' (r02, on 2s);
// spin 1000 ms 0.98->0.45 roll -0.6->-23.3 'spin_pullback' (r03); poster 617 ms 1.00->0.84 'poster_pullback' (r01 end);
// overshoot 1433 ms 1.00->0.47, passes ~29% 'overshoot_pan' (r02 cell). Focus racks over the first half.
// Returned z = camera scale with the landing frame at zEnd (default 1); the start is zEnd*z0/z1 (e.g. 2.36x tighter for blur).
// Source: techniques/pull-back-reveal.md
import { seg, lerp } from '../core.js';
import { ez } from './tokens.js';

export const PULLBACK = {
  blur: { dur: 1.217, z0: 0.99, z1: 0.42, roll0: 0, roll1: 0, blur0: 18, ease: 'pullback' },
  slow: { dur: 1.833, z0: 0.98, z1: 0.34, roll0: 0, roll1: -1.2, blur0: 0, ease: 'pullback_slow' },
  spin: { dur: 1.0, z0: 0.98, z1: 0.45, roll0: -0.6, roll1: -23.3, blur0: 0, ease: 'spin_pullback' },
  poster: { dur: 0.617, z0: 1.0, z1: 0.84, roll0: 0, roll1: 0, blur0: 0, ease: 'poster_pullback' },
  overshoot: { dur: 1.433, z0: 1.0, z1: 0.47, roll0: 0, roll1: 0, blur0: 0, ease: 'overshoot_pan' },
};

export function pullBack(t, o) {
  const P = { ...PULLBACK[o.kind || 'blur'], ...o };
  const p = seg(t, P.t0, P.dur, ez(P.ease));
  const from = P.from || P.at, at = P.at;
  // z is interpolated in log space so the perceived speed follows the ease, not the scale
  const z = Math.exp(lerp(Math.log(P.z0), Math.log(P.z1), p));
  return { x: lerp(from[0], at[0], p), y: lerp(from[1], at[1], p), z: z / P.z1 * (P.zEnd ?? 1), roll: lerp(P.roll0, P.roll1, p),
    blur: P.blur0 * (1 - seg(t, P.t0, P.dur * 0.5, ez('rack'))), p };
}
