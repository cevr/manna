/* oxlint-disable effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary -- the simulator drive's touch check, a host boundary: it throws in the drive before a touch is sent. */

/** The pilot simulator's screen in points (an iPhone 17 Pro): the driver answers a touch outside it as done though nothing was touched. */
export const screen = { width: 402, height: 874 } as const;

/** The app every step drives. */
export const app = 'im.cvr.hymnal.one3';

type Point = readonly [number, number];
type Box = {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
};

/** The way each fling direction moves the finger, across and down. */
const ways = new Map<string, Point>([
  ['up', [0, -1]],
  ['down', [0, 1]],
  ['left', [-1, 0]],
  ['right', [1, 0]],
]);

/** A command's answer to its arguments: the points it puts a finger on, or none when they are not a shape it takes. */
type Takes = (rest: ReadonlyArray<string>) => ReadonlyArray<Point> | undefined;

const numbers = (from: ReadonlyArray<string>) =>
  from.map((v) => (v.trim() === '' ? NaN : Number(v)));
const finite = (n: ReadonlyArray<number>) => n.every(Number.isFinite);
/** A touch aimed by the driver at an element: a snapshot's ref or a selector. */
const aimed = (v: string | undefined) => v !== undefined && /^(@e\d|[a-z]+=)/.test(v);
const longer = (n: ReadonlyArray<number>) => n.every((v) => v >= 0);

const still: Takes = (rest) => {
  if (aimed(rest[0])) return finite(numbers(rest.slice(1))) ? [] : undefined;
  const [x = NaN, y = NaN, ...ms] = numbers(rest);
  return finite([x, y, ...ms]) && ms.length <= 1 && longer(ms) ? [[x, y]] : undefined;
};

const gestures = new Map<string, Takes>([
  [
    'pan',
    (rest) => {
      const [x = NaN, y = NaN, dx = NaN, dy = NaN, ...ms] = numbers(rest);
      return finite([x, y, dx, dy, ...ms]) && ms.length <= 1 && longer(ms)
        ? [
            [x, y],
            [x + dx, y + dy],
          ]
        : undefined;
    },
  ],
  [
    'fling',
    ([way = '', ...rest]) => {
      const [dx, dy] = ways.get(way) ?? [NaN, NaN];
      const [x = NaN, y = NaN, far = NaN] = numbers(rest);
      return rest.length === 3 && finite([dx, x, y, far]) && far > 0
        ? [
            [x, y],
            [x + dx * far, y + dy * far],
          ]
        : undefined;
    },
  ],
  [
    'pinch',
    (rest) => {
      const [scale = NaN, x = NaN, y = NaN] = numbers(rest);
      return rest.length === 3 && finite([scale, x, y]) && scale > 0 ? [[x, y]] : undefined;
    },
  ],
  [
    'drag',
    ([from, to, ...ms]) =>
      aimed(from) && aimed(to) && finite(numbers(ms)) && longer(numbers(ms)) ? [] : undefined,
  ],
]);

const touches = new Map<string, Takes>([
  ['press', (rest) => still(rest.at(-1) === '--double-tap' ? rest.slice(0, -1) : rest)],
  ['longpress', still],
  ['gesture', ([kind = '', ...rest]) => gestures.get(kind)?.(rest)],
  [
    'swipe',
    (rest) => {
      const [x = NaN, y = NaN, toX = NaN, toY = NaN] = numbers(rest);
      return rest.length === 4 && finite([x, y, toX, toY])
        ? [
            [x, y],
            [toX, toY],
          ]
        : undefined;
    },
  ],
  [
    'scroll',
    ([way = '', ...rest]) =>
      ['up', 'down', 'top', 'bottom'].includes(way) &&
      (rest.length === 0 || (rest.length === 2 && rest[0] === '--until' && aimed(rest[1])))
        ? []
        : undefined,
  ],
  ['type', (rest) => (rest.length === 1 && rest[0] !== '' ? [] : undefined)],
  ['back', (rest) => (rest.every((v) => v === '--settle') ? [] : undefined)],
]);

/** The commands that touch nothing: the app opened (this app, or one of its links, and nothing else), read, waited on and closed. */
const reads = new Map<string, Takes>([
  [
    'open',
    ([target = '', ...flags]) =>
      (target === app || target.startsWith('hymnal://')) && flags.every((f) => f === '--relaunch')
        ? []
        : undefined,
  ],
  ['close', (rest) => (rest.length === 0 ? [] : undefined)],
  ['snapshot', () => []],
  ['wait', () => []],
  ['alert', ([answer]) => (answer === 'accept' ? [] : undefined)],
]);

/** Whether `args` touch the app, so the driver's answer must be its success. */
export const isTouch = (args: ReadonlyArray<string>) => touches.has(args[0] ?? '');

/** The points a command's `args` put a finger on, by the argument shapes the drive knows; none for one aimed by a selector. Throws on a command or a shape it does not know, so no touch goes unread. */
export const touchPoints = (args: ReadonlyArray<string>): ReadonlyArray<Point> => {
  const [verb = '', ...rest] = args;
  const points = (touches.get(verb) ?? reads.get(verb))?.(rest);
  if (points === undefined) throw new Error(`the drive does not take: ${args.join(' ')}`);
  return points;
};

/** Throws when a touch's `args` put a finger outside the screen or are no shape the drive knows, so the drive never sends it. */
export const onScreen = (args: ReadonlyArray<string>) => {
  const off = touchPoints(args).find(
    ([x, y]) => x < 0 || y < 0 || x > screen.width || y > screen.height,
  );
  if (off !== undefined)
    throw new Error(
      `touch off the ${screen.width}x${screen.height} screen at ${off.join(',')}: ${args.join(' ')}`,
    );
};

const holds = (box: Box, [x, y]: Point) =>
  x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height;

/** Whether the straight way from `a` to `b` meets `box`: the way cut to the box's span across, then to its span down. */
const meets = (box: Box, [ax, ay]: Point, [bx, by]: Point) => {
  const cut = (from: number, by_: number, low: number, high: number): Point => {
    if (by_ === 0) return from >= low && from <= high ? [0, 1] : [1, 0];
    const ends = [(low - from) / by_, (high - from) / by_].toSorted((p, q) => p - q);
    return [ends[0] ?? 0, ends[1] ?? 0];
  };
  const [inX, outX] = cut(ax, bx - ax, box.x, box.x + box.width);
  const [inY, outY] = cut(ay, by - ay, box.y, box.y + box.height);
  return Math.max(inX, inY, 0) <= Math.min(outX, outY, 1);
};

/**
 * Throws unless the touch `args` lands inside `target` and its whole way
 * keeps off every rect of `links`: a press beside a link to a page outside
 * the app can then never open it. With `leaves` (a drag meant to scroll)
 * the finger may end outside the target, off the links all the same.
 */
export const clearOf = (
  args: ReadonlyArray<string>,
  target: Box | undefined,
  links: ReadonlyArray<Box & { readonly name?: string }>,
  leaves = false,
) => {
  const points = touchPoints(args);
  const [from] = points;
  const to = points.at(-1);
  if (target === undefined || from === undefined || to === undefined)
    throw new Error(`no frame to hold the touch to: ${args.join(' ')}`);
  if (!holds(target, from) || (!leaves && !holds(target, to)))
    throw new Error(`touch outside its button's frame: ${args.join(' ')}`);
  const link = links.find((box) => meets(box, from, to));
  if (link !== undefined)
    throw new Error(
      `touch on the frame of the link ${link.name ?? 'with no name'} at ${link.x},${link.y} ${link.width}x${link.height}: ${args.join(' ')}`,
    );
};
