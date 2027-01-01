// v003 scene timing — exact from 03-script/script.md (single source of truth).
export const W = 1080, H = 1920, FPS = 30;
export const scenes = [
  { id: 's01', start: 0.0,  end: 4.2  },
  { id: 's02', start: 4.2,  end: 8.4  },
  { id: 's03', start: 8.4,  end: 11.4 },
  { id: 's04', start: 11.4, end: 14.6 },
  { id: 's05', start: 14.6, end: 17.8 },
  { id: 's06', start: 17.8, end: 21.8 },
  { id: 's07', start: 21.8, end: 24.8 },
  { id: 's08', start: 24.8, end: 30.8 },
  { id: 's09', start: 30.8, end: 34.0 },
  { id: 's10', start: 34.0, end: 38.0 },
  { id: 's11', start: 38.0, end: 40.8 },
  { id: 's12', start: 40.8, end: 45.4 },
];
export const DURATION = scenes.at(-1).end;
