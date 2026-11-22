import { glCanvas, unprobed } from '@manna/film/canvas';
import {
  BasicShadowMap,
  CanvasTexture,
  Group,
  Mesh,
  type Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  SRGBColorSpace,
  Scene,
  type Vector3,
  WebGLRenderer,
} from 'three';
import * as P2 from './vendor/lib/paperkit-2d.js';
import {
  FlapSpring,
  PAPER_LIGHT,
  type PaperLights,
  PaperPost,
  type PaperTextures,
  enableSoftShadows,
  paperLights,
  paperMaterial,
  paperTextures,
  setPrintScale,
} from './vendor/lib/paperkit-3d.js';

/** The world's extent on the page, in world units (one unit about a centimetre of card; the sower is 3.6). */
export interface Bounds {
  readonly x0: number;
  readonly x1: number;
  readonly z0: number;
  readonly z1: number;
}

/** The moment a piece rises on: the opening, the sprouting, or one of the stalk's three stages. */
export type Rise = 'open' | 'sprout' | 'blade' | 'ear' | 'corn';

/**
 * A piece on its fold line: `yaw` turns it on the page, `pivot` turns it
 * about the fold from lying flat (`flat`) to standing (`rest`); it rises on
 * `cue`, `order` (0..1) of the way through that cue's spread. `follow` moves
 * the parts that ride the piece's own progress (a cross's second plane).
 */
export interface Pop {
  readonly group: Group;
  readonly pivot: Group;
  readonly child: Object3D;
  readonly flat: number;
  readonly rest: number;
  readonly size: number;
  readonly jitter: number;
  readonly sway: number;
  readonly x: number;
  readonly z: number;
  readonly cue: Rise;
  readonly order: number;
}

/** What one GL context holds for the study: built once, then posed and drawn every frame. */
export interface Stage {
  readonly canvas: HTMLCanvasElement;
  readonly renderer: WebGLRenderer;
  readonly scene: Scene;
  readonly camera: PerspectiveCamera;
  readonly paper: PaperTextures;
  readonly lights: PaperLights;
  readonly post: PaperPost;
  readonly pops: Array<Pop>;
  /** The size the frame and lens were last set to. */
  readonly size: { w: number; h: number };
}

/** The flap's progress sampled every 1/240 s from the moment it starts, for each size and jitter: a pure function of the seconds since. */
const FLAPS = new Map<string, Float32Array>();

/** Seconds a flap is sampled for; past it every flap stands still at 1. */
const FLAP_SPAN = 3;

const flapTable = (size: number, jitter: number, to: 0 | 1): Float32Array => {
  const key = `${size.toFixed(3)}:${jitter.toFixed(3)}:${to}`;
  const have = FLAPS.get(key);
  if (have !== undefined) return have;
  const s = new FlapSpring({ p: 1 - to, size, jitter });
  s.set(to);
  const n = Math.ceil(FLAP_SPAN * 240) + 1;
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = i === 0 ? 1 - to : s.step(1 / 240);
  FLAPS.set(key, out);
  return out;
};

/**
 * How far a flap of `size` stands `since` seconds after it started to rise
 * (`to` 1, from flat) or to fold down (`to` 0, from standing): 0 flat, 1
 * standing, past 1 on its overshoot. The shipped paper flap (`FlapSpring`: a
 * soft rise that latches into a 4.5 Hz quiver, still by about a second; a
 * soft fall with one small slap), stepped once from rest at a fixed 1/240 s
 * and read here by time, so a frame is the same however it is reached.
 */
export const flapAt = (size: number, jitter: number, since: number, to: 0 | 1 = 1): number => {
  if (since <= 0) return 1 - to;
  const table = flapTable(size, jitter, to);
  const u = since * 240;
  const i = Math.floor(u);
  if (i >= table.length - 1) return table[table.length - 1] ?? to;
  const a = table[i] ?? 0;
  const b = table[i + 1] ?? a;
  return a + (b - a) * (u - i);
};

/**
 * Pose every piece: how far it stands (`standing`, 0 flat, 1 up), and wind
 * about its own fold. A piece of the opening not yet risen lies face up on
 * the page, folded back from its fold line, as a pop-up book's do; a shoot
 * or a stage of the stalk is not there until it rises out of the soil.
 */
export const poseAll = (
  pops: ReadonlyArray<Pop>,
  standing: (p: Pop) => number,
  wind: (x: number, z: number) => number,
) => {
  for (const p of pops) {
    const k = standing(p);
    const sway = p.sway === 0 ? 0 : p.sway * wind(p.x, p.z) * Math.min(1, Math.max(0, k));
    p.pivot.rotation.x = p.flat + (p.rest - p.flat) * k - sway;
    p.group.visible = p.cue === 'open' || k > 0;
  }
};

/** Put `child` on a fold line at (x, z), turned `yaw`, lying flat until `rise`. */
export const popOn = (
  parent: Object3D,
  child: Object3D,
  o: {
    readonly x: number;
    readonly z: number;
    readonly y?: number;
    readonly yaw: number;
    readonly rest: number;
    readonly size: number;
    readonly jitter: number;
    readonly sway?: number;
    readonly flat?: number;
    readonly cue: Rise;
    readonly order: number;
  },
): Pop => {
  const group = new Group();
  group.position.set(o.x, o.y ?? 0.02, o.z);
  group.rotation.y = o.yaw;
  const pivot = new Group();
  group.add(pivot);
  pivot.add(child);
  parent.add(group);
  return {
    group,
    pivot,
    child,
    flat: o.flat ?? -Math.PI / 2 + 0.01,
    rest: o.rest,
    size: o.size,
    jitter: o.jitter,
    sway: o.sway ?? 0,
    x: o.x,
    z: o.z,
    cue: o.cue,
    order: o.order,
  };
};

/** The tools a ground print draws with, in world units through `X` and `Z`. */
export interface GroundTools {
  readonly g: CanvasRenderingContext2D;
  readonly ppu: number;
  readonly X: (x: number) => number;
  readonly Z: (z: number) => number;
  readonly rnd: P2.Rnd;
  /** A torn-paper region: its fill, then a pale fibrous fringe at its edge. */
  readonly torn: (
    pts: ReadonlyArray<readonly [number, number]>,
    fill: string,
    fringe?: string,
  ) => void;
  /** Watercolour blotches of `cols` at three scales, with wet edges. */
  readonly washes: (cols: ReadonlyArray<string>) => void;
}

/**
 * The printed ground: one sheet far bigger than the frame, painted by
 * `draw`, the paper multiplied over it, laid on the page; a plain card in
 * `ground` past it so no view finds an edge.
 */
export const printGround = (
  st: Stage,
  bounds: Bounds,
  ground: string,
  draw: (t: GroundTools) => void,
  { ppu = 22, seed = 20 } = {},
) => {
  const gw = bounds.x1 - bounds.x0;
  const gd = bounds.z1 - bounds.z0;
  const W = Math.round(gw * ppu);
  const H = Math.round(gd * ppu);
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  if (g === null) return;
  const rnd = P2.rng(seed);
  const X = (x: number) => (x - bounds.x0) * ppu;
  const Z = (z: number) => (z - bounds.z0) * ppu;
  g.fillStyle = ground;
  g.fillRect(0, 0, W, H);
  const torn = (
    pts: ReadonlyArray<readonly [number, number]>,
    fill: string,
    fringe = 'rgba(255,248,230,0.7)',
  ) => {
    g.beginPath();
    pts.forEach(([x0, z0], i) => {
      const [x1, z1] = pts[(i + 1) % pts.length] ?? [x0, z0];
      const L = Math.hypot(x1 - x0, z1 - z0);
      const n = Math.max(1, Math.ceil(L / 0.18));
      for (let k = 0; k < n; k++) {
        const t = k / n;
        const j = (rnd() - 0.5) * 0.12 + Math.sin((x0 + z0 + t * L) * 1.7) * 0.05;
        const px = X(x0 + (x1 - x0) * t + j);
        const pz = Z(z0 + (z1 - z0) * t + j);
        if (i === 0 && k === 0) g.moveTo(px, pz);
        else g.lineTo(px, pz);
      }
    });
    g.closePath();
    g.fillStyle = fill;
    g.fill();
    g.strokeStyle = fringe;
    g.lineWidth = 0.15 * ppu;
    unprobed(g, () => g.stroke());
  };
  const washes = (cols: ReadonlyArray<string>) => {
    const scales: ReadonlyArray<readonly [number, number, number, number]> = [
      [60, 180, 460, 0.3],
      [200, 50, 150, 0.2],
      [700, 10, 34, 0.12],
    ];
    const dens = (gw * gd) / 12800;
    for (const [n0, r0, r1, a] of scales)
      for (let i = 0, n = Math.round(n0 * dens); i < n; i++) {
        const x = rnd() * W;
        const y = rnd() * H;
        const r = r0 + rnd() * (r1 - r0);
        const col = cols[Math.floor(rnd() * cols.length)] ?? ground;
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, P2.rgba(col, a * 0.6));
        gr.addColorStop(0.78, P2.rgba(col, a));
        gr.addColorStop(0.9, P2.rgba(P2.shade(col, -0.15), a * 1.2));
        gr.addColorStop(1, P2.rgba(col, 0));
        g.fillStyle = gr;
        g.fillRect(x - r, y - r, 2 * r, 2 * r);
      }
  };
  draw({ g, ppu, X, Z, rnd, torn, washes });
  g.globalCompositeOperation = 'multiply';
  const pat = g.createPattern(st.paper.sheet, 'repeat');
  if (pat !== null) {
    g.fillStyle = pat;
    g.fillRect(0, 0, W, H);
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = st.renderer.capabilities.getMaxAnisotropy();
  const normal = st.paper.normalMap.clone();
  normal.repeat.set(gw / 5, gd / 5);
  normal.needsUpdate = true;
  const sheet = new Mesh(
    new PlaneGeometry(gw, gd),
    paperMaterial({ map: tex, normalMap: normal, normalScale: 0.9 }),
  );
  sheet.rotation.x = -Math.PI / 2;
  sheet.position.set((bounds.x0 + bounds.x1) / 2, 0, (bounds.z0 + bounds.z1) / 2);
  sheet.receiveShadow = true;
  const far = st.paper.map.clone();
  far.repeat.set(160, 160);
  far.needsUpdate = true;
  const beyond = new Mesh(new PlaneGeometry(800, 800), paperMaterial({ color: ground, map: far }));
  beyond.rotation.x = -Math.PI / 2;
  beyond.position.y = -0.02;
  beyond.receiveShadow = true;
  st.scene.add(sheet, beyond);
};

/** The light the stage is lit by at one instant: the key's colour, strength and direction toward it, the fill, the sky, and the shadow's colour. */
export interface Lighting {
  readonly key: string;
  readonly keyIntensity: number;
  readonly keyDir: Vector3;
  readonly fill: string;
  readonly fillIntensity: number;
  readonly sky: string;
  readonly skyGround: string;
  readonly skyIntensity: number;
  readonly leak: string;
  readonly wrap: number;
}

/** Light the stage: every value written from this one place, each frame, before it renders. */
export const lightStage = (st: Stage, l: Lighting, target: Vector3, distance: number) => {
  const { key, fill, sky } = st.lights;
  key.color.set(l.key);
  key.intensity = l.keyIntensity;
  key.position.copy(target).addScaledVector(l.keyDir, distance);
  key.target.position.copy(target);
  key.target.updateMatrixWorld();
  fill.color.set(l.fill);
  fill.intensity = l.fillIntensity;
  sky.color.set(l.sky);
  sky.groundColor.set(l.skyGround);
  sky.intensity = l.skyIntensity;
  PAPER_LIGHT.leak.value.set(l.leak);
  PAPER_LIGHT.wrap.value = l.wrap;
};

/** The stage's light rig: its shadow box covers the whole field, centred on `target`. */
const LIGHT_RIG = { distance: 100, shadowExtent: 46, mapSize: 4096 } as const;

/** The distance the key stands from what it lights. */
export const KEY_DISTANCE = LIGHT_RIG.distance;

/** A stage and the world built on it. */
export interface Built<W> {
  readonly st: Stage;
  readonly world: W;
}

/**
 * The stages of one world, by GL context: each answers the stage on the
 * WebGL 2 canvas `key`, `width` × `height` device pixels, its world made by
 * `build` the first time; none where no WebGL 2 context can be made (`check
 * --draw`'s stand-in). A canvas of another size keeps its world and resizes
 * its frame and lens. The prints are made once, at the scale the kit tunes
 * for a 1080-pixel frame, so every size draws the same cards.
 */
export const stagesOf = <W>(
  key: string,
  target: Vector3,
  lens: ConstructorParameters<typeof PaperPost>[3],
  build: (st: Stage) => W,
) => {
  const stages = new WeakMap<WebGL2RenderingContext, Built<W>>();
  return (width: number, height: number): Built<W> | undefined =>
    stageOn(stages, key, width, height, target, lens, build);
};

const stageOn = <W>(
  stages: WeakMap<WebGL2RenderingContext, Built<W>>,
  key: string,
  width: number,
  height: number,
  target: Vector3,
  lens: ConstructorParameters<typeof PaperPost>[3],
  build: (st: Stage) => W,
): Built<W> | undefined => {
  const gl = glCanvas(key, width, height);
  if (gl === undefined) return undefined;
  const have = stages.get(gl.gl);
  if (have !== undefined) {
    if (have.st.size.w !== width || have.st.size.h !== height) resize(have.st, width, height);
    return have;
  }
  const renderer = new WebGLRenderer({ canvas: gl.canvas, context: gl.gl, antialias: false });
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = BasicShadowMap;
  setPrintScale(1);
  const scene = new Scene();
  const camera = new PerspectiveCamera(26, width / height, 1, 400);
  const paper = paperTextures(renderer, {
    color: '#f7f0e2',
    seed: 4,
    unitsPerTile: 5,
    fibres: 1.5,
    mottle: 0.08,
    normalStrength: 3,
  });
  const lights = paperLights(scene, { target, ...LIGHT_RIG });
  enableSoftShadows(lights.key, { softness: 0.26, maxPenumbra: 1.4 });
  const post = new PaperPost(renderer, scene, camera, lens);
  const st: Stage = {
    canvas: gl.canvas,
    renderer,
    scene,
    camera,
    paper,
    lights,
    post,
    pops: [],
    size: { w: 0, h: 0 },
  };
  resize(st, width, height);
  const made: Built<W> = { st, world: build(st) };
  stages.set(gl.gl, made);
  return made;
};

/** Size the frame, the lens's targets and the camera's aspect to `width` × `height`. */
const resize = (st: Stage, width: number, height: number) => {
  st.renderer.setSize(width, height, false);
  st.post.setSize(width, height);
  st.camera.aspect = width / height;
  st.camera.updateProjectionMatrix();
  st.size.w = width;
  st.size.h = height;
};
