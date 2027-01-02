// vo-word-reveal: the narrator's words appear as they are spoken (word timings from the VO).
//   voWords(ctx, t, words: [{ text, t }], { x, y, font, color, mode = 'karaoke' | 'build' | 'swap' | 'stair' | 'pairs',
//           grey, maxWidth, lineHeight = 1.25, align = 'center', accent: { index, color, font } })
//     karaoke: all words light grey, each turns ink at its time; build: words appear and stay (fade/blur-up 150 ms,
//     t_i - 0.05 s); swap: one word at a time, hard swap (rotated a little); stair: each word lower-right of the last;
//     pairs: words land in pairs, 250 ms per pair (r06).
//   layoutWords(ctx, words, opts) -> [{ text, t, x, y, w, size }] laid out ONCE per call (no per-frame reflow).
// Numbers: 150-330 ms per word (r01), 250-400 ms hard swaps (r02), 350-450 ms in the light (r03), ~450 ms stack (r06),
// ~250 ms per pair (r06); appear t_i - 0.05 s with 120-180 ms fade, blur 8->0 px, y +6% cap height.
// Source: techniques/vo-word-reveal.md
import { seg, hash } from '../core.js';
import { PAL } from './tokens.js';

export function layoutWords(ctx, words, { x, y, font, maxWidth = Infinity, lineHeight = 1.25, align = 'center', accent }) {
  ctx.save(); ctx.font = font; ctx.letterSpacing = '0px';
  const size = parseFloat(font.match(/(\d+(?:\.\d+)?)px/)[1]), sp = ctx.measureText(' ').width;
  const fw = i => { if (accent && accent.index === i && accent.font) { ctx.font = accent.font; const w = ctx.measureText(words[i].text).width; ctx.font = font; return w; } return ctx.measureText(words[i].text).width; };
  const lines = [[]]; let lw = 0;
  words.forEach((wd, i) => { const w = fw(i); if (lines.at(-1).length && lw + sp + w > maxWidth) { lines.push([]); lw = 0; } lines.at(-1).push({ ...wd, i, w }); lw += (lw ? sp : 0) + w; });
  const out = [];
  lines.forEach((ln, li) => {
    const tot = ln.reduce((s, q, k) => s + q.w + (k ? sp : 0), 0); let cx = align === 'center' ? x - tot / 2 : align === 'right' ? x - tot : x;
    ln.forEach(q => { out.push({ ...q, x: cx, y: y + li * size * lineHeight, size }); cx += q.w + sp; });
  });
  ctx.restore(); return out;
}

export function voWords(ctx, t, words, o) {
  const { font, color = PAL['paper-desk'].ink, mode = 'karaoke', grey = 'rgba(22,23,23,0.22)', accent } = o;
  const L = layoutWords(ctx, words, o);
  ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const fontOf = q => accent && accent.index === q.i && accent.font ? accent.font : font;
  const colOf = q => accent && accent.index === q.i ? accent.color : color;
  if (mode === 'swap') {
    const cur = [...L].reverse().find(q => t >= q.t - 0.05);
    if (cur) { ctx.font = fontOf(cur); ctx.fillStyle = colOf(cur); ctx.translate(o.x, o.y); ctx.rotate((hash(cur.i + 3) - 0.5) * 0.08); ctx.textAlign = 'center'; ctx.fillText(cur.text, 0, 0); }
    ctx.restore(); return cur?.i ?? -1;
  }
  L.forEach((q, k) => {
    let a = 1, blur = 0, dy = 0, dx = 0, col = colOf(q);
    if (mode === 'karaoke') col = t >= q.t ? col : grey;
    else {
      const t0 = mode === 'pairs' ? words[k - (k % 2)].t : q.t;
      const p = mode === 'pairs' ? seg(t, t0 - 0.05, 0.25, 'out') : seg(t, t0 - 0.05, 0.15, 'out');
      a = p; blur = (1 - p) * 8; dy = (1 - p) * q.size * 0.06 * 0.7;
      if (mode === 'stair') { dx = k * q.size * 0.35; dy += k * q.size * 0.45; }
    }
    if (a <= 0.002) return;
    ctx.save(); ctx.globalAlpha *= a; if (blur > 0.3) ctx.filter = `blur(${blur.toFixed(2)}px)`;
    ctx.font = fontOf(q); ctx.fillStyle = col; ctx.fillText(q.text, q.x + dx, q.y + dy); ctx.restore();
  });
  ctx.restore(); return L;
}
