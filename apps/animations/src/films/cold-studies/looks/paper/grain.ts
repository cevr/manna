import { clamp, ease, lerp } from '@manna/film/core';
import { Color, Vector3 } from 'three';
import type { GrainFrame } from '../../scenes/grain.ts';
import {
  type Lighting,
  type Pop,
  KEY_DISTANCE,
  type Stage,
  flapAt,
  lightStage,
  poseAll,
  stagesOf,
} from './stage.ts';
import { poseSower } from './sower.ts';
import { C, FIELD, type GrainWorld, STALK, buildGrain } from './world.ts';
import { PAPER_LIGHT, type LensOptions, windSway } from './vendor/lib/paperkit-3d.js';

/** Where the light rig and the overview look. */
const TARGET = new Vector3(-1, 0, -3);

/** The lens: papercraft's template grade, warmed toward In Its Order's peach morning. */
export const LENS: LensOptions = {
  haze: '#e8c79a',
  hazeStart: 30,
  hazeEnd: 90,
  hazeAmount: 0.32,
  focusBand: 0.3,
  ramp: 0.3,
  maxBlur: 18,
  tint: [1.03, 0.985, 0.97],
  saturation: 0.94,
  greenDesat: 0.25,
  exposure: 0.84,
  contrast: 1.16,
  vignette: 0.05,
};

/** A light set: the key, fill and sky, the shadow colour, and the grade that goes with them. */
interface Mood {
  readonly key: string;
  readonly ki: number;
  readonly dir: readonly [number, number, number];
  readonly fill: string;
  readonly fi: number;
  readonly sky: string;
  readonly skyG: string;
  readonly si: number;
  readonly leak: string;
  readonly wrap: number;
  readonly trans: string;
  readonly exposure: number;
  readonly haze: string;
  readonly hazeAmount: number;
  readonly vignette: number;
  readonly vignetteColor: string;
  readonly shadowTint: string;
  readonly saturation: number;
  readonly tint: readonly [number, number, number];
}

/** Morning: papercraft's measured day set, its key low from the left like a morning sun. */
const DAY: Mood = {
  key: '#ffd8a8',
  ki: 3.0,
  dir: [-0.8, 0.8, 0.55],
  fill: '#f2dcc2',
  fi: 0.8,
  sky: '#fff0da',
  skyG: '#b39a78',
  si: 0.42,
  leak: '#a0602c',
  wrap: 0.3,
  trans: '#ffb070',
  exposure: 0.84,
  haze: '#e8c79a',
  hazeAmount: 0.32,
  vignette: 0.05,
  vignetteColor: '#2a170b',
  shadowTint: '#3a200c',
  saturation: 0.94,
  tint: [1.03, 0.985, 0.97],
};

/** Night: papercraft's measured night set (a pale-blue moon, navy only far away and in the deep shadows). */
const NIGHT: Mood = {
  key: '#c8d6ff',
  ki: 1.6,
  dir: [0.7, 0.9, 0.4],
  fill: '#7890d0',
  fi: 0.7,
  sky: '#3a56b0',
  skyG: '#22243a',
  si: 0.85,
  leak: '#26368a',
  wrap: 0.42,
  trans: '#6070a0',
  exposure: 0.72,
  haze: '#0e1a44',
  hazeAmount: 0.9,
  vignette: 0.14,
  vignetteColor: '#0a0c24',
  shadowTint: '#141c48',
  saturation: 1.05,
  tint: [0.86, 0.94, 1.12],
};

const ca = new Color();
const cb = new Color();
const mixHex = (a: string, b: string, k: number) =>
  `#${ca.set(a).lerp(cb.set(b), k).getHexString()}`;

/** The stage's light and the grade at one instant. */
interface Lit {
  readonly light: Lighting;
  readonly m: Mood;
}

/** Day and night mixed `n` of the way to night; the key swings across the sky between them. */
const moodAt = (n: number): Lit => {
  const dir = new Vector3(
    lerp(DAY.dir[0], NIGHT.dir[0], n),
    lerp(DAY.dir[1], NIGHT.dir[1], n) + Math.sin(n * Math.PI) * 0.4,
    lerp(DAY.dir[2], NIGHT.dir[2], n),
  ).normalize();
  const m: Mood = {
    ...DAY,
    exposure: lerp(DAY.exposure, NIGHT.exposure, n),
    haze: mixHex(DAY.haze, NIGHT.haze, n),
    hazeAmount: lerp(DAY.hazeAmount, NIGHT.hazeAmount, n),
    vignette: lerp(DAY.vignette, NIGHT.vignette, n),
    vignetteColor: mixHex(DAY.vignetteColor, NIGHT.vignetteColor, n),
    shadowTint: mixHex(DAY.shadowTint, NIGHT.shadowTint, n),
    saturation: lerp(DAY.saturation, NIGHT.saturation, n),
    tint: [
      lerp(DAY.tint[0], NIGHT.tint[0], n),
      lerp(DAY.tint[1], NIGHT.tint[1], n),
      lerp(DAY.tint[2], NIGHT.tint[2], n),
    ],
    trans: mixHex(DAY.trans, NIGHT.trans, n),
  };
  return {
    m,
    light: {
      key: mixHex(DAY.key, NIGHT.key, n),
      keyIntensity: lerp(DAY.ki, NIGHT.ki, n) * (1 - 0.55 * Math.sin(n * Math.PI)),
      keyDir: dir,
      fill: mixHex(DAY.fill, NIGHT.fill, n),
      fillIntensity: lerp(DAY.fi, NIGHT.fi, n),
      sky: mixHex(DAY.sky, NIGHT.sky, n),
      skyGround: mixHex(DAY.skyG, NIGHT.skyG, n),
      skyIntensity: lerp(DAY.si, NIGHT.si, n),
      leak: mixHex(DAY.leak, NIGHT.leak, n),
      wrap: lerp(DAY.wrap, NIGHT.wrap, n),
    },
  };
};

/** A camera: where it stands, where it looks, its vertical field of view. */
interface View {
  readonly from: Vector3;
  readonly look: Vector3;
  readonly fov: number;
  readonly focus: Vector3;
}

/** The sower's path: along the walked furrow, from the field's left end. */
const WALK = { from: -9.5, to: 0.5 } as const;

/** Where the sower stands `walk` of the way along his furrow. */
const sowerAt = (walk: number) => new Vector3(lerp(WALK.from, WALK.to, walk), 0, FIELD.walkZ);

/** The overview: the template's 47° look down a long lens, easing a little toward the field as it grows. */
const overview = (f: GrainFrame): View => {
  const k = ease.inOutSine(clamp(f.t / Math.max(f.mark('first'), 1e-3)));
  const pitch = lerp(42, 36, k);
  const dist = lerp(46, 40, k);
  const look = new Vector3(lerp(-1.5, 1, k), 0.5, lerp(-0.5, 0.5, k));
  const r = (pitch * Math.PI) / 180;
  const from = new Vector3(look.x, look.y + Math.sin(r) * dist, look.z + Math.cos(r) * dist);
  const focus = sowerAt(f.at('walk')).setY(1.6);
  return { from, look, fov: 26, focus };
};

/** The close shot: low by the stalk, the wall behind it, pushing in a little across the hold. */
const close = (f: GrainFrame): View => {
  const k = f.at('push');
  const from = new Vector3(
    STALK.x + lerp(1.4, 0.9, k),
    lerp(1.3, 1.2, k),
    STALK.z + lerp(8.6, 7.6, k),
  );
  const look = new Vector3(STALK.x - 0.2, lerp(1.6, 1.85, k), STALK.z - 1.5);
  return { from, look, fov: 26, focus: new Vector3(STALK.x, 1.6, STALK.z) };
};

/** How far each piece stands at `t`: on its cue, `order` of the way through. */
const standing = (f: GrainFrame, w: GrainWorld) => {
  const open = f.cue('open');
  const sprout = f.cue('sprout');
  const sleep = f.cue('sleep').start;
  const wake = f.cue('wake').start;
  const startOf = (p: Pop): number => {
    if (p.cue === 'open') return open.start + p.order * open.dur * 0.8;
    if (p.cue === 'sprout') return sprout.start + p.order * sprout.dur * 0.7;
    return f.cue(p.cue).start;
  };
  return (p: Pop): number => {
    if (p === w.sowerPop) {
      if (f.t < sleep) return flapAt(p.size, p.jitter, f.t - startOf(p));
      if (f.t < wake) return flapAt(p.size, p.jitter, f.t - sleep, 0);
      const from = flapAt(p.size, p.jitter, wake - sleep, 0);
      return from + (1 - from) * flapAt(p.size, p.jitter, f.t - wake);
    }
    if (p === w.stalk.ear) {
      const corn = f.cue('corn').start;
      const up = flapAt(p.size, p.jitter, f.t - startOf(p));
      return f.t < corn ? up : up * flapAt(p.size, p.jitter, f.t - corn, 0);
    }
    return flapAt(p.size, p.jitter, f.t - startOf(p));
  };
};

/** Seconds a seed flies from the hand to the furrow. */
const FLIGHT = 0.55;

/** Pose the world at `f.t`: the pieces on their hinges, the sower and his seed, the stalk, the snail. */
const poseWorld = (f: GrainFrame, w: GrainWorld) => {
  const wind = (x: number, z: number) => windSway(f.t, x, z, { amp: 1.4, heroHeight: 3.6 });
  poseAll(w.pops, standing(f, w), wind);

  const walk = f.at('walk');
  const pos = sowerAt(walk);
  w.sowerPop.group.position.set(pos.x, 0.02, pos.z);
  w.sowerPop.group.rotation.y = Math.PI / 2 - 0.45;
  const sowCue = f.cue('sow');
  const sowing = clamp((f.t - sowCue.start) / 0.4) * (1 - clamp((f.t - sowCue.end) / 0.4));
  const walked = ((WALK.to - WALK.from) * walk) / 1.25;
  const sowPhase = (f.t - sowCue.start) / 0.8;
  poseSower(w.sower, walked, f.t < f.cue('walk').end ? 1 : 0, sowPhase, sowing);

  const span = sowCue.end - sowCue.start;
  const sprout = f.cue('sprout').start;
  for (const s of w.seeds) {
    const t0 = sowCue.start + s.at * span;
    const u = (f.t - t0) / FLIGHT;
    s.mesh.visible = u > 0 && f.t < sprout + 0.6;
    if (!s.mesh.visible) continue;
    const hand = sowerAt(clamp((t0 - f.cue('walk').start) / f.cue('walk').dur)).add(
      new Vector3(0.3, 2.4, 0.5),
    );
    const land = new Vector3(hand.x + s.dx, 0.03, FIELD.walkZ + s.dz);
    const k = clamp(u);
    s.mesh.position.set(
      lerp(hand.x, land.x, k),
      lerp(hand.y, land.y, k) + Math.sin(k * Math.PI) * 0.9,
      lerp(hand.z, land.z, k),
    );
    s.mesh.rotation.set(k < 1 ? f.t * 7 + s.at * 40 : -Math.PI / 2, s.at * 9, 0);
  }

  w.stalk.group.scale.set(1, lerp(1, 1.08, f.at('grow')), 1);

  const sk = f.at('snail');
  w.snail.position.set(STALK.x + lerp(-2.6, -0.6, sk), w.wallTop, FIELD.wallZ + 0.07);
  w.snail.visible = f.t >= f.mark('first');
};

/** The grain world's stage on the study's GL canvas. */
const grainStage = stagesOf('cold-studies/paper', TARGET, LENS, buildGrain);

/**
 * The grain beat as a photographed pop-up paper diorama: the world rises from
 * the flat page, the sower walks his furrow sowing, folds down for the night
 * and stands up at morning, the shoots rise row by row; on `first` the frame
 * cuts low to one stalk by the field wall and its blade, ear and full corn
 * rise one by one. Drawn by three.js through papercraft's kit on the film's
 * GL canvas, every value a function of `f.t`.
 */
export const paperGrain = (f: GrainFrame) => {
  const { ctx, w, h } = f;
  const m = ctx.getTransform();
  const s = Math.hypot(m.a, m.b) || 1;
  const built = grainStage(Math.round(w * s), Math.round(h * s));
  if (built === undefined) {
    ctx.fillStyle = C.page;
    ctx.fillRect(0, 0, w, h);
    return;
  }
  const { st, world } = built;
  poseWorld(f, world);

  lightAndGrade(st, f.at('sleep') * (1 - f.at('wake')), TARGET);

  const wide = f.t < f.mark('first');
  const view = wide ? overview(f) : close(f);
  if (!wide) for (const g of world.near) g.visible = false;
  st.camera.fov = view.fov;
  st.camera.position.copy(view.from);
  st.camera.lookAt(view.look);
  st.camera.updateProjectionMatrix();
  st.post.focus.copy(view.focus);
  st.post.render(f.t);
  ctx.drawImage(st.canvas, 0, 0, w, h);
};

/** Light the stage and set the lens's grade `night` of the way from morning to night, the key aimed at `target`. */
export const lightAndGrade = (st: Stage, night: number, target: Vector3) => {
  const { light, m: mood } = moodAt(night);
  lightStage(st, light, target, KEY_DISTANCE);
  PAPER_LIGHT.transTint.value.set(mood.trans);
  Object.assign(st.post.o, {
    exposure: mood.exposure,
    haze: mood.haze,
    hazeAmount: mood.hazeAmount,
    vignette: mood.vignette,
    vignetteColor: mood.vignetteColor,
    shadowTint: mood.shadowTint,
    saturation: mood.saturation,
    tint: mood.tint,
  });
  st.post.apply();
};
