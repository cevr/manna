import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, Equivalence, Exit, Option, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { bases } from './basis.ts';
import { loadCharts, loadSources, type ChartSource, type Sources } from './corpus.ts';
import { EDSON } from './data/cite.ts';
import { chartElements, periods, questions, toCome, witnesses, works } from './data/index.ts';
import { astronomical, endOf, lengthIn } from './reckon.ts';
import {
  ChartElement,
  Period,
  Question,
  ToComeEvent,
  Witness,
  Work,
  type Box,
  type ChartImage,
  type ChartSum,
  type Quote,
  type Scripture,
} from './schema.ts';
import { paragraphNamed, quotedIn, wordCount } from './sources.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const sources = await Effect.runPromise(loadSources.pipe(Effect.provide(BunServices.layer)));
// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const charts = await Effect.runPromise(loadCharts.pipe(Effect.provide(BunServices.layer)));

const workById = new Map(works.map((work) => [work.id, work]));

/** The checks of the law, over the committed sources. */
const lawOver = (read: Sources) => {
  const verses = new Map(read.verses.map((verse) => [verse.ref, verse.text]));

  /** The one paragraph of a work's committed file a refcode names. */
  const paragraph = (work: string, ref: string) => paragraphNamed(read.byWork.get(work) ?? [], ref);

  /** What is wrong with a quotation, or nothing. */
  const quoteProblems = (quote: Quote): ReadonlyArray<string> => {
    if (!workById.has(quote.work)) return [`no work ${quote.work}`];
    const found = Option.match(paragraph(quote.work, quote.ref), {
      onNone: () => [`${quote.ref}: no one paragraph of ${quote.work} has this refcode`],
      onSome: (each) => {
        if (quotedIn(each.text, quote.text)) return [];
        return [`${quote.ref}: not word for word: ${quote.text}`];
      },
    });
    const problems = [...found];
    if (wordCount(quote.text) > 30) problems.push(`${quote.ref}: over 30 words: ${quote.text}`);
    if (/\.\.\.|…/.test(quote.text)) problems.push(`${quote.ref}: spliced: ${quote.text}`);
    return problems;
  };

  /** What is wrong with a Scripture: a verse not in hand, or words not in it. */
  const scriptureProblems = (scripture: Scripture): ReadonlyArray<string> =>
    Option.match(Option.fromUndefinedOr(verses.get(scripture.ref)), {
      onNone: () => [`no verse ${scripture.ref}`],
      onSome: (text) => {
        if (quotedIn(text, scripture.text)) return [];
        return [`${scripture.ref}: ${scripture.text}`];
      },
    });

  return { paragraph, quoteProblems, scriptureProblems };
};

const over = lawOver(sources);

/** A case of the law, with its checks over the committed sources in hand. */
const law = (name: string, check: (checks: typeof over, read: Sources) => void) =>
  test(name, () => {
    check(over, sources);
  });

const sameText = Option.makeEquivalence(Equivalence.strictEqual<string>());

/** What differs between where a period ends and where its own reckoning puts the end. */
const endProblems = (period: Period): ReadonlyArray<string> => {
  const reckoned = endOf(period);
  if ('invalid' in reckoned) return [reckoned.invalid];
  const { end } = period;
  const recorded = {
    season: Option.fromUndefinedOr(end.season),
    date: Option.fromUndefinedOr(end.date),
  };
  const problems: string[] = [];
  if (reckoned.year !== end.year || reckoned.era !== end.era) {
    problems.push(`reckoned ${reckoned.year} ${reckoned.era}, recorded ${end.year} ${end.era}`);
  }
  if (!sameText(reckoned.season, recorded.season)) {
    problems.push(`reckoned season ${Option.getOrElse(reckoned.season, () => 'none')}`);
  }
  if (period.reckoning === 'calendar' && !sameText(reckoned.date, recorded.date)) {
    problems.push(`reckoned date ${Option.getOrElse(reckoned.date, () => 'none')}`);
  }
  return problems;
};

const periodQuotes = (period: Period) => [
  period.arithmetic.quote,
  ...period.quotes,
  ...period.standing.quotes,
];

describe('the data', () => {
  test('every period, witness and work is what its schema says', () => {
    for (const period of periods) expect(Schema.is(Period)(period)).toBe(true);
    for (const witness of witnesses) expect(Schema.is(Witness)(witness)).toBe(true);
    for (const work of works) expect(Schema.is(Work)(work)).toBe(true);
  });

  test('ids are unique and every record leans only on records that exist', () => {
    const ids = [...periods, ...witnesses].map((record) => record.id);
    expect(new Set(ids).size).toBe(ids.length);
    const missing = [...periods, ...witnesses].flatMap((record) =>
      record.leansOn.filter((id) => !ids.includes(id)).map((id) => `${record.id} -> ${id}`),
    );
    expect(missing).toEqual([]);
  });

  law('every work and the KJV are committed with a URL and a retrieval date', (_, read) => {
    expect(read.manifest.map((entry) => entry.file).toSorted()).toEqual(
      [...works.map((work) => `corpus/${work.id}.txt`), 'kjv.txt'].toSorted(),
    );
  });
});

const periodById = new Map(periods.map((period) => [period.id, period]));
const basisById = new Map(bases.map((basis) => [basis.id, basis]));

describe('who wrote it and when, by the paragraph that shows it', () => {
  law('every basis is a paragraph in hand that carries its words', ({ paragraph }) => {
    const problems = bases.flatMap((basis) =>
      Option.match(paragraph(basis.work, basis.ref), {
        onNone: () => [`${basis.id}: no one paragraph ${basis.ref} of ${basis.work}`],
        onSome: (found) =>
          [`${basis.id}: ${basis.words}`].filter(() => !quotedIn(found.text, basis.words)),
      }),
    );
    expect(problems).toEqual([]);
  });

  test('the round of jubilees to 1844 is signed C. S., in the article its basis closes', () => {
    const period = periodById.get('jubilee-1844');
    const basis = basisById.get('signed-c-s');
    expect(period?.firstPrinted.by).toBe('C. S.');
    expect(period?.firstPrinted.work).toBe(basis?.work);
    expect(period?.firstPrinted.ref.replace(/\.\d+$/, '')).toBe(basis?.ref.replace(/\.\d+$/, ''));
  });

  test("the 2520 years from 723 B.C. to 1798 are Hiram Edson's, of January 10, 1856", () => {
    const period = periodById.get('2520-edson');
    expect(period?.firstPrinted).toMatchObject({
      by: EDSON,
      work: basisById.get('by-h-edson')?.work,
      year: 1856,
    });
    expect(period?.firstPrinted.ref.startsWith('ARSH January 10,  1856, page 11')).toBe(true);
    expect(period?.start).toMatchObject({ year: 723, era: 'BC' });
    expect(period?.end).toMatchObject({ year: 1798, era: 'AD' });
  });

  law(
    "Miller's Evidences from Scripture and History is of 1833, by its title page",
    ({ paragraph }) => {
      expect(workById.get('esh')).toMatchObject({ author: 'William Miller', year: 1833 });
      const page = Option.flatMap(Option.fromUndefinedOr(basisById.get('esh-1833')), (basis) =>
        paragraph(basis.work, basis.ref),
      );
      expect(
        Option.map(page, (found) =>
          found.text.endsWith('Brandon, Vermont, Telegraph Office, 1833.\u201D'),
        ),
      ).toEqual(Option.some(true));
      const fromEsh = periods.filter((each) => each.firstPrinted.work === 'esh');
      expect(fromEsh.length).toBeGreaterThan(0);
      expect(
        fromEsh.filter((each) => each.firstPrinted.year !== 1833).map((each) => each.id),
      ).toEqual([]);
    },
  );
});

describe.each(periods.map((period) => [period.id, period] as const))('%s', (_, period) => {
  test('its length is what its stated unit comes to', () => {
    expect(lengthIn(period.length)).toEqual({
      years: period.length.years,
      days: period.length.days,
    });
  });

  test('start + length = end, by the reckoning its author used', () => {
    expect(endProblems(period)).toEqual([]);
  });

  law('every quotation is word for word in its committed source', ({ quoteProblems }) => {
    expect(periodQuotes(period).flatMap(quoteProblems)).toEqual([]);
  });

  law(
    'where it was first printed is a paragraph in hand, in a work of that year',
    ({ paragraph }) => {
      const { work, ref, year } = period.firstPrinted;
      expect(Option.isSome(paragraph(work, ref))).toBe(true);
      expect(workById.get(work)?.year).toBe(year);
    },
  );

  law(
    'every Scripture it rests on is quoted word for word from the KJV',
    ({ scriptureProblems }) => {
      expect(period.scriptures.flatMap(scriptureProblems)).toEqual([]);
    },
  );
});

describe.each(witnesses.map((witness) => [witness.id, witness] as const))('%s', (_, witness) => {
  law(
    'every quotation and Scripture is word for word in its source',
    ({ quoteProblems, scriptureProblems }) => {
      expect([
        ...witness.quotes.flatMap(quoteProblems),
        ...witness.scriptures.flatMap(scriptureProblems),
      ]).toEqual([]);
    },
  );
});

describe('the law itself', () => {
  const snow = periods.filter((period) => period.id === '2300-snow');

  test.each(snow.map((period) => [period]))('a wrong year is caught', (period) => {
    expect(endProblems({ ...period, end: { ...period.end, year: 1843 } })).toEqual([
      'reckoned 1844 AD, recorded 1843 AD',
    ]);
  });

  test.each(snow.map((period) => [period]))(
    "no year zero: autumn 457 B.C. + 2300 whole years is autumn 1844; Miller's subtraction gives 1843",
    (period) => {
      expect(endOf(period)).toMatchObject({ year: 1844, era: 'AD' });
      expect(endOf({ ...period, reckoning: 'subtract' })).toMatchObject({ year: 1843, era: 'AD' });
    },
  );

  law('an altered quotation is caught', ({ quoteProblems }) => {
    for (const period of snow) {
      const quote = period.arithmetic.quote;
      const altered = quote.text.replace('1844', '1843');
      expect(quoteProblems({ ...quote, text: altered })).toEqual([
        `${quote.ref}: not word for word: ${altered}`,
      ]);
    }
  });

  test('the law runs on the period it alters', () => {
    expect(snow.length).toBe(1);
  });
});

/** What is wrong with a box: any part of it outside its chart image, in pixels of the size the manifest records. */
const boxProblems = (box: Box, image: ChartImage): ReadonlyArray<string> => {
  const left = Math.round(box.x * image.width);
  const top = Math.round(box.y * image.height);
  const right = Math.round((box.x + box.w) * image.width);
  const bottom = Math.round((box.y + box.h) * image.height);
  const inside = left >= 0 && top >= 0 && right <= image.width && bottom <= image.height;
  if (inside) return [];
  return [`box ${left},${top} to ${right},${bottom} is outside ${image.width}x${image.height}`];
};

const imageOf = new Map(charts.map((chart) => [chart.image.chart, chart.image]));

/** What differs between a printed sum and what its reckoning makes of its start and length. */
const sumProblems = (printed: ChartSum): ReadonlyArray<string> => {
  const reckoned = endOf({
    reckoning: printed.reckoning,
    start: { ...printed.start, event: printed.printed },
    length: {
      stated: printed.printed,
      unit: 'years',
      count: printed.years,
      years: printed.years,
      days: printed.days,
    },
  });
  if ('invalid' in reckoned) return [`${printed.id}: ${reckoned.invalid}`];
  const problems: string[] = [];
  if (reckoned.year !== printed.end.year || reckoned.era !== printed.end.era) {
    problems.push(
      `${printed.id}: reckoned ${reckoned.year} ${reckoned.era}, printed ${printed.end.year} ${printed.end.era}`,
    );
  }
  const date = Option.getOrUndefined(reckoned.date);
  if (date !== printed.end.date) problems.push(`${printed.id}: reckoned date ${date ?? 'none'}`);
  return problems;
};

/** What is wrong with the sums of an element: parts that do not add up, or a sum outside its span or its charts. */
const sumsProblems = (element: ChartElement): ReadonlyArray<string> => {
  const byId = new Map(element.sums.map((each) => [each.id, each]));
  const line = (year: { readonly year: number; readonly era: 'BC' | 'AD' }) =>
    astronomical(year.year, year.era);
  return element.sums.flatMap((each) => {
    const problems = [...sumProblems(each)];
    if (!element.charts.includes(each.chart)) problems.push(`${each.id}: not on its charts`);
    const parts = each.parts.flatMap((id) => byId.get(id) ?? []);
    if (parts.length < each.parts.length) problems.push(`${each.id}: a part is missing`);
    const added = parts.reduce((total, part) => total + part.years, 0);
    if (each.parts.length > 0 && added !== each.years) {
      problems.push(`${each.id}: parts add to ${added}`);
    }
    const { span } = element;
    if (span && (line(each.start) < line(span.start) || line(each.end) > line(span.end))) {
      problems.push(`${each.id}: outside the element's span`);
    }
    return problems;
  });
};

/** The items of a chart's transcription that no element covers, and the items elements name that it lacks. */
const coverage = (chart: ChartSource, elements: ReadonlyArray<ChartElement>) => {
  const named = elements.flatMap((element) =>
    element.placements
      .filter((placement) => placement.chart === chart.image.chart)
      .flatMap((placement) => placement.items),
  );
  return {
    uncovered: chart.items.filter((item) => !named.includes(item)),
    unknown: named.filter((item) => !chart.items.includes(item)),
  };
};

const periodIds = new Set(periods.map((period) => period.id));

describe('the charts', () => {
  test('every chart element is what its schema says, under an id no other record has', () => {
    for (const element of chartElements) expect(Schema.is(ChartElement)(element)).toBe(true);
    const ids = [...periods, ...witnesses, ...chartElements].map((record) => record.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test('both charts have a manifest entry and a transcription; only an open image is committed, a protected view is kept local', () => {
    expect(charts.map((chart) => [chart.image.chart, chart.image.access])).toEqual([
      ['1843', 'open'],
      ['1850', 'protected view'],
    ]);
    for (const chart of charts) {
      expect(chart.image.file.startsWith('local/')).toBe(chart.image.access === 'protected view');
      expect(chart.items.length).toBeGreaterThan(0);
      expect(new Set(chart.items).size).toBe(chart.items.length);
    }
  });

  test.each(charts.map((chart) => [chart.image.chart, chart] as const))(
    'every printed item of the %s chart has an element, and every item an element names is printed there',
    (_, chart) => {
      expect(coverage(chart, chartElements)).toEqual({ uncovered: [], unknown: [] });
    },
  );
});

describe.each(chartElements.map((element) => [element.id, element] as const))(
  '%s',
  (_, element) => {
    test('it has a box inside the image of each chart it is on, and none on another', () => {
      const drawn = new Set(element.placements.map((placement) => placement.chart));
      expect([...drawn].toSorted()).toEqual([...element.charts].toSorted());
      expect(
        element.placements.flatMap((placement) => {
          const image = imageOf.get(placement.chart);
          if (!image) return [`no image of the ${placement.chart} chart`];
          return boxProblems(placement.box, image);
        }),
      ).toEqual([]);
    });

    test('its span runs forward, and every sum it prints comes out by its reckoning', () => {
      const { span } = element;
      if (span) {
        expect(astronomical(span.start.year, span.start.era)).toBeLessThanOrEqual(
          astronomical(span.end.year, span.end.era),
        );
      }
      expect(sumsProblems(element)).toEqual([]);
    });

    test('every period it links is a period of the data', () => {
      expect(element.periods.filter((id) => !periodIds.has(id))).toEqual([]);
    });

    law(
      'every quotation and Scripture is word for word in its source',
      ({ quoteProblems, scriptureProblems }) => {
        expect([
          ...element.quotes.flatMap(quoteProblems),
          ...element.scriptures.flatMap(scriptureProblems),
        ]).toEqual([]);
      },
    );
  },
);

describe('the law over the charts', () => {
  const sums = chartElements.filter((element) => element.id === 'twenty-three-hundred');

  test.each(sums.map((element) => [element]))(
    'a printed sum that does not come out is caught',
    (element) => {
      const [first] = element.sums;
      expect(first && sumProblems({ ...first, years: 2299 })).toEqual([
        '2300-1843: reckoned 1842 AD, printed 1843 AD',
      ]);
      expect(
        sumsProblems({ ...element, sums: element.sums.filter((each) => each.id !== '30-1850') }),
      ).toEqual(['2300-1850: a part is missing', '2300-1850: parts add to 2270']);
    },
  );

  test.each(charts.map((chart) => [chart.image.chart, chart.image] as const))(
    'a box off the image of the %s chart is caught',
    (_, image) => {
      expect(boxProblems({ x: 0.9, y: 0.5, w: 0.2, h: 0.1 }, image)).toHaveLength(1);
    },
  );

  test.each(charts.map((chart) => [chart.image.chart, chart] as const))(
    'an item of the %s chart with no element is caught',
    (_, chart) => {
      const first = chart.items[0] ?? '';
      const without = chartElements.map((element) => ({
        ...element,
        placements: element.placements.filter((placement) => !placement.items.includes(first)),
      }));
      expect(coverage(chart, without).uncovered).toContain(first);
    },
  );

  test('the law runs on the element it alters', () => {
    expect(sums.length).toBe(1);
  });
});

/** Every quotation an event to come carries: its own, its bearings' and its standing's. */
const eventQuotes = (event: ToComeEvent): ReadonlyArray<Quote> => [
  ...event.quotes,
  ...event.bearings.flatMap((bearing) => bearing.quotes),
  ...(event.standing?.quotes ?? []),
];

/** Every quotation a question's findings carry. */
const questionQuotes = (question: Question): ReadonlyArray<Quote> =>
  question.findings.flatMap((finding) => [...finding.for, ...finding.against, ...finding.beside]);

const datingKeys = new Set(['year', 'date', 'span', 'start', 'end', 'era', 'season']);

/** The keys of an event that would date it: a year, a date or a span. Its nested records are held to their schemas by the strict decode. */
const datingKeysIn = (event: ToComeEvent): ReadonlyArray<string> =>
  Object.keys(event).filter((key) => datingKeys.has(key));

/** A year after 1844 written in an event's own words: its title, depth and bearing notes. */
const laterYears = (event: ToComeEvent): ReadonlyArray<string> =>
  [
    event.title,
    event.depth.line,
    event.depth.paragraph,
    ...event.depth.argument,
    ...event.bearings.map((bearing) => bearing.note),
  ].flatMap((text) =>
    [...text.matchAll(/\b(18\d\d|19\d\d|20\d\d)\b/g)]
      .map((found) => found[1] ?? '')
      .filter((year) => Number(year) > 1844),
  );

const decodeStrict = Schema.decodeUnknownExit(ToComeEvent, { onExcessProperty: 'error' });

/** The before and after edges of the bearings, each from the earlier event to the later. */
const edgesOf = (events: ReadonlyArray<ToComeEvent>): ReadonlyArray<readonly [string, string]> =>
  events.flatMap((event) =>
    event.bearings.flatMap((bearing): ReadonlyArray<readonly [string, string]> => {
      if (bearing.relation === 'before') return [[event.id, bearing.event]];
      if (bearing.relation === 'after') return [[bearing.event, event.id]];
      return [];
    }),
  );

/** A bearing on no event, on itself, or one the order contradicts. */
const bearingProblems = (events: ReadonlyArray<ToComeEvent>): ReadonlyArray<string> => {
  const orderOf = new Map(events.map((event) => [event.id, event.order]));
  return events.flatMap((event) =>
    event.bearings.flatMap((bearing) =>
      Option.match(Option.fromUndefinedOr(orderOf.get(bearing.event)), {
        onNone: () => [`${event.id} ${bearing.relation} ${bearing.event}: no such event`],
        onSome: (other) => {
          const name = `${event.id} ${bearing.relation} ${bearing.event}`;
          if (bearing.event === event.id) return [`${event.id}: bears on itself`];
          if (bearing.relation === 'before' && event.order >= other)
            return [`${name}: the order has it after`];
          if (bearing.relation === 'after' && event.order <= other)
            return [`${name}: the order has it before`];
          return [];
        },
      }),
    ),
  );
};

/** The events a cycle of before and after runs through. */
const cycles = (events: ReadonlyArray<ToComeEvent>): ReadonlyArray<string> => {
  const next = new Map<string, string[]>(events.map((event) => [event.id, []]));
  for (const [from, to] of edgesOf(events)) next.get(from)?.push(to);
  const done = new Set<string>();
  const visiting = new Set<string>();
  const cycleFrom = (id: string): boolean => {
    if (visiting.has(id)) return true;
    if (done.has(id)) return false;
    visiting.add(id);
    const found = (next.get(id) ?? []).some(cycleFrom);
    visiting.delete(id);
    done.add(id);
    return found;
  };
  return events
    .filter((event) => cycleFrom(event.id))
    .map((event) => `a cycle runs through ${event.id}`);
};

/** What is wrong with the order: a bearing on no event, one the order contradicts, or a cycle of before and after. */
const orderProblems = (events: ReadonlyArray<ToComeEvent>): ReadonlyArray<string> => [
  ...bearingProblems(events),
  ...cycles(events),
];

const linkable = new Set([...periods, ...witnesses, ...chartElements].map((record) => record.id));

describe('the events to come after 1844', () => {
  test('every event and question is what its schema says, with no key the schema does not declare', () => {
    expect(
      toCome.filter((event) => Exit.isFailure(decodeStrict(event))).map((event) => event.id),
    ).toEqual([]);
    for (const question of questions) expect(Schema.is(Question)(question)).toBe(true);
  });

  test('no event carries a year, a date or a span, by key or in its own words after 1844', () => {
    expect(
      toCome.flatMap((event) => datingKeysIn(event).map((key) => `${event.id}: ${key}`)),
    ).toEqual([]);
    expect(
      toCome.flatMap((event) => laterYears(event).map((year) => `${event.id}: ${year}`)),
    ).toEqual([]);
  });

  test('a year or a span put on an event is caught', () => {
    const [first] = toCome;
    expect(first && Exit.isFailure(decodeStrict({ ...first, year: 1900 }))).toBe(true);
    expect(
      first && Exit.isFailure(decodeStrict({ ...first, depth: { ...first.depth, span: 3 } })),
    ).toBe(true);
    const dated = first && { ...first, year: 1900, span: { start: 1, end: 2 } };
    expect(dated && datingKeysIn(dated)).toEqual(['year', 'span']);
    expect(first && laterYears({ ...first, title: 'In 1901' })).toEqual(['1901']);
  });

  test('ids are unique beside every other record, and the order runs one by one from the first', () => {
    const ids = [...periods, ...witnesses, ...chartElements, ...toCome].map((record) => record.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length);
    expect(toCome.map((event) => event.order)).toEqual(toCome.map((_, index) => index + 1));
  });

  test('every bearing names an event, agrees with the order, and no before and after runs in a cycle', () => {
    expect(orderProblems(toCome)).toEqual([]);
  });

  test('a bearing against the order, on no event, or in a cycle is caught', () => {
    const [first, next] = toCome;
    expect(first && next).toBeTruthy();
    if (!first || !next) return;
    const second = { ...next, bearings: [] };
    const bearing = { by: 'probe', note: 'probe', quotes: [] };
    const late = {
      ...first,
      bearings: [{ ...bearing, relation: 'after' as const, event: second.id }],
    };
    expect(orderProblems([late, second])).toEqual([
      `${first.id} after ${second.id}: the order has it before`,
    ]);
    const lost = {
      ...first,
      bearings: [{ ...bearing, relation: 'before' as const, event: 'no-such' }],
    };
    expect(orderProblems([lost])).toEqual([`${first.id} before no-such: no such event`]);
    const loop = [
      { ...first, bearings: [{ ...bearing, relation: 'before' as const, event: second.id }] },
      { ...second, bearings: [{ ...bearing, relation: 'before' as const, event: first.id }] },
    ];
    expect(orderProblems(loop)).toContain(`a cycle runs through ${first.id}`);
  });

  test('every event grows out of periods, witnesses or chart elements that exist', () => {
    expect(
      toCome.flatMap((event) =>
        event.growsFrom.filter((id) => !linkable.has(id)).map((id) => `${event.id} -> ${id}`),
      ),
    ).toEqual([]);
  });

  test('every event the owner named is in the order', () => {
    const ids = new Set(toCome.map((event) => event.id));
    expect(
      [
        'king-of-the-north',
        'sunday-law',
        'michael-stands-up',
        'seven-last-plagues',
        'second-advent',
      ].filter((id) => !ids.has(id)),
    ).toEqual([]);
  });

  test.each(toCome.map((event) => [event.id, event] as const))(
    '%s: every quotation and Scripture is word for word in its source',
    (_, event) => {
      expect([
        ...eventQuotes(event).flatMap(over.quoteProblems),
        ...event.scriptures.flatMap(over.scriptureProblems),
      ]).toEqual([]);
    },
  );

  test.each(questions.map((question) => [question.id, question] as const))(
    '%s: every quotation and Scripture is word for word, and each verdict carries its evidence',
    (_, question) => {
      expect([
        ...questionQuotes(question).flatMap(over.quoteProblems),
        ...question.scriptures.flatMap(over.scriptureProblems),
      ]).toEqual([]);
      expect(
        question.findings.flatMap((finding) => {
          if (finding.verdict === 'supported' && finding.for.length === 0)
            return [`${finding.by}: supported with no words for`];
          if (finding.verdict === 'contradicted' && finding.against.length === 0)
            return [`${finding.by}: contradicted with no words against`];
          if (
            finding.verdict === 'not found' &&
            (finding.for.length + finding.against.length > 0 || !finding.searched)
          )
            return [
              `${finding.by}: not found must say what was searched and carry no words for or against`,
            ];
          return [];
        }),
      ).toEqual([]);
    },
  );
});
