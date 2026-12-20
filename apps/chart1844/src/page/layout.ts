import { Array as Arr, Option } from 'effect';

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

/** A period drawn as one line: its reckoners are compared in its box, and where their years differ the line carries a tick. */
export interface Line {
  /** The record the line opens: the first reckoning of its period. */
  readonly id: string;
  readonly family: string;
  /** Its name and its years, as one phrase. */
  readonly label: string;
  /** The same phrase broken into the rows its name stands in. */
  readonly labelRows: ReadonlyArray<string>;
  readonly hand: Hand;
  readonly row: number;
  readonly s0: number;
  readonly s1: number;
  readonly across: number;
  /** Where along the line another reckoning of it starts or ends, besides the line's own two ends. */
  readonly ticks: ReadonlyArray<number>;
  readonly box: Box;
  readonly labelBox: Box;
}

/** A chart element drawn as a band along the axis. */
export interface Band {
  readonly id: string;
  readonly group: ElementGroup;
  readonly label: string;
  readonly hand: Hand;
  readonly row: number;
  readonly box: Box;
  readonly labelBox: Box;
}

/** A row (or column) of the chart, across the axis: its lines and bands start no earlier than the row before it begins. */
export interface Row {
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
  /** How closely the rows are set across the axis, from 0 (the roomiest) to `DENSEST`. */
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
  /** The farthest along a line's name may reach: short of the bends, so no curve strikes it. */
  readonly labelLimit: number;
  readonly ruler: Box;
  readonly across: number;
  readonly density: number;
  readonly font: number;
  /** How tall one row of a name stands across the axis. */
  readonly line: number;
  /** How tall a band's name stands across the axis: its band's breadth. */
  readonly bandLine: number;
  readonly lines: ReadonlyArray<Line>;
  readonly bands: ReadonlyArray<Band>;
  readonly rows: ReadonlyArray<Row>;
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

const HAND_ORDER: Record<Hand, number> = { miller: 0, snow: 1, later: 2 };

/** One of two measures: the first on a narrow or tight stage, else the second. */
const choose = <A>(on: boolean, yes: A, no: A): A => {
  if (on) return yes;
  return no;
};

/** The densest setting of the rows across the axis. */
export const DENSEST = 3;

/**
 * The measures of a view at a width and a density: from 1 the rows close up, from 2 a later
 * line or band may stand in an earlier row with room for it, at 3 a name's row is no taller than
 * its letters; the plumb lines on a phone are always the densest. The letters never shrink: 13 px
 * on a desk, 12 px on a phone.
 */
const measures = (options: LayoutOptions) => {
  const phone = options.width < 640;
  const density = choose(
    phone && options.view === 'plumb',
    DENSEST,
    Math.min(DENSEST, Math.max(0, Math.round(options.density ?? 0))),
  );
  const close = density >= 1;
  const flat = density >= 3;
  const font = choose(phone, 12, 13);
  return {
    phone,
    font,
    charW: font * 0.56,
    labelH: font + choose(flat, 0, 3),
    lead: choose(close, 1, 2),
    sub: choose(close, 6, 8),
    gap: choose(close, choose(flat, choose(phone, 1, 2), 3), choose(phone, 6, 10)),
    alongGap: choose(phone, 10, 16),
    band: font + choose(flat, choose(phone, 2, 3), 6),
    ruler: choose(options.view === 'scroll', choose(phone, 26, 32), choose(phone, 24, 52)),
    fill: density >= 2,
    /** At the densest a period's name is set on its own line, as the 1843 chart prints its sums, rather than over it. */
    onLine: flat,
    density,
  };
};

/**
 * Where a band's name starts: inside the band when it fits, else before it, else after it, and
 * always short of the bends before the rule, so no curve strikes it.
 */
const bandLabelAt = (s0: number, s1: number, len: number, start: number, limit: number) => {
  if (s0 + len <= Math.min(s1, limit)) return s0;
  const before = Math.min(s0 - len - 4, limit - len);
  if (before >= start) return before;
  if (s1 + 4 + len <= limit) return s1 + 4;
  return Math.max(start, limit - len);
};

/** A band's name on the axis: its title up to the colon. */
const bandLabel = (title: string): string => title.split(':')[0] ?? title;

/** Years named once each, in order, the era said once when they share it: "723 / 677 B.C.", "A.D. 33 / 34". */
const yearsOf = (ts: ReadonlyArray<number>): string => {
  const named = [...new Set(ts.toSorted((a, b) => a - b).map(yearLabel))];
  if (named.length > 1 && named.every((year) => year.endsWith(' B.C.')))
    return `${named.map((year) => year.replace(' B.C.', '')).join(' / ')} B.C.`;
  if (named.length > 1 && named.every((year) => year.startsWith('A.D. ')))
    return `A.D. ${named.map((year) => year.replace('A.D. ', '')).join(' / ')}`;
  return named.join(' / ');
};

/** A piece of a phrase and the words that join it to the piece before. */
interface Part {
  readonly join: string;
  readonly text: string;
}

/** A phrase's parts set in rows no longer than `room`: each part joins the row before it while it fits. */
const flowParts = (parts: ReadonlyArray<Part>, room: number, charW: number) => {
  const rows: string[] = [];
  for (const part of parts) {
    const joined = Option.filter(
      Option.map(Arr.last(rows), (last) => `${last}${part.join}${part.text}`),
      (phrase) => phrase.length * charW <= room,
    );
    if (Option.isSome(joined)) rows[rows.length - 1] = joined.value;
    else rows.push(part.text);
  }
  return rows;
};

/** One thing to set in a row: a period's line or a chart element's band, with its name's place along the axis. */
interface Item {
  readonly key: string;
  readonly t0: number;
  readonly t1: number;
  readonly a0: number;
  readonly a1: number;
  readonly depth: number;
  readonly place: (top: number, row: number) => void;
}

/**
 * Items set in rows in the order of their start: each opens a new row, or, when `fill` is on,
 * takes the first row with room for it, so a row never begins before the one above it.
 */
const setInRows = (items: ReadonlyArray<Item>, gap: number, fill: boolean) => {
  const rows: Array<{ readonly spans: Array<readonly [number, number]>; depth: number }> = [];
  const free = (row: (typeof rows)[number], a0: number, a1: number) =>
    row.spans.every(([b0, b1]) => b1 + gap <= a0 || a1 + gap <= b0);
  const placed = items
    .toSorted((x, y) => x.t0 - y.t0 || y.t1 - x.t1)
    .map((item) => {
      const last = rows.length - 1;
      const found = choose(
        fill,
        rows.findIndex((row) => free(row, item.a0, item.a1)),
        choose(
          last >= 0 && free(rows[last] ?? { spans: [], depth: 0 }, item.a0, item.a1),
          last,
          -1,
        ),
      );
      const index = choose(found === -1, rows.length, found);
      const row = rows[index] ?? { spans: [], depth: 0 };
      rows[index] = row;
      row.spans.push([item.a0, item.a1]);
      row.depth = Math.max(row.depth, item.depth);
      return { item, index };
    });
  return { rows, placed };
};

/** The chart laid out for one view at one size: every line and band in rows, oldest first. */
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

  const bands: Band[] = [];
  const lines: Line[] = [];

  const bandItems = spanned.flatMap(({ entry, span }) =>
    Option.match(entry.group, {
      onNone: () => [],
      onSome: (group): ReadonlyArray<Item> => {
        const s0 = Math.min(along(span.start), rule - 2);
        const s1 = Math.max(along(span.end), s0 + 2);
        const label = bandLabel(entry.title);
        const len = label.length * m.font * 0.6 + 8;
        const l0 = bandLabelAt(s0, s1, len, start, labelLimit);
        return [
          {
            key: entry.id,
            t0: span.start,
            t1: span.end,
            a0: Math.min(s0, l0),
            a1: Math.max(s1, l0 + len),
            depth: m.band,
            place: (top, row) => {
              const c1 = top + m.band - 2;
              bands.push({
                id: entry.id,
                group,
                label,
                hand: entry.hand,
                row,
                box: { a0: s0, a1: s1, c0: top, c1 },
                labelBox: { a0: l0, a1: l0 + len, c0: top, c1 },
              });
            },
          },
        ];
      },
    }),
  );

  const families = [
    ...new Set(
      spanned.filter(({ entry }) => entry.kind === 'period').map(({ entry }) => entry.family),
    ),
  ];
  const lineItems = families.map((family): Item => {
    const members = spanned
      .filter(({ entry }) => entry.kind === 'period' && entry.family === family)
      .toSorted((x, y) => HAND_ORDER[x.entry.hand] - HAND_ORDER[y.entry.hand]);
    const first = members[0];
    const t0 = Math.min(...members.map(({ span }) => span.start));
    const t1 = Math.max(...members.map(({ span }) => span.end));
    const s0 = along(t0);
    const s1 = along(t1);
    const parts: ReadonlyArray<Part> = [
      ...(first?.entry.familyLabel ?? family)
        .split(' · ')
        .map((text, index) => ({ join: choose(index === 0, '', ' · '), text })),
      { join: ' · ', text: yearsOf(members.map(({ span }) => span.start)) },
      { join: ' ', text: `to ${yearsOf(members.map(({ span }) => span.end))}` },
    ];
    const label = parts.map((part) => part.join + part.text).join('');
    const room = Math.max(labelLimit - start, m.charW * 8);
    const labelRows = flowParts(parts, room, m.charW);
    const len = Math.max(...labelRows.map((row) => row.length * m.charW));
    const l0 = Math.max(start, Math.min(s0, labelLimit - len));
    const head = labelRows.length * m.labelH;
    const ticks = [
      ...new Set(members.flatMap(({ span }) => [along(span.start), along(span.end)])),
    ].filter((a) => a > s0 + 2 && a < s1 - 2);
    return {
      key: family,
      t0,
      t1,
      a0: Math.min(s0, l0),
      a1: Math.max(s1, l0 + len),
      depth: choose(m.onLine, head, head + m.lead + m.sub),
      place: (top, row) => {
        const across = choose(m.onLine, top + head / 2, top + head + m.lead + m.sub / 2);
        lines.push({
          id: first?.entry.id ?? family,
          family,
          label,
          labelRows,
          hand: first?.entry.hand ?? 'miller',
          row,
          s0,
          s1,
          across,
          ticks,
          box: { a0: s0, a1: s1, c0: top, c1: top + choose(m.onLine, head, head + m.lead + m.sub) },
          labelBox: { a0: l0, a1: l0 + len, c0: top, c1: top + head },
        });
      },
    };
  });

  const set = setInRows([...lineItems, ...bandItems], Math.max(m.alongGap, m.font * 2 + 1), m.fill);
  const tops: number[] = [];
  let cursor = m.ruler + 4;
  const slack = choose(
    scroll || set.rows.length === 0,
    0,
    Math.max(
      0,
      options.width - 24 - set.rows.reduce((sum, row) => sum + row.depth + m.gap, cursor),
    ) / Math.max(1, set.rows.length),
  );
  const gap = m.gap + Math.min(choose(m.phone, 10, 60), slack);
  for (const row of set.rows) {
    tops.push(cursor);
    cursor += row.depth + gap;
  }
  for (const { item, index } of set.placed) item.place(tops[index] ?? cursor, index);
  const rows: Row[] = set.rows.map((row, index) => {
    const c0 = tops[index] ?? cursor;
    return { c0, c1: c0 + row.depth };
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
    across: cursor,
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
    onStage(
      placed.view,
      { a0: line.s0, a1: line.s1, c0: line.across - 1.5, c1: line.across + 1.5 },
      line.family,
      'line',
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
