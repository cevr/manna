/** A quadratic ease in and out, Reanimated's own for a timing that names none, as v2's do; four control points, as One 3's timing takes an easing. */
export const IN_OUT = [0.455, 0.03, 0.515, 0.955] as const;

/** The needle's turn to a heard pitch. */
export const HEARD = { duration: 90, easing: IN_OUT } as const;

/** The needle's way back to centre as the tuner stops listening. */
export const REST = { duration: 120, easing: IN_OUT } as const;

/** How far a picked string's circle grows. */
export const POP = 1.12;
/** The picked circle's growth. */
export const GROW = { duration: 90, easing: IN_OUT } as const;
/** The picked circle's spring back to rest: v2 names no mass, which Reanimated makes 4. */
export const SPRING_BACK = { damping: 12, stiffness: 220, mass: 4 } as const;
