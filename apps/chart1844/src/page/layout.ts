import { Option } from 'effect';

import type { ElementGroup } from '../schema.ts';
import type { Entry, Hand } from './records.ts';
import { scale, yearLabel, type Scale } from './time.ts';

/** The two views of the chart: the horizontal engraved scroll and the vertical plumb lines. */
export type View = 'scroll' | 'plumb';

/** A box along the axis (`a0`..`a1`) and across it (`c0`..`c1`), in content pixels. */
export interface Box {
  readonly a0: number;
  readonly a1: number;
  readonly c0: number;
  readonly c1: number;
}

/** One reckoning's line within its family's lane. */
export interface Member {
  readonly id: string;
  readonly hand: Hand;
  readonly s0: number;
  readonly s1: number;
  readonly across: number;
  readonly endYear: string;
  readonly mark: string;
  readonly chip: Box;
}

/** A family of reckonings of one prophecy (Miller's, Snow's, a later hand's) sharing a lane. */
export interface Line {
  readonly family: string;
  readonly label: string;
  readonly lane: number;
  readonly box: Box;
  readonly labelBox: Box;
  readonly members: ReadonlyArray<Member>;
}

/** A chart element drawn as a band along the axis. */
export interface Band {
  readonly id: string;
  readonly group: ElementGroup;
  readonly label: string;
  readonly hand: Hand;
  readonly box: Box;
  readonly labelBox: Box;
}

/** A row (or column) of bands of one group. */
export interface GroupRow {
  readonly group: ElementGroup;
  readonly c0: number;
  readonly c1: number;
}

/** The size of the stage and how far the axis is drawn out. */
export interface LayoutOptions {
  readonly view: View;
  readonly width: number;
  readonly height: number;
  readonly zoom?: number;
  /** How long the drawing shows along the axis, the stage less its bands; the funnel takes at most a third of it. */
  readonly room?: number;
  /** How closely the lines and bands are set across the axis, from 0 (the roomiest) to `DENSEST`. */
  readonly density?: number;
}

/** Where everything of one view sits, in content pixels along and across the axis. */
export interface Layout {
  readonly view: View;
  readonly width: number;
  readonly height: number;
  readonly scale: Scale;
  readonly start: number;
  readonly axisPx: number;
  readonly rule: number;
  readonly endZone: number;
  /** How far before the rule the reckonings to 1843 and 1844 bend toward their knot, in pixels on the screen. */
  readonly funnel: number;
  /** The farthest along a line's name or chip may reach: short of the bends, so no curve strikes it. */
  readonly labelLimit: number;
  readonly ruler: Box;
  readonly across: number;
  readonly density: number;
  readonly font: number;
  /** How tall a name's line stands across the axis. */
  readonly line: number;
  /** How tall a band's name stands across the axis: its band's breadth. */
  readonly bandLine: number;
  readonly lines: ReadonlyArray<Line>;
  readonly bands: ReadonlyArray<Band>;
  readonly rows: ReadonlyArray<GroupRow>;
  readonly along: (t: number) => number;
}

/** A box on the stage, as the overlap check reads it. */
export interface Rect {
  readonly owner: string;
  readonly kind: 'line' | 'label' | 'band';
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

const GROUPS: ReadonlyArray<ElementGroup> = [
  'empires',
  'beasts',
  'churches',
  'seals',
  'trumpets',
  'woes',
  'angels',
  'sanctuary',
  'periods',
  'other',
];

const HAND_ORDER: Record<Hand, number> = { miller: 0, snow: 1, later: 2 };

/** One of two measures: the first on a narrow or tight stage, else the second. */
const choose = <A>(on: boolean, yes: A, no: A): A => {
  if (on) return yes;
  return no;
};

/** The densest setting of the lines and bands across the axis. */
export const DENSEST = 3;

/**
 * The measures of a view at a width and a density: from 1 the bands of every group share rows,
 * from 2 the lanes and rows close up, at 3 a name's line is no taller than its letters.
 */
const measures = (options: LayoutOptions) => {
  const phone = options.width < 640;
  const tight = phone && options.view === 'plumb';
  const density = Math.min(DENSEST, Math.max(0, Math.round(options.density ?? 0)));
  const close = density >= 2;
  const flat = density >= 3;
  const least = phone && flat;
  const font = choose(phone, choose(least, 10, 11), 13);
  return {
    phone,
    tight,
    merged: tight || density >= 1,
    font,
    charW: font * 0.58,
    labelH: font + choose(tight || flat, 0, 3),
    lead: choose(least, 1, 3),
    sub: choose(least, 3, choose(tight || close, 4, choose(phone, 5, 6))),
    gap: choose(
      least || (tight && close),
      1,
      choose(tight, 2, choose(close, choose(phone, 2, 4), choose(phone, 3, 10))),
    ),
    chipGap: choose(phone, 8, 12),
    alongGap: choose(phone, 10, 16),
    band: choose(least || tight, 11, choose(flat, font + 3, choose(close || phone, 15, 22))),
    ruler: choose(options.view === 'scroll', choose(phone, 26, 32), choose(phone, 24, 52)),
    density,
  };
};

/** Greedy packing: each span goes in the first lane whose last span ends before it starts. */
const pack = <A extends { readonly a0: number; readonly a1: number }>(
  items: ReadonlyArray<A>,
  gap: number,
): ReadonlyArray<{ readonly item: A; readonly lane: number }> => {
  const ends: number[] = [];
  return items
    .toSorted((x, y) => x.a0 - y.a0)
    .map((item) => {
      const found = ends.findIndex((end) => end + gap <= item.a0);
      const lane = choose(found === -1, ends.length, found);
      ends[lane] = item.a1;
      return { item, lane };
    });
};

/**
 * A family's label and its members' chips set in rows no wider than `room`: the chips follow
 * the label, and one that would pass the room starts the next row.
 */
const flowChips = (labelLen: number, lens: ReadonlyArray<number>, gap: number, room: number) => {
  let x = labelLen;
  let row = 0;
  let width = labelLen;
  const chips = lens.map((len) => {
    if (x > 0 && x + gap + len > room) {
      row += 1;
      x = 0;
    }
    const at = x + Number(x > 0) * gap;
    x = at + len;
    width = Math.max(width, x);
    return { at, row, len };
  });
  return { chips, rows: row + 1, width };
};

/** A band's name on the axis: its title up to the colon. */
const bandLabel = (title: string): string => title.split(':')[0] ?? title;

/**
 * Where a band's name starts: inside the band when it fits, else before it, else after it,
 * never before creation's edge or past the rule.
 */
const bandLabelAt = (s0: number, s1: number, len: number, start: number, rule: number): number => {
  if (s1 - s0 >= len) return s0;
  if (s0 - len - 4 >= start) return s0 - len - 4;
  return Math.max(start, Math.min(s1 + 4, rule - len));
};

/**
 * Bands set in rows: each, in the order of its start, takes the first row where it and its name
 * fit, its name inside it, before it or after it, whichever lets it stand in the earliest row.
 */
const packBands = <A extends { readonly s0: number; readonly s1: number; readonly len: number }>(
  items: ReadonlyArray<A>,
  gap: number,
  start: number,
  rule: number,
): ReadonlyArray<{ readonly item: A; readonly lane: number; readonly l0: number }> => {
  const lanes: Array<Array<{ readonly a0: number; readonly a1: number }>> = [];
  const free = (lane: number, a0: number, a1: number) =>
    (lanes[lane] ?? []).every((held) => held.a1 + gap <= a0 || a1 + gap <= held.a0);
  return items
    .toSorted((x, y) => x.s0 - y.s0)
    .map((item) => {
      const preferred = bandLabelAt(item.s0, item.s1, item.len, start, rule);
      const candidates = [preferred, item.s0, item.s0 - item.len - 4, item.s1 + 4].filter(
        (l0) => l0 >= start && l0 + item.len <= rule,
      );
      const placed = choose(candidates.length > 0, candidates, [preferred]).map((l0) => {
        const a0 = Math.min(item.s0, l0);
        const a1 = Math.max(item.s1, l0 + item.len);
        let lane = 0;
        while (!free(lane, a0, a1)) lane += 1;
        return { l0, a0, a1, lane };
      });
      const best = placed.reduce((a, b) => choose(b.lane < a.lane, b, a));
      lanes[best.lane] = [...(lanes[best.lane] ?? []), { a0: best.a0, a1: best.a1 }];
      return { item, lane: best.lane, l0: best.l0 };
    });
};

/** The chart laid out for one view at one size: bands, then the period lines packed into lanes. */
export const layout = (entries: ReadonlyArray<Entry>, options: LayoutOptions): Layout => {
  const m = measures(options);
  const zoom = Math.max(0.2, options.zoom ?? 1);
  const axis = scale();
  const scroll = options.view === 'scroll';
  const start = choose(scroll && m.phone, 12, 28);
  const endZone = choose(
    scroll,
    Math.min(260, Math.max(100, options.width * 0.17)),
    Math.max(220, options.height * 0.5),
  );
  const axisPx =
    choose(scroll, options.width - start - endZone, Math.max(options.height * 3.4, 2600)) * zoom;
  const along = (t: number) => start + axis.u(t) * axisPx;
  const rule = along(Number.POSITIVE_INFINITY);
  const funnel = Math.max(
    48,
    Math.min(Math.min(axisPx, axisPx / zoom) * 0.1, (options.room ?? Number.POSITIVE_INFINITY) / 3),
  );
  const labelLimit = rule - funnel - m.alongGap;
  const ruler: Box = { a0: 0, a1: rule + endZone, c0: 0, c1: m.ruler };

  const spanned = entries.flatMap((entry) =>
    Option.match(entry.span, { onNone: () => [], onSome: (span) => [{ entry, span }] }),
  );

  let cursor = m.ruler + 4;
  const rows: GroupRow[] = [];
  const bands: Band[] = [];
  const sets = choose<ReadonlyArray<ReadonlyArray<ElementGroup>>>(
    m.merged,
    [GROUPS],
    GROUPS.map((group) => [group]),
  );
  for (const set of sets) {
    const group = set[0] ?? 'other';
    const inGroup = spanned
      .filter(({ entry }) => Option.exists(entry.group, (of) => set.includes(of)))
      .map(({ entry, span }) => {
        const s0 = Math.min(along(span.start), rule - 2);
        const s1 = Math.max(along(span.end), s0 + 2);
        const label = bandLabel(entry.title);
        const len = label.length * m.font * 0.6 + 8;
        return { entry, label, s0, s1, len };
      });
    if (inGroup.length === 0) continue;
    const packed = packBands(inGroup, m.alongGap, start, rule);
    const depth = Math.max(...packed.map(({ lane }) => lane)) + 1;
    for (const { item, lane, l0 } of packed) {
      const c0 = cursor + lane * m.band;
      bands.push({
        id: item.entry.id,
        group,
        label: item.label,
        hand: item.entry.hand,
        box: { a0: item.s0, a1: item.s1, c0, c1: c0 + m.band - 2 },
        labelBox: { a0: l0, a1: l0 + item.len, c0, c1: c0 + m.band - 2 },
      });
    }
    rows.push({ group, c0: cursor, c1: cursor + depth * m.band });
    cursor += depth * m.band;
  }
  if (rows.length > 0) cursor += m.gap * 1.5;

  const families = [
    ...new Set(
      spanned.filter(({ entry }) => entry.kind === 'period').map(({ entry }) => entry.family),
    ),
  ].map((family) => {
    const members = spanned
      .filter(({ entry }) => entry.kind === 'period' && entry.family === family)
      .toSorted((x, y) => HAND_ORDER[x.entry.hand] - HAND_ORDER[y.entry.hand]);
    const label = members[0]?.entry.familyLabel ?? family;
    const s0 = Math.min(...members.map(({ span }) => along(span.start)));
    const s1 = Math.max(...members.map(({ span }) => along(span.end)));
    const lens = members.map(({ entry }) => entry.mark.length * m.charW);
    const labelW = label.length * m.charW;
    const widest = Math.max(labelW, ...lens);
    const from = Math.max(start, Math.min(s0, labelLimit - widest));
    const flow = flowChips(labelW, lens, m.chipGap, Math.max(widest, labelLimit - from));
    const labelLen = flow.width;
    const l0 = Math.max(start, Math.min(s0, labelLimit - labelLen));
    return {
      family,
      label,
      members,
      s0,
      s1,
      l0,
      labelLen,
      flow,
      a0: Math.min(s0, l0),
      a1: Math.max(s1, l0 + labelLen),
    };
  });

  const packed = pack(families, Math.max(m.alongGap, m.font * 2 + 1));
  const laneCount = Math.max(0, ...packed.map(({ lane }) => lane + 1));
  const laneDepth = Array.from({ length: laneCount }, (_, lane) =>
    Math.max(
      ...packed
        .filter((p) => p.lane === lane)
        .map((p) => p.item.flow.rows * m.labelH + m.lead + p.item.members.length * m.sub),
    ),
  );
  const natural = laneDepth.reduce((sum, depth) => sum + depth + m.gap, cursor);
  const slack = choose(
    scroll || laneCount === 0,
    0,
    Math.max(0, options.width - 24 - natural) / Math.max(1, laneCount),
  );
  const laneGap = m.gap + Math.min(choose(m.phone, 10, 120), slack);
  const laneTop = [cursor];
  for (const depth of laneDepth) laneTop.push((laneTop.at(-1) ?? cursor) + depth + laneGap);

  const lines: Line[] = packed.map(({ item, lane }) => {
    const top = laneTop[lane] ?? cursor;
    const head = item.flow.rows * m.labelH;
    const members: Member[] = item.members.map(({ entry, span }, index) => {
      const placedChip = item.flow.chips[index] ?? { at: 0, row: 0, len: 0 };
      const c0 = top + placedChip.row * m.labelH;
      const chip: Box = {
        a0: item.l0 + placedChip.at,
        a1: item.l0 + placedChip.at + placedChip.len,
        c0,
        c1: c0 + m.labelH,
      };
      return {
        id: entry.id,
        hand: entry.hand,
        s0: along(span.start),
        s1: along(span.end),
        across: top + head + m.lead + index * m.sub + m.sub / 2,
        endYear: yearLabel(span.end),
        mark: entry.mark,
        chip,
      };
    });
    const depth = head + m.lead + item.members.length * m.sub;
    return {
      family: item.family,
      label: item.label,
      lane,
      box: { a0: item.s0, a1: item.s1, c0: top, c1: top + depth },
      labelBox: { a0: item.l0, a1: item.l0 + item.labelLen, c0: top, c1: top + head },
      members,
    };
  });

  return {
    view: options.view,
    width: options.width,
    height: options.height,
    scale: axis,
    start,
    axisPx,
    rule,
    endZone,
    funnel,
    labelLimit,
    ruler,
    across: laneTop[laneCount] ?? cursor,
    density: m.density,
    font: m.font,
    line: m.labelH,
    bandLine: m.band - 2,
    lines,
    bands,
    rows,
    along,
  };
};

/** A box as a rect on the stage: along is x in the scroll, y in the plumb lines. */
export const onStage = (view: View, box: Box, owner: string, kind: Rect['kind']): Rect => {
  if (view === 'scroll')
    return { owner, kind, x: box.a0, y: box.c0, w: box.a1 - box.a0, h: box.c1 - box.c0 };
  return { owner, kind, x: box.c0, y: box.a0, w: box.c1 - box.c0, h: box.a1 - box.a0 };
};

/** Every line, label and band of a layout as a rect on the stage. */
export const rectsOf = (placed: Layout): ReadonlyArray<Rect> => [
  ...placed.bands.flatMap((band) => [
    onStage(placed.view, band.box, band.id, 'band'),
    onStage(placed.view, band.labelBox, band.id, 'label'),
  ]),
  ...placed.lines.flatMap((line) => [
    onStage(placed.view, line.labelBox, line.family, 'label'),
    ...line.members.map((member) =>
      onStage(
        placed.view,
        { a0: member.s0, a1: member.s1, c0: member.across - 1.5, c1: member.across + 1.5 },
        line.family,
        'line',
      ),
    ),
  ]),
];

/** How much room across the opening leaves the drawing: the stage's height under the opening's card in the scroll, its width in the plumb lines. */
export const openingRoom = (view: View, width: number, height: number): number =>
  choose(view === 'scroll', height - OPENING_CARD, width - 8);

/** How tall the opening's card stands over the scroll, with its margin. */
export const OPENING_CARD = 92;

/** The roomiest density at which the whole layout fits `room` across the axis, else the densest. */
export const densityFor = (
  entries: ReadonlyArray<Entry>,
  options: LayoutOptions,
  room: number,
): number => {
  for (let density = 0; density < DENSEST; density += 1)
    if (layout(entries, { ...options, density }).across <= room) return density;
  return DENSEST;
};
