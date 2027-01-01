// A/B posture-hook test: one 10 s hook scene per look. Same content, different style.
export const W = 1080, H = 1920, FPS = 30;
export const scenes = [
  { id: 'hook', start: 0.0, end: 10.0 },
];
export const DURATION = scenes.at(-1).end;
