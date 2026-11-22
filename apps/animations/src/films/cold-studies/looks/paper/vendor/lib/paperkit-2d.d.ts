/** The types of the parts of papercraft's paperkit-2d.js (MIT, LICENSE beside it) the paper study uses. */

export type Pt = readonly [number, number];
export type Outline = ReadonlyArray<Pt>;
export type Rnd = () => number;

export interface Box {
  readonly x0: number;
  readonly y0: number;
  readonly x1: number;
  readonly y1: number;
  readonly w: number;
  readonly h: number;
}

export interface LayerOptions {
  readonly shadow?: number;
  readonly lip?: number;
  readonly shade?: number;
  readonly rim?: number;
  readonly felt?: number;
  readonly depth?: number;
  readonly alpha?: number;
  readonly light?: Pt;
  readonly shadowColor?: string;
  readonly lipColor?: string;
  readonly shadeColor?: string;
  readonly rimColor?: string;
}

export interface MarkOptions {
  readonly color?: string;
  readonly alpha?: number;
  readonly size?: number;
  readonly units?: boolean;
  readonly density?: number;
  readonly angle?: number;
  readonly region?: Box;
  readonly width?: number;
  readonly light?: string;
}

/** A card's print as its paint function sees it, in shape units (y up). */
export interface Print {
  readonly g: CanvasRenderingContext2D;
  readonly r: Rnd;
  readonly box: Box;
  readonly pts: Outline;
  readonly px: number;
  readonly U: number;
  fill(color: string): void;
  gradient(c0: string, c1: string, angle?: number): void;
  innerShade(
    color: string,
    o?: { dx?: number; dy?: number; blurPx?: number; alpha?: number },
  ): void;
  marks(
    kind:
      | 'leaf'
      | 'dab'
      | 'dot'
      | 'tick'
      | 'scallop'
      | 'scale'
      | 'wave'
      | 'hatch'
      | 'brick'
      | 'panel'
      | 'rivet'
      | 'stripe'
      | 'window',
    o?: MarkOptions,
  ): void;
  draw(fn: (g: CanvasRenderingContext2D, p: Print) => void): void;
  layer(
    shape: Outline | Path2D | ((g: CanvasRenderingContext2D, p: Print) => void),
    color?: string,
    o?: LayerOptions,
  ): void;
  parts(
    fn: (g: CanvasRenderingContext2D, ink: (c: string, how?: 'print') => string) => void,
    o?: LayerOptions,
  ): void;
  felt(amount?: number): void;
}

export type Paint = (p: Print) => void;

export function rng(seed?: number): Rnd;
export function mix(a: string, b: string, t: number): string;
export function shade(c: string, k: number): string;
export function rgba(c: string, a: number): string;
export function tileNoise(size: number, cells: number, r: Rnd): Float32Array;
export function bbox(pts: Outline): Box;
export function roughen(
  pts: Outline,
  r: Rnd,
  o?: { amp?: number | null; step?: number | null; period?: number; tear?: number; keepBase?: boolean },
): Array<[number, number]>;
export function fillLeaf(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  L: number,
  a: number,
  wf?: number,
): void;

/** A die-cut outline traced from what `draw` fills, in units, y up, base on y = 0. */
export function fromDrawing(
  draw: (g: CanvasRenderingContext2D) => void,
  o?: { w?: number; h?: number; res?: number; simplify?: number; name?: string },
): Array<[number, number]>;

/** One drawing cut and printed: every fill its own cut-paper layer; `ink(c, 'print')` a flat printed detail. */
export function drawnPiece(
  draw: (g: CanvasRenderingContext2D, ink: (c: string, how?: 'print') => string) => void,
  o?: {
    w?: number;
    h?: number;
    res?: number;
    simplify?: number;
    finish?: boolean;
    layered?: boolean;
    layer?: LayerOptions;
    name?: string;
  },
): [Array<[number, number]>, Paint];

export const draw2: {
  ell(g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, rot?: number): void;
  rect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, rr?: number): void;
  poly(g: CanvasRenderingContext2D, pts: Outline): void;
};

export const shape: {
  mound(r: Rnd, o?: { w?: number; h?: number; lobes?: number; depth?: number; n?: number }): Array<[number, number]>;
  hill(r: Rnd, o?: { w?: number; h?: number; bumps?: number; n?: number }): Array<[number, number]>;
  rect(w: number, h: number): Array<[number, number]>;
};
