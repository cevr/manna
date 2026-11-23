import { OLIVE_STRIP } from './olive.strip.ts';
import { fixedIndex, shadeIndex } from './palette.ts';
import { unstrip } from './strip.ts';
import {
  type Baked,
  type Stack,
  bake,
  bakedOf,
  exact,
  grain2,
  keyed,
  ramp,
  seeded,
  stackOf,
} from './volume.ts';

/** The board the world stands on, in cells: its extent, and how deep its layered edge runs. */
export const BOARD = { x0: -92, x1: 92, y0: -62, y1: 62, depth: 7 } as const;

/** The field: its extent, the rows its ridges run along, and the furrow the sower walks. */
export const FIELD = {
  x0: -64,
  x1: 54,
  y0: -8,
  y1: 44,
  pitch: 6,
  walkY: 23,
} as const;

/** The stone wall behind the field, along `y`, from `x0` to `x1`. */
export const WALL = { y: -15, x0: -66, x1: 56 } as const;

/** The one stalk the close set watches, where it stands in the field. */
export const HERO = { x: 20, y: 29 } as const;

const ex = (r: Parameters<typeof shadeIndex>[0], s: number): number => exact(shadeIndex(r, s));

/** Whether a field cell is on a ridge (raised) or in a furrow. */
const ridge = (y: number): boolean => {
  const k = (((y - FIELD.y0) % FIELD.pitch) + FIELD.pitch) % FIELD.pitch;
  return k >= 1 && k <= 3;
};

/** The layered edge of the board: soil and ochre strata, the paper concept's stacked sheets. */
const STRATA: ReadonlyArray<number> = [
  ex('soil', 0),
  ex('soil', 1),
  ex('ochre', 0),
  ex('soil', 0),
  ex('soil', 1),
  ex('ochre', 1),
  ex('soil', 0),
];

/**
 * The meadow's colour at a cell: broad tufts of sage, mid and light in
 * patches a few cells wide (dithered where they meet), a rare gold flower.
 */
export const meadow = (x: number, y: number): number => {
  const n = grain2(x, y, 3);
  if (n < 0.012) return ex('gold', 2);
  const patch =
    grain2(Math.floor(x / 6), Math.floor(y / 4), 9) +
    grain2(Math.floor((x + 3) / 6), Math.floor((y + 2) / 4), 10);
  const edge = Math.abs(patch - 1) < 0.18;
  const mid = edge ? (x + y) % 2 === 0 : patch < 1;
  return mid ? ex('sage', 1) : ex('sage', 2);
};

/** The ground's top cell: furrowed soil in the field, the trodden path, the meadow round them. */
const topCell = (x: number, y: number, inField: boolean): number => {
  const n = grain2(x, y);
  if (inField) return ridge(y) || n < 0.08 ? ex('soil', 1) : ex('soil', 0);
  if (Math.abs(x - (-80 + Math.sin(y * 0.06) * 4)) < 5)
    return n < 0.1 ? ex('ochre', 1) : ex('ochre', 2);
  return meadow(x, y);
};

/** What a cell of the ground holds: the strata below 0, the grass, path and field on top, the ridges one cell up. */
const groundCell = (x: number, y: number, z: number): number => {
  const k = z - BOARD.depth;
  if (k < 0) return STRATA[z] ?? ex('soil', 0);
  const n = grain2(x, y);
  const inField = x >= FIELD.x0 && x <= FIELD.x1 && y >= FIELD.y0 && y <= FIELD.y1;
  if (k === 0) return topCell(x, y, inField);
  if (k === 1 && inField && ridge(y)) {
    const top = (((y - FIELD.y0) % FIELD.pitch) + FIELD.pitch) % FIELD.pitch === 1;
    return top || n < 0.15 ? ex('soil', 2) : ex('soil', 1);
  }
  return 0;
};

/** A bush: a squat lumpy ball of sage, stacked in layers of three. */
const bush = (r: number, seed: number): Stack =>
  stackOf(
    r * 2 + 1,
    r * 2 + 1,
    Math.round(r * 1.3),
    (x, y, z) => {
      const rr =
        r * Math.sin(Math.acos(Math.min(1, (z + 0.5) / (r * 1.3)))) + grain2(x, y, seed) * 1.2;
      return x * x + y * y <= rr * rr ? ramp('olive') : 0;
    },
    3,
  );

/** A hill at the board's back: a long low mound of olive and sage in layers of three. */
export const hill = (rx: number, ry: number, h: number, seed: number): Stack =>
  stackOf(
    rx * 2 + 1,
    ry * 2 + 1,
    h,
    (x, y, z) => {
      const k = 1 - (z / h) ** 1.6;
      const e = (x / (rx * k)) ** 2 + (y / (ry * k)) ** 2 + grain2(x, y, seed) * 0.08;
      if (e > 1) return 0;
      return ramp(z < h * 0.45 ? 'olive' : 'sage');
    },
    3,
  );

/** A cypress: a tall narrow flame of dark olive on a short trunk. */
export const cypress = (h: number, width = 4.2): Stack =>
  stackOf(
    Math.ceil(width) * 2 + 1,
    Math.ceil(width) * 2 + 1,
    h,
    (x, y, z) => {
      if (z < 3) return x * x + y * y <= 1.2 + width * 0.1 ? ramp('soil') : 0;
      const t = (z - 3) / (h - 3);
      const r = width * Math.sin(Math.PI * Math.min(1, 0.18 + t * 0.92)) ** 0.8;
      return x * x + y * y <= r * r ? ramp('olive') : 0;
    },
    4,
  );

/** A field stone: a rounded slab, grey, its top pale. */
const stone = (w: number, d: number, h: number, seed: number): Stack =>
  stackOf(
    w,
    d,
    h,
    (x, y, z) => {
      const t = (z + 0.5) / h;
      const pinch = t > 0.7 ? 1 - (t - 0.7) * 1.4 : 1;
      const e = (x / ((w / 2) * pinch)) ** 2 + (y / ((d / 2) * pinch)) ** 2;
      if (e > 1) return 0;
      return grain2(x, y, z + seed) < 0.03 ? ramp('linen') : ramp('stone');
    },
    2,
  );

/** A shoot: three young blades fanning from one point, each two cells wide. */
const shoot = (h: number, seed: number): Stack => {
  const rnd = seeded(seed);
  const turns = [rnd() * Math.PI * 2, rnd() * Math.PI * 2, rnd() * Math.PI * 2];
  return stackOf(13, 13, h, (x, y, z) => {
    for (const [i, a] of turns.entries()) {
      const reach = i === 0 ? 0.2 : 0.55;
      const r = reach * z ** 1.25;
      const cx = Math.cos(a) * r;
      const cy = Math.sin(a) * r;
      if (z > h - 1 - (i === 0 ? 0 : 1)) continue;
      if (Math.abs(x - cx) <= 0.75 && Math.abs(y - cy) <= 0.75)
        return ramp(z < 2 ? 'olive' : 'sage');
    }
    return 0;
  });
};

/** A shoot's place, its look, and its place in the order the field comes up in. */
export interface Shoot {
  readonly x: number;
  readonly y: number;
  readonly kind: number;
  readonly order: number;
  readonly yaw: number;
}

/** A stone's place in the wall. */
export interface WallStone {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly kind: number;
  readonly yaw: number;
  readonly course: number;
}

/** A prop standing on the board: which stack, where, turned how, and when it rises in the opening. */
export interface Prop {
  readonly stack: StackName;
  readonly x: number;
  readonly y: number;
  readonly yaw: number;
  readonly order: number;
}

/** The baked stacks of the overview and the close set, each made once, on first use. */
export const stacks = keyed({
  ground: (): Baked => ({
    ...bake(
      stackOf(BOARD.x1 - BOARD.x0 + 1, BOARD.y1 - BOARD.y0 + 1, BOARD.depth + 2, (x, y, z) =>
        groundCell(x, y, z),
      ),
    ),
    pivot: [(BOARD.x1 - BOARD.x0) / 2, (BOARD.y1 - BOARD.y0) / 2, BOARD.depth],
  }),
  olive: () => bakedOf(OLIVE_STRIP.w, OLIVE_STRIP.d, OLIVE_STRIP.h, unstrip(OLIVE_STRIP)),
  'hill-a': () => bake(hill(34, 12, 16, 3)),
  'hill-b': () => bake(hill(28, 10, 12, 5)),
  'hill-c': () => bake(hill(22, 9, 10, 7)),
  'cypress-a': () => bake(cypress(34)),
  'cypress-b': () => bake(cypress(27)),
  'bush-a': () => bake(bush(5, 1)),
  'bush-b': () => bake(bush(4, 2)),
  'stone-a': () => bake(stone(9, 6, 5, 1)),
  'stone-b': () => bake(stone(7, 6, 4, 2)),
  'stone-c': () => bake(stone(8, 5, 5, 3)),
  'shoot-a': () => bake(shoot(6, 11)),
  'shoot-b': () => bake(shoot(7, 12)),
  'shoot-c': () => bake(shoot(5, 13)),
});

/** A stack of the overview, by name. */
export type StackName = Parameters<typeof stacks>[0];

/** The stones of the overview's wall, two courses and a cap, each with its place in the build. */
export const wallStones: ReadonlyArray<WallStone> = (() => {
  const rnd = seeded(42);
  const out: Array<WallStone> = [];
  for (let course = 0; course < 3; course++) {
    let x = WALL.x0 + (course % 2) * 4;
    while (x < WALL.x1) {
      const kind = Math.floor(rnd() * 3);
      out.push({
        x,
        y: WALL.y + (rnd() - 0.5) * 1.5,
        z: course * 4,
        kind,
        yaw: (rnd() - 0.5) * 0.4,
        course,
      });
      x += 7 + rnd() * 2;
    }
  }
  return out;
})();

/** The overview's standing props: hills, trees, cypresses and bushes, with their rise order. */
export const props: ReadonlyArray<Prop> = [
  { stack: 'hill-a', x: -40, y: -50, yaw: 0.05, order: 0.42 },
  { stack: 'hill-b', x: 30, y: -52, yaw: -0.08, order: 0.46 },
  { stack: 'hill-c', x: 70, y: -46, yaw: 0.3, order: 0.5 },
  { stack: 'olive', x: -72, y: -32, yaw: 0.4, order: 0.66 },
  { stack: 'olive', x: 74, y: -26, yaw: 2.1, order: 0.72 },
  { stack: 'cypress-a', x: 50, y: -40, yaw: 0, order: 0.6 },
  { stack: 'cypress-b', x: 58, y: -36, yaw: 0, order: 0.62 },
  { stack: 'cypress-b', x: -20, y: -44, yaw: 0, order: 0.58 },
  { stack: 'bush-a', x: -78, y: 50, yaw: 0, order: 0.8 },
  { stack: 'bush-b', x: 76, y: 48, yaw: 0, order: 0.82 },
  { stack: 'bush-a', x: -40, y: -26, yaw: 1, order: 0.76 },
  { stack: 'bush-b', x: 20, y: -28, yaw: 2, order: 0.78 },
  { stack: 'bush-b', x: 84, y: 8, yaw: 0, order: 0.84 },
];

/** The field's shoots, on its ridges, ordered row by row from the far side and across each row. */
export const shoots: ReadonlyArray<Shoot> = (() => {
  const rnd = seeded(7);
  const out: Array<Shoot> = [];
  const rows = Math.floor((FIELD.y1 - FIELD.y0) / FIELD.pitch);
  for (let row = 0; row < rows; row++) {
    const y = FIELD.y0 + row * FIELD.pitch + 2;
    for (let x = FIELD.x0 + 4 + rnd() * 4; x < FIELD.x1 - 3; x += 7 + rnd() * 3) {
      if (Math.abs(x - HERO.x) < 5 && Math.abs(y - HERO.y) < 4) continue;
      out.push({
        x,
        y,
        kind: Math.floor(rnd() * 3),
        order: (row + (x - FIELD.x0) / (FIELD.x1 - FIELD.x0)) / rows,
        yaw: rnd() * Math.PI * 2,
      });
    }
  }
  return out;
})();

/** The palette index of a stone's light, for the flat marks drawn on the page (the sun's ring). */
export const SUN = shadeIndex('gold', 2);

/** The moon's and stars' indices: the page's colour by day, light only in the night's table. */
export const NIGHT_MARKS = { moon: fixedIndex('moon'), star: fixedIndex('star') } as const;
