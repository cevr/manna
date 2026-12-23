/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noThrowStatement, effect/noNewError -- the simulator's accessibility reader, a host boundary: it runs idb's two describe commands. */

import { numeral, simulator } from './ios-shapes';
import { tried } from './ios-spawn';

/** What VoiceOver's hit test finds at `x`, `y`, as idb prints it. */
export const describePoint = async (udid: string, x: number, y: number) =>
  tried([
    'idb',
    'ui',
    'describe-point',
    '--udid',
    simulator(udid),
    '--json',
    numeral(Math.round(x)),
    numeral(Math.round(y)),
  ]);
/** Every element of the app in front, as idb prints them. */
export const describeAll = async (udid: string) =>
  tried(['idb', 'ui', 'describe-all', '--udid', simulator(udid), '--json']);

type Element = {
  readonly type?: string;
  readonly AXLabel?: string | null;
  readonly AXValue?: string | null;
};

/** The app a describe names in front, and the first web address any of its elements holds. */
export const frontOf = (all: ReadonlyArray<Element>) => ({
  name: all.find((e) => e.type === 'Application')?.AXLabel ?? 'unnamed',
  url:
    all
      .flatMap((e) => [e.AXValue ?? '', e.AXLabel ?? ''])
      .map((v) => /\b[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}(\/\S*|$)/i.exec(v)?.[0])
      .find((v) => v !== undefined) ?? 'none read',
});

/** The app in front, read until idb answers: a record idb keeps of a helper that has ended makes it answer nothing until `idb list-targets` clears it, so the second read is after that. */
export const inFront = async (udid: string) => {
  for (let tries = 0; ; tries++) {
    const out = await describeAll(udid);
    if (out.exitCode === 0) return frontOf(JSON.parse(out.stdout));
    if (tries === 4)
      throw new Error(
        `idb read no screen, even after idb list-targets: ${out.stderr.slice(0, 200)}`,
      );
    if (tries === 0) await tried(['idb', 'list-targets']);
    await Bun.sleep(1000);
  }
};
