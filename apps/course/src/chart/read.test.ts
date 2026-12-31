import { describe, expect, test } from 'bun:test';
import { Array as Arr, Option } from 'effect';

import { openingOf } from './camera.ts';
import { layout, rectsOf, type Layout, type Rect } from './layout.ts';
import { entries, twinOf } from './records.ts';
import { labelsOf, tickMarks, transformOf } from './scene.ts';
import { instant, yearLabel } from '@manna/reckonings/time';

const SIZES = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
] as const;

const periods = entries.filter((entry) => entry.kind === 'period');
const families = [...new Set(periods.map((entry) => entry.family))];

/**
 * The span a row item stands for: a band's element's, or for a period the reckoning the page
 * stands on: Snow's seventh-month count where there is one, else the first.
 */
const spanOf = (id: string) => {
  const reckonings = periods.filter((entry) => entry.family === id);
  const standing = [
    ...reckonings.filter((entry) => entry.hand === 'snow'),
    ...reckonings.filter((entry) => entry.hand === 'miller'),
    ...reckonings,
  ];
  const own = entries.filter((entry) => entry.id === id);
  return Option.getOrThrow(
    Arr.head([...standing, ...own].flatMap((entry) => Option.toArray(entry.span))),
  );
};

const startOf = (id: string) => spanOf(id).start;
const endOf = (id: string) => spanOf(id).end;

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

  test('draws no chart element twice: none that the data ties to a period line, and not the chart itself', () => {
    const ids = placed.bands.map((band) => band.id);
    for (const twice of [
      'seven-times',
      'twenty-three-hundred',
      'seventy-weeks',
      'daniel-twelve',
      'league-158',
      'chart-1843-title',
    ])
      expect(ids).not.toContain(twice);
    const twins = entries
      .filter((entry) => ids.includes(entry.id))
      .filter(
        (entry) =>
          Option.isSome(twinOf(entry)) || Option.exists(entry.group, (group) => group === 'other'),
      )
      .map((entry) => entry.id);
    expect(twins).toEqual([]);
  });

  test('every name stands at its own start: from it, or ending at it when nothing fits after', () => {
    const words = labelsOf(placed, 0, 1);
    const astray = [
      ...placed.lines.flatMap((line) => {
        const found = Arr.findFirst(words, (each) => each.key === `line-${line.family}`);
        if (Option.isNone(found)) return [line.family];
        const word = found.value;
        if (placed.view === 'plumb')
          return [line.family].filter(
            () => Math.abs(line.labelBox.c0 - line.box.c0) > 0.5 || line.labelBox.a1 > line.s0,
          );
        const from = !word.end && word.a >= line.s0 - 1 && word.a <= line.s0 + 8;
        const ending = word.end && word.a <= line.s0 + 1e-6 && word.a >= line.s0 - 8;
        return [line.family].filter(() => !from && !ending);
      }),
      ...placed.bands.flatMap((band) => {
        if (placed.view === 'plumb')
          return [band.id].filter(
            () => Math.abs(band.labelBox.c0 - band.box.c0) > 0.5 || band.labelBox.a1 > band.box.a0,
          );
        const from = band.labelBox.a0 >= band.box.a0 - 1;
        const before =
          band.labelBox.a1 <= band.box.a0 + 1e-6 && band.labelBox.a1 >= band.box.a0 - 8;
        return [band.id].filter(() => !from && !before);
      }),
    ];
    expect(astray).toEqual([]);
  });

  test('a name set before its start is drawn from its end, so letters narrower than its room still end at the start', () => {
    const words = labelsOf(placed, 0, 1);
    const wrong = placed.lines
      .filter((line) => line.labelBox.a1 <= line.s0 + 1e-6 && line.labelBox.a0 < line.s0 - 1)
      .filter((line) => {
        const word = words.find((each) => each.key === `line-${line.family}`);
        return placed.view === 'scroll' && (word?.end !== true || word.a !== line.labelBox.a1);
      })
      .map((line) => line.family);
    expect(wrong).toEqual([]);
  });

  test('in the plumb lines nothing stands between a name and its start, and a later start never has its name over an earlier one', () => {
    if (placed.view !== 'plumb') return;
    const names = [
      ...placed.lines.map((line) => ({ id: line.family, s0: line.s0, box: line.labelBox })),
      ...placed.bands.map((band) => ({ id: band.id, s0: band.box.a0, box: band.labelBox })),
    ];
    const between = names.flatMap((name) =>
      names
        .filter((other) => other.id !== name.id)
        .filter(
          (other) =>
            other.box.c0 < name.box.c0 + 4 &&
            other.box.c1 > name.box.c0 &&
            other.box.a1 > name.box.a1 + 1e-6 &&
            other.box.a0 < name.s0 - 1e-6,
        )
        .map((other) => `${other.id} between ${name.id} and its start`),
    );
    const over = names.flatMap((name) =>
      names
        .filter((other) => other.s0 > name.s0 + 1)
        .filter((other) => other.box.c0 < name.box.c1 && other.box.c1 > name.box.c0)
        .filter((other) => other.box.a0 < name.box.a0 - 1e-6)
        .map((other) => `${other.id} over ${name.id}`),
    );
    expect([...between, ...over]).toEqual([]);
  });

  test('no word is turned on its side', () => {
    const turned = labelsOf(placed, 0, 1)
      .filter((label) => transformOf(placed.view, label.a, label.c).includes('rotate'))
      .map((label) => label.key);
    expect(turned).toEqual([]);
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
