// mixed-type-stack: a line set in 3-4 voices with ONE loud red key word (~3x the connector size).
//   typeStack(ctx, t, parts: [{ text, font, color, t, glow? , line? }], { x, y, maxWidth, gap = 0.28, lineGap = 0.12, align })
//     parts flow left to right; part.line = true starts a new line. Each part fades/blurs up 250 ms on 'card_fly'
//     (alpha 0->1, blur 10->0 px, y 0.2em->0) at its time t. Returns the laid-out boxes [{x, y, w, size}].
//   wordFlip(ctx, t, { x, y, t0, dur = 0.2, from, to, font, color }) split-flap X-roll from word A to word B (r01)
//   stackFonts(H) -> suggested fonts for the voices at frame height H (narration / connector / key / payoff)
// Numbers: ~250 ms per word (r02, r04); key ~3x connector (r02, r04); block ~45% width (r04), hook ~70% (r01); flip ~200 ms (r01).
// Source: techniques/mixed-type-stack.md
import { seg, clamp } from '../core.js';
import { ez, FONT, size as tsize } from './tokens.js';

const px = font => parseFloat(font.match(/(\d+(?:\.\d+)?)px/)[1]);

export function stackFonts(H) {
  const n = tsize(H, 'narration'), d = tsize(H, 'display');
  return { narration: `italic 500 ${n}px "${FONT.serif}"`, connector: `500 ${Math.round(n * 0.8)}px "${FONT.body}"`,
    key: `${d}px "${FONT.heavy}"`, keySerif: `italic 900 ${d}px "${FONT.serif}"`, payoff: `italic 700 ${Math.round(n * 1.5)}px "${FONT.serif}"` };
}

function layout(ctx, parts, { x, y, maxWidth = Infinity, gap = 0.28, lineGap = 0.12, align = 'center' }) {
  const lines = [[]];
  for (const p of parts) {
    ctx.font = p.font; const w = ctx.measureText(p.text).width, s = px(p.font);
    const ln = lines.at(-1), lw = ln.reduce((a, q) => a + q.w + q.s * gap, 0);
    if (ln.length && (p.line || lw + w > maxWidth)) lines.push([]);
    lines.at(-1).push({ ...p, w, s });
  }
  let cy = y; const out = [];
  for (const ln of lines) {
    const asc = Math.max(...ln.map(q => q.s)) * 0.8, tot = ln.reduce((a, q, k) => a + q.w + (k ? q.s * gap : 0), 0);
    cy += asc; let cx = align === 'center' ? x - tot / 2 : align === 'right' ? x - tot : x;
    for (const q of ln) { out.push({ ...q, x: cx, y: cy }); cx += q.w + q.s * gap; }
    cy += Math.max(...ln.map(q => q.s)) * (0.25 + lineGap);
  }
  return out;
}

export function typeStack(ctx, t, parts, o) {
  ctx.save(); ctx.letterSpacing = '0px'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const L = layout(ctx, parts, o);
  for (const q of L) {
    const p = seg(t, q.t, 0.25, ez('card_fly')); if (p <= 0.002) continue;
    ctx.save(); ctx.globalAlpha *= clamp(p); ctx.font = q.font; ctx.fillStyle = q.color;
    if (p < 1) ctx.filter = `blur(${((1 - p) * 10).toFixed(2)}px)`;
    if (q.glow) { ctx.shadowColor = q.glow; ctx.shadowBlur = 30; }
    ctx.fillText(q.text, q.x, q.y + (1 - p) * q.s * 0.2); ctx.restore();
  }
  ctx.restore(); return L;
}

export function wordFlip(ctx, t, { x, y, t0, dur = 0.2, from, to, font, color }) {
  const p = clamp((t - t0) / dur), word = p < 0.5 ? from : to, sy = Math.abs(Math.cos(Math.PI * p));
  ctx.save(); ctx.font = font; ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.translate(x, y); ctx.scale(1, Math.max(0.02, sy)); if (p > 0 && p < 1) ctx.filter = 'blur(1.5px)';
  ctx.fillText(word, 0, 0); ctx.restore(); return word;
}
