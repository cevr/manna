import { clamp, ease, lerp } from '@manna/film/core';
import type { GrainFrame } from '../../scenes/grain.ts';
import {
  SNAIL,
  STALK,
  closeBack,
  closeNeighbours,
  closeStacks,
  closeWall,
  groundAt,
  ripen,
  stalkOf,
} from './close.ts';
import { fixedIndex, shadeIndex } from './palette.ts';
import {
  type Camera,
  type Place,
  type Raster,
  clear,
  drawPoint,
  drawShadow,
  drawStack,
  rasterOf,
  resolve,
} from './raster.ts';
import { ARM, JOINTS, SIDE, type Turn, lying, part } from './sower.ts';
import { type Baked, grain2, seeded } from './volume.ts';
import { FIELD, HERO, NIGHT_MARKS, SUN, WALL, props, shoots, stacks, wallStones } from './world.ts';

/** How many screen pixels make one pixel of the art: the buffer is the frame divided by it. */
const SCALE = 6;
const BW = 1920 / SCALE;
const BH = 1080 / SCALE;

/** The outline groups: the board, the sower, the props, the seeds. */
const G = {
  ground: 1,
  sower: 2,
  prop: 3,
  seed: 4,
  stalk: 5,
  snail: 6,
  armL: 7,
  armR: 8,
  legL: 9,
  legR: 10,
} as const;

/** Where the shadows fall, in cells across per cell of height: the morning sun from the left, the moon from the right. */
const SUN_LIGHT: readonly [number, number] = [0.55, 0.3];
const MOON_LIGHT: readonly [number, number] = [-0.4, 0.25];

/** The sower's path along his furrow, in cells. */
const WALK = { from: -54, to: 6 } as const;

/** How many times his hand flings seed across the sowing. */
const FLINGS = 2;

/** Seconds a seed flies from the hand to the furrow. */
const FLIGHT = 0.5;

/** A cast seed: when in the sowing it leaves the hand (0..1), and where it lands from the hand. */
const SEEDS = (() => {
  const rnd = seeded(5);
  return Array.from({ length: 70 }, () => ({
    at: rnd(),
    dx: 6 + rnd() * 16,
    dy: (rnd() - 0.5) * 14,
  }));
})();

/** A point in the world, in cells. */
interface Spot {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

/** A part placed on the figure: its joint carried by his yaw to the world. */
const at = (
  ox: number,
  oy: number,
  yaw: number,
  joint: readonly [number, number, number],
): Spot => {
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  return { x: ox + c * joint[0] - s * joint[1], y: oy + s * joint[0] + c * joint[1], z: joint[2] };
};

/** The sower's pose at an instant: where he stands and faces, his limbs, his head's turn, how far he lies. */
interface Pose {
  readonly x: number;
  readonly y: number;
  readonly yaw: number;
  readonly bob: number;
  readonly legL: Turn;
  readonly legR: Turn;
  readonly armL: Turn;
  readonly armR: Turn;
  readonly look: number;
  readonly lie: number;
}

/** Where the sower stands `walk` of the way along his furrow. */
const walkX = (walk: number): number => lerp(WALK.from, WALK.to, walk);

/** The sower's facing while he walks: along the furrow (+x), his front a little toward the camera. */
const WALK_YAW = -Math.PI / 2 + 0.6;

/** How far through a cue `t` is, unshaped. */
const through = (c: { readonly start: number; readonly dur: number }, t: number): number =>
  clamp((t - c.start) / Math.max(c.dur, 1e-3));

/**
 * The sower's pose at time `t` (the frame's, or a seed's moment of leaving
 * the hand): walking and sowing, lying down at night, up again at morning,
 * looking about him while the field comes up.
 */
const poseOf = (f: GrainFrame, t: number): Pose => {
  const walkCue = f.cue('walk');
  const walk = through(walkCue, t);
  const walking = t < walkCue.end ? 1 : 0;
  const sow = f.cue('sow');
  const sowing = clamp((t - sow.start) / 0.35) * (1 - clamp((t - sow.end) / 0.35));
  const stride = ((WALK.to - WALK.from) * walk) / 7;
  const swing = Math.sin(stride * Math.PI) * 0.45 * walking;
  const phase = (through(sow, t) * FLINGS) % 1;
  const fling = Math.sin(phase * Math.PI * 2);
  const wake = f.cue('wake');
  const lie = through(f.cue('sleep'), t) * (1 - through(wake, t));
  const w = through(f.cue('sprout'), t);
  const look = Math.sin(w * Math.PI * 2) * 0.9 * Math.sin(w * Math.PI);
  return {
    x: walkX(walk),
    y: FIELD.walkY,
    yaw: WALK_YAW + (walking === 0 ? 0.55 * clamp((t - wake.end) / 0.6) : 0),
    bob: walking * Math.abs(Math.sin(stride * Math.PI)),
    legL: { pitch: swing, roll: 0 },
    legR: { pitch: -swing, roll: 0 },
    armL: { pitch: lerp(-swing * 0.6, 0.35, sowing), roll: lerp(0.08, -0.05, sowing) },
    armR: {
      pitch: lerp(swing * 0.6, 0.55 + 0.45 * fling, sowing),
      roll: lerp(-0.08, -0.35 + 1.35 * Math.max(0, fling), sowing),
    },
    look,
    lie,
  };
};

/** Where the sower's right hand is at a pose: the end of his arm, carried by its pitch and roll. */
const handOf = (p: Pose): Spot => {
  const len = ARM;
  const lx = JOINTS.shoulderR[0] + Math.sin(p.armR.roll) * len * Math.cos(p.armR.pitch);
  const ly = JOINTS.shoulderR[1] + Math.sin(p.armR.pitch) * len;
  const lz = JOINTS.shoulderR[2] - Math.cos(p.armR.pitch) * Math.cos(p.armR.roll) * len;
  const w = at(p.x, p.y, p.yaw, [lx, ly, lz]);
  return { ...w, z: lz };
};

/** Draws the sower and his shadow, up to `upTo` cells from his feet (he rises with the world in the opening). */
const drawSower = (
  r: Raster,
  cam: Camera,
  p: Pose,
  light: readonly [number, number],
  upTo: number,
): void => {
  const placed: Array<[Baked, Place]> = [];
  if (p.lie > 0.04) {
    const b = lying(p.lie);
    const side = at(p.x, p.y, p.yaw, [-SIDE, 0, 0]);
    placed.push([b, { ...side, yaw: p.yaw, group: G.sower }]);
  } else {
    const lift = Math.round(p.bob);
    const add = (b: Baked, joint: readonly [number, number, number], group: number, yaw = 0) => {
      const w = at(p.x, p.y, p.yaw, joint);
      const z = w.z + lift;
      const slices = Math.max(0, Math.ceil(upTo - (z - b.pivot[2])));
      placed.push([b, { x: w.x, y: w.y, z, yaw: p.yaw + yaw, group, slices }]);
    };
    add(part('leg', p.legL), JOINTS.hipL, G.legL);
    add(part('leg', p.legR), JOINTS.hipR, G.legR);
    add(part('body', { pitch: 0, roll: 0 }), JOINTS.body, G.sower);
    add(part('arm', p.armL), JOINTS.shoulderL, G.armL);
    add(part('arm', p.armR), JOINTS.shoulderR, G.armR);
    add(part('head', { pitch: 0, roll: 0 }), JOINTS.neck, G.sower, p.look);
  }
  for (const [b, pl] of placed) drawShadow(r, cam, b, { ...pl, z: pl.z }, light);
  for (const [b, pl] of placed) drawStack(r, cam, b, pl);
};

/** How far a thing that rises in the opening has risen: its slices come up from the ground, in its turn. */
const risen = (f: GrainFrame, order: number): number => {
  const open = f.cue('open');
  return ease.outCubic(clamp((f.t - open.start - order * open.dur * 0.55) / (open.dur * 0.4)));
};

/** The light at `f.t`: 0 day, 1 the turn, 2 deep dusk, 3 night, in steps. */
const lightOf = (f: GrainFrame): number => {
  const night = f.at('sleep') * (1 - f.at('wake'));
  return Math.round(night * 3);
};

/** The sun's and the moon's radius, in pixels of the art. */
const DISC = 9;

/** A disc of the sky centred at `cx`, `cy`: each pixel within reach takes what `paint` gives it by its offset (0 leaves it). */
const drawDisc = (
  r: Raster,
  cx: number,
  cy: number,
  paint: (x: number, y: number) => number,
): void => {
  for (let y = -DISC - 1; y <= DISC + 1; y++)
    for (let x = -DISC - 1; x <= DISC + 1; x++) {
      const px = cx + x;
      const py = cy + y;
      const v = paint(x, y);
      if (v !== 0 && px >= 0 && py >= 0 && px < r.w && py < r.h) r.px[py * r.w + px] = v;
    }
};

/** The morning sun: a gold disc with a pale heart. */
const sunPixel = (x: number, y: number): number => {
  const d = x * x + y * y;
  if (d > (DISC - 1) ** 2) return 0;
  return d <= (DISC - 3) ** 2 ? SUN : shadeIndex('gold', 1);
};

/** The crescent moon: a disc with a bite of the page out of it. */
const moonPixel = (x: number, y: number): number => {
  if (x * x + y * y > DISC * DISC) return 0;
  return (x + 4) ** 2 + (y - 2) ** 2 <= DISC * DISC * 0.8 ? fixedIndex('page') : NIGHT_MARKS.moon;
};

/** The page round the world: the sun by day, by night a moon and stars, which the day's table paints as the page itself. */
const drawSky = (r: Raster, light: number, f: GrainFrame): void => {
  const night = f.at('sleep') * (1 - f.at('wake'));
  if (light === 0) drawDisc(r, Math.round(BW * 0.84), 26, sunPixel);
  else
    drawDisc(
      r,
      Math.round(lerp(BW * 0.62, BW * 0.8, night)),
      Math.round(lerp(34, 22, night)),
      moonPixel,
    );
  for (let i = 0; i < 90; i++) {
    const x = Math.floor(grain2(i, 1) * r.w);
    const y = Math.floor(grain2(i, 2) * r.h * 0.6);
    r.px[y * r.w + x] = NIGHT_MARKS.star;
  }
};

/** The overview camera: an orbit of the whole board, turning slowly from the opening to the cut. */
const overviewCam = (f: GrainFrame): Camera => {
  const k = ease.inOutSine(clamp(f.t / Math.max(f.mark('first'), 1e-3)));
  return {
    turn: lerp(-0.62, 0.5, k),
    x: lerp(-8, 2, k),
    y: lerp(4, 12, k),
    squash: 0.6,
    spacing: 1,
    shift: [0, 14],
  };
};

/** The overview: the board rising in the opening, the sower sowing, the night, the field coming up. */
const overview = (f: GrainFrame, r: Raster, light: number): void => {
  const cam = overviewCam(f);
  const shadowLight = light >= 2 ? MOON_LIGHT : SUN_LIGHT;
  const g = stacks('ground');
  drawStack(r, cam, g, {
    x: 0,
    y: 0,
    z: 0,
    yaw: 0,
    group: G.ground,
    ground: true,
    slices: Math.ceil(risen(f, 0) * g.h),
  });

  const standing = [...risenProps(f), ...shootsUp(f)];
  for (const [b, p] of standing) drawShadow(r, cam, b, p, shadowLight);
  for (const [b, p] of standing) drawStack(r, cam, b, p);

  const up = risen(f, 0.88) * 64;
  if (up > 0) {
    drawSower(r, cam, poseOf(f, f.t), shadowLight, up);
    drawSeeds(f, r, cam);
  }
};

const STONES = ['stone-a', 'stone-b', 'stone-c'] as const;
const SHOOTS = ['shoot-a', 'shoot-b', 'shoot-c'] as const;

/** How fast a shoot comes up: its whole height in this fraction's inverse of the sprouting. */
const SHOOT_RISE = 7;

/** The overview's trees, hills, bushes and wall stones, each come up as far as the opening has raised it. */
const risenProps = (f: GrainFrame): Array<[Baked, Place]> => {
  const out: Array<[Baked, Place]> = [];
  for (const p of props) {
    const b = stacks(p.stack);
    const k = risen(f, p.order);
    if (k > 0)
      out.push([
        b,
        { x: p.x, y: p.y, z: 0, yaw: p.yaw, group: G.prop, slices: Math.ceil(k * b.h) },
      ]);
  }
  for (const s of wallStones) {
    const b = stacks(STONES[s.kind] ?? 'stone-a');
    const k = risen(f, 0.48 + s.course * 0.1 + ((s.x - WALL.x0) / (WALL.x1 - WALL.x0)) * 0.1);
    if (k > 0)
      out.push([
        b,
        { x: s.x, y: s.y, z: s.z, yaw: s.yaw, group: G.prop, slices: Math.ceil(k * b.h) },
      ]);
  }
  return out;
};

/** The shoots coming up row by row through the sprouting, the hero's first, each swaying in the wind. */
const shootsUp = (f: GrainFrame): Array<[Baked, Place]> => {
  const sprout = f.cue('sprout');
  const wind = (seed: number) => (z: number) => [Math.sin(f.t * 1.6 + seed) * 0.12 * z, 0] as const;
  const out: Array<[Baked, Place]> = [];
  for (const [i, s] of shoots.entries()) {
    const k = clamp((through(sprout, f.t) - s.order * 0.75) * SHOOT_RISE);
    const b = stacks(SHOOTS[s.kind] ?? 'shoot-a');
    if (k > 0)
      out.push([
        b,
        {
          x: s.x,
          y: s.y,
          z: 1,
          yaw: s.yaw,
          group: G.prop,
          slices: Math.ceil(k * b.h),
          shear: wind(i),
        },
      ]);
  }
  const heroUp = clamp(through(sprout, f.t) * SHOOT_RISE);
  const b = stacks('shoot-b');
  if (heroUp > 0)
    out.push([
      b,
      {
        x: HERO.x,
        y: HERO.y,
        z: 1,
        yaw: 0.6,
        group: G.prop,
        slices: Math.ceil(heroUp * b.h),
        shear: wind(99),
      },
    ]);
  return out;
};

/** The seed in flight from his hand to the furrow, and lying there until the shoots come. */
const drawSeeds = (f: GrainFrame, r: Raster, cam: Camera): void => {
  if (through(f.cue('sprout'), f.t) > 0.1) return;
  const sow = f.cue('sow');
  for (const s of SEEDS) {
    const t0 = sow.start + s.at * sow.dur;
    const k = clamp((f.t - t0) / FLIGHT);
    if (k <= 0) continue;
    const hand = handOf(poseOf(f, t0));
    const x = lerp(hand.x, hand.x + s.dx, k);
    const y = lerp(hand.y, FIELD.walkY + s.dy * 0.5 + 3, k);
    const z = lerp(hand.z, 1, k) + Math.sin(k * Math.PI) * 7;
    drawPoint(r, cam, x, y, z, shadeIndex('gold', 2), 1, G.seed);
  }
};

/** The close camera: low by the stalk, the wall behind it, orbiting a quarter turn round it across the hold. */
const closeCam = (f: GrainFrame): Camera => {
  const k = f.at('push');
  return {
    turn: lerp(-0.55, 0.35, k),
    x: 0,
    y: lerp(-4, -10, k),
    squash: 0.5,
    spacing: 1,
    shift: [0, 50],
  };
};

/** The close set: the stalk by the wall, its blade, ear and full corn coming up slice by slice. */
const close = (f: GrainFrame, r: Raster, light: number): void => {
  const cam = closeCam(f);
  const shadowLight = light >= 2 ? MOON_LIGHT : SUN_LIGHT;
  drawStack(r, cam, closeStacks('patch'), {
    x: 0,
    y: 0,
    z: 0,
    yaw: 0,
    group: G.ground,
    ground: true,
  });

  const standing: Array<[Baked, Place]> = [];
  for (const s of closeBack)
    standing.push([closeStacks(s.kind), { x: s.x, y: s.y, z: 0, yaw: s.yaw, group: G.prop }]);
  for (const s of closeWall)
    standing.push([closeStacks(s.kind), { x: s.x, y: s.y, z: s.z, yaw: s.yaw, group: G.prop }]);
  const sway = (amp: number, seed: number) => (z: number) =>
    [Math.sin(f.t * 1.3 + seed) * amp * (z / 40) ** 2, 0] as const;
  for (const [i, n] of closeNeighbours.entries())
    standing.push([
      closeStacks(n.kind),
      { x: n.x, y: n.y, z: groundAt(n.y), yaw: n.yaw, group: G.prop, shear: sway(2, i) },
    ]);

  const blade = f.cue('blade').start;
  const ear = f.cue('ear').start;
  const corn = f.cue('corn').start;
  const bladeUp = ease.outCubic(clamp((f.t - blade) / Math.max(ear - blade, 0.3)));
  const earUp = ease.inOutSine(clamp((f.t - ear) / Math.max(corn - ear, 0.3)));
  const ripe = clamp((f.t - corn) / Math.max(f.cue('corn').dur * 2, 0.3));
  const stem = STALK.stem + Math.round(f.at('grow') * 6);
  const b = closeStacks('blades');
  standing.push([
    b,
    {
      x: 0,
      y: 0,
      z: groundAt(0),
      yaw: 0.3,
      group: G.stalk,
      slices: Math.ceil(bladeUp * b.h),
      shear: sway(1.5, 7),
    },
  ]);
  if (earUp > 0) {
    const s = stalkOf(String(stem));
    const shown =
      Math.ceil(earUp * (stem + STALK.ear)) + (ripe > 0 ? Math.ceil(ripe * STALK.awns) : 0);
    const bend = ripe * 5;
    standing.push([
      s,
      {
        x: 0,
        y: 0,
        z: groundAt(0),
        yaw: 0.3,
        group: G.stalk,
        slices: shown,
        shear: (z) => {
          const k = Math.max(0, (z - stem * 0.5) / (s.h - stem * 0.5));
          return [bend * k * k + Math.sin(f.t * 1.1) * 1.2 * k * k, -bend * 0.4 * k * k] as const;
        },
        swap: ripen(String(Math.round(ripe * 3))),
      },
    ]);
  }
  const sn = f.at('snail');
  if (f.t >= f.cue('snail').start) {
    standing.push([
      closeStacks('snail'),
      { x: lerp(-70, -40, sn), y: SNAIL.y, z: SNAIL.z, yaw: 0, group: G.snail },
    ]);
  }
  for (const [bb, p] of standing) drawShadow(r, cam, bb, p, shadowLight);
  for (const [bb, p] of standing) drawStack(r, cam, bb, p);
};

/** The frame's raster and pixels, made once per page and drawn over every frame. */
const buffer = (() => {
  let made:
    | { r: Raster; canvas: HTMLCanvasElement; image: ImageData; words: Uint32Array }
    | undefined;
  return () => {
    if (made !== undefined) return made;
    const canvas = document.createElement('canvas');
    canvas.width = BW;
    canvas.height = BH;
    const image = new ImageData(BW, BH);
    made = { r: rasterOf(BW, BH), canvas, image, words: new Uint32Array(image.data.buffer) };
    return made;
  };
})();

/**
 * The grain beat as pixel-art sprite stacking: a layered board rises slice
 * by slice from the page, the sower walks his furrow sowing, lies down for
 * the night and gets up at morning, the shoots come up row by row while the
 * camera orbits; on `first` the frame cuts to one stalk by the wall, whose
 * blade, ear and full corn grow slice by slice. Every pixel is one of the
 * palette's 26 indices, drawn on a 320 × 180 buffer and set on the frame at
 * 6× by nearest neighbour; the hour is a swap of the whole palette. Every
 * value is a function of `f.t`.
 */
export const pixelGrain = (f: GrainFrame): void => {
  const { r, canvas, image, words } = buffer();
  const light = lightOf(f);
  clear(r, fixedIndex('page'));
  drawSky(r, light, f);
  if (f.t < f.mark('first')) overview(f, r, light);
  else close(f, r, light);
  resolve(r, light, words);
  const cx = canvas.getContext('2d');
  cx?.putImageData(image, 0, 0);
  const { ctx, w, h } = f;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(canvas, 0, 0, w, h);
  ctx.restore();
};
