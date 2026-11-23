import { fixedIndex } from './palette.ts';
import {
  type Baked,
  type Stack,
  bake,
  exact,
  memo,
  pivoted,
  ramp,
  stackOf,
  turned,
  union,
} from './volume.ts';

/** The figure's scale: his parts are drawn in design cells and set at this many cells each. */
const S = 1.3;

/** Where each part's pivot sits on the figure, in cells from his feet's middle. */
export const JOINTS = {
  hipL: [-2 * S, 0, 12 * S],
  hipR: [2 * S, 0, 12 * S],
  body: [0, 0, 8 * S],
  shoulderL: [-6.8 * S, 0, 29.5 * S],
  shoulderR: [6.8 * S, 0, 29.5 * S],
  neck: [0, 0, 32 * S],
} as const;

/** How long an arm is, in cells, from the shoulder to the end of the hand. */
export const ARM = 13 * S;

const BAG = { x: -7, y: 1.5, z: 16, r: 3.4 } as const;

/**
 * A stack of `w` × `d` × `h` design cells set at the figure's scale: `section`
 * is asked in design cells, and the pivot lands at the design cell `pivot`
 * names (the middle of the ground slice where it names none).
 */
const sized = (
  w: number,
  d: number,
  h: number,
  section: (x: number, y: number, z: number) => number,
  pivot?: readonly [number, number, number],
): Stack => {
  const s = stackOf(Math.round(w * S), Math.round(d * S), Math.round(h * S), (x, y, z) =>
    section(x / S, y / S, z / S),
  );
  return pivot === undefined ? s : pivoted(s, [s.pivot[0], s.pivot[1], pivot[2] * S]);
};

/** A leg: a sandal and a bare shin, its pivot at the hip. */
const leg: Stack = sized(
  6,
  8,
  13,
  (x, y, z) => {
    if (z <= 1.2) return Math.abs(x) <= 1.8 && y >= -2.2 && y <= 2.8 ? ramp('soil') : 0;
    return x * x + (y + 0.3) ** 2 <= 2.6 ? ramp('ochre') : 0;
  },
  [0, 0, 12],
);

/** Whether the mantle covers a cell of the body's outer shell: over the shoulders, and to the waist behind and on his left. */
const mantled = (x: number, y: number, at: number, inside: boolean): boolean => {
  const draped = at >= 26.5 || (at >= 19 && (y < -0.6 || x < -2));
  return draped && !(inside && at < 26.5 && y >= -0.6 && x >= -2);
};

/** The tunic under the mantle: linen, the walnut belt, and the bag's strap across the front. */
const tunic = (x: number, y: number, at: number): number => {
  if (at >= 20.5 && at < 22.5) return ramp('soil');
  const strap = Math.abs(x - (-5.5 + ((at - 16) / 11) * 11)) <= 0.9 && y > 1.8;
  return strap && at >= 16 && at <= 27 ? ramp('soil') : ramp('linen');
};

/**
 * The body: the linen tunic to below the knee, a walnut belt, the seed bag
 * on its strap, and the short olive mantle over both shoulders, hanging to
 * the waist at the back and on the left side. Its pivot is the hem's middle.
 */
const body: Stack = sized(24, 15, 25, (x, y, z) => {
  const at = z + 8;
  const bag = (x - BAG.x) ** 2 + (y - BAG.y) ** 2 * 1.2 + ((at - BAG.z) * 0.9) ** 2 <= BAG.r ** 2;
  if (bag) return at >= BAG.z + 2 ? ramp('soil') : ramp('ochre');
  const shoulder = at >= 27.5;
  const rx = shoulder ? 7 - Math.max(0, at - 30) * 1.6 : 6 - (at - 8) * 0.03;
  const ry = shoulder ? 4.1 - Math.max(0, at - 30) * 0.9 : 3.9;
  const inside = (x / rx) ** 2 + (y / ry) ** 2 <= 1;
  const cloak = (x / (rx + 1)) ** 2 + (y / (ry + 1)) ** 2 <= 1;
  if (cloak && mantled(x, y, at, inside)) return at < 20 ? exact(fixedIndex('ink')) : ramp('olive');
  return inside ? tunic(x, y, at) : 0;
});

/** The head: neck, face, short walnut beard, two eyes, and the linen headcloth with its walnut band, its pivot at the neck. */
const head: Stack = sized(
  11,
  11,
  14,
  (x, y, z) => {
    if (z <= 1.5) return x * x + y * y <= 2.4 ? ramp('ochre') : 0;
    const c = z - 6;
    const skull = (x * x) / 11 + (y * y) / 12 + (c * c) / 16 <= 1;
    const cloth = (x * x) / 15 + (y * y) / 16 + ((c - 0.6) * (c - 0.6)) / 20 <= 1;
    if (cloth && (c >= 1.2 || (y < -0.8 && z >= 2))) {
      return c >= 1.4 && c <= 2.6 ? ramp('soil') : ramp('linen');
    }
    if (!skull) return 0;
    if (y > 2.2 && c >= -0.2 && c <= 0.9 && Math.abs(Math.abs(x) - 1.4) < 0.7)
      return exact(fixedIndex('ink'));
    if (y > 0.6 && c < -0.6) return ramp('soil');
    return ramp('ochre');
  },
  [0, 0, 0],
);

/** An arm: a linen sleeve over a bare hand, its pivot at the shoulder. */
const arm: Stack = sized(
  5,
  5,
  13,
  (x, y, z) => {
    if (z <= 2.5) return x * x + y * y <= 1.9 ? ramp('ochre') : 0;
    return x * x + y * y <= 2.9 ? ramp('linen') : 0;
  },
  [0, 0, 12.5],
);

/** How a part is posed: turned forward (`pitch`, its far end toward +y) and out to the side (`roll`, toward +x). */
export interface Turn {
  readonly pitch: number;
  readonly roll: number;
}

const STEP = Math.PI / 36;
const q = (a: number): number => Math.round(a / STEP);

/** A part's poses, each baked once: the key is its pitch and roll in steps. */
const poses = (s: Stack) =>
  memo((key: string): Baked => {
    const [p = 0, r = 0] = key.split(':').map(Number);
    return bake(turned(turned(s, 'x', -p * STEP), 'y', -r * STEP));
  });

const PARTS = { leg: poses(leg), arm: poses(arm), body: poses(body), head: poses(head) };

/**
 * A part of the sower, baked in a pose, kept per pose (poses step by 5°, the
 * way a sprite's frames do). He is drawn after his cast sheet: linen
 * headcloth with a walnut band, a short olive mantle over a linen tunic, a
 * seed bag on the left hip. Horizontal slices cannot carry a face, fingers
 * or hanging folds, so he is a chunky stepped figure of six small stacks
 * (body, head, two arms, two legs), each on its pivot, posed by turning
 * those stacks whole. His front is +y.
 */
export const part = (name: keyof typeof PARTS, t: Turn): Baked =>
  PARTS[name](`${q(t.pitch)}:${q(t.roll)}`);

/** The whole figure at rest as one stack, for lying down. */
const rest: Stack = union([
  { stack: leg, at: JOINTS.hipL },
  { stack: leg, at: JOINTS.hipR },
  { stack: body, at: JOINTS.body },
  { stack: turned(arm, 'y', 0.12), at: JOINTS.shoulderR },
  { stack: turned(arm, 'y', -0.12), at: JOINTS.shoulderL },
  { stack: head, at: JOINTS.neck },
]);

/** How far his left side is from his feet's middle: where he is placed lying down. */
export const SIDE = rest.pivot[0];

/** The whole figure, its pivot at his left side's foot, so tipping him lays him on the ground. */
const whole: Stack = pivoted(rest, [0, rest.pivot[1], rest.pivot[2]]);

/** The whole figure tipped `lie` of the way onto his side (0 standing, 1 lying along −x), in 15° steps. */
export const lying = (lie: number): Baked =>
  bakedLying(String(Math.round(Math.max(0, Math.min(1, lie)) * 6)));

const bakedLying = memo((key: string): Baked =>
  bake(turned(whole, 'y', (-Number(key) / 6) * (Math.PI / 2))),
);
