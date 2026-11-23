/** The types of the parts of papercraft's paperkit-3d.js (MIT, LICENSE beside it) the paper study uses. */
import type {
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Material,
  Mesh,
  PerspectiveCamera,
  Scene,
  Texture,
  Vector3,
  WebGLRenderer,
} from 'three';
import type { Outline, Paint } from './paperkit-2d.js';

export interface PaperTextures {
  readonly sheet: HTMLCanvasElement;
  readonly map: Texture;
  readonly normalMap: Texture;
  readonly unitsPerTile: number;
}

export function paperTextures(
  renderer: WebGLRenderer,
  o?: {
    color?: string;
    seed?: number;
    size?: number;
    unitsPerTile?: number;
    normalStrength?: number;
    fibres?: number;
    mottle?: number;
  },
): PaperTextures;

export const PAPER_LIGHT: {
  readonly wrap: { value: number };
  readonly leak: { value: Color };
  readonly trans: { value: number };
  readonly transTint: { value: Color };
};

export function paperMaterial(o?: {
  color?: string;
  map?: Texture | null;
  normalMap?: Texture | null;
  normalScale?: number;
  emissive?: string | null;
  emissiveIntensity?: number;
  vertexColors?: boolean;
}): Material;

/** Card side colour (the stock's thickness): a darkened copy of the print, with a hint of the paper core. */
export function edgeColorFor(printColor: string, core?: string): string;

export interface CardOptions {
  paint?: Paint | null;
  paper: PaperTextures;
  thickness?: number;
  edgeWidth?: number;
  edgeColor?: string;
  contact?: { amount: number; height: number; color?: string } | null;
  pxPerUnit?: number;
  backRes?: number;
  seed?: number;
  back?: 'kraft' | 'mirror' | Paint | false;
  tone?: number;
  geomPts?: Outline | null;
  folds?: ReadonlyArray<'bottom' | 'top' | 'left' | 'right'>;
  rimLight?: readonly [number, number];
  effects?: 0 | 1;
}

export function makeCard(pts: Outline, o: CardOptions): Mesh;

export function crossCard(
  pts: Outline,
  o: CardOptions & {
    halves?: 'both' | 'front' | 'back';
    main?: 'full' | 'left' | 'right';
    angle?: number;
    second?: { pts?: Outline; paint?: Paint; ymax?: number; scale?: number };
  },
): Group;

export function layeredCard(
  layers: ReadonlyArray<{ pts: Outline; paint: Paint; z?: number }>,
  o: CardOptions,
): Group;

export function prismFold(
  footprint: Outline,
  o: {
    h?: number;
    roof?: 'flat' | 'pyramid' | 'cone';
    roofH?: number;
    paper: PaperTextures;
    seed?: number;
    thickness?: number;
    edgeWidth?: number;
    paints?: { wall?: Paint; roof?: Paint };
    rimLight?: readonly [number, number];
    print?: { pxPerUnit?: number; effects?: 0 | 1 };
  },
): Group;

export function setPrintScale(k?: number): void;

export function enableSoftShadows(
  light: DirectionalLight,
  o?: {
    softness?: number;
    maxPenumbra?: number;
    minPenumbra?: number;
    sheet?: number;
    blockerSamples?: number;
    filterSamples?: number;
  },
): boolean;

export interface PaperLights {
  readonly key: DirectionalLight;
  readonly fill: DirectionalLight;
  readonly sky: HemisphereLight;
}

export function paperLights(
  scene: Scene,
  o?: {
    key?: string;
    keyIntensity?: number;
    keyDir?: readonly [number, number, number];
    fill?: string;
    fillIntensity?: number;
    fillDir?: readonly [number, number, number];
    sky?: string;
    ground?: string;
    skyIntensity?: number;
    target?: Vector3;
    shadowExtent?: number;
    mapSize?: number;
    distance?: number;
  },
): PaperLights;

export interface LensOptions {
  focusBand?: number;
  ramp?: number;
  maxBlur?: number;
  nearGain?: number;
  farGain?: number;
  depthWeight?: number;
  taps?: number;
  highlightBoost?: number;
  falloff?: number;
  falloffTint?: number;
  edgeLine?: number;
  edgeLineColor?: string;
  edgeLinePx?: number;
  ao?: number;
  aoRadius?: number;
  aoBias?: number;
  aoTint?: string;
  exposure?: number;
  tint?: readonly [number, number, number];
  saturation?: number;
  contrast?: number;
  greenDesat?: number;
  shadowTint?: string;
  shadowLift?: number;
  haze?: string;
  hazeStart?: number;
  hazeEnd?: number;
  hazeAmount?: number;
  vignette?: number;
  vignetteColor?: string;
  grain?: number;
  grainSize?: number;
  chroma?: number;
  sharpen?: number;
}

export class PaperPost {
  constructor(renderer: WebGLRenderer, scene: Scene, camera: PerspectiveCamera, opts?: LensOptions);
  readonly focus: Vector3;
  o: Required<LensOptions>;
  apply(): void;
  setSize(w: number, h: number): void;
  render(time?: number): void;
}

export class FlapSpring {
  constructor(o?: { p?: number; size?: number; jitter?: number; quiverJitter?: number });
  readonly p: number;
  readonly atRest: boolean;
  reset(p?: number): this;
  set(target: number): void;
  step(dt: number): number;
}

export function windSway(
  t: number,
  x: number,
  z: number,
  o?: { amp?: number; hz?: number; phase?: number; dir?: number; heroHeight?: number },
): number;
