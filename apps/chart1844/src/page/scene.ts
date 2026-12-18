import type { Hand } from './records.ts';
import { BREAK, END, ticks, type Tick } from './time.ts';
import type { Layout, View } from './layout.ts';

/** How a stroke is inked: solid, hatched (a band's fill), dashed (a later hand), dotted. */
export const STYLE = { solid: 0, hatched: 1, dashed: 2, dotted: 3 } as const;
export type Style = (typeof STYLE)[keyof typeof STYLE];

/** The inks of the chart, each read from the page's theme. */
export type Ink = 'ink' | 'hair' | 'rule' | Hand;

/** One stroke of the chart in content pixels: from (a0, c0) to (a1, c1), along and across the axis. */
export interface Stroke {
  readonly key: string;
  readonly owner: string;
  readonly a0: number;
  readonly c0: number;
  readonly a1: number;
  readonly c1: number;
  readonly width: number;
  readonly style: Style;
  readonly ink: Ink;
  readonly alpha: number;
}

const HAND_STYLE: Record<Hand, Style> = {
  miller: STYLE.solid,
  snow: STYLE.solid,
  later: STYLE.dashed,
};
const HAND_WIDTH = { miller: 2, snow: 1.8, later: 1.8 } satisfies Record<Hand, number>;

/** The width of the red double rule's two lines and the space between them. */
export const RULE = { width: 1.6, apart: 4 } as const;

/**
 * Every stroke of a layout: the frame, the year ruler, the bands, the period lines with their
 * serifs, and the red double rule at 1844. The frame and the ruler close at the rule; nothing
 * is drawn past it.
 */
export const strokes = (placed: Layout, from = 0, to = 1): ReadonlyArray<Stroke> => {
  const out: Stroke[] = [];
  const add = (stroke: Omit<Stroke, 'alpha'> & { readonly alpha?: number }) =>
    out.push({ alpha: 1, ...stroke });
  const end = placed.rule;
  const bottom = placed.across + 6;
  const axisC = placed.ruler.c1 - 6;

  add({
    key: 'frame-top',
    owner: 'frame',
    a0: 2,
    c0: 2,
    a1: end,
    c1: 2,
    width: 1,
    style: STYLE.solid,
    ink: 'ink',
  });
  add({
    key: 'frame-top-2',
    owner: 'frame',
    a0: 5,
    c0: 5,
    a1: end,
    c1: 5,
    width: 0.6,
    style: STYLE.solid,
    ink: 'ink',
  });
  add({
    key: 'frame-bottom',
    owner: 'frame',
    a0: 2,
    c0: bottom,
    a1: end,
    c1: bottom,
    width: 1,
    style: STYLE.solid,
    ink: 'ink',
  });
  add({
    key: 'frame-left',
    owner: 'frame',
    a0: 2,
    c0: 2,
    a1: 2,
    c1: bottom,
    width: 1,
    style: STYLE.solid,
    ink: 'ink',
  });
  add({
    key: 'frame-left-2',
    owner: 'frame',
    a0: 5,
    c0: 5,
    a1: 5,
    c1: bottom,
    width: 0.6,
    style: STYLE.solid,
    ink: 'ink',
  });

  add({
    key: 'axis',
    owner: 'ruler',
    a0: placed.start,
    c0: axisC,
    a1: end,
    c1: axisC,
    width: 1.2,
    style: STYLE.solid,
    ink: 'ink',
  });
  const brk = placed.along(BREAK);
  add({
    key: 'break-1',
    owner: 'ruler',
    a0: brk - 5,
    c0: axisC + 5,
    a1: brk - 1,
    c1: axisC - 5,
    width: 1,
    style: STYLE.solid,
    ink: 'ink',
  });
  add({
    key: 'break-2',
    owner: 'ruler',
    a0: brk + 1,
    c0: axisC + 5,
    a1: brk + 5,
    c1: axisC - 5,
    width: 1,
    style: STYLE.solid,
    ink: 'ink',
  });
  for (const tick of tickMarks(placed, from, to)) {
    const at = placed.along(tick.t);
    const length = 4 + Number(tick.major) * 3;
    add({
      key: `tick-${tick.label}`,
      owner: 'ruler',
      a0: at,
      c0: axisC,
      a1: at,
      c1: axisC - length,
      width: 0.8,
      style: STYLE.solid,
      ink: 'ink',
    });
  }

  for (const row of placed.rows.slice(1)) {
    add({
      key: `row-${row.group}`,
      owner: 'rows',
      a0: placed.start,
      c0: row.c0 - 1,
      a1: end,
      c1: row.c0 - 1,
      width: 0.5,
      style: STYLE.dotted,
      ink: 'hair',
    });
  }

  for (const band of placed.bands) {
    const { a0, a1, c0, c1 } = band.box;
    const mid = (c0 + c1) / 2;
    add({
      key: `${band.id}-fill`,
      owner: band.id,
      a0,
      c0: mid,
      a1,
      c1: mid,
      width: c1 - c0,
      style: STYLE.hatched,
      ink: band.hand,
      alpha: 0.5,
    });
    add({
      key: `${band.id}-top`,
      owner: band.id,
      a0,
      c0,
      a1,
      c1: c0,
      width: 0.8,
      style: STYLE.solid,
      ink: band.hand,
    });
    add({
      key: `${band.id}-bottom`,
      owner: band.id,
      a0,
      c0: c1,
      a1,
      c1,
      width: 0.8,
      style: STYLE.solid,
      ink: band.hand,
    });
    add({
      key: `${band.id}-start`,
      owner: band.id,
      a0,
      c0,
      a1: a0,
      c1,
      width: 0.8,
      style: STYLE.solid,
      ink: band.hand,
    });
    add({
      key: `${band.id}-end`,
      owner: band.id,
      a0: a1,
      c0,
      a1,
      c1,
      width: 0.8,
      style: STYLE.solid,
      ink: band.hand,
    });
  }

  for (const line of placed.lines) {
    for (const member of line.members) {
      const width = HAND_WIDTH[member.hand];
      add({
        key: member.id,
        owner: member.id,
        a0: member.s0 + width / 2,
        c0: member.across,
        a1: Math.max(member.s0 + width / 2, member.s1 - width / 2),
        c1: member.across,
        width,
        style: HAND_STYLE[member.hand],
        ink: member.hand,
      });
      add({
        key: `${member.id}-from`,
        owner: member.id,
        a0: member.s0,
        c0: member.across - 3.5,
        a1: member.s0,
        c1: member.across + 3.5,
        width: 1.2,
        style: STYLE.solid,
        ink: member.hand,
      });
      add({
        key: `${member.id}-to`,
        owner: member.id,
        a0: member.s1,
        c0: member.across - 3.5,
        a1: member.s1,
        c1: member.across + 3.5,
        width: 1.2,
        style: STYLE.solid,
        ink: member.hand,
      });
    }
  }

  add({
    key: 'rule-1',
    owner: 'rule',
    a0: end - RULE.apart,
    c0: 2,
    a1: end - RULE.apart,
    c1: bottom,
    width: RULE.width,
    style: STYLE.solid,
    ink: 'rule',
  });
  add({
    key: 'rule-2',
    owner: 'rule',
    a0: end,
    c0: 2,
    a1: end,
    c1: bottom,
    width: RULE.width,
    style: STYLE.solid,
    ink: 'rule',
  });
  return out;
};

/** The ticks the ruler shows for the part of the axis in view (shares `from`..`to`). */
export const tickMarks = (placed: Layout, from = 0, to = 1): ReadonlyArray<Tick> =>
  ticks(placed.scale, placed.axisPx, from, to).filter(
    (tick) => tick.t <= END && placed.along(tick.t) <= placed.rule - 44,
  );

/** How far a stroke's ink reaches past its end points: a round cap, or none for a hatched band's square end. */
export const capOf = (stroke: Stroke): number => {
  if (stroke.style === STYLE.hatched) return 0;
  return stroke.width / 2;
};

/** The farthest point along the axis any stroke's ink reaches. */
export const farthest = (drawn: ReadonlyArray<Stroke>): number =>
  Math.max(...drawn.flatMap((stroke) => [stroke.a0 + capOf(stroke), stroke.a1 + capOf(stroke)]));

/** Where the camera stands in a view: how far along and across the content is moved off the stage. */
export interface Camera {
  readonly a: number;
  readonly c: number;
}

/** The axis turning: from one view to the other, `progress` 0 to 1, eased. */
export interface Turn {
  readonly from: View;
  readonly to: View;
  readonly progress: number;
}

/** A point on the stage. */
export interface Point {
  readonly x: number;
  readonly y: number;
  readonly depth: number;
}

const ease = (p: number) => {
  if (p < 0.5) return 4 * p * p * p;
  return 1 - (-2 * p + 2) ** 3 / 2;
};

/**
 * Where a content point lands on a stage `width` x `height`: in the scroll along is x; in the
 * plumb lines along is y. Mid-turn the sheet turns over on its diagonal, as a page turns, so
 * the horizontal axis comes down vertical; `depth` is how far a point stands off the sheet.
 */
export const project = (
  pre: { readonly a: number; readonly c: number },
  angle: number,
  width: number,
  height: number,
): Point => {
  const x = pre.a;
  const y = pre.c;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const mean = ((x + y) / 2) * (1 - cos);
  const fx = x * cos + mean;
  const fy = y * cos + mean;
  const z = ((y - x) / Math.SQRT2) * sin;
  const focal = Math.max(width, height) * 1.6;
  const k = focal / (focal + z);
  const cx = width / 2;
  const cy = height / 2;
  return { x: cx + (fx - cx) * k, y: cy + (fy - cy) * k, depth: z };
};

/** The turn's angle: none in the scroll, half a turn in the plumb lines, eased between. */
export const angleOf = (turn: Turn): number => {
  const at = (view: View) => Number(view === 'plumb') * Math.PI;
  return (
    at(turn.from) + (at(turn.to) - at(turn.from)) * ease(Math.min(1, Math.max(0, turn.progress)))
  );
};

/** A content point of a view, moved by its camera, before the turn. */
export const offset = (a: number, c: number, camera: Camera) => ({
  a: a - camera.a,
  c: c - camera.c,
});

/** The eased share of a turn done. */
export const eased = ease;
