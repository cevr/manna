import {
  CylinderGeometry,
  Group,
  type InstancedMesh,
  type Material,
  Mesh,
  PlaneGeometry,
  Vector3,
} from 'three';
import type { Stage } from '../paper/stage.ts';
import * as P2 from '../paper/vendor/lib/paperkit-2d.js';
import { paperMaterial } from '../paper/vendor/lib/paperkit-3d.js';
import { type StackSower, stackSower } from './sower.ts';
import {
  type Ring,
  type Slice,
  type Stack,
  type Wobble,
  blob,
  circle,
  instancedSlice,
  lobed,
  oval,
  roundRect,
  sliceMesh,
  stackOf,
  strip,
  wobble,
} from './slices.ts';

/** The model's card colours: In Its Order's palette (linen, walnut, olive, leaf, corn, gold), each with a second sheet a shade off so the layers read as contours. */
export const S = {
  table: '#e6d8bd',
  backdrop: '#efe3cb',
  ply: '#cfa877',
  plyB: '#b48b5c',
  meadow: '#97a062',
  meadowB: '#a6ac6c',
  soil: '#8f7259',
  soilB: '#7b604a',
  ridge: '#9d7f64',
  path: '#d6c9b0',
  hill: ['#8d9762', '#9aa36a', '#a9ad73', '#b8b67e', '#c4bd88'],
  stone: '#b9ab91',
  stoneB: '#a59679',
  stoneC: '#c8bca4',
  trunk: '#86654a',
  trunkB: '#715339',
  olive: '#768059',
  oliveB: '#879264',
  oliveC: '#9aa673',
  leaf: '#86b86a',
  leafB: '#6fa05a',
  leafShade: '#5f9451',
  gold: '#e3b24b',
  goldB: '#c99a36',
  shell: '#caa27a',
  shellB: '#a9825d',
  snail: '#b39a80',
} as const;

/** The board's extent: the model's base, its top at y = 0. */
const BOARD = { x0: -23, x1: 23, z0: -27, z1: 12, plies: 3, ply: 0.3 } as const;

/** A slice's card and the spacer under it: 0.12 cards on 0.04 spacers for the land. */
const LAND = { thick: 0.12, step: 0.16 } as const;

/** The field: its x span, the z of each ridge of shoots far to near, the wall across it, the furrow he walks, and the ridge-top height shoots stand on. */
export const FIELD = {
  x0: -12.5,
  x1: 12.5,
  back: [-10.8, -9.2, -7.6, -6, -4.4, -2.8],
  front: [0.6, 2.2, 3.8, 5.4],
  wallZ: -1,
  walkZ: 4.6,
  /** The trough between ridges, where the sower walks. */
  trough: LAND.step * 2 + LAND.thick,
  /** The ridge's top, where the shoots stand. */
  ridgeTop: LAND.step * 4 - 0.04 + LAND.thick,
} as const;

/** The one stalk the close shot watches, on the front ridge nearest the wall. */
export const STALK = new Vector3(4.2, FIELD.ridgeTop, 0.6);

/** The capstones' top, which the snail crosses. */
export const WALL_TOP = LAND.step * 9 + LAND.thick;

/** One stack of the model and the stretch of the opening it is laid in (0..1 of the opening). */
export interface Laid {
  readonly stack: Stack;
  readonly at: number;
  readonly span: number;
}

/** One shoot of the field: where it stands, its cut, its turn, and when it comes up (0..1 of the sprouting). */
export interface Shoot {
  readonly x: number;
  readonly z: number;
  readonly variant: number;
  readonly index: number;
  readonly yaw: number;
  readonly order: number;
}

/** A slice of the hero stalk: when it appears (its stage, `k` of the way through it), and the height it sits at. */
export interface StalkSlice {
  readonly mesh: Mesh;
  readonly y: number;
  readonly stage: 'blade' | 'ear' | 'corn' | 'awn';
  readonly k: number;
}

/** One seed's cast: when it leaves the hand (0..1 of the sowing), and where it lands from the hand. */
export interface Seed {
  readonly mesh: Mesh;
  readonly at: number;
  readonly dx: number;
  readonly dz: number;
}

/** Everything the stacked grain world poses each frame. */
export interface StackWorld {
  readonly laid: ReadonlyArray<Laid>;
  readonly shoots: ReadonlyArray<Shoot>;
  /** By variant, then slice: the instanced card every shoot of that cut shares. */
  readonly shootSlices: ReadonlyArray<ReadonlyArray<InstancedMesh>>;
  readonly sower: StackSower;
  readonly stalk: Group;
  readonly stalkSlices: ReadonlyArray<StalkSlice>;
  readonly snail: Group;
  readonly seeds: ReadonlyArray<Seed>;
}

/** The shoots' cut: slices `SHOOT.step` apart up to `SHOOT.h`. */
export const SHOOT = { h: 0.96, step: 0.12, thick: 0.1, variants: 3 } as const;

/** The stalk's cut: finer slices, so it grows smoothly and reads up close. */
export const STALK_CUT = {
  step: 0.09,
  thick: 0.072,
  blade: 1.5,
  stem: 2.3,
  ear: 3.2,
  awns: 3.6,
} as const;

/**
 * The leaves of a tuft in the slice from `y` to `y + step`: each leaf leaves
 * the stem and leans out as it rises, so its cross-section is a strip along
 * its own direction from where it is at the slice's foot to where it is at
 * its top (the strips of one leaf meet edge to edge, and it reads as one
 * stepped blade), narrowing to its tip.
 */
const tuft = (
  y: number,
  step: number,
  leaves: ReadonlyArray<readonly [number, number]>,
  reach: number,
  width: number,
  core: number,
): Array<Ring> => {
  const rings: Array<Ring> = [];
  if (y < core) rings.push(circle(0, 0, 0.055, 10));
  for (const [a, top] of leaves) {
    if (y >= top) continue;
    const at = (h: number) => 0.02 + reach * Math.pow(Math.min(1, h / top), 1.8);
    const r0 = at(y);
    const r1 = at(y + step);
    const mid = (r0 + r1) / 2;
    const half = width * (1 - y / top) + 0.02;
    rings.push(oval(Math.cos(a) * mid, Math.sin(a) * mid, (r1 - r0) / 2 + 0.05, half, a, 14));
  }
  return rings;
};

/** A rounded rectangle whose edge wobbles by `w` round its centre: a hand-cut plot. */
const plotRing = (x0: number, x1: number, z0: number, z1: number, w: Wobble): Ring => {
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;
  return roundRect(x0, x1, z0, z1, 2).map(([x, z]): readonly [number, number] => {
    const k = w.at(Math.atan2(z - cz, x - cx));
    return [cx + (x - cx) * k, cz + (z - cz) * k];
  });
};

/** The model's land: the board's plies, the meadow, the field's soil, its ridges and the path. */
const land = (mat: Material, rnd: P2.Rnd): Array<Laid> => {
  const out: Array<Laid> = [];
  const lay = (s: ReadonlyArray<Slice>, at: number, span: number, thick: number = LAND.thick) =>
    out.push({ stack: stackOf(s, thick, mat), at, span });
  const plies: Array<Slice> = [];
  for (let i = 0; i < BOARD.plies; i++)
    plies.push({
      y: -BOARD.ply * (BOARD.plies - i),
      rings: [roundRect(BOARD.x0, BOARD.x1, BOARD.z0, BOARD.z1, 0.6)],
      color: i % 2 === 0 ? S.ply : S.plyB,
    });
  lay(plies, 0, 0.0001, BOARD.ply - 0.03);
  lay(
    [
      {
        y: 0,
        rings: [roundRect(BOARD.x0 + 0.3, BOARD.x1 - 0.3, BOARD.z0 + 0.3, BOARD.z1 - 0.3, 0.5)],
        color: S.meadow,
      },
    ],
    0,
    0.0001,
  );
  const plot = wobble(11, 0.02);
  lay(
    [
      { y: LAND.step, rings: [plotRing(-14, 14, -12.4, 7, plot)], color: S.soilB },
      { y: LAND.step * 2, rings: [plotRing(-13.6, 13.6, -12, 6.6, plot)], color: S.soil },
    ],
    0.02,
    0.12,
  );
  [...FIELD.back, ...FIELD.front].forEach((z, i) => {
    const w = wobble(30 + i, 0.08);
    const x0 = FIELD.x0 + (rnd() - 0.5) * 0.4;
    const x1 = FIELD.x1 + (rnd() - 0.5) * 0.4;
    lay(
      [
        { y: LAND.step * 3, rings: [strip(x0, x1, z, 1.25, w)], color: S.soil },
        {
          y: LAND.step * 4 - 0.04,
          rings: [strip(x0 + 0.25, x1 - 0.25, z, 0.75, w)],
          color: S.ridge,
        },
      ],
      0.08 + i * 0.02,
      0.08,
    );
  });
  lay(
    [{ y: LAND.step, rings: [strip(-21, 21, 8.6, 2.2, wobble(9, 0.1))], color: S.path }],
    0.05,
    0.05,
  );
  return out;
};

/** The hills at the back of the board, laid as a contour model: each level the hill's outline at that height. */
const hills = (mat: Material): Array<Laid> => {
  const spec: ReadonlyArray<readonly [number, number, number, number, number]> = [
    [-14, -21, 9, 4.5, 12],
    [3, -23, 11, 3.6, 10],
    [16, -20, 7, 4.2, 13],
    [-4, -17.5, 6, 2.4, 6],
  ];
  return spec.map(([cx, cz, rx, rz, levels], h) => {
    const w = wobble(50 + h, 0.12);
    const slices: Array<Slice> = [];
    for (let k = 0; k < levels; k++) {
      const s = Math.pow(Math.cos(((k / levels) * Math.PI) / 2), 0.7);
      slices.push({
        y: LAND.step * (k + 1),
        rings: [blob(cx + k * 0.12, cz, rx * s, rz * s, w, 48)],
        color:
          S.hill[Math.min(S.hill.length - 1, Math.floor((k / levels) * S.hill.length))] ?? S.meadow,
      });
    }
    return { stack: stackOf(slices, LAND.thick, mat), at: 0.12 + h * 0.06, span: 0.22 };
  });
};

/** The field wall: piles of flat stones along it, capped by a course of slabs the snail can cross. */
const wall = (mat: Material, rnd: P2.Rnd): Array<Laid> => {
  const out: Array<Laid> = [];
  let x = FIELD.x0 - 0.6;
  let i = 0;
  while (x < FIELD.x1 + 0.6) {
    const n = 7;
    const rx = 0.5 + rnd() * 0.25;
    const slices: Array<Slice> = [];
    for (let k = 0; k < n; k++) {
      const cap = k === n - 1;
      const shrink = cap ? 1.08 : 0.82 + rnd() * 0.22 - (k / n) * 0.12;
      slices.push({
        y: LAND.step * (3 + k),
        rings: [
          blob(
            x + (rnd() - 0.5) * 0.3,
            FIELD.wallZ + (rnd() - 0.5) * 0.14,
            rx * shrink,
            0.42 * shrink,
            wobble(100 + i * 10 + k, 0.14),
            20,
          ),
        ],
        color: cap ? S.stoneB : ([S.stone, S.stoneB, S.stoneC][Math.floor(rnd() * 3)] ?? S.stone),
      });
    }
    out.push({
      stack: stackOf(slices, LAND.thick, mat),
      at: 0.3 + ((x - FIELD.x0) / 26) * 0.3,
      span: 0.12,
    });
    x += rx * 1.6;
    i++;
  }
  return out;
};

/** An olive at (x, z): a twisting trunk stacked in bark sections that splits into boughs, and its crown in piles of round leaf cards. */
const olive = (
  mat: Material,
  x: number,
  z: number,
  size: number,
  seed: number,
  at: number,
): Array<Laid> => {
  const rnd = P2.rng(seed);
  const top = 3.4 * size;
  const trunk: Array<Slice> = [];
  const boughs = [0.4, 2.5, 4.4].map((a) => a + rnd() * 0.6);
  for (let k = 0, y = LAND.step; y < top + 1.2 * size; k++, y += LAND.step) {
    const u = y / top;
    const cx = x + Math.sin(y * 0.8) * 0.35 * size;
    const cz = z + Math.cos(y * 0.6) * 0.25 * size;
    const flare = 0.55 * Math.exp(-y * 2.2);
    const rings: Array<Ring> = [];
    if (u < 0.75) rings.push(lobed(cx, cz, (0.62 - 0.16 * u + flare) * size, 5, 0.24, y * 0.5, 30));
    else
      for (const a of boughs) {
        const d = (y - top * 0.75) * 0.75;
        rings.push(lobed(cx + Math.cos(a) * d, cz + Math.sin(a) * d, 0.3 * size, 4, 0.2, y, 20));
      }
    trunk.push({ y, rings, color: k % 2 === 0 ? S.trunk : S.trunkB });
  }
  const out: Array<Laid> = [{ stack: stackOf(trunk, LAND.thick, mat), at, span: 0.14 }];
  const clumps = 11;
  for (let c = 0; c < clumps; c++) {
    const a = rnd() * Math.PI * 2;
    const d = Math.sqrt(rnd()) * 2.3 * size;
    const cx = x + Math.cos(a) * d;
    const cz = z + Math.sin(a) * d * 0.8;
    const base = top + (rnd() * 1.4 - 0.2) * size;
    const R = (0.9 + rnd() * 0.5) * size;
    const n = 7 + Math.floor(rnd() * 3);
    const slices: Array<Slice> = [];
    const tones = [S.olive, S.oliveB, S.oliveC];
    for (let k = 0; k < n; k++) {
      const u = -0.35 + (k / (n - 1)) * 1.3;
      const r = R * Math.sqrt(Math.max(0.04, 1 - u * u));
      slices.push({
        y: base + k * LAND.step,
        rings: [lobed(cx, cz, r, 9, 0.12, k * 0.4 + c, 36)],
        color: tones[(k + c) % 3] ?? S.olive,
      });
    }
    out.push({
      stack: stackOf(slices, LAND.thick, mat),
      at: at + 0.1 + (c / clumps) * 0.15,
      span: 0.08,
    });
  }
  return out;
};

/** The shoot cuts: for each variant, its slices' rings bottom to top. */
const shootCuts = (): Array<Array<Slice>> =>
  Array.from({ length: SHOOT.variants }, (_, v) => {
    const leaves: Array<readonly [number, number]> = [0, 1, 2, 3].map((j) => [
      (j * Math.PI) / 2 + v * 0.5 + (j % 2) * 0.3,
      SHOOT.h * (0.6 + 0.4 * (((j * 7 + v * 3) % 5) / 4)),
    ]);
    const n = Math.round(SHOOT.h / SHOOT.step);
    return Array.from({ length: n }, (_, k) => {
      const y = k * SHOOT.step;
      return {
        y,
        rings: tuft(y, SHOOT.step, leaves, 0.42, 0.15, 0.3),
        color: k < 3 ? S.leafShade : k % 2 === 0 ? S.leaf : S.leafB,
      };
    });
  });

/** The hero stalk's slices, bottom up: blade leaves, a stem, the ear (green, and its gold twin), the beard. */
const stalkSlices = (mat: Material, group: Group): Array<StalkSlice> => {
  const out: Array<StalkSlice> = [];
  const leaves: ReadonlyArray<readonly [number, number]> = [
    [0.3, STALK_CUT.blade],
    [2.4, STALK_CUT.blade * 0.82],
    [4.3, STALK_CUT.blade * 0.66],
  ];
  const put = (s: Slice, stage: StalkSlice['stage'], k: number) => {
    const mesh = sliceMesh(s, STALK_CUT.thick, mat);
    group.add(mesh);
    out.push({ mesh, y: s.y, stage, k });
  };
  for (let y = 0; y < STALK_CUT.blade; y += STALK_CUT.step) {
    const k = y / STALK_CUT.blade;
    const rings = tuft(y, STALK_CUT.step, leaves, 0.62, 0.2, STALK_CUT.blade);
    put(
      {
        y,
        rings,
        color: k < 0.25 ? S.leafShade : Math.round(y / STALK_CUT.step) % 2 === 0 ? S.leaf : S.leafB,
      },
      'blade',
      k,
    );
  }
  for (let y = STALK_CUT.blade; y < STALK_CUT.ear; y += STALK_CUT.step) {
    const k = (y - STALK_CUT.blade) / (STALK_CUT.ear - STALK_CUT.blade);
    const i = Math.round(y / STALK_CUT.step);
    if (y < STALK_CUT.stem) {
      put({ y, rings: [circle(0, 0, 0.055, 10)], color: S.leafShade }, 'ear', k);
      continue;
    }
    const u = (y - STALK_CUT.stem) / (STALK_CUT.ear - STALK_CUT.stem);
    const r = 0.19 * Math.pow(Math.sin(Math.PI * (0.12 + 0.88 * u)), 0.6) + 0.03;
    const turn = ((i % 2) * Math.PI) / 4;
    put(
      { y, rings: [lobed(0, 0, r, 4, 0.3, turn, 32)], color: i % 2 === 0 ? S.leaf : S.leafB },
      'ear',
      k,
    );
    put(
      {
        y,
        rings: [lobed(0, 0, r * 1.12, 4, 0.3, turn, 32)],
        color: i % 2 === 0 ? S.gold : S.goldB,
      },
      'corn',
      u,
    );
  }
  for (let y = STALK_CUT.ear; y < STALK_CUT.awns; y += STALK_CUT.step) {
    const d = 0.06 + (y - STALK_CUT.ear) * 0.55;
    const rings = Array.from({ length: 5 }, (_, j) => {
      const a = (j / 5) * Math.PI * 2;
      return circle(Math.cos(a) * d, Math.sin(a) * d, 0.028, 8);
    });
    put(
      { y, rings, color: S.goldB },
      'awn',
      (y - STALK_CUT.ear) / (STALK_CUT.awns - STALK_CUT.ear),
    );
  }
  return out;
};

/** A snail facing +x: a foot of two long slices, its head lifting, a coiled shell of shrinking discs. */
const snailOf = (mat: Material): Group => {
  const g = new Group();
  const step = 0.06;
  const add = (s: Slice) => g.add(sliceMesh(s, 0.04, mat));
  add({ y: 0, rings: [oval(0.05, 0, 0.42, 0.1)], color: S.snail });
  add({ y: step, rings: [oval(0.02, 0, 0.36, 0.08)], color: S.snail });
  add({ y: step * 2, rings: [oval(0.34, 0, 0.09, 0.06)], color: S.snail });
  add({ y: step * 3, rings: [oval(0.38, 0, 0.07, 0.05)], color: S.snail });
  for (let k = 0; k < 2; k++)
    for (const z of [-0.035, 0.035])
      add({ y: step * (4 + k), rings: [circle(0.42 + k * 0.02, z, 0.015, 6)], color: S.shellB });
  for (let k = 0; k < 7; k++) {
    const u = k / 6;
    const r = 0.25 * Math.sqrt(1 - u * u * 0.85);
    add({
      y: step * (2 + k),
      rings: [circle(-0.06 + Math.cos(k * 1.6) * 0.09 * u, Math.sin(k * 1.6) * 0.09 * u, r, 20)],
      color: k % 2 === 0 ? S.shell : S.shellB,
    });
  }
  return g;
};

/**
 * Build the stacked grain world on its stage: the table, the model board and
 * everything laid on it, the field's shoots as instanced slices, the hero
 * stalk and the sower as slices of their own, the snail and the seed.
 */
export const buildStack = (st: Stage): StackWorld => {
  const mat = paperMaterial({
    vertexColors: true,
    map: st.paper.map,
    normalMap: st.paper.normalMap,
    normalScale: 0.7,
  });
  const rnd = P2.rng(41);
  st.renderer.setClearColor(S.backdrop);
  const far = st.paper.map.clone();
  far.repeat.set(120, 120);
  far.needsUpdate = true;
  const table = new Mesh(new PlaneGeometry(600, 600), paperMaterial({ color: S.table, map: far }));
  table.rotation.x = -Math.PI / 2;
  table.position.y = -BOARD.ply * BOARD.plies;
  table.receiveShadow = true;
  st.scene.add(table);

  const laid: Array<Laid> = [
    ...land(mat, rnd),
    ...hills(mat),
    ...wall(mat, rnd),
    ...olive(mat, -15.4, 5.2, 1.4, 7, 0.4),
    ...olive(mat, 16.5, -9, 0.85, 8, 0.5),
    ...olive(mat, -9, -15.5, 0.7, 9, 0.55),
  ];
  for (const l of laid) st.scene.add(l.stack.mesh);

  const cuts = shootCuts();
  const shoots: Array<Shoot> = [];
  const counts = [0, 0, 0];
  const rows = [...FIELD.back, ...FIELD.front];
  rows.forEach((z, r) => {
    for (let x = FIELD.x0 + 0.9; x < FIELD.x1 - 0.5; x += 1.55) {
      const sx = x + (rnd() - 0.5) * 0.4;
      if (Math.abs(sx - STALK.x) < 0.8 && z === STALK.z) continue;
      const variant = Math.floor(rnd() * SHOOT.variants);
      const index = counts[variant] ?? 0;
      counts[variant] = index + 1;
      shoots.push({
        x: sx,
        z: z + (rnd() - 0.5) * 0.12,
        variant,
        index,
        yaw: rnd() * Math.PI * 2,
        order: (r + rnd() * 0.8) / rows.length,
      });
    }
  });
  const shootSlices = cuts.map((slices, v) =>
    slices.map((s) => {
      const m = instancedSlice(s, SHOOT.thick, mat, Math.max(1, counts[v] ?? 1));
      st.scene.add(m);
      return m;
    }),
  );

  const sower = stackSower(mat);
  st.scene.add(sower.group);

  const stalk = new Group();
  stalk.position.copy(STALK);
  const stalkParts = stalkSlices(mat, stalk);
  st.scene.add(stalk);

  const snail = snailOf(mat);
  st.scene.add(snail);

  const seedGeo = new CylinderGeometry(0.07, 0.07, 0.04, 10);
  const seedMat = paperMaterial({ color: S.gold, map: st.paper.map });
  const seeds: Array<Seed> = Array.from({ length: 26 }, (_, i) => {
    const mesh = new Mesh(seedGeo, seedMat);
    mesh.castShadow = true;
    st.scene.add(mesh);
    return { mesh, at: i / 26, dx: 0.6 + rnd() * 1.6, dz: (rnd() - 0.5) * 1.2 };
  });

  return { laid, shoots, shootSlices, sower, stalk, stalkSlices: stalkParts, snail, seeds };
};
