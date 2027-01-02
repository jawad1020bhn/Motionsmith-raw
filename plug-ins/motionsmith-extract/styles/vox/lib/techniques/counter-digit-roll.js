// counter-digit-roll: dates and numbers as objects. Digits roll up from blur left to right; corrections arrive as a slapped tag.
//   digitRoll(ctx, t, text, { x, y, t0, font, color, gap = 0.15, dur = 0.35, align = 'center', from = 'below' })
//     each character in its own clip box (tabular widths), y offset (1 - p) * cap height, blur 12->0 on 'tag_slap'.
//     Returns { end, boxes } (end = time the last digit lands).
//   countTo(t, { t0, dur = 0.733, from = 0, to, ease = 'tag_slap' }) -> integer (for counters that tick through values)
//   rollTimes(t0, text, gap = 0.15, dur = 0.35) -> { tStart, tEnd } (pure; for cue sheets: digit_tick lead 140 ms)
// Numbers: ~150 ms per digit, ~733 ms total for 4 digits (r05); correction tag lands ~340 ms (r06, see paper-tags-stamps
// tagSlap); glitch-in ~200 ms (r02); rack-in ~300 ms (r03).
// Source: techniques/counter-digit-roll.md
import { seg, clamp, lerp } from '../core.js';
import { ez } from './tokens.js';

export const rollTimes = (t0, text, gap = 0.15, dur = 0.35) => ({ tStart: t0, tEnd: t0 + ([...text].length - 1) * gap + dur });
export const countTo = (t, { t0, dur = 0.733, from = 0, to, ease = 'tag_slap' }) => Math.round(lerp(from, to, seg(t, t0, dur, ez(ease))));

export function digitRoll(ctx, t, text, { x, y, t0, font, color, gap = 0.15, dur = 0.35, align = 'center', from = 'below' }) {
  const chars = [...text];
  ctx.save(); ctx.font = font; ctx.fontVariantNumeric = 'tabular-nums';
  const size = parseFloat(font.match(/(\d+(?:\.\d+)?)px/)[1]);
  const ws = chars.map(c => /\d/.test(c) ? ctx.measureText('0').width : ctx.measureText(c).width), tot = ws.reduce((a, b) => a + b, 0);
  let cx = align === 'center' ? x - tot / 2 : align === 'right' ? x - tot : x;
  const boxes = [];
  chars.forEach((c, i) => {
    const p = seg(t, t0 + i * gap, dur, ez('tag_slap')), w = ws[i];
    boxes.push({ x: cx, w });
    if (p > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(cx - size * 0.1, y - size * 1.0, w + size * 0.2, size * 1.25); ctx.clip();
      const dy = (1 - p) * size * (from === 'below' ? 1 : -1), b = (1 - clamp(p)) * 12;
      if (b > 0.3) ctx.filter = `blur(${b.toFixed(2)}px)`;
      ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(c, cx + w / 2, y + dy); ctx.restore();
    }
    cx += w;
  });
  ctx.restore();
  return { end: t0 + (chars.length - 1) * gap + dur, boxes };
}
