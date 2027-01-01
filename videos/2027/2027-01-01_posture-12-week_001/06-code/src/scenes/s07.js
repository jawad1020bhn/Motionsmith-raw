// Placeholder until style approval; full scene implemented in Phase 2 step 5.
import { bg, latin } from '../lib/art.js';
export function draw(ctx, t, { W, H }) {
  bg(ctx, W, H, t);
  latin(ctx, 's07', W / 2, H / 2, 90, { font: 'CourierPrime' });
}
