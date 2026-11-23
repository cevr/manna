import { fixedIndex, shadeIndex } from './palette.ts';
import {
  type Baked,
  type Stack,
  bake,
  exact,
  grain2,
  keyed,
  memo,
  ramp,
  seeded,
  stackOf,
} from './volume.ts';
import { cypress, meadow, stacks } from './world.ts';

/** The close set's ground: a patch of the field at the stalk, its furrows, and the meadow past the wall. */
export const PATCH = { x0: -280, x1: 280, y0: -150, y1: 90, pitch: 18, wallY: -42 } as const;

/** The hero stalk's heights, in slices: its blades, its stem at the ear, the ear, its awns. */
export const STALK = { blades: 34, stem: 60, ear: 36, awns: 12 } as const;

const ex = (r: Parameters<typeof shadeIndex>[0], s: number): number => exact(shadeIndex(r, s));

const furrow = (y: number): number => {
  const k = (((y - 6) % PATCH.pitch) + PATCH.pitch) % PATCH.pitch;
  return k < 9 ? Math.round(3 * Math.sin((Math.PI * (k + 0.5)) / 9)) : 0;
};

const patchCell = (x: number, y: number, z: number): number => {
  const n = grain2(x, y);
  if (y < PATCH.wallY - 6) {
    if (z > 0) return 0;
    return meadow(Math.floor(x / 2), Math.floor(y / 2));
  }
  const h = furrow(y);
  if (z > h) return 0;
  if (z < h) return ex('soil', 0);
  if (h === 0) return n < 0.1 ? ex('soil', 1) : ex('soil', 0);
  return n < 0.12 ? ex('soil', 1) : h === 3 ? ex('soil', 2) : ex('soil', 1);
};

/** The height of the ground at a point of the close set. */
export const groundAt = (y: number): number => (y < PATCH.wallY - 6 ? 0 : furrow(y));

/** The young blades: four leaves arching out from the foot, each two to four cells wide. */
const blades: Stack = stackOf(37, 37, STALK.blades, (x, y, z) => {
  for (const [i, a] of [0.4, 2.2, 3.7, 5.2].entries()) {
    const top = STALK.blades - 1 - i * 4;
    if (z > top) continue;
    const t = z / top;
    const r = 1.4 + 14 * t ** 2;
    const cx = Math.cos(a) * r;
    const cy = Math.sin(a) * r;
    const half = 2 * (1 - t * 0.6);
    if ((x - cx) ** 2 + (y - cy) ** 2 <= half * half + 0.5) return ramp(z < 3 ? 'olive' : 'sage');
  }
  return 0;
});

/** How many grains the ear holds, in two rows, each three slices above the last. */
const GRAINS = Math.floor(STALK.ear / 3);

/** A grain of the ear: its side (±x, alternating), where it sits, how full it is. */
const grainOf = (j: number) => {
  const s = j % 2 === 0 ? -1 : 1;
  const swell = Math.sin(Math.PI * (0.16 + (0.78 * j) / (GRAINS - 1))) ** 0.5;
  return { s, cx: s * 1.8 * swell, cz: j * 3 + 2, rx: 0.9 + 1.5 * swell, ry: 0.9 + 1.1 * swell };
};

/**
 * The stem and the ear on it: a stem `stem` slices tall (its node rings
 * every 15 slices, the stack's layer), then the ear, a thin rachis carrying
 * its grains in two alternate rows, each grain a small round stack of its
 * own slices, and an awn rising from each grain of its upper half.
 */
const stalk = (stem: number): Stack =>
  stackOf(
    23,
    13,
    stem + STALK.ear + STALK.awns,
    (x, y, z) => {
      if (z < stem) return x * x + y * y <= 2.6 ? ramp('sage') : 0;
      const e = z - stem;
      for (let j = 0; j < GRAINS; j++) {
        const g = grainOf(j);
        if (((x - g.cx) / g.rx) ** 2 + (y / g.ry) ** 2 + ((e - g.cz) / 2.1) ** 2 <= 1)
          return ramp('sage');
        const a = e - g.cz - 1;
        if (j >= GRAINS / 2 && a >= 0 && a < STALK.awns + 2) {
          const ax = g.cx + g.s * (0.8 + a * 0.3);
          if (Math.abs(x - ax) <= 0.9 && Math.abs(y) <= 0.9) return ramp('sage');
        }
      }
      if (e < STALK.ear && x * x + y * y <= 1.2) return exact(shadeIndex('sage', 0));
      return 0;
    },
    15,
  );

/** A neighbour: a shorter stalk of the same field, already in blade. */
const neighbour = (h: number, seed: number): Stack => {
  const rnd = seeded(seed);
  const turns = [rnd() * 6.3, rnd() * 6.3, rnd() * 6.3, rnd() * 6.3];
  return stackOf(25, 25, h, (x, y, z) => {
    for (const [i, a] of turns.entries()) {
      const top = h - 1 - i * 3;
      if (z > top) continue;
      const t = z / top;
      const r = 0.8 + 9 * t ** 2;
      const half = 1.3 * (1 - t * 0.5);
      if ((x - Math.cos(a) * r) ** 2 + (y - Math.sin(a) * r) ** 2 <= half * half + 0.4)
        return ramp(z < 2 ? 'olive' : 'sage');
    }
    return 0;
  });
};

/** A big field stone for the close wall: a rough slab, grey with a pale lichen fleck. */
const bigStone = (w: number, d: number, h: number, seed: number): Stack =>
  stackOf(
    w,
    d,
    h,
    (x, y, z) => {
      const t = (z + 0.5) / h;
      const pinch = t > 0.55 ? 1 - (t - 0.55) * 0.9 : t < 0.2 ? 0.88 + t * 0.6 : 1;
      const wob = 1 + (grain2(Math.round(x / 4), Math.round(y / 4), seed) - 0.5) * 0.12;
      const e = (x / ((w / 2) * pinch * wob)) ** 2 + (y / ((d / 2) * pinch * wob)) ** 2;
      if (e > 1) return 0;
      const n = grain2(Math.floor(x / 2), Math.floor(y / 2), Math.floor(z / 2) + seed * 31);
      return n < 0.015 ? ramp('linen') : ramp('stone');
    },
    2,
  );

/** The snail: a grey foot and a ringed ochre shell, two dark eye-stalks. */
const snail: Stack = stackOf(13, 7, 9, (x, y, z) => {
  if (z <= 1 && Math.abs(y) <= 1.6 && x >= -5 && x <= 6) return ramp('stone');
  if (x >= 4 && x <= 5 && Math.abs(y) <= 1.2 && z >= 2 && z <= 4)
    return z === 4 && Math.abs(y) >= 0.6 ? exact(fixedIndex('ink')) : z <= 2 ? ramp('stone') : 0;
  const d = Math.hypot(x + 1, y * 1.1, z - 4.2);
  if (d > 3.8) return 0;
  return Math.round(Math.atan2(z - 4.2, x + 1) * 1.3 + d * 0.9) % 2 === 0
    ? ramp('ochre')
    : ramp('soil');
});

/** The close set's baked stacks, each made once. */
export const closeStacks = keyed({
  patch: (): Baked => ({
    ...bake(stackOf(PATCH.x1 - PATCH.x0 + 1, PATCH.y1 - PATCH.y0 + 1, 4, patchCell)),
    pivot: [(PATCH.x1 - PATCH.x0) / 2, (PATCH.y1 - PATCH.y0) / 2, 0],
  }),
  blades: () => bake(blades),
  'neighbour-a': () => bake(neighbour(26, 3)),
  'neighbour-b': () => bake(neighbour(21, 4)),
  'stone-a': () => bake(bigStone(26, 15, 8, 1)),
  'stone-b': () => bake(bigStone(21, 14, 7, 2)),
  'stone-c': () => bake(bigStone(24, 13, 8, 3)),
  snail: () => bake(snail),
  olive: () => stacks('olive'),
  cypress: () => bake(cypress(56, 6)),
});

/** A stack of the close set, by name. */
type CloseName = Parameters<typeof closeStacks>[0];

/** The hero stalk with its stem `stem` slices tall, baked once per height. */
export const stalkOf = memo((stem: string): Baked => bake(stalk(Number(stem))));

/** A close stack placed on the ground: where, which, how turned. */
export interface CloseProp {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly kind: CloseName;
  readonly yaw: number;
}

const STONES = ['stone-a', 'stone-b', 'stone-c'] as const;

/** The close wall's stones: two courses and a cap. */
export const closeWall: ReadonlyArray<CloseProp> = (() => {
  const rnd = seeded(99);
  const out: Array<CloseProp> = [];
  for (let course = 0; course < 4; course++) {
    for (let x = PATCH.x0 + (course % 2) * 11; x < PATCH.x1; x += 21 + rnd() * 3) {
      out.push({
        x,
        y: PATCH.wallY + (rnd() - 0.5) * 3,
        z: course * 6,
        kind: STONES[Math.floor(rnd() * 3)] ?? 'stone-a',
        yaw: (rnd() - 0.5) * 0.35,
      });
    }
  }
  return out;
})();

/** The neighbour stalks round the hero, on the ridges. */
export const closeNeighbours: ReadonlyArray<{
  x: number;
  y: number;
  kind: CloseName;
  yaw: number;
}> = [
  { x: -62, y: 6, kind: 'neighbour-a', yaw: 0.3 },
  { x: 58, y: 8, kind: 'neighbour-b', yaw: 1.4 },
  { x: -120, y: 10, kind: 'neighbour-b', yaw: 2.2 },
  { x: 118, y: 4, kind: 'neighbour-a', yaw: 0.9 },
  { x: -36, y: -24, kind: 'neighbour-b', yaw: 3.1 },
  { x: 44, y: -24, kind: 'neighbour-a', yaw: 2.0 },
  { x: -92, y: -26, kind: 'neighbour-a', yaw: 1.2 },
  { x: 96, y: -20, kind: 'neighbour-b', yaw: 0.2 },
  { x: -48, y: 44, kind: 'neighbour-a', yaw: 2.6 },
  { x: 60, y: 44, kind: 'neighbour-b', yaw: 1.8 },
];

/** Where the snail rides: along the cap of the wall, at its height. */
export const SNAIL = { y: PATCH.wallY, z: 26 } as const;

/** What stands past the wall: hills, olive trees and cypresses, far off in the meadow. */
export const closeBack: ReadonlyArray<{ x: number; y: number; kind: CloseName; yaw: number }> = [
  { x: -95, y: -100, kind: 'olive', yaw: 0.7 },
  { x: 120, y: -112, kind: 'olive', yaw: 2.4 },
  { x: 40, y: -128, kind: 'cypress', yaw: 0 },
  { x: 58, y: -124, kind: 'cypress', yaw: 0 },
  { x: -190, y: -120, kind: 'cypress', yaw: 0 },
];

/** A swap table that ripens a sage stack to the gold of full corn, `k` steps of three. */
export const ripen = memo((key: string): Uint8Array => {
  const k = Number(key);
  const out = new Uint8Array(64);
  for (let i = 0; i < 64; i++) out[i] = i;
  for (let s = 0; s < 3; s++) {
    const turnAt = 2 - s;
    if (k > turnAt) out[shadeIndex('sage', s)] = shadeIndex(k >= 3 ? 'gold' : 'ochre', s);
  }
  return out;
});
