import {
  BufferAttribute,
  type BufferGeometry,
  Color,
  ExtrudeGeometry,
  InstancedMesh,
  type Material,
  Mesh,
  Shape,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as P2 from '../paper/vendor/lib/paperkit-2d.js';
import { edgeColorFor } from '../paper/vendor/lib/paperkit-3d.js';

/** A closed outline on the board, as (x, z) pairs in world units (one unit about a centimetre of card). */
export type Ring = ReadonlyArray<readonly [number, number]>;

/** One die-cut slice: its outlines at one height (`y`, its underside), the colour of its card and of its cut sides. */
export interface Slice {
  readonly y: number;
  readonly rings: ReadonlyArray<Ring>;
  readonly color: string;
  readonly edge?: string;
}

/** A stack of slices drawn as one mesh, and where each slice's vertices end, so the stack can show its lowest `k`. */
export interface Stack {
  readonly mesh: Mesh;
  readonly ends: ReadonlyArray<number>;
}

const shapeOf = (ring: Ring): Shape => {
  const s = new Shape();
  ring.forEach(([x, z], i) => {
    if (i === 0) s.moveTo(x, -z);
    else s.lineTo(x, -z);
  });
  s.closePath();
  return s;
};

const cap = new Color();
const side = new Color();

/**
 * One slice's card: its outlines cut from stock `thick` deep and laid flat at
 * its height, the face in its colour and the cut sides in the stock's own
 * darker edge (papercraft's `edgeColorFor`), carried as vertex colours so a
 * whole stack shares one paper material.
 */
export const sliceGeometry = (s: Slice, thick: number): BufferGeometry => {
  const g = new ExtrudeGeometry(s.rings.map(shapeOf), {
    depth: thick,
    bevelEnabled: false,
    curveSegments: 4,
  });
  g.rotateX(-Math.PI / 2);
  g.translate(0, s.y, 0);
  const n = g.getAttribute('position').count;
  const col = new Float32Array(n * 3);
  cap.set(s.color);
  side.set(s.edge ?? edgeColorFor(s.color));
  for (const grp of g.groups) {
    const c = grp.materialIndex === 0 ? cap : side;
    for (let i = grp.start; i < Math.min(n, grp.start + grp.count); i++) {
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
  }
  g.setAttribute('color', new BufferAttribute(col, 3));
  g.clearGroups();
  return g;
};

/** Slices merged into one shadowed mesh, lowest first. */
export const stackOf = (slices: ReadonlyArray<Slice>, thick: number, mat: Material): Stack => {
  const parts = [...slices].sort((a, b) => a.y - b.y).map((s) => sliceGeometry(s, thick));
  const ends: Array<number> = [];
  let n = 0;
  for (const g of parts) {
    n += g.getAttribute('position').count;
    ends.push(n);
  }
  const merged = mergeGeometries(parts);
  for (const g of parts) g.dispose();
  const mesh = new Mesh(merged, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return { mesh, ends };
};

/** Show the stack's lowest `k` slices (none at 0, all at its length). */
export const showSlices = (s: Stack, k: number) => {
  const shown = Math.max(0, Math.min(s.ends.length, Math.floor(k)));
  s.mesh.visible = shown > 0;
  s.mesh.geometry.setDrawRange(0, shown > 0 ? (s.ends[shown - 1] ?? 0) : 0);
};

/** One slice as its own mesh, so it can slide, shear and hide alone. */
export const sliceMesh = (s: Slice, thick: number, mat: Material): Mesh => {
  const m = new Mesh(sliceGeometry({ ...s, y: 0 }, thick), mat);
  m.position.y = s.y;
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
};

/** A slice repeated `count` times (a field of shoots), each placed by its own matrix. */
export const instancedSlice = (
  s: Slice,
  thick: number,
  mat: Material,
  count: number,
): InstancedMesh => {
  const m = new InstancedMesh(sliceGeometry({ ...s, y: 0 }, thick), mat, count);
  m.castShadow = true;
  m.receiveShadow = true;
  m.frustumCulled = false;
  return m;
};

/** An ellipse about (cx, cz), turned `rot`. */
export const oval = (cx: number, cz: number, rx: number, rz: number, rot = 0, n = 22): Ring =>
  Array.from({ length: n }, (_, i): readonly [number, number] => {
    const a = (i / n) * Math.PI * 2;
    const x = Math.cos(a) * rx;
    const z = Math.sin(a) * rz;
    return [cx + x * Math.cos(rot) - z * Math.sin(rot), cz + x * Math.sin(rot) + z * Math.cos(rot)];
  });

/** A circle about (cx, cz). */
export const circle = (cx: number, cz: number, r: number, n = 18): Ring => oval(cx, cz, r, r, 0, n);

/** A scalloped disc: `lobes` bumps `depth` of its radius deep, turned `rot` (a leaf pile's card, a spikelet whorl, a bark section). */
export const lobed = (
  cx: number,
  cz: number,
  r: number,
  lobes: number,
  depth: number,
  rot = 0,
  n = 40,
): Ring =>
  Array.from({ length: n }, (_, i): readonly [number, number] => {
    const a = (i / n) * Math.PI * 2;
    const k = r * (1 - depth / 2 + (depth / 2) * Math.cos(lobes * (a + rot)));
    return [cx + Math.cos(a) * k, cz + Math.sin(a) * k];
  });

/** A wobbly outline's radius at each angle: a seeded sum of low harmonics, so each blob is its own. */
export interface Wobble {
  readonly at: (a: number) => number;
}

/** A seeded wobble `amp` of the radius deep. */
export const wobble = (seed: number, amp: number): Wobble => {
  const rnd = P2.rng(seed);
  const terms = [2, 3, 5].map((k): readonly [number, number, number] => [
    k,
    rnd() * Math.PI * 2,
    (amp * (0.5 + rnd() * 0.5)) / k,
  ]);
  return { at: (a) => 1 + terms.reduce((s, [k, ph, m]) => s + m * Math.sin(k * a + ph), 0) };
};

/** A blob: an ellipse whose radius wobbles by `w`, about (cx, cz). */
export const blob = (cx: number, cz: number, rx: number, rz: number, w: Wobble, n = 36): Ring =>
  Array.from({ length: n }, (_, i): readonly [number, number] => {
    const a = (i / n) * Math.PI * 2;
    const k = w.at(a);
    return [cx + Math.cos(a) * rx * k, cz + Math.sin(a) * rz * k];
  });

/** A long strip with round ends from x0 to x1 along z, `w` wide, its edges wobbling by `w`'s share. */
export const strip = (x0: number, x1: number, z: number, w: number, wob?: Wobble): Ring => {
  const r = w / 2;
  const pts: Array<readonly [number, number]> = [];
  const n = Math.max(6, Math.ceil((x1 - x0) / 0.5));
  for (let i = 0; i <= n; i++) {
    const x = x0 + r + ((x1 - x0 - 2 * r) * i) / n;
    pts.push([x, z - r * (wob?.at(x) ?? 1)]);
  }
  for (let i = 1; i < 8; i++) {
    const a = -Math.PI / 2 + (i / 8) * Math.PI;
    pts.push([x1 - r + Math.cos(a) * r, z + Math.sin(a) * r]);
  }
  for (let i = n; i >= 0; i--) {
    const x = x0 + r + ((x1 - x0 - 2 * r) * i) / n;
    pts.push([x, z + r * (wob?.at(x + 7) ?? 1)]);
  }
  for (let i = 1; i < 8; i++) {
    const a = Math.PI / 2 + (i / 8) * Math.PI;
    pts.push([x0 + r + Math.cos(a) * r, z + Math.sin(a) * r]);
  }
  return pts;
};

/** A rectangle with rounded corners, x0..x1 by z0..z1, its corners `r` round. */
export const roundRect = (x0: number, x1: number, z0: number, z1: number, r: number): Ring => {
  const pts: Array<readonly [number, number]> = [];
  const corners: ReadonlyArray<readonly [number, number, number]> = [
    [x1 - r, z1 - r, 0],
    [x0 + r, z1 - r, Math.PI / 2],
    [x0 + r, z0 + r, Math.PI],
    [x1 - r, z0 + r, (3 * Math.PI) / 2],
  ];
  for (const [cx, cz, a0] of corners)
    for (let i = 0; i <= 6; i++) {
      const a = a0 + (i / 6) * (Math.PI / 2);
      pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
    }
  return pts;
};
