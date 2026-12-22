/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- the simulator's screen at rest, a host boundary: it compares the pilot's screenshots. */

/** The pilot's screenshots, each pixel read by its place. */
interface Eyes {
  readonly screenshot: (
    name: string,
    pointWidth: number,
  ) => Promise<{
    readonly scale: number;
    readonly at: (x: number, y: number) => readonly [number, number, number];
  }>;
}

/** Waits, up to 3 s, until two screenshots 200 ms apart show the screen alike, so a press never lands while a sheet, an overlay or a page still moves (One drops a touch then, and UIKit an edge pan); answers how long it waited, or that the screen never came to rest. */
export const atRest = async (d: Eyes) => {
  const grid = async (name: string) => {
    const shot = await d.screenshot(name, 402).catch(() => undefined);
    const points: Array<number> = [];
    if (!shot) return points;
    for (let y = 60; y < 860; y += 20)
      for (let x = 10; x < 400; x += 20) points.push(...shot.at(x * shot.scale, y * shot.scale));
    return points;
  };
  const start = Date.now();
  let last = await grid('press-rest-a');
  while (Date.now() - start < 3000) {
    await Bun.sleep(200);
    const next = await grid('press-rest-b');
    if (next.every((v, i) => Math.abs(v - (last[i] ?? 0)) <= 2))
      return { rested: true, said: `at rest after ${Date.now() - start} ms` };
    last = next;
  }
  return { rested: false, said: 'never at rest in 3 s' };
};
