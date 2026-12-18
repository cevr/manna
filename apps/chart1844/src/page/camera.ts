import type { Layout } from './layout.ts';
import type { Scale } from './time.ts';

/** What the camera frames: the stretch of the axis from `u0` for `span` (shares of its length), and the across centre `c`. */
export interface Frame {
  readonly u0: number;
  readonly span: number;
  readonly c: number;
}

/** The part of the stage the camera frames for, the rest held by the reading panels. */
export interface Viewport {
  readonly width: number;
  readonly height: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

/** A frame that shows the years `from`..`to` with a margin, inside the axis. */
export const frameFor = (axis: Scale, from: number, to: number, c: number): Frame => {
  const u0 = axis.u(from);
  const u1 = axis.u(to);
  const pad = (u1 - u0) * 0.06;
  const span = Math.min(1, Math.max(1e-4, u1 - u0 + pad * 2));
  return { u0: Math.min(Math.max(0, u0 - pad), 1 - span), span, c };
};

/** A frame part way (`k`) to another: along the axis evenly, its span by ratio. */
export const between = (a: Frame, b: Frame, k: number): Frame => ({
  u0: a.u0 + (b.u0 - a.u0) * k,
  span: a.span * (b.span / a.span) ** k,
  c: a.c + (b.c - a.c) * k,
});

/** A frame eased toward another over `dt` seconds. */
export const approach = (from: Frame, to: Frame, dt: number): Frame => {
  const k = 1 - Math.exp(-dt * 5.5);
  const next = between(from, to, k);
  const close =
    Math.abs(next.u0 - to.u0) < 1e-6 &&
    Math.abs(next.span / to.span - 1) < 1e-4 &&
    Math.abs(next.c - to.c) < 0.3;
  if (close) return to;
  return next;
};

/** How far a view must be drawn out for a frame, given its layout at zoom 1. */
export const zoomFor = (base: Layout, frame: Frame, port: Viewport): number => {
  if (base.view === 'scroll') {
    const strip = Math.max(160, base.axisPx - port.right);
    return Math.min(4000, Math.max(0.2, strip / (frame.span * base.axisPx)));
  }
  const length = Math.max(200, port.height - port.top - port.bottom - 60);
  return Math.min(4000, Math.max(0.2, length / (frame.span * base.axisPx)));
};

/** How far along and across the camera has moved the content. */
export interface Pose {
  readonly a: number;
  readonly c: number;
}

/** Where the camera stands for a frame in the layout drawn at its zoom: how far along and across the content is moved. */
export const poseFor = (placed: Layout, frame: Frame, port: Viewport): Pose => {
  const along = frame.u0 * placed.axisPx;
  if (placed.view === 'scroll') {
    const room = port.height - port.top - port.bottom - placed.ruler.c1;
    const c = Math.min(
      Math.max(0, frame.c - placed.ruler.c1 - room / 2),
      Math.max(0, placed.across + 24 - room - placed.ruler.c1),
    );
    return { a: along, c: c - port.top };
  }
  const room = port.width - port.right;
  const c = Math.min(Math.max(0, frame.c - room / 2), Math.max(0, placed.across + 12 - room));
  return { a: Math.max(0, along) - port.top, c };
};
