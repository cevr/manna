import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { openingOf } from './camera.ts';
import { layout, rectsOf, type Layout, type Rect } from './layout.ts';
import { entries } from './records.ts';
import { labelsOf, tickMarks } from './scene.ts';
import { instant, yearLabel } from './time.ts';

const SIZES = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
] as const;

const periods = entries.filter((entry) => entry.kind === 'period');
const families = [...new Set(periods.map((entry) => entry.family))];

/** The spans of the records a row item stands for: a period family's reckonings, or a band's element. */
const spansOf = (id: string) =>
  entries
    .filter((entry) => entry.id === id || (entry.kind === 'period' && entry.family === id))
    .flatMap((entry) => Option.toArray(entry.span));

const startOf = (id: string) => Math.min(...spansOf(id).map((span) => span.start));
const endOf = (id: string) => Math.max(...spansOf(id).map((span) => span.end));

/** The layouts a reader meets in each view at each width: the roomy one and the opening's. */
const layouts = (['scroll', 'plumb'] as const).flatMap((view) =>
  SIZES.flatMap((size) => [
    { name: `${view} at ${String(size.width)}`, placed: layout(entries, { view, ...size }) },
    {
      name: `${view} at ${String(size.width)}, opening`,
      placed: openingOf(entries, view, size.width, size.height - 52),
    },
  ]),
);

/** Every row of a layout, top to bottom: the lines and bands that share a row's top, with their across reach. */
const rowsOf = (placed: Layout) => {
  const items = [
    ...placed.lines.map((line) => ({ id: line.family, c0: line.box.c0, c1: line.box.c1 })),
    ...placed.bands.map((band) => ({ id: band.id, c0: band.box.c0, c1: band.box.c1 })),
  ];
  const tops = [...new Set(items.map((item) => Math.round(item.c0 * 1000) / 1000))].toSorted(
    (a, b) => a - b,
  );
  return tops.map((top) => {
    const members = items.filter((item) => Math.round(item.c0 * 1000) / 1000 === top);
    return {
      ids: members.map((item) => item.id),
      c0: top,
      c1: Math.max(...members.map((item) => item.c1)),
      start: Math.min(...members.map((item) => startOf(item.id))),
    };
  });
};

const overlaps = (a: Rect, b: Rect) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

describe.each(layouts)('the chart, $name', ({ placed }) => {
  test('reads oldest first: each row starts no earlier than the row above it, the 6000 years first', () => {
    const rows = rowsOf(placed);
    expect(rows[0]?.ids).toEqual(['6000']);
    const backwards = rows.slice(1).flatMap((row, index) =>
      rows.slice(index, index + 1).flatMap((before) => {
        const late = row.start < before.start - 1e-9;
        const crossing = row.c0 < before.c1 - 1e-6;
        return [`${before.ids.join('+')} | ${row.ids.join('+')}`].filter(() => late || crossing);
      }),
    );
    expect(backwards).toEqual([]);
  });

  test('draws one line for each period, its reckoners compared in its box, not on the chart', () => {
    expect(placed.lines.map((line) => line.family).toSorted()).toEqual(families.toSorted());
    expect(placed.lines.filter((line) => 'members' in line).map((line) => line.family)).toEqual([]);
    const drawn = rectsOf(placed)
      .filter((rect) => rect.kind === 'line')
      .map((rect) => rect.owner);
    expect(drawn.toSorted()).toEqual(families.toSorted());
    const clickable = labelsOf(placed, 0, 1).filter((label) => label.id !== '');
    const opened = clickable.flatMap((label) =>
      periods.filter((entry) => entry.id === label.id).map((entry) => entry.family),
    );
    expect(opened.toSorted()).toEqual(families.toSorted());
  });

  test('no label stands on another label, a foreign line or a band', () => {
    const rects = rectsOf(placed);
    const clashes = rects.flatMap((a, index) =>
      rects
        .slice(index + 1)
        .filter((b) => (a.kind === 'label' || b.kind === 'label') && a.owner !== b.owner)
        .filter((b) => overlaps(a, b))
        .map((b) => `${a.owner} ${a.kind} x ${b.owner} ${b.kind}`),
    );
    expect(clashes).toEqual([]);
  });

  test('each line names its own start and end years', () => {
    const names = (label: string, t: number) => {
      const year = yearLabel(t);
      const era = ['', 'B.C.'][Number(year.endsWith('B.C.'))] ?? '';
      const at = label.search(new RegExp(`\\b${year.replace(/\D/g, '')}\\b`));
      return at >= 0 && label.slice(at).includes(era);
    };
    const unnamed = placed.lines
      .filter(
        (line) =>
          !names(line.label, startOf(line.family)) || !names(line.label, endOf(line.family)),
      )
      .map((line) => `${line.family}: ${line.label}`);
    expect(unnamed).toEqual([]);
  });

  test('the year axis marks the turn from B.C. to A.D. and 1844, and no stretch of it goes unlabelled', () => {
    const marks = tickMarks(placed);
    const turn = instant({ year: 1, era: 'AD', date: '01-01' });
    expect(marks.some((tick) => Math.abs(tick.t - turn) < 1e-9)).toBe(true);
    expect(labelsOf(placed, 0, 1).some((label) => label.text === '1844')).toBe(true);
    const at = [placed.start, ...marks.map((tick) => placed.along(tick.t)), placed.rule];
    const widest = Math.max(...at.slice(1).map((a, index) => a - (at[index] ?? a)));
    expect(widest).toBeLessThanOrEqual(Math.max((placed.rule - placed.start) * 0.3, 120));
  });
});
