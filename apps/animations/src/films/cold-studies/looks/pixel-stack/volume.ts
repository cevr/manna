import { RAMP_ORDER, type Ramp, shadeIndex } from './palette.ts';

/**
 * A stack's slice data before shading: `w` × `d` cells a slice, `h` slices
 * from the ground up, each cell a material (0 none). A material below 128 is
 * a ramp, shaded when the stack is baked (its top light, its rim dark on
 * every `layer`-th slice, its body mid); 128 and up is one palette index
 * kept as it is (an eye, a band). `pivot` is the point that is placed in
 * the world, in cells; a fresh stack's is the middle of its ground slice.
 */
export interface Stack {
  readonly w: number;
  readonly d: number;
  readonly h: number;
  readonly cells: Uint8Array;
  readonly layer: number;
  readonly pivot: readonly [number, number, number];
}

/** A stack shaded into palette indices, with each slice's filled extent so a draw scans only that. */
export interface Baked {
  readonly w: number;
  readonly d: number;
  readonly h: number;
  readonly px: Uint8Array;
  readonly pivot: readonly [number, number, number];
  /** Per slice: x0, x1, y0, y1 of its filled cells (x0 > x1 when the slice is empty). */
  readonly extent: Int16Array;
}

/** The material of a ramp. */
export const ramp = (r: Ramp): number => 1 + RAMP_ORDER.indexOf(r);

/** The material that keeps one palette index as it is. */
export const exact = (paletteIndex: number): number => 128 + paletteIndex;

/** What a cell holds, given its place from the stack's ground middle (`x`, `y`) and its slice `z`. */
export type Section = (x: number, y: number, z: number) => number;

/** A stack drawn by its cross-sections: each cell asks `section` at its place from the ground middle. */
export const stackOf = (w: number, d: number, h: number, section: Section, layer = 2): Stack => {
  const cells = new Uint8Array(w * d * h);
  const mx = (w - 1) / 2;
  const my = (d - 1) / 2;
  for (let z = 0; z < h; z++)
    for (let y = 0; y < d; y++)
      for (let x = 0; x < w; x++) cells[(z * d + y) * w + x] = section(x - mx, y - my, z);
  return { w, d, h, cells, layer, pivot: [mx, my, 0] };
};

/** The same stack with another pivot, in cells. */
export const pivoted = (s: Stack, pivot: readonly [number, number, number]): Stack => ({
  ...s,
  pivot,
});

/** A part placed in a union: its stack with its pivot at `at`, in the union's cells from its pivot. */
export interface Part {
  readonly stack: Stack;
  readonly at: readonly [number, number, number];
}

/** Stacks merged into one, later parts over earlier ones; the union's pivot is its own ground middle's place. */
export const union = (parts: ReadonlyArray<Part>, layer = 2): Stack => {
  let x0 = Infinity;
  let y0 = Infinity;
  let z0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  let z1 = -Infinity;
  for (const { stack: s, at } of parts) {
    x0 = Math.min(x0, Math.floor(at[0] - s.pivot[0]));
    y0 = Math.min(y0, Math.floor(at[1] - s.pivot[1]));
    z0 = Math.min(z0, Math.floor(at[2] - s.pivot[2]));
    x1 = Math.max(x1, Math.ceil(at[0] - s.pivot[0] + s.w));
    y1 = Math.max(y1, Math.ceil(at[1] - s.pivot[1] + s.d));
    z1 = Math.max(z1, Math.ceil(at[2] - s.pivot[2] + s.h));
  }
  const w = x1 - x0;
  const d = y1 - y0;
  const h = z1 - z0;
  const cells = new Uint8Array(w * d * h);
  for (const { stack: s, at } of parts) {
    const ox = Math.round(at[0] - s.pivot[0]) - x0;
    const oy = Math.round(at[1] - s.pivot[1]) - y0;
    const oz = Math.round(at[2] - s.pivot[2]) - z0;
    for (let z = 0; z < s.h; z++)
      for (let y = 0; y < s.d; y++)
        for (let x = 0; x < s.w; x++) {
          const m = s.cells[(z * s.d + y) * s.w + x] ?? 0;
          if (m !== 0) cells[((z + oz) * d + y + oy) * w + x + ox] = m;
        }
  }
  return { w, d, h, cells, layer, pivot: [-x0, -y0, -z0] };
};

/**
 * The stack turned `angle` radians about an axis through its pivot: `x`
 * pitches its top forward (toward +y), `y` rolls it to the side (toward +x).
 * Cells are carried whole by nearest sampling, so the turned stack is still
 * slice data, and is shaded again when baked: a turned arm's new top is lit.
 */
export const turned = (s: Stack, axis: 'x' | 'y', angle: number): Stack => {
  const c = Math.cos(angle);
  const sn = Math.sin(angle);
  const [px, py, pz] = s.pivot;
  const fwd = (x: number, y: number, z: number): readonly [number, number, number] => {
    const dx = x - px;
    const dy = y - py;
    const dz = z - pz;
    return axis === 'x'
      ? [dx, dy * c + dz * sn, -dy * sn + dz * c]
      : [dx * c + dz * sn, dy, -dx * sn + dz * c];
  };
  const corners = [-0.5, s.w - 0.5].flatMap((x) =>
    [-0.5, s.d - 0.5].flatMap((y) => [-0.5, s.h - 0.5].map((z) => fwd(x, y, z))),
  );
  const lo = (i: number) => Math.floor(Math.min(...corners.map((p) => p[i] ?? 0)));
  const hi = (i: number) => Math.ceil(Math.max(...corners.map((p) => p[i] ?? 0)));
  const ox = lo(0);
  const oy = lo(1);
  const oz = lo(2);
  const w = hi(0) - ox;
  const d = hi(1) - oy;
  const h = hi(2) - oz;
  const cells = new Uint8Array(w * d * h);
  for (let z = 0; z < h; z++)
    for (let y = 0; y < d; y++)
      for (let x = 0; x < w; x++) {
        const dx = x + ox;
        const dy = y + oy;
        const dz = z + oz;
        const [sx, sy, sz] =
          axis === 'x'
            ? [dx + px, dy * c - dz * sn + py, dy * sn + dz * c + pz]
            : [dx * c - dz * sn + px, dy + py, dx * sn + dz * c + pz];
        const ix = Math.round(sx);
        const iy = Math.round(sy);
        const iz = Math.round(sz);
        if (ix < 0 || iy < 0 || iz < 0 || ix >= s.w || iy >= s.d || iz >= s.h) continue;
        cells[(z * d + y) * w + x] = s.cells[(iz * s.d + iy) * s.w + ix] ?? 0;
      }
  return { w, d, h, cells, layer: s.layer, pivot: [-ox, -oy, -oz] };
};

/** The material a ramp's cell shades to, by where it sits. */
const shadeOf = (m: number, top: boolean, rim: boolean, z: number, layer: number): number => {
  if (m >= 128) return m - 128;
  const r = RAMP_ORDER[m - 1];
  if (r === undefined) return 0;
  if (top) return shadeIndex(r, 2);
  if (rim && z % layer === 0) return shadeIndex(r, 0);
  return shadeIndex(r, 1);
};

/**
 * The stack shaded: a cell with nothing over it is its ramp's light (the
 * top the sky sees), a cell on its slice's rim is its ramp's dark on the
 * first slice of every layer (the stacked edge the paper concept showed),
 * the rest its mid.
 */
export const bake = (s: Stack): Baked => {
  const { w, d, h, cells, layer } = s;
  const px = new Uint8Array(w * d * h);
  const extent = new Int16Array(h * 4);
  const at = (x: number, y: number, z: number) =>
    x < 0 || y < 0 || z < 0 || x >= w || y >= d || z >= h ? 0 : (cells[(z * d + y) * w + x] ?? 0);
  for (let z = 0; z < h; z++) {
    let x0 = w;
    let x1 = -1;
    let y0 = d;
    let y1 = -1;
    for (let y = 0; y < d; y++)
      for (let x = 0; x < w; x++) {
        const m = at(x, y, z);
        if (m === 0) continue;
        const top = at(x, y, z + 1) === 0;
        const rim =
          at(x - 1, y, z) === 0 ||
          at(x + 1, y, z) === 0 ||
          at(x, y - 1, z) === 0 ||
          at(x, y + 1, z) === 0;
        px[(z * d + y) * w + x] = shadeOf(m, top, rim, z, layer);
        x0 = Math.min(x0, x);
        x1 = Math.max(x1, x);
        y0 = Math.min(y0, y);
        y1 = Math.max(y1, y);
      }
    extent.set([x0, x1, y0, y1], z * 4);
  }
  return { w, d, h, px, pivot: s.pivot, extent };
};

/** Baked palette indices taken as they are (a slice strip the slicer made), with their extents. */
export const bakedOf = (w: number, d: number, h: number, px: Uint8Array): Baked => {
  const extent = new Int16Array(h * 4);
  for (let z = 0; z < h; z++) {
    let x0 = w;
    let x1 = -1;
    let y0 = d;
    let y1 = -1;
    for (let y = 0; y < d; y++)
      for (let x = 0; x < w; x++) {
        if ((px[(z * d + y) * w + x] ?? 0) === 0) continue;
        x0 = Math.min(x0, x);
        x1 = Math.max(x1, x);
        y0 = Math.min(y0, y);
        y1 = Math.max(y1, y);
      }
    extent.set([x0, x1, y0, y1], z * 4);
  }
  return { w, d, h, px, pivot: [(w - 1) / 2, (d - 1) / 2, 0], extent };
};

/** A value made once per name, from the maker the name keys in `makers`, on its first use. */
export const keyed = <K extends string, A>(makers: Readonly<Record<K, () => A>>) => {
  const kept = new Map<K, A>();
  return (name: K): A => {
    const had = kept.get(name);
    if (had !== undefined) return had;
    const made = makers[name]();
    kept.set(name, made);
    return made;
  };
};

/** A value from `make`, made once per key: posed and baked stacks are pure functions of their pose. */
export const memo = <A>(make: (key: string) => A) => {
  const kept = new Map<string, A>();
  return (key: string): A => {
    const had = kept.get(key);
    if (had !== undefined) return had;
    const made = make(key);
    kept.set(key, made);
    return made;
  };
};

/** A small seeded random, so every scattered thing lands in the same place on every page. */
export const seeded = (seed: number) => {
  let a = seed >>> 0;
  return (): number => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** A cell's own fixed noise in [0, 1), by its place. */
export const grain2 = (x: number, y: number, z = 0): number => {
  let n =
    Math.imul(Math.round(x) | 0, 374761393) +
    Math.imul(Math.round(y) | 0, 668265263) +
    Math.imul(Math.round(z) | 0, 1442695041);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};
