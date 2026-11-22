import { Group, type Object3D } from 'three';
import * as P2 from './vendor/lib/paperkit-2d.js';
import { type PaperTextures, makeCard } from './vendor/lib/paperkit-3d.js';

/** The sower's colours, from his cast sheet (library/cast/sower/cast-sheet/look.md). */
export const SOWER = {
  linen: '#d1c6b4',
  band: '#ab8163',
  hair: '#4a3324',
  skin: '#c48c63',
  mantle: '#768059',
  mantleSide: '#6a7350',
  belt: '#83644b',
  bag: '#ab8163',
  sandal: '#6e4a30',
} as const;

/** The doll and the joints its pose turns. */
export interface Sower {
  readonly root: Group;
  readonly body: Group;
  readonly legs: readonly [Group, Group];
  /** The right arm (the sowing hand) and the left. */
  readonly arms: readonly [Group, Group];
}

/** How tall the doll stands before its scale, to the top of its headcloth. */
export const SOWER_HEIGHT = 2.95;

const D = P2.draw2;

/** A card's outline extent. */
const ext = (pts: ReadonlyArray<readonly [number, number]>) =>
  pts.reduce(
    (e, [x, y]) => ({
      x0: Math.min(e.x0, x),
      x1: Math.max(e.x1, x),
      y0: Math.min(e.y0, y),
      y1: Math.max(e.y1, y),
    }),
    { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity },
  );

/** A plain print: a soft gradient, felt and an inner shade, for a card's back. */
const plain =
  (c: string): P2.Paint =>
  (P) => {
    P.gradient(P2.shade(c, 0.08), P2.shade(c, -0.1), 0.5);
    P.felt();
    P.innerShade(P2.shade(c, -0.5), { alpha: 0.25, blurPx: 8 });
  };

/**
 * The sower as a small 3D paper model, built as papercraft's own hero doll
 * is (a frontal card per part with a profile card standing behind it, layers
 * kept clear of each other's thickness, limbs on hip and shoulder pivots):
 * linen headcloth with its walnut band over dark hair, a beard, a linen tunic
 * to the shins, the short olive mantle over it, a walnut belt, the seed bag
 * at his left hip on a strap from his right shoulder. He faces +z; his right
 * side is −x.
 */
export const sowerDoll = (paper: PaperTextures): Sower => {
  const root = new Group();
  const body = new Group();
  root.add(body);
  const PROFILE = -Math.PI / 2;
  const T = 0.05;
  const GAP = 0.03;
  const SIDE = 0.01;
  const card = (
    [pts, paint]: [Array<[number, number]>, P2.Paint],
    seed: number,
    o: {
      x?: number;
      y?: number;
      z?: number;
      ry?: number;
      parent?: Object3D;
      back?: 'mirror' | P2.Paint;
      cut?: Array<[number, number]>;
    } = {},
  ) => {
    const m = makeCard(pts, {
      paint,
      paper,
      thickness: T,
      edgeWidth: 0.04,
      pxPerUnit: 72,
      seed,
      back: o.back ?? 'mirror',
      folds: [],
      geomPts: o.cut ?? null,
    });
    m.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0);
    m.rotation.y = o.ry ?? 0;
    (o.parent ?? body).add(m);
    return m;
  };
  const behind = (piece: [Array<[number, number]>, P2.Paint], z0: number) =>
    z0 - T / 2 - GAP - ext(piece[0]).x1;
  const band = (pts: Array<[number, number]>, lo: number, hi: number, k: 0 | 1 = 1) =>
    (
      [
        [lo, 1],
        [hi, -1],
      ] as const
    ).reduce<Array<[number, number]>>((poly, [v, s]) => {
      const out: Array<[number, number]> = [];
      const ok = (p: readonly [number, number]) => s * (p[k] - v) >= 0;
      poly.forEach((a, i) => {
        const b = poly[(i + 1) % poly.length] ?? a;
        if (ok(a)) out.push(a);
        if (ok(a) !== ok(b)) {
          const t = (v - a[k]) / (b[k] - a[k]);
          out.push(k === 1 ? [a[0] + (b[0] - a[0]) * t, v] : [v, a[1] + (b[1] - a[1]) * t]);
        }
      });
      return out;
    }, pts);
  const Z = { face: 0.16, mantle: 0.08, tunic: 0, legs: -0.16 };

  const tunicFront = P2.drawnPiece(
    (g, ink) => {
      g.fillStyle = ink(SOWER.linen);
      D.poly(g, [
        [-0.42, 0],
        [0.42, 0],
        [0.36, 1.5],
        [0.3, 1.66],
        [-0.3, 1.66],
        [-0.36, 1.5],
      ]);
      g.fillStyle = ink(P2.shade(SOWER.linen, -0.12), 'print');
      D.rect(g, -0.42, 0.06, 0.84, 0.04);
      D.rect(g, 0.08, 0.1, 0.03, 0.6);
    },
    { w: 0.95, h: 1.7 },
  );
  const tunicY = 0.32;
  const tx = ext(tunicFront[0]);
  card(tunicFront, 401, { y: tunicY, z: Z.tunic, back: plain(P2.shade(SOWER.linen, -0.05)) });
  const TORSO = 0.32;
  const tunicSide = P2.drawnPiece(
    (g, ink) => {
      g.fillStyle = ink(P2.shade(SOWER.linen, -0.06));
      D.poly(g, [
        [-0.26, 0],
        [0.26, 0],
        [0.22, 1.62],
        [-0.22, 1.62],
      ]);
    },
    { w: 0.6, h: 1.7 },
  );
  const tunicSideZ = behind(tunicSide, Z.tunic);
  const torsoBack = Z.tunic - T / 2 - GAP - TORSO;
  card(tunicSide, 402, {
    y: tunicY + 0.02,
    z: tunicSideZ,
    ry: PROFILE,
    cut: band(tunicSide[0], torsoBack - tunicSideZ, 9, 0),
  });

  const mantleFront = P2.drawnPiece(
    (g, ink) => {
      g.fillStyle = ink(SOWER.mantle);
      D.poly(g, [
        [-0.44, 0.02],
        [-0.1, -0.06],
        [0.1, -0.06],
        [0.44, 0.02],
        [0.38, 0.72],
        [0.24, 0.86],
        [-0.24, 0.86],
        [-0.38, 0.72],
      ]);
      g.fillStyle = ink(SOWER.belt, 'print');
      D.rect(g, -0.4, 0.04, 0.8, 0.07);
      g.fillStyle = ink(P2.shade(SOWER.bag, -0.2), 'print');
      D.poly(g, [
        [-0.3, 0.84],
        [-0.2, 0.86],
        [0.36, 0.14],
        [0.28, 0.1],
      ]);
      g.fillStyle = ink(SOWER.bag);
      D.rect(g, 0.16, -0.32, 0.3, 0.38, 0.08);
    },
    { w: 1.0, h: 1.3 },
  );
  const mantleY = 1.06;
  card(mantleFront, 403, { y: mantleY, z: Z.mantle, back: plain(SOWER.mantleSide) });
  const shoulders = mantleY + ext(mantleFront[0]).y1;

  const legArt = (c: string) =>
    P2.drawnPiece(
      (g, ink) => {
        g.fillStyle = ink(c);
        D.rect(g, -0.08, 0.14, 0.16, 0.5, 0.04);
        g.fillStyle = ink(SOWER.sandal);
        D.rect(g, -0.11, 0, 0.24, 0.16, 0.06);
      },
      { w: 0.3, h: 0.7 },
    );
  const hipX = 0.16;
  const leg = (x: number, i: number) => {
    const hip = new Group();
    hip.position.set(x, 0.62, Z.legs);
    body.add(hip);
    card(legArt(SOWER.skin), 410 + i, { y: -0.62, parent: hip });
    const side = legArt(P2.shade(SOWER.skin, -0.06));
    card(side, 420 + i, { y: -0.62, z: behind(side, 0), ry: PROFILE, parent: hip });
    return hip;
  };
  const legs: readonly [Group, Group] = [leg(-hipX, 0), leg(hipX, 1)];

  const face = P2.drawnPiece(
    (g, ink) => {
      g.fillStyle = ink(SOWER.linen);
      D.rect(g, -0.4, 0.02, 0.8, 0.86, 0.22);
      g.fillStyle = ink(SOWER.skin);
      D.ell(g, 0, 0.38, 0.27, 0.32);
      g.fillStyle = ink(SOWER.hair);
      D.poly(g, [
        [-0.25, 0.36],
        [-0.2, 0.16],
        [0, 0.04],
        [0.2, 0.16],
        [0.25, 0.36],
        [0.14, 0.26],
        [-0.14, 0.26],
      ]);
      g.fillStyle = ink(SOWER.skin, 'print');
      D.ell(g, 0, 0.21, 0.07, 0.03);
      g.fillStyle = ink('#2a1608', 'print');
      D.ell(g, -0.1, 0.42, 0.03, 0.04);
      D.ell(g, 0.1, 0.42, 0.03, 0.04);
      D.rect(g, -0.15, 0.49, 0.1, 0.02);
      D.rect(g, 0.05, 0.49, 0.1, 0.02);
      g.fillStyle = ink(SOWER.band);
      D.rect(g, -0.36, 0.6, 0.72, 0.1, 0.03);
    },
    { w: 0.9, h: 0.95 },
  );
  const headY = shoulders - 0.06;
  card(face, 404, { y: headY, z: Z.face, back: plain(SOWER.linen) });
  const headSide = P2.drawnPiece(
    (g, ink) => {
      g.fillStyle = ink(SOWER.linen);
      D.rect(g, -0.4, 0.02, 0.7, 0.86, 0.2);
      g.fillStyle = ink(SOWER.skin);
      D.ell(g, 0.08, 0.36, 0.2, 0.3);
      g.fillStyle = ink(SOWER.hair);
      D.poly(g, [
        [-0.04, 0.3],
        [0.02, 0.1],
        [0.2, 0.06],
        [0.28, 0.26],
      ]);
      g.fillStyle = ink('#2a1608', 'print');
      D.ell(g, 0.2, 0.42, 0.025, 0.04);
      g.fillStyle = ink(SOWER.band);
      D.rect(g, -0.38, 0.6, 0.66, 0.1, 0.03);
    },
    { w: 0.85, h: 0.95 },
  );
  const headSideZ = behind(headSide, Z.face);
  card(headSide, 405, {
    y: headY,
    z: headSideZ,
    ry: PROFILE,
    cut: band(headSide[0], shoulders + GAP - headY, 9),
  });

  const armArt = (c: string) =>
    P2.drawnPiece(
      (g, ink) => {
        g.fillStyle = ink(c);
        D.rect(g, -0.1, 0.12, 0.2, 0.66, 0.09);
        g.fillStyle = ink(SOWER.skin);
        D.ell(g, 0, 0.08, 0.09, 0.08);
      },
      { w: 0.3, h: 0.85 },
    );
  const shoulderX = tx.x1 + 0.12 + SIDE;
  const arm = (x: number, i: number) => {
    const sh = new Group();
    sh.position.set(x, shoulders - 0.08, Z.tunic);
    body.add(sh);
    card(armArt(SOWER.linen), 430 + i, { y: -0.78, parent: sh });
    const side = armArt(P2.shade(SOWER.linen, -0.06));
    card(side, 440 + i, { y: -0.78, z: behind(side, 0), ry: PROFILE, parent: sh });
    return sh;
  };
  const arms: readonly [Group, Group] = [arm(-shoulderX, 0), arm(shoulderX, 1)];
  return { root, body, legs, arms };
};

/** A step's length, in the doll's own units. */
const STEP = 1.0;

/** A leg's swing angle at stride phase `ph`: linear in the stance, eased in the swing. */
const legAngle = (ph: number, gait: number) => {
  const u = (((ph / Math.PI) % 2) + 2) % 2;
  const A = gait * 0.42;
  if (u >= 1) return A * (3 - 2 * u);
  const e = u * u * (3 - 2 * u);
  return A * (2 * e - 1);
};

/**
 * Pose the doll from the distance it has walked (`walked`, doll units), how
 * much it walks (`gait`, 0 still) and its sowing hand: `sow` the phase of the
 * cast (0 the hand in the bag, 0.5 flung out), `sowing` how much it sows.
 */
export const poseSower = (s: Sower, walked: number, gait: number, sow: number, sowing: number) => {
  const ph = (walked / STEP) * Math.PI;
  const l0 = legAngle(ph, gait);
  const l1 = legAngle(ph + Math.PI, gait);
  s.legs[0].rotation.x = -l0;
  s.legs[1].rotation.x = -l1;
  const fling = Math.sin(sow * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5;
  s.arms[0].rotation.x = l0 * 0.6 * (1 - sowing) - sowing * (0.3 + 1.0 * fling);
  s.arms[0].rotation.z = -sowing * (0.15 + 0.7 * fling);
  s.arms[1].rotation.x = l1 * 0.4 - sowing * 0.25;
  s.arms[1].rotation.z = 0;
  s.body.position.y = Math.abs(Math.sin(ph)) * 0.04 * gait;
};
