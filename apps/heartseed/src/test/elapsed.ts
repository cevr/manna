/* oxlint-disable effect/noGlobals -- this named boundary measures elapsed host time, never a test's logical instant. */

/** The longest limit, in milliseconds, of a pause: a wait meant to run out, to see that nothing follows. A longer limit is a wait for something that must come. */
export const PAUSE = 50;

/** The limits past `PAUSE` that ran out since they were last taken. */
const missed: number[] = [];

/** The limits past `PAUSE` that ran out since the last take, and none of them again. */
export const takeMissed = () => missed.splice(0);

/** Whether `ms` have elapsed since this deadline was made, on the host's monotonic clock; one past `PAUSE` counts as missed once it has. */
export const deadline = (ms: number) => {
  const start = performance.now();
  const state = { told: false };
  return () => {
    const late = performance.now() - start >= ms;
    if (late && ms > PAUSE && !state.told) {
      state.told = true;
      missed.push(ms);
    }
    return late;
  };
};
