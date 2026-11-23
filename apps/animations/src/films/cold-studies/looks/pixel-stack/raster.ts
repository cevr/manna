import type { Baked } from './volume.ts';
import { DARKER, PACKED, PALETTE_SIZE, fixedIndex } from './palette.ts';

/**
 * The camera over the stacks: it orbits `turn` radians about the world point
 * (`x`, `y`) it centres, looks down at `squash` (a slice's depth on screen per
 * cell; 1 is straight down) and lifts each slice `spacing` pixels. `shift`
 * moves the picture on the buffer, in buffer pixels.
 */
export interface Camera {
  readonly turn: number;
  readonly x: number;
  readonly y: number;
  readonly squash: number;
  readonly spacing: number;
  readonly shift: readonly [number, number];
}

/**
 * The low-resolution frame: per pixel its palette index, its nearness to the
 * camera, the outline group that drew it, whether it is ground a shadow may
 * fall on, and whether a shadow fell on it.
 */
export interface Raster {
  readonly w: number;
  readonly h: number;
  readonly px: Uint8Array;
  readonly near: Float32Array;
  readonly group: Uint16Array;
  readonly ground: Uint8Array;
  readonly shade: Uint8Array;
}

/** A clear raster of `w` × `h`, every pixel the page. */
export const rasterOf = (w: number, h: number): Raster => {
  const r: Raster = {
    w,
    h,
    px: new Uint8Array(w * h),
    near: new Float32Array(w * h),
    group: new Uint16Array(w * h),
    ground: new Uint8Array(w * h),
    shade: new Uint8Array(w * h),
  };
  clear(r, fixedIndex('page'));
  return r;
};

/** Every pixel back to `fill`, nothing near, no group, no ground, no shadow. */
export const clear = (r: Raster, fill: number): void => {
  r.px.fill(fill);
  r.near.fill(-Infinity);
  r.group.fill(0);
  r.ground.fill(0);
  r.shade.fill(0);
};

/** Where a world point on the ground lands on the buffer, before the slice lift, and its depth toward the camera. */
export const project = (r: Raster, cam: Camera, x: number, y: number) => {
  const c = Math.cos(cam.turn);
  const s = Math.sin(cam.turn);
  const dx = x - cam.x;
  const dy = y - cam.y;
  const u = c * dx - s * dy;
  const v = s * dx + c * dy;
  return { sx: r.w / 2 + cam.shift[0] + u, sy: r.h / 2 + cam.shift[1] + v * cam.squash, v };
};

/**
 * How a stack is placed: its pivot at world (`x`, `y`, `z`), turned `yaw`
 * radians, its outline `group` (0 draws no outline), `slices` of it shown
 * from the ground up (the rest not yet grown), `shear` moving each slice
 * sideways in world cells (sway, lean), and `ground` marking its pixels as
 * ground a shadow may fall on.
 */
export interface Place {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly yaw: number;
  readonly group: number;
  readonly slices?: number;
  readonly shear?: (slice: number) => readonly [number, number];
  readonly ground?: boolean;
  readonly swap?: Uint8Array;
}

/**
 * Draws a stack slice by slice from the ground up: each slice turned by the
 * camera's orbit and the stack's yaw, squashed by the camera's pitch, lifted
 * by its height, and sampled by nearest cell at every buffer pixel it covers,
 * so the pixels stay whole. A pixel is kept only where it is nearer the
 * camera than what is there, so stacks never need sorting against each other.
 */
export const drawStack = (r: Raster, cam: Camera, b: Baked, p: Place): void => {
  const a = cam.turn + p.yaw;
  const turn = { ca: Math.cos(a), sa: Math.sin(a) };
  const n = Math.min(b.h, p.slices ?? b.h);
  for (let k = 0; k < n; k++) {
    const e = extentOf(b, k);
    if (e === undefined) continue;
    const [shx, shy] = p.shear?.(k) ?? [0, 0];
    const o = project(r, cam, p.x + shx, p.y + shy);
    const zw = p.z + (k - b.pivot[2]);
    const at = { X0: Math.round(o.sx), Y0: Math.round(o.sy - zw * cam.spacing) };
    const box = boxOf(r, cam, b, e, turn, at);
    const plot = plotter(r, b, p, k);
    for (let py = box.y0; py <= box.y1; py++) {
      const v = (py + 0.5 - at.Y0) / cam.squash;
      const depth = (o.v + v) * cam.spacing + zw * cam.squash;
      for (let px = box.x0; px <= box.x1; px++) {
        const cell = cellAt(b, e, turn, px + 0.5 - at.X0, v);
        if (cell >= 0) plot(py * r.w + px, cell, depth);
      }
    }
  }
};

/** A slice's filled extent in cells, x0, x1, y0, y1; none when the slice is empty. */
type Extent = readonly [number, number, number, number];

const extentOf = (b: Baked, k: number): Extent | undefined => {
  const x0 = b.extent[k * 4] ?? 0;
  const x1 = b.extent[k * 4 + 1] ?? -1;
  if (x0 > x1) return undefined;
  return [x0, x1, b.extent[k * 4 + 2] ?? 0, b.extent[k * 4 + 3] ?? -1];
};

/** A stack's turn on screen: the cosine and sine of the camera's orbit and its yaw together. */
interface Turned {
  readonly ca: number;
  readonly sa: number;
}

/** The cell of a slice a buffer offset (`u` across, `v` deep, from the pivot's place) sees, or −1 outside its extent. */
const cellAt = (b: Baked, e: Extent, t: Turned, u: number, v: number): number => {
  const ix = Math.round(t.ca * u + t.sa * v + b.pivot[0]);
  const iy = Math.round(-t.sa * u + t.ca * v + b.pivot[1]);
  if (ix < e[0] || ix > e[1] || iy < e[2] || iy > e[3]) return -1;
  return iy * b.w + ix;
};

/** The buffer pixels a slice's turned extent covers, kept on the buffer. */
const boxOf = (
  r: Raster,
  cam: Camera,
  b: Baked,
  e: Extent,
  t: Turned,
  at: { readonly X0: number; readonly Y0: number },
) => {
  const [pvx, pvy] = b.pivot;
  const us: Array<number> = [];
  const vs: Array<number> = [];
  for (const lx of [e[0] - pvx - 0.5, e[1] - pvx + 0.5])
    for (const ly of [e[2] - pvy - 0.5, e[3] - pvy + 0.5]) {
      us.push(t.ca * lx - t.sa * ly);
      vs.push((t.sa * lx + t.ca * ly) * cam.squash);
    }
  return {
    x0: Math.max(0, Math.floor(at.X0 + Math.min(...us))),
    x1: Math.min(r.w - 1, Math.ceil(at.X0 + Math.max(...us))),
    y0: Math.max(0, Math.floor(at.Y0 + Math.min(...vs))),
    y1: Math.min(r.h - 1, Math.ceil(at.Y0 + Math.max(...vs))),
  };
};

/** Sets a buffer pixel to slice `k`'s cell where the cell is filled and nearer than what is there. */
const plotter = (r: Raster, b: Baked, p: Place, k: number) => {
  const base = k * b.d * b.w;
  const ground = p.ground === true ? 1 : 0;
  return (i: number, cell: number, depth: number): void => {
    const c = b.px[base + cell] ?? 0;
    if (c === 0 || depth <= (r.near[i] ?? 0)) return;
    r.near[i] = depth;
    r.px[i] = p.swap?.[c] ?? c;
    r.group[i] = p.group;
    r.ground[i] = ground;
    r.shade[i] = 0;
  };
};

/**
 * Lays a stack's cast shadow on the ground pixels already drawn: each slice's
 * cells carried down to the stack's foot along the light (`light` world cells
 * across per cell of height), as one flat shade, the way an old game drew it.
 */
export const drawShadow = (
  r: Raster,
  cam: Camera,
  b: Baked,
  p: Place,
  light: readonly [number, number],
): void => {
  const a = cam.turn + p.yaw;
  const turn = { ca: Math.cos(a), sa: Math.sin(a) };
  const n = Math.min(b.h, p.slices ?? b.h);
  const foot = p.z - b.pivot[2];
  for (let k = 0; k < n; k++) {
    const e = extentOf(b, k);
    if (e === undefined) continue;
    const [shx, shy] = p.shear?.(k) ?? [0, 0];
    const o = project(r, cam, p.x + shx + light[0] * k, p.y + shy + light[1] * k);
    const at = { X0: Math.round(o.sx), Y0: Math.round(o.sy - foot * cam.spacing) };
    const box = boxOf(r, cam, b, e, turn, at);
    const base = k * b.d * b.w;
    for (let py = box.y0; py <= box.y1; py++) {
      const v = (py + 0.5 - at.Y0) / cam.squash;
      for (let px = box.x0; px <= box.x1; px++) {
        const i = py * r.w + px;
        const cell = r.ground[i] === 1 ? cellAt(b, e, turn, px + 0.5 - at.X0, v) : -1;
        if (cell >= 0 && (b.px[base + cell] ?? 0) !== 0) r.shade[i] = 1;
      }
    }
  }
};

/** One pixel of a given index, at a world point and height, kept if nearest (a seed in flight). */
export const drawPoint = (
  r: Raster,
  cam: Camera,
  x: number,
  y: number,
  z: number,
  index: number,
  size: number,
  group: number,
): void => {
  const o = project(r, cam, x, y);
  const X0 = Math.round(o.sx - (size - 1) / 2);
  const Y0 = Math.round(o.sy - z * cam.spacing - (size - 1) / 2);
  const depth = o.v * cam.spacing + z * cam.squash;
  for (let dy = 0; dy < size; dy++)
    for (let dx = 0; dx < size; dx++) {
      const px = X0 + dx;
      const py = Y0 + dy;
      if (px < 0 || py < 0 || px >= r.w || py >= r.h) continue;
      const i = py * r.w + px;
      if (depth <= (r.near[i] ?? 0)) continue;
      r.near[i] = depth;
      r.px[i] = index;
      r.group[i] = group;
      r.ground[i] = 0;
      r.shade[i] = 0;
    }
};

/** How much nearer a neighbour must be for an outline to be drawn behind it. */
const STEP = 1.5;

/**
 * The frame's pixels, in table `light`: each palette index in its colour, a
 * shadowed ground pixel a shade darker (a ramp's dark to its deep), and an
 * ink line once around every outlined group's silhouette, on the far side of
 * its edge, never through the stack.
 */
export const resolve = (r: Raster, light: number, out: Uint32Array): void => {
  const table = PACKED[Math.max(0, Math.min(PACKED.length - 1, light))] ?? PACKED[0];
  if (table === undefined) return;
  const ink = table[fixedIndex('ink')] ?? 0;
  const { w, h } = r;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const line =
        (x > 0 && behind(r, i, i - 1)) ||
        (x < w - 1 && behind(r, i, i + 1)) ||
        (y > 0 && behind(r, i, i - w)) ||
        (y < h - 1 && behind(r, i, i + w));
      out[i] = line ? ink : colourOf(r, i, table);
    }
};

/** Whether pixel `i` lies just behind neighbour `j`'s outlined silhouette, so the outline is drawn on it. */
const behind = (r: Raster, i: number, j: number): boolean => {
  const gj = r.group[j] ?? 0;
  return gj !== 0 && gj !== (r.group[i] ?? 0) && (r.near[j] ?? 0) > (r.near[i] ?? 0) + STEP;
};

/** A pixel's colour in a table: its index's, or a shade darker under a shadow (a ramp's dark to its deep). */
const colourOf = (r: Raster, i: number, table: Uint32Array): number => {
  const c = r.px[i] ?? 0;
  if (r.shade[i] !== 1) return table[c] ?? 0;
  const d = DARKER[c] ?? c;
  return d === c ? (table[PALETTE_SIZE + c] ?? 0) : (table[d] ?? 0);
};
