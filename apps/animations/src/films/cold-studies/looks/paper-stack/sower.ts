import { Group, type Material, type Mesh } from 'three';
import { type Ring, type Slice, circle, oval, sliceMesh } from './slices.ts';

/** The figure's card colours: In Its Order's linen robe, its ochre mantle and corn bag, skin, hair. */
const K = {
  robe: '#ece0c2',
  robeB: '#dccba5',
  mantle: '#d29a3e',
  belt: '#8f6236',
  bag: '#a8794a',
  bagB: '#93673c',
  skin: '#c99a6e',
  hair: '#4d3626',
  sandal: '#6f4e33',
} as const;

/** The step between slices and a slice's card: a 0.04 spacer under each 0.11 card. */
export const SOWER_STEP = 0.15;
const THICK = 0.11;

/** A slice of the figure, where it sits at rest and what it belongs to. */
interface Part {
  readonly mesh: Mesh;
  /** Its height at rest, from the soles. */
  readonly y: number;
  readonly role: 'foot-l' | 'foot-r' | 'robe' | 'body' | 'head';
}

/** An arm: a small stack of its own hung from a shoulder pivot. */
interface Arm {
  readonly pivot: Group;
  readonly y: number;
  readonly z: number;
}

/** The stacked sower, built once and posed every frame. */
export interface StackSower {
  /** Placed on the board and turned to face along his furrow. */
  readonly group: Group;
  /** What leans and settles: every slice but the arms' own. */
  readonly body: Group;
  readonly parts: ReadonlyArray<Part>;
  readonly right: Arm;
  readonly left: Arm;
  /** Every mesh in the order he is assembled, soles first. */
  readonly order: ReadonlyArray<Mesh>;
}

const H = (i: number) => i * SOWER_STEP;

/** The feet: where each stands across the body, and its role. */
const FEET: ReadonlyArray<readonly [number, 'foot-r' | 'foot-l']> = [
  [0.16, 'foot-r'],
  [-0.16, 'foot-l'],
];

/**
 * The sower as a stack, facing +x with his right side toward +z: sandals,
 * a linen robe widening to its hem, an ochre mantle over the chest, a corn
 * bag at his left hip, a round head with a nose's bump, hair and a wrapped
 * headcloth; each arm a stack of sleeve discs and a hand hung from its
 * shoulder. Every slice is a horizontal cross-section, so the face has no
 * features and the hands no fingers: he reads as a chunky stepped figure.
 */
export const stackSower = (mat: Material): StackSower => {
  const group = new Group();
  const body = new Group();
  group.add(body);
  const parts: Array<Part> = [];
  const order: Array<Mesh> = [];
  const add = (s: Slice, role: Part['role']) => {
    const mesh = sliceMesh(s, THICK, mat);
    body.add(mesh);
    parts.push({ mesh, y: s.y, role });
    order.push(mesh);
  };
  for (const [z, role] of FEET) {
    add({ y: 0, rings: [oval(0.04, z, 0.27, 0.11)], color: K.sandal }, role);
    add({ y: H(1), rings: [oval(0.02, z, 0.22, 0.09)], color: K.skin }, role);
  }
  for (let i = 2; i <= 12; i++) {
    const u = (i - 2) / 10;
    const rx = 0.5 - 0.2 * u;
    const rz = 0.46 - 0.16 * u;
    add({ y: H(i), rings: [oval(0.02 * (1 - u), 0, rx, rz)], color: K.robe }, 'robe');
  }
  add({ y: H(13), rings: [oval(0, 0, 0.32, 0.31)], color: K.belt }, 'body');
  for (let i = 14; i <= 18; i++) {
    const u = (i - 14) / 4;
    const rings: Array<Ring> = [oval(0.02, 0, 0.29 + 0.03 * u, 0.32 + 0.1 * u)];
    add({ y: H(i), rings, color: K.mantle }, 'body');
  }
  add({ y: H(19), rings: [circle(0.02, 0, 0.1)], color: K.skin }, 'head');
  const head: ReadonlyArray<readonly [number, string, boolean]> = [
    [0.17, K.skin, true],
    [0.2, K.skin, true],
    [0.2, K.skin, false],
    [0.21, K.hair, false],
  ];
  head.forEach(([r, color, nose], k) => {
    const rings: Array<Ring> = [circle(0.03, 0, r)];
    if (nose) rings.push(oval(0.03 + r, 0, 0.07, 0.05));
    add({ y: H(20 + k), rings, color }, 'head');
  });
  add({ y: H(24), rings: [oval(-0.02, 0, 0.25, 0.24)], color: K.robe }, 'head');
  add({ y: H(25), rings: [oval(-0.03, 0, 0.17, 0.16)], color: K.robeB }, 'head');
  for (let k = 0; k < 4; k++) {
    const r = [0.16, 0.2, 0.2, 0.15][k] ?? 0.15;
    const mesh = sliceMesh(
      {
        y: H(8 + k),
        rings: [oval(0.12, 0, r * 1.1, r * 0.8)],
        color: k % 2 === 0 ? K.bag : K.bagB,
      },
      THICK,
      mat,
    );
    mesh.position.z = -0.46;
    body.add(mesh);
    parts.push({ mesh, y: H(8 + k), role: 'body' });
    order.push(mesh);
  }
  const arm = (z: number): Arm => {
    const pivot = new Group();
    pivot.position.set(0, H(18) + 0.05, z);
    body.add(pivot);
    for (let k = 1; k <= 8; k++) {
      const hand = k >= 7;
      const r = hand ? 0.085 : 0.13 - 0.004 * k;
      const mesh = sliceMesh(
        {
          y: -k * SOWER_STEP,
          rings: [circle(0, 0, r)],
          color: hand ? K.skin : k <= 2 ? K.mantle : K.robe,
        },
        THICK,
        mat,
      );
      pivot.add(mesh);
      order.push(mesh);
    }
    return { pivot, y: H(18) + 0.05, z };
  };
  const right = arm(0.42);
  const left = arm(-0.42);
  return { group, body, parts, right, left, order };
};

/** How the sower stands at one instant. */
export interface SowerPose {
  /** Steps walked so far (each a half stride). */
  readonly walked: number;
  /** 1 while he walks, 0 standing. */
  readonly walking: number;
  /** The sowing swing's phase, in throws. */
  readonly sow: number;
  /** 0..1, how far into the sowing throw he is. */
  readonly sowing: number;
  /** 1 standing, 0 settled for the night into a low pile (past 1 on the spring's overshoot). */
  readonly up: number;
}

/**
 * Pose the stack: his feet slide by turns and lift, the robe's lower slices
 * slide after them (a stride is a shear of the hem), the body bobs, the arms
 * swing on their pivots; sowing, the right arm throws out wide; settling for
 * the night every slice's height closes up toward the ground and the upper
 * slices slide forward, a bowed low pile.
 */
export const poseStackSower = (s: StackSower, p: SowerPose) => {
  const phase = p.walked * Math.PI;
  const stride = Math.sin(phase) * p.walking;
  const lift = Math.max(0, Math.cos(phase)) * p.walking;
  const settle = 1 - p.up;
  const squash = 1 - 0.55 * settle;
  const bob = Math.abs(Math.cos(phase)) * 0.05 * p.walking;
  for (const part of s.parts) {
    const u = part.y / 3.8;
    const bow = settle * 0.5 * u * u;
    let x = bow + u * 0.08 * p.walking;
    let y = part.y * squash + (part.role.startsWith('foot') ? 0 : bob);
    if (part.role === 'foot-r') {
      x += stride * 0.3;
      y += Math.max(0, Math.sin(phase)) * lift * 0.12;
    } else if (part.role === 'foot-l') {
      x -= stride * 0.3;
      y += Math.max(0, -Math.sin(phase)) * lift * 0.12;
    } else if (part.role === 'robe') {
      x += stride * 0.12 * Math.max(0, 1 - part.y / 1.6);
    }
    part.mesh.position.x = x;
    part.mesh.position.y = y;
  }
  for (const arm of [s.right, s.left]) {
    const u = arm.y / 3.8;
    arm.pivot.position.set(
      settle * 0.5 * u * u + u * 0.08 * p.walking,
      arm.y * squash + bob,
      arm.z,
    );
  }
  const swing = 0.4 * stride;
  const throwK = 0.5 + 0.5 * Math.sin(p.sow * Math.PI * 2);
  s.right.pivot.rotation.set(
    -(0.15 + 0.55 * throwK) * p.sowing - 0.1 * settle,
    0,
    -swing * (1 - p.sowing) + (0.3 + 0.65 * throwK) * p.sowing,
  );
  s.left.pivot.rotation.set(0.25, 0, 0.55 * p.up + swing * 0.3 * p.walking);
};
