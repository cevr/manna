/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary, effect/noTryCatch, effect/noThrowStatement, effect/noNewError -- the simulator's accessibility reader, a host boundary: it runs idb's two describe commands. */

import { $ } from 'bun';

/** What VoiceOver's hit test finds at `x`, `y`, as idb prints it. */
export const describePoint = (udid: string, x: number, y: number) =>
  $`idb ui describe-point --udid ${udid} --json ${Math.round(x)} ${Math.round(y)}`
    .nothrow()
    .quiet();
/** Every element of the app in front, as idb prints them. */
export const describeAll = (udid: string) =>
  $`idb ui describe-all --udid ${udid} --json`.nothrow().quiet();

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
      .find((v) => /\b[a-z0-9-]+\.[a-z]{2,}(\/|$)/i.test(v)) ?? 'none read',
});

/** The app in front, read until idb answers. */
export const inFront = async (udid: string) => {
  for (let tries = 0; ; tries++) {
    const out = await describeAll(udid);
    if (out.exitCode === 0) return frontOf(JSON.parse(out.stdout.toString()));
    if (tries === 4) throw new Error(`idb read no screen: ${out.stderr.toString().slice(0, 200)}`);
    await Bun.sleep(1000);
  }
};

/** The home screen's name, as idb reads it: a step may end there, its app closed or taken off. */
const HOME_SCREEN = ' ';
/** The app other than the hymnal in front, and the web address it shows; none when the hymnal or the home screen is. */
export const strayed = async (udid: string) => {
  const { name, url } = await inFront(udid);
  return name === 'Hymnal' || name === HOME_SCREEN ? undefined : `${name}, web address ${url}`;
};

/** Throws unless the hymnal is the app in front, naming the app that is and the web address it shows. */
export const inHymnal = async (udid: string) => {
  const { name, url } = await inFront(udid);
  if (name !== 'Hymnal')
    throw new Error(`the hymnal is not in front: ${name} is, web address ${url}`);
};
