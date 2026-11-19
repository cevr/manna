import { type Camera, type PaintingSpec, camera } from '@manna/film/canvas';

/** A Board panel's pixels, the image route's 3:2 (`board` draws at 1536 × 1024). */
const PANEL_SIZE = [1536, 1024] as const;

/** How much larger than the frame a panel lays: its 1536 px wide to the frame's 1920. */
const PANEL_SCALE = 1.25;

/** How far above the frame a panel's top lies, frame px: its 1280 px tall less the frame's 1080, halved. */
const PANEL_LIFT = 100;

/**
 * A Board panel as a plate: laid over the frame at 1.25 times its size
 * (1920 × 1280), its top 100 px above the frame, so the frame's 16:9 is the
 * panel's middle and a framing at zoom 1.08 or more never shows its edge,
 * through the scene's breath too.
 */
export const panel = (key: string, png: string): PaintingSpec => ({
  key: `still-on-the-bottle/${key}`,
  png,
  size: PANEL_SIZE,
  at: [0, -PANEL_LIFT],
  scale: PANEL_SCALE,
});

/** A panel's own pixel `p` on the frame, frame px: where a framing knob reads it. */
export const onFrame = (p: readonly [number, number]): readonly [number, number] => [
  p[0] * PANEL_SCALE,
  p[1] * PANEL_SCALE - PANEL_LIFT,
];

/**
 * One shot of a scene: the panel it shows from its cue's start until the
 * next shot's. Its framing is the scene's knobs named for its cue
 * (`<cue>At`, `<cue>AtZoom`), read by the scene's own lens.
 */
export interface Shot<C extends string, P extends string> {
  readonly cue: C;
  readonly panel: P;
}

/** What `play` reads of a frame: its context, size and clock, its cues and paintings. */
interface ShotFrame<C extends string, P extends string> {
  readonly ctx: CanvasRenderingContext2D;
  readonly w: number;
  readonly t: number;
  cue(name: C): { readonly start: number };
  painting(name: P): void;
}

/** The shot showing at the frame's time: the last whose cue has started, the first before any has. */
export const shotAt = <C extends string, P extends string>(
  f: ShotFrame<C, P>,
  shots: ReadonlyArray<Shot<C, P>>,
): Shot<C, P> | undefined =>
  shots.reduce<Shot<C, P> | undefined>(
    (shown, shot) => (shown === undefined || f.t >= f.cue(shot.cue).start ? shot : shown),
    undefined,
  );

/**
 * Draw the shot showing now: its panel through the camera `lens` gives its
 * cue (the scene's framing knobs, pushing in across the cue), a hard cut at
 * each shot's start. `over` draws on the panel, in frame px (a few words on
 * a thing in the world).
 */
export const play = <C extends string, P extends string>(
  f: ShotFrame<C, P>,
  shots: ReadonlyArray<Shot<C, P>>,
  lens: (cue: C) => Camera,
  over?: (shot: Shot<C, P>) => void,
) => {
  const shot = shotAt(f, shots);
  if (shot === undefined) return;
  const { ctx, w } = f;
  ctx.save();
  ctx.scale(w / 1920, w / 1920);
  camera(ctx, lens(shot.cue), 1920, 1080, () => {
    f.painting(shot.panel);
    over?.(shot);
  });
  ctx.restore();
};
