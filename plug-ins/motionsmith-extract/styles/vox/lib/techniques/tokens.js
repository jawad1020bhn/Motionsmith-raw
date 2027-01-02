// Style tokens for the vox techniques, mirrored from style.json (check.mjs asserts they match):
// easing beziers (EZ) + measured samples (EZS), palettes per sub-look (PAL), type scale, timing (ms), font loader.
import { ease, curve } from '../core.js';

export const EZ = {
  pullback: [0.15, 0.49, 0.1, 0.93], pullback_slow: [0.33, 0.78, 0.29, 0.87], spin_pullback: [0.2, 0.28, 0.0, 0.95],
  poster_pullback: [0.33, 0.42, 0.0, 1.02], overshoot_pan: [0.33, 1.85, 0.39, 1.22], frame_slam: [0.14, 0.85, 0.42, 0.92],
  card_fly: [0.39, 0.47, 0.45, 0.86], tape_slide: [0.89, -0.02, 0.11, 0.01], tilt_away: [0.69, 0.36, 0.46, 0.49],
  zoom_through: [0.05, -0.13, 0.72, 0.89], truck: [0.32, 0.33, 0.3, 0.88], dot_iris: [0.19, 1.15, 0.09, 1.01],
  hole_iris: [0.28, 0.92, 0.07, 1.05], object_iris: [0.0, 0.45, 1.0, 1.01], curtain: [0.4, 0.33, 0.48, 0.91],
  rack: [0.25, 0.35, 0.0, 0.32], label_settle: [0.72, 0.18, 0.29, 0.32], word_drop: [0.24, -0.02, 0.26, 1.38],
  headline_slide: [0.08, 0.0, 0.0, 0.64], drain: [0.52, 0.43, 0.67, -0.13], desk_push: [0.28, 0.71, 0.51, 0.43],
  tunnel: [0.61, -0.51, 0.18, 0.61], tag_slap: [0.34, 0.94, 0.23, 1.04], write_on: [0.32, 1.16, 0.83, 0.86],
  caption_pairs: [0.0, 0.69, 1.0, 1.05],
};
// Measured progress samples (t = 0, .1 ... 1). Used where the bezier fit misses a shape (drain hang, tunnel dip).
export const EZS = {
  pullback: [0, 0.37, 0.62, 0.76, 0.84, 0.89, 0.93, 0.95, 0.97, 0.99, 1], pullback_slow: [0, 0.24, 0.45, 0.67, 0.8, 0.85, 0.89, 0.94, 0.96, 0.98, 1],
  spin_pullback: [0, 0.26, 0.58, 0.74, 0.83, 0.89, 0.93, 0.96, 0.98, 0.99, 1], poster_pullback: [0, 0.11, 0.57, 0.8, 0.87, 0.91, 0.94, 0.96, 0.98, 0.99, 1],
  overshoot_pan: [0, 0.55, 0.95, 1.18, 1.28, 1.29, 1.21, 1.13, 1.11, 1.05, 1], frame_slam: [0, 0.42, 0.63, 0.76, 0.84, 0.89, 0.92, 0.95, 0.97, 0.99, 1],
  card_fly: [0, 0.14, 0.27, 0.41, 0.58, 0.7, 0.79, 0.87, 0.93, 0.97, 1], tape_slide: [0, 0, 0, 0, 0, 0.15, 0.44, 0.61, 0.75, 0.88, 1],
  tilt_away: [0, 0.04, 0.11, 0.18, 0.26, 0.36, 0.51, 0.65, 0.81, 0.87, 1], zoom_through: [0, 0.03, 0.16, 0.28, 0.39, 0.51, 0.63, 0.75, 0.85, 0.94, 1],
  truck: [0, 0.11, 0.29, 0.47, 0.64, 0.76, 0.85, 0.9, 0.95, 0.98, 1], dot_iris: [0, 0.6, 0.91, 0.99, 1, 1, 1.01, 1.01, 1.01, 1.01, 1],
  hole_iris: [0, 0.38, 0.74, 0.91, 0.97, 1, 1.01, 1.01, 1, 1, 1], object_iris: [0, 0.3, 0.42, 0.5, 0.56, 0.65, 0.76, 0.83, 0.89, 0.94, 1],
  curtain: [0, 0.11, 0.19, 0.36, 0.51, 0.64, 0.78, 0.87, 0.93, 0.97, 1], rack: [0, 0.17, 0.36, 0.48, 0.56, 0.63, 0.7, 0.79, 0.88, 0.98, 1],
  label_settle: [0, 0.03, 0.06, 0.1, 0.16, 0.31, 0.5, 0.66, 0.79, 0.9, 1], word_drop: [0, 0.08, 0.34, 0.61, 0.78, 0.95, 1.05, 1.06, 1.04, 1.01, 1],
  headline_slide: [0, 0.27, 0.45, 0.54, 0.68, 0.75, 0.81, 0.85, 0.91, 0.98, 1], drain: [0, 0.06, 0.16, 0.16, 0.18, 0.21, 0.26, 0.34, 0.42, 0.72, 1],
  desk_push: [0, 0.22, 0.36, 0.46, 0.54, 0.6, 0.66, 0.71, 0.79, 0.91, 1], tunnel: [0, -0.08, -0.12, -0.11, 0.09, 0.41, 0.66, 0.79, 0.85, 0.92, 1],
  tag_slap: [0, 0.29, 0.57, 0.8, 0.91, 0.97, 1, 1, 1, 1, 1], write_on: [0, 0.29, 0.53, 0.68, 0.77, 0.84, 0.91, 0.94, 0.94, 0.96, 1],
  caption_pairs: [0, 0.38, 0.52, 0.59, 0.68, 0.77, 0.85, 0.91, 0.95, 0.98, 1],
};
const CORE = ['linear', 'out', 'in', 'inOut', 'pop', 'snap'];
// Token name -> value for seg()/keys(); 'name~' = the measured samples curve. Unknown names throw (core falls back silently).
export const ez = name => {
  if (Array.isArray(name) || typeof name === 'function') return name;
  if (name.endsWith('~') && EZS[name.slice(0, -1)]) return curve(EZS[name.slice(0, -1)]);
  if (EZ[name]) return EZ[name]; if (CORE.includes(name)) return name;
  throw new Error('unknown easing token ' + name);
};
export const ezf = name => ease(ez(name));

export const PAL = {
  'paper-desk': { paper: '#e0e1df', grid_paper: '#b3b0aa', ink: '#161717', ink_soft: '#848a8b', accent_red: '#b32529', red_paper: '#700a11',
    highlighter: '#e0a704', gold: '#af7c00', blue: '#133b6b', chalk_board: '#1b1c19', data_green: '#004b00' },
  'cinematic-archive': { wood_dark: '#382720', near_black: '#110c0b', sepia: '#88583f', brown: '#5a4439', cream: '#e9e5df', stone: '#b9aea4',
    archive_grey: '#716f6e', accent_red: '#e43f16', stamp_red: '#c15749', lamp: '#d5854a' },
  'editorial-poster': { cream: '#f9eed7', black: '#040201', brown: '#33221b', stone: '#d3c8b8', grey: '#a99d90', grey_dark: '#716a5f',
    accent_red: '#8a2e1b', rust: '#cb6944' },
};
// Fractions of frame height (style.json type_scale); size(H, 'narration') -> px.
export const TYPE = { vertical: { label: 0.022, narration: 0.032, statement: 0.05, display: 0.09 }, landscape: { label: 0.03, narration: 0.045, statement: 0.07, display: 0.13 } };
export const size = (H, role, W = H * 9 / 16) => Math.round(H * TYPE[W > H ? 'landscape' : 'vertical'][role]);
export const MS = {
  move_median: 700, whip: 267, rack: 567, drain: 833, flash_spike_gap: 167, flash_wash: [250, 350], card_fly: 733, frame_slam: 967,
  swing_hang_in_place: 330, tag_slap: 562, tag_land: 340, tape: 700, stamp_pop: 100, name_tag_pop: 200, highlight_step: 250,
  highlight_box: 550, bar_label: 750, word_vo: [150, 450], word_pair: 250, word_stack: 450, letter_typewriter: 50, letter_label: 70,
  letter_fade: 40, script_write: 1062, digit_roll_per_digit: 150, chart_line_draw: 2000, truck: 2233, spin_carry_deg_per_s: 40,
};

const rgb = c => Array.isArray(c) ? c : [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
export const mixColor = (a, b, p) => { const A = rgb(a), B = rgb(b); return `rgb(${A.map((x, i) => Math.round(x + (B[i] - x) * p)).join(',')})`; };
export const alpha = (c, a) => `rgba(${rgb(c).join(',')},${a})`;

export const FONT = { heavy: 'Archivo Black', condensed: 'Anton', serif: 'Playfair Display', body: 'Inter', type: 'Courier Prime', script: 'Kaushan Script', stamp: 'Rubik Dirt' };
const F = [['Archivo Black', 'ArchivoBlack-Regular.ttf', {}], ['Anton', 'Anton-Regular.ttf', {}],
  ['Playfair Display', 'PlayfairDisplay-Variable.ttf', { weight: '400 900' }], ['Playfair Display', 'PlayfairDisplay-Italic-Variable.ttf', { weight: '400 900', style: 'italic' }],
  ['Inter', 'Inter-Variable.ttf', { weight: '100 900' }], ['Courier Prime', 'CourierPrime-Regular.ttf', {}], ['Courier Prime', 'CourierPrime-Bold.ttf', { weight: '700' }],
  ['Kaushan Script', 'KaushanScript-Regular.ttf', {}], ['Rubik Dirt', 'RubikDirt-Regular.ttf', {}]];
export async function loadFonts() {
  for (const [fam, file, d] of F) document.fonts.add(await new FontFace(fam, `url(${new URL('../../fonts/' + file, import.meta.url)})`, d).load());
}
