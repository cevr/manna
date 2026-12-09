/**
 * The dials' popover in motion, pure, as v2's `src/player/DialPanel.tsx`
 * moves it: it springs open out of the key button (`OPEN`, 0.4 s and bounce
 * 0.3) from `FROM_SCALE` of its size and `FROM_LOW` points under its
 * rest, solid by `FADE_UNDER` of the way, and closes back into it
 * (`CLOSE`, 0.35 s and no bounce), fading over the whole way back. With
 * Reduce Motion it is a fade alone, `REDUCED_FADE` ms at an even pace. Its
 * rows fade in one after another from the bottom one up, `ROW_STAGGER` ms
 * apart, each a `ROW_FADE` ms fade on the strong ease-out; none with Reduce
 * Motion. The springs: stiffness `(2π/d)²`, damping `4π(1 − b)/d`.
 */

export const OPEN = { stiffness: 247, damping: 22, mass: 1 } as const;
export const CLOSE = { stiffness: 322, damping: 35.9, mass: 1 } as const;

/** Where the open starts: this much of its size, this far below its rest, in points. */
export const FROM_SCALE = 0.55;
export const FROM_LOW = 10;

/** The share of the open under which the panel fades as it opens. */
export const FADE_UNDER = 0.4;

/** Reduce Motion's fade, in milliseconds, at an even pace. */
export const REDUCED_FADE = 150;

/** How far apart the rows start, from the bottom one up, in milliseconds, and how long each row's fade takes. */
export const ROW_STAGGER = 40;
export const ROW_FADE = 200;

/** The strong ease-out. */
export const STRONG_OUT = [0.23, 1, 0.32, 1] as const;

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

/** The panel at progress `p` (0 shut, 1 open) of an open (`open`) or a close, with Reduce Motion on or off. */
export const panelPose = (p: number, open: boolean, reduced: boolean) => {
  if (reduced) return { opacity: clamp(p), translateY: 0, scale: 1 };
  return {
    opacity: clamp(p / ((open && FADE_UNDER) || 1)),
    translateY: FROM_LOW * (1 - p),
    scale: FROM_SCALE + (1 - FROM_SCALE) * p,
  };
};

/** Row `fromBottom`'s fade as keyframes: still unseen for its stagger, then seen over `ROW_FADE` ms on the strong ease-out. */
export const rowFrames = (fromBottom: number) => {
  const wait = fromBottom * ROW_STAGGER;
  const rest = [
    { at: wait, value: 0, easing: STRONG_OUT },
    { at: wait + ROW_FADE, value: 1 },
  ];
  if (wait === 0) return rest;
  return [{ at: 0, value: 0 }, ...rest];
};
