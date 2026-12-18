import { Option } from 'effect';

import type { Hand } from './records.ts';
import { BREAK, END, instant, ticks, type Tick } from './time.ts';
import type { Layout, View } from './layout.ts';

/** How a stroke is inked: solid, hatched (a band's fill), dashed (a later hand), dotted, or joined (solid with square ends, one piece of a bent line, so its pieces meet without overlapping). */
export const STYLE = { solid: 0, hatched: 1, dashed: 2, dotted: 3, joined: 4 } as const;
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

/** The start of 1843: a line that ends from here on is one of the reckonings to 1843 or 1844, and gathers at the knot. */
export const TERMINAL = instant({ year: 1843, era: 'AD', date: '01-01' });

const BEND = 14;
const KNOT_SIDES = 18;

/** How the pieces of a line that bends are inked: a solid line in joined pieces, any other as it is. */
const pieceOf = (style: Style, bends: boolean): Style => {
  if (bends && style === STYLE.solid) return STYLE.joined;
  return style;
};

const smoothstep = (u: number) => u * u * (3 - 2 * u);

/** A point on the axis: `a` along it, `c` across it. */
export interface Knot {
  readonly a: number;
  readonly c: number;
}

/** Where the reckonings to 1843 and 1844 gather on the rule: across, the middle of the lines' lanes. */
export const knotOf = (placed: Layout): Knot => {
  const tops = placed.lines.map((line) => line.box.c0);
  const bottoms = placed.lines.map((line) => line.box.c1);
  if (tops.length === 0) return { a: placed.rule, c: placed.across / 2 };
  return { a: placed.rule, c: (Math.min(...tops) + Math.max(...bottoms)) / 2 };
};

/** How far before its end a reckoning to 1843 or 1844 starts to bend toward the knot. */
export const funnelOf = (placed: Layout): number => placed.funnel;

/**
 * How far a line's name and chips may slide along it to stay in sight as the camera moves on:
 * to the line's end, but never into the bends before the rule.
 */
export const slideRoomOf = (placed: Layout, line: Layout['lines'][number]): number =>
  Math.max(0, Math.min(line.box.a1 - 8, placed.labelLimit) - line.labelBox.a1);

/** How far a line's name slides when the camera's left edge stands at `camA`. */
export const slideOf = (placed: Layout, line: Layout['lines'][number], camA: number): number =>
  Math.min(slideRoomOf(placed, line), Math.max(0, camA + 10 - line.labelBox.a0));

/** The width of the red double rule's two lines and the space between them. */
export const RULE = { width: 1.6, apart: 4 } as const;

/**
 * Every stroke of a layout: the frame, the year ruler, the bands, the period lines with their
 * serifs, and the red double rule at 1844. The frame and the ruler close at the rule; nothing
 * is drawn past it.
 */
export const strokes = (placed: Layout, from = 0, to = 1, gather = 1): ReadonlyArray<Stroke> => {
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

  const knot = knotOf(placed);
  const terminal = placed.along(TERMINAL);
  for (const line of placed.lines) {
    for (const member of line.members) {
      const width = HAND_WIDTH[member.hand];
      const a1 = Math.max(member.s0 + width / 2, member.s1 - width / 2);
      const bends = gather > 0 && member.s1 >= terminal;
      const funnel = Math.min(a1 - member.s0, funnelOf(placed)) * Number(bends);
      const straight = a1 - funnel;
      const piece = pieceOf(HAND_STYLE[member.hand], bends);
      add({
        key: member.id,
        owner: member.id,
        a0: member.s0 + width / 2,
        c0: member.across,
        a1: straight,
        c1: member.across,
        width,
        style: piece,
        ink: member.hand,
      });
      const toward = member.across + (knot.c - member.across) * gather * Number(bends);
      for (let index = 0; index < BEND * Number(bends); index += 1) {
        const u0 = index / BEND;
        const u1 = (index + 1) / BEND;
        add({
          key: `${member.id}-bend-${String(index)}`,
          owner: member.id,
          a0: straight + funnel * u0,
          c0: member.across + (toward - member.across) * smoothstep(u0),
          a1: straight + funnel * u1,
          c1: member.across + (toward - member.across) * smoothstep(u1),
          width,
          style: piece,
          ink: member.hand,
        });
      }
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
        c0: toward - 3.5 * Number(!bends),
        a1: member.s1,
        c1: toward + 3.5 * Number(!bends),
        width: 1.2,
        style: STYLE.solid,
        ink: member.hand,
      });
    }
  }

  for (let index = 0; index < KNOT_SIDES * Number(gather > 0); index += 1) {
    const turn0 = (index / KNOT_SIDES) * Math.PI * 2;
    const turn1 = ((index + 1) / KNOT_SIDES) * Math.PI * 2;
    const r = 3 + 4 * gather;
    add({
      key: `knot-${String(index)}`,
      owner: 'rule',
      a0: Math.min(end - RULE.apart / 2 + Math.cos(turn0) * r, end),
      c0: knot.c + Math.sin(turn0) * r,
      a1: Math.min(end - RULE.apart / 2 + Math.cos(turn1) * r, end),
      c1: knot.c + Math.sin(turn1) * r,
      width: 1.4,
      style: STYLE.solid,
      ink: 'rule',
      alpha: gather,
    });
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
export const tickMarks = (placed: Layout, from = 0, to = 1): ReadonlyArray<Tick> => {
  const kept: Tick[] = [];
  for (const tick of ticks(placed.scale, placed.axisPx, 0, 1, 0)) {
    const at = placed.along(tick.t);
    const clear = Option.match(Option.fromUndefinedOr(kept.at(-1)), {
      onNone: () => true,
      onSome: (before) =>
        at - placed.along(before.t) >= Math.max(TICK_GAP, tickWidth(placed, before.label) + 10),
    });
    if (tick.t <= END && clear && at + tickWidth(placed, tick.label) <= placed.rule - 10)
      kept.push(tick);
  }
  const lo = placed.scale.t(from);
  const hi = placed.scale.t(to);
  return kept.filter((tick) => tick.t >= lo && tick.t <= hi);
};

const TICK_GAP = 52;

/** How long a year's name runs along the ruler. */
export const tickWidth = (placed: Layout, label: string): number =>
  3 + label.length * placed.font * 0.56;

/** How far a stroke's ink reaches past its end points: a round cap, or none for a hatched band's square end. */
export const capOf = (stroke: Stroke): number => {
  if (stroke.style === STYLE.hatched || stroke.style === STYLE.joined) return 0;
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
