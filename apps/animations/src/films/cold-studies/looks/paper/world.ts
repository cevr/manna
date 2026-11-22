import { CircleGeometry, Group, Mesh, type Object3D, Vector3 } from 'three';
import { ell, fan, mound, type Pts, wallRow } from './shapes.ts';
import { type Sower, sowerDoll } from './sower.ts';
import { type Pop, type Rise, type Stage, popOn, printGround } from './stage.ts';
import * as EX from './vendor/examples/countryside.js';
import * as P2 from './vendor/lib/paperkit-2d.js';
import { makeCard, paperMaterial } from './vendor/lib/paperkit-3d.js';

/** The world's colours: In Its Order's palette (its linen, walnut, olive, leaf, corn, gold and peach morning). */
export const C = {
  page: '#d8ccb0',
  meadow: '#97a062',
  meadowB: '#86965c',
  soil: '#ab8163',
  furrow: '#8d6548',
  path: '#d1c6b4',
  olive: '#768059',
  leaf: '#86b86a',
  leafShade: '#5f9451',
  corn: '#e2c46f',
  gold: '#e6b347',
  goldShade: '#b8862b',
  trunk: '#83644b',
  stone: '#b7a68a',
  hillBack: '#6f7a55',
  hillMid: '#87905f',
  hillFront: '#a3a56c',
  peachTop: '#f4b18b',
  peachLow: '#f9d08e',
  shell: '#c9a27a',
  snail: '#b39a80',
} as const;

const D = P2.draw2;

/** The printed ground's extent, in world units. */
const BOUNDS = { x0: -64, x1: 64, z0: -62, z1: 38 } as const;

/** The field: its x span, and the z of each furrow's row of shoots, far to near; the wall runs across it. */
export const FIELD = {
  x0: -12,
  x1: 12,
  back: [-10.8, -9.2, -7.6, -6, -4.4, -2.8],
  front: [0.6, 2.2, 3.8, 5.4],
  wallZ: -1,
  /** The furrow the sower walks, between the front rows. */
  walkZ: 4.6,
} as const;

/** The one stalk the close shot watches, in the front plot's second row. */
export const STALK = new Vector3(5, 0, 2.2);

/** The doll's scale: papercraft's 3.6-unit hero. */
const SOWER_SCALE = 1.6;

/** One seed's cast: when it leaves the hand (0..1 of the sowing), and where it lands from the hand. */
export interface Seed {
  readonly mesh: Mesh;
  readonly at: number;
  readonly dx: number;
  readonly dz: number;
}

/** The stalk's three cards and the hinges they rise on. */
export interface Stalk {
  readonly group: Group;
  readonly blade: Pop;
  readonly ear: Pop;
  readonly corn: Pop;
}

/** Everything the grain world poses each frame. */
export interface GrainWorld {
  readonly pops: ReadonlyArray<Pop>;
  readonly sower: Sower;
  readonly sowerPop: Pop;
  readonly seeds: ReadonlyArray<Seed>;
  readonly stalk: Stalk;
  readonly snail: Group;
  readonly wallTop: number;
  /** The shoots between the close shot's camera and the stalk, which that shot leaves out. */
  readonly near: ReadonlyArray<Group>;
}

/** A card's print and cut at the kit's usual weight for a world piece. */
const cardOf = (
  st: Stage,
  pts: Pts,
  paint: P2.Paint,
  seed: number,
  o: { ppu?: number; back?: 'kraft' | 'mirror' | P2.Paint | false; edge?: number } = {},
) =>
  makeCard(pts, {
    paint,
    paper: st.paper,
    thickness: 0.08,
    edgeWidth: o.edge ?? 0.08,
    pxPerUnit: o.ppu ?? 36,
    seed,
    back: o.back ?? 'kraft',
  });

/** The stone print: a top-lit stone colour, laid courses, flecks, an inner shade. */
const stonePrint: P2.Paint = (P) => {
  P.gradient(P2.shade(C.stone, 0.1), P2.shade(C.stone, -0.15), 0.4);
  P.marks('brick', { color: P2.shade(C.stone, -0.45), alpha: 0.55, size: 0.12 });
  P.marks('dot', { color: P2.shade(C.stone, 0.4), alpha: 0.4, size: 0.03, density: 0.4 });
  P.innerShade(P2.shade(C.stone, -0.6), { alpha: 0.4, blurPx: 8 });
};

/** A leaf print: a top-lit green, a pale midrib, an inner shade. */
const leafPrint =
  (c: string): P2.Paint =>
  (P) => {
    P.gradient(P2.shade(c, 0.14), P2.shade(c, -0.16), 0.2);
    P.felt(1);
    P.marks('hatch', { color: P2.shade(c, -0.3), alpha: 0.25, size: 0.04, angle: 1.4 });
    P.innerShade(P2.shade(c, -0.55), { alpha: 0.3, blurPx: 6 });
  };

/** A hill's sail: papercraft's peak outline (a curved, leaning crest). */
const peak = (w: number, h: number, lean = 0.15): Pts => {
  const p: Pts = [[w / 2, 0]];
  for (let i = 1; i < 28; i++) {
    const t = i / 28;
    const x = w / 2 - t * w;
    const k = Math.min(1, Math.abs(x / (w / 2) - lean));
    p.push([x, h * (1 - Math.pow(k, 1.7)) * (0.95 + 0.05 * Math.sin(t * 11))]);
  }
  p.push([-w / 2, 0]);
  return p;
};

/** An ear of grain on its stem, `L` tall: green, or gold and bowed (`ripe`). */
const earPiece = (L: number, ripe: boolean) =>
  P2.drawnPiece(
    (g, ink) => {
      const head = ripe ? C.gold : C.leaf;
      const stem = ripe ? P2.mix(C.corn, C.olive, 0.35) : C.leafShade;
      const bow = ripe ? 0.16 : 0.03;
      g.fillStyle = ink(stem);
      D.poly(g, [
        [-0.03, 0],
        [0.03, 0],
        [0.035 + bow * 0.6, L * 0.72],
        [-0.025 + bow * 0.6, L * 0.72],
      ]);
      g.fillStyle = ink(P2.shade(stem, 0.05));
      for (const [y, a, len] of [
        [0.18, 0.9, 0.55],
        [0.38, 2.3, 0.5],
      ] as const)
        P2.fillLeaf(g, 0, L * y, len, a, 0.12);
      const bx = bow * 0.6;
      const by = L * 0.7;
      const len = L * 0.3;
      const tilt = -bow * 1.4;
      const along = (u: number, side: number): [number, number] => [
        bx + Math.sin(-tilt) * u * len + Math.cos(tilt) * side,
        by + Math.cos(tilt) * u * len + Math.sin(tilt) * side,
      ];
      g.fillStyle = ink(P2.shade(head, 0.22));
      for (let i = 0; i < 3; i++)
        for (const s of [-1, 1]) {
          const [x0, y0] = along(0.55 + i * 0.2, s * 0.06);
          const [x1, y1] = along(1.15 + i * 0.12, s * (0.2 + i * 0.05));
          D.poly(g, [
            [x0 - 0.02, y0],
            [x0 + 0.02, y0],
            [x1 + 0.015, y1],
            [x1 - 0.015, y1],
          ]);
        }
      g.fillStyle = ink(head);
      const n = 6;
      for (let i = 0; i < n; i++) {
        const u = (i + 0.6) / (n + 0.4);
        const r = 0.12 * (1 - u * 0.4);
        for (const s of [-1, 1]) {
          const [x, y] = along(u, s * r * 1.05);
          D.ell(g, x, y, r, r * 1.45, tilt - s * 0.45);
        }
      }
      const [cx, cy] = along(0.5, 0);
      D.ell(g, cx, cy, 0.08, len * 0.5, tilt);
      g.fillStyle = ink(P2.shade(head, -0.28), 'print');
      for (let i = 0; i < n; i++) {
        const u = (i + 0.6) / (n + 0.4);
        const [x, y] = along(u, 0);
        D.ell(g, x, y - 0.06, 0.012, 0.05, tilt);
      }
    },
    { w: 1.6, h: L + 0.25, name: ripe ? 'full corn' : 'green ear' },
  );

/** A snail in profile, facing +x: a coiled shell on a soft body. */
const snailPiece = () =>
  P2.drawnPiece(
    (g, ink) => {
      g.fillStyle = ink(C.snail);
      D.poly(g, [
        [-0.32, 0],
        [0.36, 0],
        [0.42, 0.08],
        [0.4, 0.16],
        [0.3, 0.14],
        [-0.3, 0.08],
      ]);
      D.rect(g, 0.33, 0.1, 0.04, 0.16, 0.02);
      D.rect(g, 0.39, 0.1, 0.035, 0.12, 0.02);
      g.fillStyle = ink(C.shell);
      D.ell(g, -0.04, 0.26, 0.22, 0.22);
      g.fillStyle = ink(P2.shade(C.shell, -0.25));
      D.ell(g, -0.02, 0.27, 0.13, 0.13);
      g.fillStyle = ink(P2.shade(C.shell, 0.15));
      D.ell(g, 0.0, 0.28, 0.06, 0.06);
      g.fillStyle = ink('#2a1608', 'print');
      D.ell(g, 0.35, 0.25, 0.015, 0.015);
    },
    { w: 0.9, h: 0.55, name: 'snail' },
  );

/**
 * Build the grain world on `st`: the printed page (meadow, the furrowed field,
 * a path), far hills, trees and bushes, the field wall, the shoots of every
 * row, the sower, his seed, the stalk the close shot watches, a snail, and a
 * peach morning sky as a backdrop card.
 */
export const buildGrain = (st: Stage): GrainWorld => {
  const rnd = P2.rng(1889);
  const between = (a: number, b: number) => a + rnd() * (b - a);
  const pops: Array<Pop> = [];
  const put = (
    child: Object3D,
    o: {
      x: number;
      z: number;
      yaw?: number;
      size: number;
      sway?: number;
      cue?: Rise;
      order?: number;
      rest?: number;
    },
  ) => {
    const p = popOn(st.scene, child, {
      x: o.x,
      z: o.z,
      yaw: o.yaw ?? 0,
      rest: o.rest ?? (rnd() - 0.5) * 0.08,
      size: o.size,
      jitter: 0.5,
      sway: o.sway ?? 0,
      cue: o.cue ?? 'open',
      order: o.order ?? Math.min(1, Math.max(0, (24 - o.z) / 60)),
    });
    pops.push(p);
    return p;
  };

  printGround(st, BOUNDS, C.page, ({ g, X, Z, ppu, torn, washes }) => {
    torn(
      [
        [-40, -40],
        [40, -40],
        [40, 30],
        [-40, 30],
      ],
      C.meadow,
    );
    washes([C.meadow, C.meadowB, C.olive, C.corn]);
    const plot = (z0: number, z1: number) => {
      torn(
        [
          [FIELD.x0 - 0.8, z0],
          [FIELD.x1 + 0.8, z0],
          [FIELD.x1 + 0.6, z1],
          [FIELD.x0 - 0.6, z1],
        ],
        C.soil,
      );
    };
    plot(-11.8, -1.6);
    plot(-0.4, 6.2);
    g.fillStyle = C.furrow;
    for (const z of [...FIELD.back, ...FIELD.front, FIELD.walkZ, -2])
      for (let x = FIELD.x0 - 0.2; x < FIELD.x1; x += 0.5)
        g.fillRect(X(x), Z(z) - 0.12 * ppu, 0.42 * ppu, 0.24 * ppu);
    torn(
      [
        [-30, 30],
        [-24, 30],
        [-15.5, 8],
        [-14.5, -12],
        [-10, -30],
        [-13, -30],
        [-17, -12],
        [-18.5, 8],
      ],
      C.path,
    );
  });

  const backdrop = cardOf(
    st,
    [
      [-70, 0],
      [70, 0],
      [70, 34],
      [-70, 34],
    ],
    (P) => {
      P.gradient(C.peachLow, C.peachTop, 0);
      P.felt(0.6);
      P.layer(ell(-18, 22, 3.2, 3.2), P2.mix(C.peachLow, '#fff4d8', 0.5), {
        lip: 0.6,
        shadow: 0.4,
      });
      P.innerShade(P2.shade(C.peachTop, -0.3), { alpha: 0.2, blurPx: 30 });
    },
    7,
    { ppu: 6, back: false },
  );
  backdrop.position.set(0, 0, -48);
  backdrop.receiveShadow = false;
  st.scene.add(backdrop);

  const hillRows: ReadonlyArray<readonly [number, string, number, number]> = [
    [-40, P2.mix(C.hillBack, C.peachTop, 0.35), 12, 22],
    [-34, C.hillBack, 10, 20],
    [-28, C.hillMid, 8, 16],
    [-23, C.hillFront, 6, 13],
  ];
  hillRows.forEach(([z, col, h, w], row) => {
    for (let x = -46 + row * 5; x < 48; x += w * between(0.55, 0.75)) {
      const hw = w * between(0.8, 1.2);
      const hh = h * between(0.75, 1.15);
      put(
        cardOf(
          st,
          P2.roughen(peak(hw, hh, between(-0.3, 0.3)), rnd),
          EX.paintHill({ ground: col, accent: '#f3e6c8' }),
          100 + row * 20 + Math.round(x),
          { ppu: 10 },
        ),
        { x, z: z + between(-1.5, 1.5), size: 1.4, yaw: between(-0.1, 0.1) },
      );
    }
  });

  const trees: ReadonlyArray<readonly [number, number]> = [
    [-20, -17],
    [-14, -19],
    [-7, -16.5],
    [3, -18],
    [10, -16],
    [17, -18.5],
    [22, -12],
    [-22, -6],
    [21, -2],
    [-24, 5],
  ];
  trees.forEach(([x, z], i) => {
    const h = between(6.5, 8.5);
    const pts = P2.roughen(
      EX.shape.tree(rnd, { w: h * 0.8, h, lobes: 7 + (i % 3), canopy: 0.76, trunk: 0.24 }),
      rnd,
    );
    const leaf = [C.olive, C.leaf, P2.mix(C.olive, C.corn, 0.3)][i % 3] ?? C.olive;
    const accents = [P2.shade(C.olive, -0.25), C.corn] as const;
    put(
      cardOf(
        st,
        pts,
        EX.paintTree({ leaf, trunk: C.trunk, accents }, { trunkTop: 0.24, berries: 0 }),
        200 + i,
        { ppu: 22 },
      ),
      {
        x,
        z,
        size: 1.1,
        sway: 0.5,
        yaw: between(-0.2, 0.2),
      },
    );
  });

  const bushes: ReadonlyArray<readonly [number, number, number]> = [
    [-15, -3, 5],
    [14.5, -8, 6],
    [15, 5, 5.5],
    [-15.5, 6.5, 4.5],
    [-9, -14, 5],
    [7, -13.5, 6],
    [26, 8, 6],
    [-28, -2, 6],
  ];
  bushes.forEach(([x, z, w], i) => {
    const col = i % 2 === 0 ? C.olive : C.leafShade;
    const accents = [C.corn, P2.shade(C.leaf, 0.2)] as const;
    put(
      cardOf(
        st,
        mound(rnd, w, w * 0.45, 6, 0.2),
        EX.paintBush({ leaf: col, accents }, { bands: 1 }),
        300 + i,
        { ppu: 26 },
      ),
      {
        x,
        z,
        size: 0.8,
        sway: 0.5,
        yaw: between(-0.3, 0.3),
      },
    );
  });

  const rocks: ReadonlyArray<readonly [number, number]> = [
    [13.5, 1],
    [-13.5, -8],
    [-19, 12],
  ];
  rocks.forEach(([x, z], i) => {
    const w = between(2.2, 3);
    put(
      cardOf(st, mound(rnd, w, w * 0.6, 4, 0.1), EX.paintRock({ stone: C.stone }), 320 + i, {
        ppu: 30,
      }),
      {
        x,
        z,
        size: 0.6,
        yaw: between(-0.3, 0.3),
      },
    );
  });

  const WALL_H = 1.3;
  const segment = 5.4;
  for (let x = FIELD.x0 - 1; x < FIELD.x1 + 1; x += segment - 0.05) {
    put(
      cardOf(st, wallRow(rnd, segment, WALL_H, 6), stonePrint, 400 + Math.round(x), { ppu: 48 }),
      {
        x: x + segment / 2,
        z: FIELD.wallZ + between(-0.08, 0.08),
        size: 0.6,
        yaw: between(-0.03, 0.03),
      },
    );
  }

  const shootKinds = Array.from({ length: 6 }, (_, k) => {
    const n = 2 + (k % 2);
    const L = 0.7 + (k % 3) * 0.12;
    const leaves = Array.from({ length: n }, (_, i): readonly [number, number, number] => {
      const u = n === 1 ? 0 : i / (n - 1) - 0.5;
      return [L * (1 - Math.abs(u) * 0.35), Math.PI / 2 - u * 0.9, -u * 0.6];
    });
    return cardOf(
      st,
      fan(leaves, { wf: 0.16 }),
      leafPrint(k % 2 === 0 ? C.leaf : P2.mix(C.leaf, C.olive, 0.4)),
      500 + k,
      { ppu: 60, edge: 0.025 },
    );
  });
  const near: Array<Group> = [];
  const rows = [...FIELD.back, ...FIELD.front];
  rows.forEach((z, ri) => {
    for (let x = FIELD.x0 + 0.4; x <= FIELD.x1 - 0.2; x += 1.1) {
      const jx = x + between(-0.25, 0.25);
      if (Math.hypot(jx - STALK.x, z - STALK.z) < 1.1) continue;
      const kind = shootKinds[Math.floor(rnd() * shootKinds.length)];
      if (kind === undefined) continue;
      const m = kind.clone();
      m.scale.setScalar(between(0.85, 1.15));
      const before = z > STALK.z + 0.4 && Math.abs(jx - STALK.x) < 3.2;
      const p = put(m, {
        x: jx,
        z: z + between(-0.12, 0.12),
        size: 0.3,
        sway: 0.9,
        yaw: between(-0.35, 0.35),
        cue: 'sprout',
        order: Math.min(
          1,
          Math.max(
            0,
            ((jx - FIELD.x0) / (FIELD.x1 - FIELD.x0)) * 0.75 + (ri % 3) * 0.08 + rnd() * 0.08,
          ),
        ),
      });
      if (before) near.push(p.group);
    }
  });

  const sower = sowerDoll(st.paper);
  sower.root.scale.setScalar(SOWER_SCALE);
  const sowerPop = put(sower.root, { x: -9, z: FIELD.walkZ, size: 0.9, rest: 0, order: 0.05 });

  const seedGeo = new CircleGeometry(0.07, 7);
  const seedMat = paperMaterial({ color: P2.mix(C.corn, '#fff4d8', 0.35) });
  const seeds: Array<Seed> = Array.from({ length: 70 }, () => {
    const mesh = new Mesh(seedGeo, seedMat);
    mesh.castShadow = true;
    st.scene.add(mesh);
    return { mesh, at: rnd(), dx: between(0.4, 3.2), dz: between(-2.2, 1.6) };
  });

  const stalkGroup = new Group();
  stalkGroup.position.copy(STALK);
  st.scene.add(stalkGroup);
  const bladePts = fan(
    [
      [1.05, 1.95, 0.5],
      [1.45, 1.62, -0.25],
      [1.2, 1.25, -0.55],
    ],
    { wf: 0.13, base: 0.1 },
  );
  const stalkPop = (child: Object3D, cue: Rise, z: number, size: number) => {
    const p = popOn(stalkGroup, child, {
      x: 0,
      z,
      y: 0.01,
      yaw: 0,
      rest: 0,
      size,
      jitter: 0.6,
      sway: 0.5,
      cue,
      order: 0,
    });
    pops.push(p);
    return p;
  };
  const bladeP = stalkPop(
    cardOf(st, bladePts, leafPrint(C.leaf), 601, { ppu: 90, back: 'mirror', edge: 0.03 }),
    'blade',
    0.12,
    0.45,
  );
  const [earPts, earPaint] = earPiece(2.3, false);
  const earP = stalkPop(
    cardOf(st, earPts, earPaint, 602, { ppu: 90, back: 'mirror', edge: 0.03 }),
    'ear',
    0,
    0.55,
  );
  const [cornPts, cornPaint] = earPiece(2.6, true);
  const cornP = stalkPop(
    cardOf(st, cornPts, cornPaint, 603, { ppu: 90, back: 'mirror', edge: 0.03 }),
    'corn',
    -0.12,
    0.6,
  );

  const snail = new Group();
  const [sp, spaint] = snailPiece();
  const snailCard = cardOf(st, sp, spaint, 701, { ppu: 120, back: 'mirror' });
  snail.add(snailCard);
  st.scene.add(snail);

  st.pops.push(...pops);
  return {
    pops,
    sower,
    sowerPop,
    seeds,
    stalk: { group: stalkGroup, blade: bladeP, ear: earP, corn: cornP },
    snail,
    wallTop: WALL_H * 0.93,
    near,
  };
};
