/** One cell of a view: a colour, or nothing. */
type Px = readonly [number, number, number] | undefined;

const W = 52;
const D = 48;
const H = 44;

/** A ball of foliage, in cells from the trunk's foot. */
interface Clump {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly r: number;
}

const CLUMPS: ReadonlyArray<Clump> = [
  { x: 0, y: 0, z: 32, r: 11 },
  { x: -14, y: 4, z: 26, r: 9 },
  { x: 14, y: -3, z: 27, r: 9 },
  { x: 3, y: 13, z: 26, r: 8 },
  { x: -4, y: -13, z: 28, r: 8 },
  { x: 9, y: 8, z: 34, r: 7 },
  { x: -9, y: -5, z: 35, r: 7 },
  { x: -1, y: 1, z: 38, r: 6 },
];

/** The trunk and its limbs, as tapered segments: from, to, radius at each end. */
const LIMBS = [
  { a: [0, 0, 0], b: [1, 0, 9], ra: 6, rb: 3.6 },
  { a: [1, 0, 8], b: [-11, 3, 22], ra: 3.2, rb: 2 },
  { a: [1, 0, 8], b: [11, -2, 23], ra: 3.2, rb: 2 },
  { a: [0, 0, 6], b: [2, 9, 21], ra: 2.6, rb: 2 },
] as const;

const LEAF = [
  [64, 78, 42],
  [96, 116, 58],
  [140, 156, 86],
] as const;
const BARK = [
  [60, 36, 22],
  [98, 64, 40],
  [140, 100, 64],
] as const;
const INK: Px = [30, 20, 14];

/** Whether a cell lies within a limb: its distance to the segment under the radius tapered there. */
const inLimb = (l: (typeof LIMBS)[number], x: number, y: number, z: number): boolean => {
  const [ax, ay, az] = l.a;
  const vx = l.b[0] - ax;
  const vy = l.b[1] - ay;
  const vz = l.b[2] - az;
  const t = Math.max(
    0,
    Math.min(1, ((x - ax) * vx + (y - ay) * vy + (z - az) * vz) / (vx * vx + vy * vy + vz * vz)),
  );
  const r = l.ra + (l.rb - l.ra) * t;
  return (x - ax - vx * t) ** 2 + (y - ay - vy * t) ** 2 + (z - az - vz * t) ** 2 <= r * r;
};

/** What fills a cell of the tree: 1 leaf, 2 bark, 0 air. */
const fill = (x: number, y: number, z: number): number => {
  if (CLUMPS.some((c) => (x - c.x) ** 2 + (y - c.y) ** 2 + ((z - c.z) * 1.15) ** 2 <= c.r * c.r))
    return 1;
  return LIMBS.some((l) => inLimb(l, x, y, z)) ? 2 : 0;
};

/** The tone of a seen cell, 0 dark to 2 light, by how its neighbours lie toward the light. */
const tone = (open: (dx: number, dy: number) => boolean, depth: number): number => {
  const lit = Number(open(-1, 0)) + Number(open(0, -1));
  const away = Number(open(1, 0)) + Number(open(0, 1));
  if (lit > 0 && away === 0) return 2;
  if (away > 0 && lit === 0) return 0;
  return depth % 5 === 0 ? 0 : 1;
};

/** A view: the first filled cell along each line of sight, shaded; `cell` names the cell a pixel sees at each depth. */
const view = (
  cols: number,
  rows: number,
  deep: number,
  cell: (c: number, r: number, k: number) => readonly [number, number, number],
): ReadonlyArray<ReadonlyArray<Px>> => {
  const hit = (c: number, r: number): readonly [number, number] => {
    if (c < 0 || r < 0 || c >= cols || r >= rows) return [0, -1];
    for (let k = 0; k < deep; k++) {
      const m = fill(...cell(c, r, k));
      if (m !== 0) return [m, k];
    }
    return [0, -1];
  };
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      const [m, k] = hit(c, r);
      if (m === 0) return undefined;
      const t = tone(
        (dx, dy) => {
          const [mm, kk] = hit(c + dx, r + dy);
          return mm === 0 || kk > k + 2;
        },
        k + c + r,
      );
      return (m === 1 ? LEAF : BARK)[t];
    }),
  );
};

/** Each view with its 1 px dark outline around the silhouette. */
const outlined = (v: ReadonlyArray<ReadonlyArray<Px>>): ReadonlyArray<ReadonlyArray<Px>> => {
  const at = (c: number, r: number): Px => v[r - 1]?.[c - 1];
  return Array.from({ length: v.length + 2 }, (_, r) =>
    Array.from({ length: (v[0]?.length ?? 0) + 2 }, (_, c) => {
      const own = at(c, r);
      if (own !== undefined) return own;
      const near = [at(c - 1, r), at(c + 1, r), at(c, r - 1), at(c, r + 1)].some(
        (p) => p !== undefined,
      );
      return near ? INK : undefined;
    }),
  );
};

/** The gap round and between the views on the sheet, in cells. */
const GAP = 6;

/** A sheet of views: its size in cells and its RGB pixels, one per cell, white where nothing is. */
interface Sheet {
  readonly width: number;
  readonly height: number;
  readonly rgb: Uint8Array;
}

/**
 * The olive tree's four pixel views for the sprite-stacking slicer: top,
 * side, front and back in one row on white, each with its 1 px dark outline,
 * drawn at one pixel a cell. The tree is clumps of foliage on a forked
 * walnut trunk; each view is what the eye sees of them from its side,
 * shaded in three tones from a light at the upper left. The slicer carves
 * the slices from the four silhouettes alone, so this is the art the
 * slicer's route starts from (`art/pixel-stack/olive.ts`).
 */
export const oliveViews = (): Sheet => {
  const mx = (W - 1) / 2;
  const my = (D - 1) / 2;
  const drawn = [
    view(W, D, H, (c, r, k) => [c - mx, r - my, H - 1 - k]),
    view(D, H, W, (c, r, k) => [k - mx, my - c, H - 1 - r]),
    view(W, H, D, (c, r, k) => [c - mx, my - k, H - 1 - r]),
    view(W, H, D, (c, r, k) => [mx - c, k - my, H - 1 - r]),
  ].map(outlined);
  const width = drawn.reduce((s, v) => s + (v[0]?.length ?? 0) + GAP, GAP);
  const height = Math.max(...drawn.map((v) => v.length)) + GAP * 2;
  const rgb = new Uint8Array(width * height * 3).fill(255);
  let left = GAP;
  for (const v of drawn) {
    v.forEach((row, r) =>
      row.forEach((p, c) => {
        if (p !== undefined) rgb.set(p, ((GAP + r) * width + left + c) * 3);
      }),
    );
    left += (v[0]?.length ?? 0) + GAP;
  }
  return { width, height, rgb };
};
