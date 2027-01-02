// mixed-frame-rate: evaluate motion on a stepped clock. One scheme per video:
//   (a) 30 fps container, designed/camera shots on 2s (15 fps), live inserts on 1s; (b) whole reel at 16 fps.
//   stepTime(t, fps = 15)                 -> t quantised to the animation rate (floor), use for MOTION only
//   shotTime(t, shot)                      -> shot.onTwos ? stepTime(t, 15) : shot.fps16 ? stepTime(t, 16) : t
//   SCHEME = { twos: 15, ones: 30, reel16: 16 }
// Text appear times use the real t (words within 2 frames of the VO); render with --blur 4 so steps keep motion blur.
// Numbers: r02 ~55% of moving shots on 2s (diffs alternate ~20 / ~0.3), r06 16 fps = 62.5 ms per frame, r05 boil on 2s/3s.
// Source: techniques/mixed-frame-rate.md
export const SCHEME = { twos: 15, ones: 30, reel16: 16 };
// + 1e-6 so frame times like 0.0666… from float maths don't fall one step short
export const stepTime = (t, fps = SCHEME.twos) => Math.floor(t * fps + 1e-6) / fps;
export const shotTime = (t, shot = {}) => shot.onTwos ? stepTime(t, SCHEME.twos) : shot.fps16 ? stepTime(t, SCHEME.reel16) : t;
