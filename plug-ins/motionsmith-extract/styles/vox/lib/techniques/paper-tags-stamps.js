// paper-tags-stamps: labels as physical objects (torn name tag, slapped correction tag, tape strip, ink stamp).
//   tornTag(ctx, t, { x, y, t0, text, font, color = red, bg = '#111', padX = 0.6, rot = -3, seed = 1 })   pops in ~200 ms
//   tagSlap(ctx, t, { x, y, t0, text, font, color = '#fff', bg = red_paper, rot = -3, seed = 2 })   scale 1.25->1, rot 8->rot,
//     'tag_slap' over 562 ms (lands ~340 ms), 1-frame shadow jump on landing
//   tape(ctx, t, { x, y, w, h, t0, dur = 0.7, color = '#c13437', from = 'right', text, font, textColor, words })   slides on
//     'tape_slide' (off-screen for the first ~350 ms, then fast); words [{text, t}] scroll so each passes centre on its VO time
//   stamp(ctx, t, { x, y, t0, text, font, color, rot = -6, opacity = 0.85, seed = 4 })   pops in 100 ms 1.08->1, ink grunge
// Numbers: name tag ~200 ms (r03); tag slap 562 ms / lands ~340 ms (r06); tape 700 ms, 62% of width (r02); stamp ~100 ms at
// ~85% opacity (r04); tape red #c13437 (r02), tag red #700a11 (r06).
// Source: techniques/paper-tags-stamps.md
import { seg, clamp, lerp } from '../core.js';
import { ez, PAL } from './tokens.js';
import { tornRect, withShadow, grunge } from './print-finish.js';

const measure = (ctx, font, text) => { ctx.save(); ctx.font = font; const m = ctx.measureText(text); ctx.restore(); return m.width; };
const fontPx = font => parseFloat(font.match(/(\d+(?:\.\d+)?)px/)[1]);

export function tornTag(ctx, t, { x, y, t0, text, font, color = PAL['paper-desk'].accent_red, bg = '#111', padX = 0.6, rot = -3, seed = 1 }) {
  const p = seg(t, t0, 0.2, 'pop'); if (p <= 0) return 0;
  const fs = fontPx(font), tw = measure(ctx, font, text), w = tw + fs * padX * 2, h = fs * 1.7;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(p, p);
  withShadow(ctx, { blur: 8, dx: 4, dy: 6, a: 0.35 }, () => { ctx.fillStyle = bg; tornRect(ctx, -w / 2, -h / 2, w, h, { seed, step: 7, amp: 4, sides: 'tblr' }); ctx.fill(); });
  ctx.font = font; ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, fs * 0.05);
  ctx.restore(); return p;
}

export function tagSlap(ctx, t, { x, y, t0, text, font, color = '#fff', bg = PAL['paper-desk'].red_paper, rot = -3, seed = 2, w: W0, h: H0 }) {
  if (t < t0) return 0;
  const p = seg(t, t0, 0.562, ez('tag_slap')), fs = fontPx(font);
  const w = W0 ?? measure(ctx, font, text) + fs * 0.7, h = H0 ?? fs * 1.25;
  const landed = t - t0 >= 0.34, s = lerp(1.25, 1, p), r = lerp(8, rot, p);
  ctx.save(); ctx.translate(x, y); ctx.rotate(r * Math.PI / 180); ctx.scale(s, s);
  ctx.globalAlpha *= clamp(p * 4);
  withShadow(ctx, landed ? { blur: 6, dx: 3, dy: 4, a: 0.4 } : { blur: 22, dx: 14, dy: 20, a: 0.3 }, () => { ctx.fillStyle = bg; tornRect(ctx, -w / 2, -h / 2, w, h, { seed, step: 9, amp: 2.5, sides: 'lr' }); ctx.fill(); });
  ctx.font = font; ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, fs * 0.04);
  ctx.restore(); return p;
}

export function tape(ctx, t, { x, y, w, h, t0, dur = 0.7, color = '#c13437', from = 'right', text, font, textColor = '#fff', words, rot = 0 }) {
  const p = seg(t, t0, dur, ez('tape_slide')); if (p <= 0) return 0;
  const cw = w * p, x0 = from === 'right' ? x + w - cw : x;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.translate(-x, -y);
  ctx.globalAlpha *= 0.92;
  withShadow(ctx, { blur: 4, dx: 2, dy: 3, a: 0.25 }, () => { ctx.fillStyle = color; tornRect(ctx, x0, y - h / 2, cw, h, { seed: 7, step: 5, amp: 3, sides: 'lr' }); ctx.fill(); });
  ctx.globalAlpha /= 0.92;
  ctx.clip();
  if (font) {
    ctx.font = font; ctx.fillStyle = textColor; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    if (words) {   // ticker: each word passes the tape centre at its VO time
      const gap = measure(ctx, font, ' '); let off = 0; const pos = words.map(wd => { const o = off; off += measure(ctx, font, wd.text) + gap; return o; });
      const speed = words.length > 1 ? (pos.at(-1) - pos[0]) / Math.max(0.1, words.at(-1).t - words[0].t) : 0;
      const sx = x + w / 2 - pos[0] - speed * (t - words[0].t);
      words.forEach((wd, i) => ctx.fillText(wd.text, sx + pos[i], y));
    } else if (text) ctx.fillText(text, x + h * 0.4, y);
  }
  ctx.restore(); return p;
}

export function stamp(ctx, t, { x, y, t0, text, font, color = PAL['cinematic-archive'].stamp_red, rot = -6, opacity = 0.85, seed = 4, border = true }) {
  if (t < t0) return 0;
  const p = seg(t, t0, 0.1, 'out'), s = lerp(1.08, 1, p), fs = fontPx(font), tw = measure(ctx, font, text);
  // ink is drawn offscreen so the grunge wear only eats the stamp, not the page under it
  const pad = fs * 0.35, w = tw + pad * 2, h = fs * 1.25, c = new OffscreenCanvas(Math.ceil(w + 16), Math.ceil(h + 16)), g = c.getContext('2d');
  g.translate(8, 8); g.strokeStyle = g.fillStyle = color; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2 + fs * 0.04);
  if (border) { g.lineWidth = fs * 0.08; g.strokeRect(fs * 0.04, fs * 0.04, w - fs * 0.08, h - fs * 0.08); }
  grunge(g, -8, -8, w + 16, h + 16, { seed, amount: 0.35 });
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s);
  ctx.globalAlpha *= opacity * clamp(p * 1.5 + 0.4); ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(c, -w / 2 - 8, -h / 2 - 8); ctx.restore(); return p;
}
