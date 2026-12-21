/* oxlint-disable effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary -- the simulator drive's touch check, a host boundary: it throws in the drive before a touch is sent. */

/** The pilot simulator's screen in points (an iPhone 17 Pro): the driver answers a touch outside it as done though nothing was touched. */
export const screen = { width: 402, height: 874 } as const;

/** The points a touch's agent-device `args` put a finger on, read by agent-device's argument shapes; none for a touch aimed by a selector. */
export const touchPoints = (args: ReadonlyArray<string>): Array<readonly [number, number]> => {
  const n = args.map(Number);
  const at = (i: number): Array<readonly [number, number]> =>
    i + 1 < n.length && Number.isFinite(n[i]) && Number.isFinite(n[i + 1])
      ? [[n[i] ?? 0, n[i + 1] ?? 0]]
      : [];
  if (['press', 'click', 'longpress'].includes(args[0] ?? '')) return at(1);
  if (args[0] !== 'gesture') return [];
  if (args[1] === 'pan' || args[1] === 'transform')
    return [...at(2), ...at(2).map(([x, y]) => [x + (n[4] ?? 0), y + (n[5] ?? 0)] as const)];
  if (args[1] === 'fling' || args[1] === 'pinch' || args[1] === 'rotate') return at(3);
  if (args[1] === 'tap') return [2, 4, 6, 8, 10].flatMap(at);
  return [];
};

/** Throws when a touch's `args` put a finger outside the screen, so the drive never sends it. */
export const onScreen = (args: ReadonlyArray<string>) => {
  const off = touchPoints(args).find(
    ([x, y]) => x < 0 || y < 0 || x > screen.width || y > screen.height,
  );
  if (off !== undefined)
    throw new Error(
      `touch off the ${screen.width}x${screen.height} screen at ${off.join(',')}: ${args.join(' ')}`,
    );
};
