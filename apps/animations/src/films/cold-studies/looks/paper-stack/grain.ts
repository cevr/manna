import { clamp, ease, lerp } from '@manna/film/core';
import { Matrix4, Quaternion, Vector3 } from 'three';
import type { GrainFrame } from '../../scenes/grain.ts';
import { LENS, lightAndGrade } from '../paper/grain.ts';
import { flapAt, stagesOf } from '../paper/stage.ts';
import { windSway } from '../paper/vendor/lib/paperkit-3d.js';
import { showSlices } from './slices.ts';
import { poseStackSower } from './sower.ts';
import {
  FIELD,
  S,
  SHOOT,
  STALK,
  STALK_CUT,
  type StackWorld,
  WALL_TOP,
  buildStack,
} from './world.ts';

/** Where the light rig aims. */
const TARGET = new Vector3(-1, 0, -4);

/** A camera: where it stands, where it looks, its vertical field of view, and what the lens holds sharp. */
interface View {
  readonly from: Vector3;
  readonly look: Vector3;
  readonly fov: number;
  readonly focus: Vector3;
}

/** The sower's path along his furrow, from the field's left end. */
const WALK = { from: -9.5, to: 0.5 } as const;

/** Where the sower stands `walk` of the way along his furrow. */
const sowerAt = (walk: number) =>
  new Vector3(lerp(WALK.from, WALK.to, walk), FIELD.trough, FIELD.walkZ);

/** A camera `dist` from `look`, `yaw` degrees round it from the front (+z) and `pitch` degrees above it. */
const orbit = (look: Vector3, yaw: number, pitch: number, dist: number) => {
  const a = (yaw * Math.PI) / 180;
  const p = (pitch * Math.PI) / 180;
  return new Vector3(
    look.x + Math.sin(a) * Math.cos(p) * dist,
    look.y + Math.sin(p) * dist,
    look.z + Math.cos(a) * Math.cos(p) * dist,
  );
};

/**
 * The overview: the whole model from above at a long lens, turning on its
 * centre from the left of the board to the right across the opening, the
 * sowing and the night, and closing a little on the field as it sprouts.
 */
const overview = (f: GrainFrame): View => {
  const sow = f.mark('sow');
  const k = ease.inOutSine(clamp(f.t / Math.max(sow, 1e-3)));
  const j = ease.inOutSine(clamp((f.t - sow) / Math.max(f.mark('first') - sow, 1e-3)));
  const yaw = lerp(lerp(-44, -14, k), 22, j);
  const pitch = lerp(lerp(42, 30, k), 36, j);
  const dist = lerp(lerp(52, 25, k), 33, j);
  const sower = sowerAt(f.at('walk'));
  const near = new Vector3(sower.x - 2.5, 1.2, FIELD.walkZ - 1.5);
  const look = new Vector3(-1, 0.6, -3).lerp(near, k).lerp(new Vector3(0, 0.6, 0.5), j * 0.7);
  return { from: orbit(look, yaw, pitch, dist), look, fov: 26, focus: sower.setY(1.8) };
};

/** The close shot: low by the stalk, the wall behind it, turning round it as it grows. */
const close = (f: GrainFrame): View => {
  const k = f.at('push');
  const look = new Vector3(STALK.x, lerp(1.4, 2.6, ease.inOutSine(clamp(k * 1.6))), STALK.z);
  const from = orbit(look, lerp(36, -36, k), lerp(14, 18, k), lerp(12, 10, k));
  return { from, look, fov: 26, focus: new Vector3(STALK.x, look.y, STALK.z) };
};

/** Seconds a seed flies from the hand to the furrow. */
const FLIGHT = 0.55;

const m4 = new Matrix4();
const q = new Quaternion();
const up = new Vector3(0, 1, 0);
const pos = new Vector3();
const one = new Vector3(1, 1, 1);
const none = new Vector3(0, 0, 0);

/** How far a sway of `amp` shears a stack at `share` of its height (0 at the foot, 1 at the top). */
const shear = (amp: number, share: number) => amp * share * share;

/** Lay the model: each stack shows the slices laid by now, a card at a time, across its stretch of the opening. */
const layModel = (f: GrainFrame, w: StackWorld) => {
  const open = f.cue('open');
  for (const l of w.laid) {
    const start = open.start + l.at * open.dur;
    const k = l.span < 0.001 ? 1 : clamp((f.t - start) / (l.span * open.dur));
    showSlices(l.stack, f.t < start ? 0 : k * l.stack.ends.length + 0.999);
  }
};

/** The shoots: each comes up out of its ridge a slice at a time on the sprouting, every one swaying by its own shear. */
const poseShoots = (f: GrainFrame, w: StackWorld, hideNear: Vector3 | undefined) => {
  const sprout = f.cue('sprout');
  const n = w.shootSlices[0]?.length ?? 0;
  for (const s of w.shoots) {
    const start = sprout.start + s.order * sprout.dur * 0.6;
    const grown = clamp((f.t - start) / 1.1) * n;
    const sway = windSway(f.t, s.x, s.z, { amp: 1.4, heroHeight: 3.6 }) * 0.6;
    const hidden =
      hideNear !== undefined &&
      s.z > STALK.z + 0.3 &&
      Math.abs(s.x - lerp(STALK.x, hideNear.x, (s.z - STALK.z) / (hideNear.z - STALK.z))) < 1.4;
    q.setFromAxisAngle(up, s.yaw);
    const cuts = w.shootSlices[s.variant] ?? [];
    cuts.forEach((mesh, k) => {
      const shown = !hidden && k < grown;
      const share = (k * SHOOT.step) / SHOOT.h;
      pos.set(s.x + shear(sway, share), FIELD.ridgeTop + k * SHOOT.step, s.z);
      m4.compose(pos, q, shown ? one : none);
      mesh.setMatrixAt(s.index, m4);
    });
  }
  for (const v of w.shootSlices) for (const mesh of v) mesh.instanceMatrix.needsUpdate = true;
};

/**
 * The hero stalk: the blade comes up out of the soil slice by slice on
 * `blade`; the stem and green ear climb out of it on `ear`; on `corn` the
 * ear turns gold from the bottom up, plumps, grows its beard and bows its
 * head; the whole stack sways by shearing.
 */
const poseStalk = (f: GrainFrame, w: StackWorld) => {
  const blade = f.at('bladeUp');
  const ear = f.at('earUp');
  const corn = f.at('ripen');
  const awn = clamp((corn - 0.7) / 0.3);
  const bow = f.at('bow') * 0.55;
  const sway = windSway(f.t, STALK.x, STALK.z, { amp: 1.4, heroHeight: 3.6 }) * 0.25;
  const golden = (k: number) => k < corn;
  for (const s of w.stalkSlices) {
    const share = s.y / STALK_CUT.awns;
    let shown = false;
    if (s.stage === 'blade') shown = s.k < blade;
    else if (s.stage === 'ear')
      shown =
        s.k < ear &&
        !(
          s.y >= STALK_CUT.stem && golden((s.y - STALK_CUT.stem) / (STALK_CUT.ear - STALK_CUT.stem))
        );
    else if (s.stage === 'corn') shown = golden(s.k);
    else shown = s.k < awn;
    s.mesh.visible = shown;
    const nod = s.y > 2 ? bow * Math.pow((s.y - 2) / 1.6, 2) : 0;
    s.mesh.position.set(shear(sway, share) + nod, s.y - nod * 0.35, shear(sway * 0.4, share));
  }
  w.stalk.scale.set(1, lerp(1, 1.06, f.at('grow')), 1);
};

/** The sower: assembled from his soles on the opening, walking, sowing, settling at night and springing up at morning. */
const poseSower = (f: GrainFrame, w: StackWorld) => {
  const s = w.sower;
  const walk = f.at('walk');
  const at = sowerAt(walk);
  s.group.position.copy(at);
  s.group.rotation.y = 0.12;
  const open = f.cue('open');
  const built = clamp((f.t - open.start) / (open.dur * 0.18)) * s.order.length;
  s.order.forEach((m, i) => {
    m.visible = i < built;
  });
  const sleep = f.cue('sleep').start;
  const wake = f.cue('wake').start;
  const size = 3.6;
  const jitter = 0.3;
  let standing = 1;
  if (f.t >= sleep && f.t < wake) standing = flapAt(size, jitter, f.t - sleep, 0);
  else if (f.t >= wake) {
    const from = flapAt(size, jitter, wake - sleep, 0);
    standing = from + (1 - from) * flapAt(size, jitter, f.t - wake);
  }
  const sowCue = f.cue('sow');
  const sowing = clamp((f.t - sowCue.start) / 0.4) * (1 - clamp((f.t - sowCue.end) / 0.4));
  poseStackSower(s, {
    walked: ((WALK.to - WALK.from) * walk) / 0.9,
    walking: f.t < f.cue('walk').end ? 1 : 0,
    sow: (f.t - sowCue.start) / 0.8,
    sowing,
    up: standing,
  });

  const span = sowCue.end - sowCue.start;
  const sprout = f.cue('sprout').start;
  for (const seed of w.seeds) {
    const t0 = sowCue.start + seed.at * span;
    const u = (f.t - t0) / FLIGHT;
    seed.mesh.visible = u > 0 && f.t < sprout + 0.6;
    if (!seed.mesh.visible) continue;
    const hand = sowerAt(clamp((t0 - f.cue('walk').start) / f.cue('walk').dur)).add(
      new Vector3(0.6, 2.2, 0.7),
    );
    const land = new Vector3(hand.x + seed.dx, FIELD.trough + 0.02, FIELD.walkZ + seed.dz * 0.4);
    const k = clamp(u);
    seed.mesh.position.set(
      lerp(hand.x, land.x, k),
      lerp(hand.y, land.y, k) + Math.sin(k * Math.PI) * 0.8,
      lerp(hand.z, land.z, k),
    );
    seed.mesh.rotation.set(k < 1 ? f.t * 7 + seed.at * 40 : 0, seed.at * 9, 0);
  }
};

/** The grain world's stage on its own GL canvas. */
const stackStage = stagesOf('cold-studies/paper-stack', TARGET, LENS, buildStack);

/**
 * The grain beat as a photographed model of stacked die-cut cardstock
 * (paper sprite stacking): the board's land, hills, wall and olives are laid
 * card by card as the camera turns over it, the stepped sower walks his
 * furrow sowing, settles into a low pile for the night and springs up at
 * morning, the shoots come up slice by slice; on `first` the camera comes
 * down to one stalk by the wall and turns round it while its blade, ear and
 * full corn grow out of the soil a slice at a time. Drawn by three.js
 * through papercraft's paper material and lens, every value a function of `f.t`.
 */
export const stackGrain = (f: GrainFrame) => {
  const { ctx, w, h } = f;
  const m = ctx.getTransform();
  const s = Math.hypot(m.a, m.b) || 1;
  const built = stackStage(Math.round(w * s), Math.round(h * s));
  if (built === undefined) {
    ctx.fillStyle = S.table;
    ctx.fillRect(0, 0, w, h);
    return;
  }
  const { st, world } = built;
  const wide = f.t < f.mark('first');
  const view = wide ? overview(f) : close(f);
  layModel(f, world);
  poseShoots(f, world, wide ? undefined : view.from);
  poseStalk(f, world);
  poseSower(f, world);
  world.sower.group.visible = wide;
  const sk = f.at('snail');
  world.snail.position.set(STALK.x + lerp(-2.8, -0.4, sk), WALL_TOP, FIELD.wallZ + 0.1);
  world.snail.visible = f.t >= f.mark('first');

  lightAndGrade(st, f.at('sleep') * (1 - f.at('wake')), TARGET);
  st.camera.fov = view.fov;
  st.camera.position.copy(view.from);
  st.camera.lookAt(view.look);
  st.camera.updateProjectionMatrix();
  st.post.focus.copy(view.focus);
  st.post.render(f.t);
  ctx.drawImage(st.canvas, 0, 0, w, h);
};
