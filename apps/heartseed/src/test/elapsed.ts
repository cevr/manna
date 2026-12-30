/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNewPromise, effect/noTryCatch, effect/noNewError, effect/noThrowStatement, eslint/no-await-in-loop -- this named boundary measures elapsed host time, never a test's logical instant, and looks again turn by turn until that time is out. */

import { constVoid } from 'effect/Function';

/** The longest limit, in milliseconds, of a pause: a wait meant to run out, to see that nothing follows. A longer limit is a wait for something that must come. */
export const PAUSE = 50;

/** One wait: its limit, where it was made, and what became of it. Only an open one can turn `missed` or `left`, so no wait is told of twice. */
interface Wait {
  readonly ms: number;
  readonly made: Error;
  state: 'open' | 'missed' | 'left';
}

const waitOf = (ms: number): Wait => ({ ms, made: new Error('made'), state: 'open' });

/** The package's folder, which every frame of a test or a rig lies in. */
const HOME = import.meta.dir.slice(0, -'src/test'.length);

/** The limit and the place of a wait: the outermost frame of the package that led to it, the case's own line where the stack still holds it. */
const told = ({ ms, made }: Wait) => {
  const frames = (made.stack ?? '')
    .split('\n')
    .filter((line) => line.includes(HOME) && !line.includes('node_modules'));
  const at =
    frames
      .at(-1)
      ?.split(HOME)[1]
      ?.replace(/:\d+\)?$/, '') ?? 'an unknown line';
  return `${ms} ms (${at})`;
};

const missed: Wait[] = [];
const running = new Set<Wait>();
const claimed = { by: '' };

/** The one reader of the waits gone wrong since it last read: `missed` ran out past `PAUSE`, `left` run on with nobody waiting for them, each told of once. The preload claims it before any test file loads; a second claim throws, so no case can take a missed wait out of the preload's sight. */
export const claimWaits = (by: string) => {
  if (claimed.by !== '') throw new Error(`the waits are read by ${claimed.by} alone, not ${by}`);
  claimed.by = by;
  return () => {
    const left = [...running].filter(({ state }) => state === 'open');
    for (const wait of left) wait.state = 'left';
    return { missed: missed.splice(0).map(told), left: left.map(told) };
  };
};

/** Whether `ms` have elapsed since this deadline was made, on the host's monotonic clock; one past `PAUSE` counts as missed once it has. */
export const deadline = (ms: number, wait = waitOf(ms)) => {
  const start = performance.now();
  return () => {
    const late = performance.now() - start >= ms;
    if (late && ms > PAUSE && wait.state === 'open') {
      wait.state = 'missed';
      missed.push(wait);
    }
    return late;
  };
};

/** Whether `holds` comes true within `ms`, looked at after `first` and again after each `turn`. One still running when its case ends is that case's fault and never answers, so nothing after it runs in the next case. */
export const waitUntil = async (
  holds: () => boolean,
  ms: number,
  turn: () => Promise<unknown>,
  first?: () => Promise<unknown>,
) => {
  const wait = waitOf(ms);
  const late = deadline(ms, wait);
  running.add(wait);
  try {
    await first?.();
    while (wait.state !== 'left') {
      if (holds()) return true;
      if (late()) return false;
      await turn();
    }
    return await new Promise<boolean>(constVoid);
  } finally {
    running.delete(wait);
  }
};
