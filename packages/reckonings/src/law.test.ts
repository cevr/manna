import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, Equivalence, Exit, Option, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { bases } from './basis.ts';
import { loadCharts, loadSources, type ChartSource, type Sources } from './corpus.ts';
import { authorProblems, authorSigns, bylineProblems, namedIn } from './data/authors.ts';
import { EDSON } from './data/cite.ts';
import corpusAuthors from './data/corpus-authors.json' with { type: 'json' };
import { unsaid } from './data/lives/said.ts';
import { history, historyQuotes } from './data/history/index.ts';
import { livesQuotes } from './data/lives/cited.ts';
import { quotesIn } from './data/lives/quoted.ts';
import { claims } from './data/sky/claims.ts';
import { differences } from './data/sky/differences.ts';
import { observations } from './data/sky/observations.ts';
import { regnals } from './data/sky/regnals.ts';
import { rules } from './data/sky/rules.ts';
import { openingOrder, relationsOf } from './data/to-come/order.ts';
import { orderWords } from './data/to-come/order-words.ts';
import {
  borrowedProblems,
  cutProblems,
  eventReadingProblems,
  isOnePassage,
  otherReadingProblems,
  passagesNaming,
  readingProblems,
} from './data/to-come/reading.ts';
import corpusForms from './data/to-come/corpus-forms.json' with { type: 'json' };
import {
  excludedBy,
  isSearchedBy,
  ownFormsLeftOut,
  searchPhrases,
  searchTerms,
  wordsWith,
  type SearchTerm,
} from './data/to-come/search.ts';
import { footOf, pieceOf, signedPieces, type Signed } from './data/to-come/signed.ts';
import { isPerson, namesReader, writerProblems } from './data/to-come/writers.ts';
import {
  chartElements,
  periods,
  questions,
  story,
  toCome,
  witnesses,
  works,
} from './data/index.ts';
import { astronomical, endOf, lengthIn } from './reckon.ts';
import {
  ChartElement,
  Period,
  Question,
  StoryChapter,
  ToComeEvent,
  Witness,
  Work,
  type Box,
  type Bearing,
  type ChartImage,
  type ChartSum,
  type Difference,
  type DifferenceSide,
  type EventLine,
  type Place,
  type Quote,
  type Relation,
  type Scripture,
  type StoryLine,
  type Telling,
  type WebWork,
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

  test('no two works share an id', () => {
    const ids = works.map(({ id }) => id);
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
  });

  law('every work and the KJV are committed with a URL and a retrieval date', (_, read) => {
    expect(read.manifest.map((entry) => entry.file).toSorted()).toEqual(
      [...works.map((work) => `corpus/${work.id}.txt`), 'kjv.txt'].toSorted(),
    );
  });

  law(
    'a work read from a scan is committed from that scan, its text read against the page images',
    (_, read) => {
      const scanned = works.filter((work): work is WebWork => 'archive' in work);
      const entries = scanned.map((work) => read.manifest.find((entry) => entry.work === work.id));
      expect(entries.map((entry) => entry?.url)).toEqual(
        scanned.map((work) => `https://archive.org/details/${work.archive}`),
      );
      expect(
        entries.filter((entry) => !entry?.via.includes('read against its page image')),
      ).toEqual([]);
    },
  );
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

/** Every quotation an event to come carries: its own, its lines', its places', its bearings' and its standing's. */
const eventQuotes = (event: ToComeEvent): ReadonlyArray<Quote> => [
  ...event.quotes,
  ...event.lines.flatMap((line) => line.quotes),
  ...(event.places ?? []).flatMap((place) => place.quotes),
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

/** A year after 1844 written in an event's own words: its title, depth and notes. */
const laterYears = (event: ToComeEvent): ReadonlyArray<string> =>
  [
    event.title,
    event.depth.line,
    event.depth.paragraph,
    ...event.depth.argument,
    ...event.bearings.map((bearing) => bearing.note),
    ...event.lines.map((line) => line.note),
    ...(event.places ?? []).map((place) => place.note),
    ...(event.differs ?? []).flatMap(({ says }) => says.map((telling) => telling.note)),
  ].flatMap((text) =>
    [...text.matchAll(/\b(18\d\d|19\d\d|20\d\d)\b/g)]
      .map((found) => found[1] ?? '')
      .filter((year) => Number(year) > 1844),
  );

const decodeStrict = Schema.decodeUnknownExit(ToComeEvent, { onExcessProperty: 'error' });

/** Whether one of two events records that the pioneers place them differently, and their bearings do. */
const differing = (events: ReadonlyArray<ToComeEvent>) => {
  const { differ } = openingOrder(events);
  const recorded = new Set(
    events.flatMap((event) =>
      (event.differs ?? []).flatMap((other) => [
        `${event.id} ${other.event}`,
        `${other.event} ${event.id}`,
      ]),
    ),
  );
  return (a: string, b: string) => recorded.has(`${a} ${b}`) && differ(a, b);
};

/**
 * The before and after edges of the bearings, each from the earlier event to the later, but between two events the
 * pioneers place differently and the data says so.
 */
const edgesOf = (events: ReadonlyArray<ToComeEvent>): ReadonlyArray<readonly [string, string]> => {
  const differ = differing(events);
  return events.flatMap((event) =>
    event.bearings.flatMap((bearing): ReadonlyArray<readonly [string, string]> => {
      if (differ(event.id, bearing.event)) return [];
      if (bearing.relation === 'before') return [[event.id, bearing.event]];
      if (bearing.relation === 'after') return [[bearing.event, event.id]];
      return [];
    }),
  );
};

/** A bearing on no event, on itself, or one the order contradicts. */
const bearingProblems = (events: ReadonlyArray<ToComeEvent>): ReadonlyArray<string> => {
  const orderOf = new Map(events.map((event) => [event.id, event.order]));
  const differ = differing(events);
  return events.flatMap((event) =>
    event.bearings.flatMap((bearing) =>
      Option.match(Option.fromUndefinedOr(orderOf.get(bearing.event)), {
        onNone: () => [`${event.id} ${bearing.relation} ${bearing.event}: no such event`],
        onSome: (other) => {
          const name = `${event.id} ${bearing.relation} ${bearing.event}`;
          if (bearing.event === event.id) return [`${event.id}: bears on itself`];
          if (differ(event.id, bearing.event)) return [];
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

/** The names and numbers of a note that its quotations, and who says them, do not carry. */
const unsaidNote = (event: ToComeEvent, note: string, quotes: ReadonlyArray<Quote>) =>
  unsaid(
    note,
    quotes.map((quote) => quote.text).join(' \n '),
    quotes.map((quote) => quote.by).join(' \n '),
  ).map((word) => `${event.id}: ${word} is not said: ${note}`);

/** What is wrong with a note and its quotations: none, a name or number unsaid, or a paragraph the event's own quotations and bearings do not cite. */
const notedProblems = (
  event: ToComeEvent,
  noted: { readonly note: string; readonly quotes: ReadonlyArray<Quote> },
): ReadonlyArray<string> => {
  const cited = new Set(
    [...event.quotes, ...event.bearings.flatMap((bearing) => bearing.quotes)].map(
      (quote) => `${quote.work} ${quote.ref}`,
    ),
  );
  const uncited = noted.quotes
    .filter((quote) => !cited.has(`${quote.work} ${quote.ref}`))
    .map((quote) => `${event.id}: ${quote.ref} is not among its sources`);
  if (noted.quotes.length === 0) return [`${event.id}: no quotation for: ${noted.note}`];
  return [...unsaidNote(event, noted.note, noted.quotes), ...uncited];
};

/** Every quotation of the event itself and of its bearings. */
const ownQuotes = (event: ToComeEvent): ReadonlyArray<Quote> => [
  ...event.quotes,
  ...event.bearings.flatMap((bearing) => bearing.quotes),
];

const isSameQuote = (a: Quote, b: Quote) =>
  a.work === b.work && a.ref === b.ref && a.by === b.by && a.text === b.text;

const saysAny = (quote: Quote, names: ReadonlyArray<string>) =>
  names.some((name) => quote.text.toLowerCase().includes(name.toLowerCase()));

/** A name of an event in none of its own quotations or of the bearings on it, or that names another event too. */
const nameProblems = (events: ReadonlyArray<ToComeEvent>): ReadonlyArray<string> =>
  events.flatMap((event) => [
    ...event.names
      .filter(
        (name) =>
          ![
            ...eventQuotes(event),
            ...events.flatMap((other) =>
              other.bearings
                .filter((bearing) => bearing.event === event.id)
                .flatMap((bearing) => bearing.quotes),
            ),
          ].some((quote) => saysAny(quote, [name])),
      )
      .map((name) => `${event.id}: no quotation names it “${name}”`),
    ...events
      .filter((other) => other.id !== event.id)
      .flatMap((other) =>
        event.names
          .filter((name) =>
            other.names.some((its) => its.toLowerCase().includes(name.toLowerCase())),
          )
          .map((name) => `${event.id}: “${name}” names ${other.id} too`),
      ),
  ]);

/** What is wrong with the lines an event runs on: none, one twice, or one placed by words that are not the event's own or do not name it. */
const lineProblems = (event: ToComeEvent): ReadonlyArray<string> => {
  const names = event.lines.map((line) => line.line);
  if (names.length === 0) return [`${event.id}: on no line`];
  if (new Set(names).size !== names.length) return [`${event.id}: on one line twice`];
  return event.lines.flatMap((line) => [
    ...notedProblems(event, line),
    ...line.quotes
      .filter(
        (quote) =>
          !ownQuotes(event).some((own) => isSameQuote(own, quote)) || !saysAny(quote, event.names),
      )
      .map((quote) => `${event.id}: its ${line.line} line has other words: ${quote.text}`),
  ]);
};

const opposite = (relation: Relation): Relation => {
  if (relation === 'before') return 'after';
  if (relation === 'after') return 'before';
  return relation;
};

/** The bearings between two events, each with its relation as the first of them has it, and one read two ways once for each. */
const bearingsBetween = (events: ReadonlyArray<ToComeEvent>, a: string, b: string) =>
  events.flatMap((event) =>
    event.bearings.flatMap((bearing) =>
      relationsOf(bearing).flatMap((relation) => {
        if (event.id === a && bearing.event === b) return [{ ...bearing, relation }];
        if (event.id === b && bearing.event === a)
          return [{ ...bearing, relation: opposite(relation) }];
        return [];
      }),
    ),
  );

/** The bearings read two ways that their difference does not tell so: their writer's note there without both of the words they are read from. */
const untoldReadings = (events: ReadonlyArray<ToComeEvent>): ReadonlyArray<string> =>
  events.flatMap((event) =>
    event.bearings.flatMap((bearing) => {
      const { alsoRead, reading } = bearing;
      if (!alsoRead) return [];
      const notes = events.flatMap((each) =>
        (each.differs ?? [])
          .filter((difference) =>
            [each.id, difference.event].every((id) => id === event.id || id === bearing.event),
          )
          .flatMap((difference) => difference.says)
          .filter((telling) => telling.by === bearing.by)
          .map((telling) => telling.note),
      );
      return [bearing.note, ...notes].flatMap((note) =>
        [alsoRead.words, reading?.second ?? '', 'can be read']
          .filter((words) => !note.includes(words))
          .map((words) => `${event.id}, ${bearing.event}, ${bearing.by}: “${words}” is not told`),
      );
    }),
  );

/** A side of a difference no bearing gives, and a bearing of the pair no side names. */
const sideProblems = (
  events: ReadonlyArray<ToComeEvent>,
  event: string,
  difference: Difference,
): ReadonlyArray<string> => {
  const between = bearingsBetween(events, event, difference.event);
  const gives = (bearing: Bearing, side: DifferenceSide) =>
    bearing.relation === side.relation &&
    bearing.quotes.some((quote) => isSameQuote(quote, side.quote));
  return [
    ...difference.sides
      .filter((side) => !between.some((bearing) => gives(bearing, side)))
      .map(
        (side) =>
          `${event}, ${difference.event}: no bearing has it ${side.relation}: ${side.quote.text}`,
      ),
    ...between
      .filter((bearing) => !difference.sides.some((side) => gives(bearing, side)))
      .map(
        (bearing) =>
          `${event}, ${difference.event}: no side is ${bearing.by}'s ${bearing.relation}`,
      ),
  ];
};

/** What is wrong with the differences the events record, and with the bearings that differ unrecorded. */
const differenceProblems = (events: ReadonlyArray<ToComeEvent>): ReadonlyArray<string> => {
  const { differ } = openingOrder(events);
  const recorded = differing(events);
  return events.flatMap((event) => [
    ...event.bearings
      .filter((bearing) => differ(event.id, bearing.event) && !recorded(event.id, bearing.event))
      .map((bearing) => `${event.id}, ${bearing.event}: the bearings differ and no event says so`),
    ...(event.differs ?? []).flatMap((difference) => {
      if (!differ(event.id, difference.event))
        return [`${event.id}, ${difference.event}: the bearings do not differ`];
      const quotes = bearingsBetween(events, event.id, difference.event).flatMap(
        (bearing) => bearing.quotes,
      );
      return [
        ...difference.says.flatMap((telling) =>
          unsaidNote(
            event,
            telling.note,
            quotes.filter((quote) => quote.by === telling.by),
          ),
        ),
        ...sideProblems(events, event.id, difference),
      ];
    }),
  ]);
};

/** The names a signature prints: each between commas, without the “for” of one who signs for another, and without the office. */
const namesIn = (signature: string): ReadonlyArray<string> =>
  signature
    .split(',')
    .map((name) =>
      name
        .replaceAll(/\s+/g, ' ')
        .trim()
        .replace(/^for /, '')
        .replace(/\bGen\.\s?Conf\.\s?Com\.$/, '')
        .trim(),
    )
    .filter((name) => name.length > 0);

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => `${word.slice(0, 1)}.`)
    .join(' ');

/** Whether a piece is signed by more than one, so that who speaks is known by its signature alone. */
const isBody = (piece: Signed) => namesIn(piece.signature.text).length > 1;

/**
 * What is wrong with who signed what the events quote: a signature that is not the paragraph after the piece, that is
 * short of a name its paragraph prints, or whose one name or initials are not the speaker's; or a
 * bearing that gives a signed piece to another, or a body's words to a piece no record holds.
 */
const signatureProblems = (
  events: ReadonlyArray<ToComeEvent>,
  pieces: ReadonlyArray<Signed>,
): ReadonlyArray<string> => {
  const numberOf = (work: string, ref: string) =>
    Option.match(over.paragraph(work, ref), {
      onNone: () => Number.NaN,
      onSome: (paragraph) => Number(paragraph.id.split('.').at(-1)),
    });
  return [
    ...pieces.flatMap((piece) => footOf(piece).flatMap(over.quoteProblems)),
    ...pieces
      .filter(({ work, ref, closes, signature }) => {
        const last = closes ?? { work, ref };
        const page = (at: string) => at.replace(/\.\d+$/, '');
        return (
          numberOf(signature.work, signature.ref) !== numberOf(last.work, last.ref) + 1 ||
          page(last.ref) !== page(ref) ||
          numberOf(last.work, last.ref) < numberOf(work, ref)
        );
      })
      .map((piece) => `${piece.signature.ref} does not follow ${piece.ref}`),
    ...pieces.flatMap(({ by, signature }) => {
      const printed = Option.match(over.paragraph(signature.work, signature.ref), {
        onNone: () => [],
        onSome: (paragraph) => namesIn(paragraph.text),
      });
      const names = namesIn(signature.text);
      const [only] = names;
      return [
        ...printed
          .filter((name) => !names.includes(name))
          .map((name) => `${signature.ref} is signed by ${name} too`),
        ...[`${signature.ref} is signed ${only}, not ${by}`].filter(
          () => names.length === 1 && only !== by && only !== initialsOf(by),
        ),
      ];
    }),
    ...events.flatMap((event) =>
      event.bearings.flatMap((bearing) => {
        const isSignedFor = pieces.some((piece) => isBody(piece) && piece.by === bearing.by);
        return Option.match(pieceOf(bearing, pieces), {
          onNone: () => ['no one'].filter(() => isSignedFor),
          onSome: (piece) => [piece.by].filter((by) => by !== bearing.by),
        }).map((by) => `${event.id} ${bearing.relation} ${bearing.event}: signed by ${by}`);
      }),
    ),
  ];
};

const corpusRecord = {
  books: new Map(Object.entries(corpusAuthors.books)),
  signs: new Map(Object.entries(corpusAuthors.signs)),
};

describe('who the works are by', () => {
  const problemsIn = (of: ReadonlyArray<Work>) =>
    authorProblems(of, corpusRecord, authorSigns, signedPieces);

  test('every work of the corpus is by the author its record of the book names, or one a signature or a paragraph of the corpus names', () => {
    expect(problemsIn(works)).toEqual([]);
  });

  test('the one work the law cannot hold is the one that is no book of the corpus', () => {
    expect(works.filter((work) => 'archive' in work).map((work) => work.id)).toEqual([
      'keith-signs',
    ]);
  });

  test('a work given to any other writer is caught, but for two volumes the corpus itself puts under one man', () => {
    const people = [...new Set(works.map((work) => work.author).filter(isPerson))];
    const taken = works
      .filter((work) => !('archive' in work))
      .flatMap((work) =>
        people
          .filter((author) => !work.author.includes(author.replace(/^.* /, '')))
          .filter((author) => problemsIn([{ ...work, author }]).length === 0)
          .map((author) => `${work.id}: ${author}`),
      );
    expect(taken.toSorted()).toEqual(['review-1863: James White', 'review-1900: A. T. Jones']);
    const [mbsg] = works.filter((work) => work.id === 'mbsg');
    expect(mbsg).toBeTruthy();
    if (!mbsg) return;
    expect(problemsIn([{ ...mbsg, author: 'Uriah Smith' }])).toEqual([
      'mbsg: the corpus has Roswell Fenner Cottrell, not Uriah Smith',
    ]);
    expect(problemsIn([{ ...mbsg, author: 'Review and Herald' }])).toHaveLength(1);
    expect(problemsIn([{ ...mbsg, author: 'editor' }])).toEqual(['mbsg: by no one']);
    expect(authorProblems([mbsg], { ...corpusRecord, books: new Map() }, [], [])).toEqual([
      'mbsg: no record of book 1015',
    ]);
  });

  test('an editor his paragraph prints left out of the line, or one it does not call editor, is caught', () => {
    const [jubilee] = works.filter((work) => work.id === 'jubilee-standard');
    const [review] = works.filter((work) => work.id === 'review-1850');
    expect(jubilee && review).toBeTruthy();
    if (!jubilee || !review) return;
    for (const [kept, left] of [
      ['S. S. Snow', 'B. Matthias'],
      ['B. Matthias', 'S. S. Snow'],
    ]) {
      const one = { ...jubilee, author: `The Jubilee Standard, ${kept}, editor` };
      const signs = authorSigns.filter((sign) => sign.author !== left);
      expect(authorProblems([one], corpusRecord, signs, [])).toEqual([
        `jubilee-standard: edited by ${left}, who is not named`,
      ]);
    }
    const directed = 'communications relating to the paper, should be directed to James White';
    const record = { ...corpusRecord, signs: new Map([['926.219', directed]]) };
    expect(authorProblems([review], record, authorSigns, [])).toEqual([
      'review-1850: 926.219 does not call James White editor',
    ]);
  });

  test('every sign is needed: it names an author of its work that the record of the book does not', () => {
    const unsigned = authorProblems(works, corpusRecord, [], signedPieces);
    expect(unsigned.map((each) => each.replace(/: .*, not /, ': ')).toSorted()).toEqual(
      authorSigns.map((sign) => `${sign.work}: ${sign.author}`).toSorted(),
    );
  });
});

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

  test("every bearing is one pioneer's, in one passage, and words named in it say its order", () => {
    expect(readingProblems(toCome, orderWords)).toEqual([]);
  });

  test('a bearing turned to any other relation, alone or with its words turned too, is caught', () => {
    const relations = [
      'before',
      'after',
      'during',
      'at the same time',
      'order not stated',
    ] as const;
    const asRead = toCome.map((event) => ({
      event,
      problems: eventReadingProblems(toCome, event, orderWords),
    }));
    const turned = toCome.flatMap((event) => {
      const others = asRead.filter((each) => each.event !== event).flatMap((each) => each.problems);
      return event.bearings.flatMap((bearing, index) => {
        const withBearing = (now: Bearing) => [
          ...others,
          ...eventReadingProblems(
            toCome,
            { ...event, bearings: event.bearings.with(index, now) },
            orderWords,
          ),
        ];
        const alone = relations
          .filter((relation) => relation !== bearing.relation)
          .map((relation) => ({
            name: `${event.id} ${bearing.relation} ${bearing.event} as ${relation}`,
            problems: withBearing({ ...bearing, relation }),
          }));
        const { reading } = bearing;
        if (!reading || opposite(bearing.relation) === bearing.relation) return alone;
        const words = { first: reading.second, carries: reading.carries, second: reading.first };
        return [
          ...alone,
          {
            name: `${event.id} ${bearing.relation} ${bearing.event} turned with its words`,
            problems: withBearing({
              ...bearing,
              relation: opposite(bearing.relation),
              reading: words,
            }),
          },
        ];
      });
    });
    expect(turned.length).toBeGreaterThan(toCome.length);
    expect(turned.filter((each) => each.problems.length === 0).map((each) => each.name)).toEqual(
      [],
    );
  });

  test('an order read from words the writer quotes is caught, and one from words beside them is not', () => {
    const event = toCome.find((each) => each.id === 'michael-stands-up');
    const index = event?.bearings.findIndex((each) => each.event === 'king-of-the-north') ?? -1;
    const bearing = event?.bearings[index];
    const [king, michael] = bearing?.quotes ?? [];
    expect(king && michael).toBeTruthy();
    if (!event || !bearing || !king || !michael) return;
    const problemsWith = (quotes: Bearing['quotes']) =>
      readingProblems(
        toCome.map((each) => {
          if (each !== event) return each;
          return { ...event, bearings: event.bearings.with(index, { ...bearing, quotes }) };
        }),
        orderWords,
      );
    const caught = ['“then” stands in words quoted from another'];
    const said = (text: string) =>
      problemsWith([king, { ...michael, text }]).map((each) => each.slice(each.indexOf(': ') + 2));
    expect(said(michael.text)).toEqual([]);
    expect(said(`“${michael.text}”`)).toEqual(caught);
    expect(said(`“${michael.text}`)).toEqual(caught);
    expect(said(`${michael.text}”`)).toEqual(caught);
    expect(said(`“So it is,” ${michael.text}`)).toEqual([]);
  });

  const pulled = {
    paragraph: (work: string, ref: string) => paragraphNamed(sources.byWork.get(work) ?? [], ref),
    verses: sources.verses,
  };

  test("the words every order is read from are their writer's own in the paragraph they are quoted from", () => {
    expect(borrowedProblems(toCome, pulled)).toEqual([]);
  });

  test.each([
    ['gc88', 'GC88 613.1', 'At that time shall Michael stand up', 'At that time', 2],
    [
      'review-1900',
      'ARSH October 9,  1900, page 649.5',
      'the hour of his judgment is come',
      'is come',
      1,
    ],
    ['gc88', 'GC88 661.2', 'lived not again until the thousand years were finished', 'until', 2],
    ['ssp', 'SSP 246.1', 'all the world wondered after the beast', 'after', 1],
    ['rdac', 'RDAC 31.1', 'then shall appear the sign of the Son of man in heaven', 'then', 1],
    ['gc88', 'GC88 613.2', 'Then Jesus ceases his intercession', 'Then', 0],
    ['ssp', 'SSP 267.1', 'The judgment work continues until the sealing angel returns', 'until', 0],
  ] as const)(
    'a quotation cut from %s, %s, “%s”, is judged by where “%s” stands there',
    (work, ref, text, carries, count) => {
      const [event] = toCome;
      expect(event).toBeTruthy();
      if (!event) return;
      const by = 'probe';
      const quotes = [{ work, ref, by, text }];
      expect(quotes.flatMap(over.quoteProblems)).toEqual([]);
      const reading = { first: text, carries, second: text };
      const relation = 'before' as const;
      const bearing = { relation, event: event.id, by, note: by, quotes, reading };
      expect(borrowedProblems([{ ...event, bearings: [bearing] }], pulled)).toHaveLength(count);
    },
  );

  test('a piece known by its signature is given with every name signed under it, as its next paragraph prints them', () => {
    expect(signedPieces.map((piece) => piece.by)).toContain('The General Conference Committee');
    expect(signatureProblems(toCome, signedPieces)).toEqual([]);
  });

  test('a signature short of a name, of another paragraph, or on no record is caught', () => {
    const [piece] = signedPieces;
    expect(piece).toBeTruthy();
    if (!piece) return;
    const withBearing = (change: (was: Bearing) => Bearing) =>
      toCome.map((event) => ({
        ...event,
        bearings: event.bearings.map((bearing) => {
          if (bearing.by !== piece.by) return bearing;
          return change(bearing);
        }),
      }));
    for (const name of ['John Byington, ', ', Geo. W. Amadon']) {
      const short = piece.signature.text.replace(name, '');
      const signed = { ...piece, signature: { ...piece.signature, text: short } };
      expect(
        signatureProblems(
          toCome,
          signedPieces.map((each) => {
            if (each === piece) return signed;
            return each;
          }),
        ),
      ).toEqual([`${piece.signature.ref} is signed by ${name.replaceAll(/^, |, $/g, '')} too`]);
    }
    const elsewhere = { ...piece, ref: piece.signature.ref };
    expect(
      signatureProblems(
        withBearing((was) => ({ ...was, by: 'James White' })),
        signedPieces,
      ),
    ).toEqual([expect.stringContaining(`signed by ${piece.by}`)]);
    expect(
      signatureProblems(
        withBearing((was) => ({
          ...was,
          quotes: was.quotes.map((quote) => ({ ...quote, ref: piece.signature.ref })),
        })),
        signedPieces,
      ),
    ).toEqual([expect.stringContaining('signed by no one')]);
    expect(signatureProblems(toCome, [elsewhere])).toContain(
      `${piece.signature.ref} does not follow ${piece.signature.ref}`,
    );
  });

  const STORY = works.filter((work) => work.title.includes('Story')).map((work) => work.id);
  const isFromStory = (bearing: Bearing) =>
    bearing.quotes.some((quote) => STORY.includes(quote.work));

  /** What the names law finds in one event. */
  const writersOf = (event: ToComeEvent) => writerProblems([event], works, readNames, toCome);

  const readNames = namesReader([
    ...new Set([
      ...works.flatMap((work) => namedIn(work.author)),
      ...[
        ...quotesIn({ periods, witnesses, chartElements, toCome, questions, story }),
        ...quotesIn({ claims, observations, regnals, rules, differences }),
        ...livesQuotes,
        ...historyQuotes,
      ].map((quote) => quote.by),
      ...toCome.flatMap((event) => event.bearings.map((bearing) => bearing.by)),
      ...periods.map((period) => period.reckonedBy),
      ...claims.flatMap((claim) => claim.authorities),
      ...signedPieces.flatMap(({ signature }) =>
        signature.text.split(/, for |, /).filter(isPerson),
      ),
      ...history
        .filter((record) => record.kind === 'person')
        .flatMap((record) => record.name.split(' and '))
        .flatMap((name) => name.match(/^\p{Lu}[\p{L}.]*(?: \p{Lu}[\p{L}.]*)*/u) ?? []),
      ...history.flatMap((record) =>
        record.mentions.flatMap(({ cites = '' }) => cites.match(/^.+?(?=’s$|,|$)/)?.[0] ?? []),
      ),
    ]),
  ]);

  test.each([
    ...[
      'Haskell:',
      'Nichols:',
      'Otis Nichols:',
      'Himes:',
      'Prescott:',
      'Cornell:',
      'Crosier:',
      'Thornbury:',
      'Thornbury, in The Atonement:',
      'Haskell and Thornbury:',
      'Haskell: as Loughborough says,',
      'Haskell: as Matthias says,',
    ],
    ...[
      'Haskell, with Pemberton:',
      'Haskell with Pemberton:',
      'Haskell, quoting Pemberton:',
      'Haskell: Pemberton:',
      'Waggoner, with Thornbury:',
      'Waggoner, after Thornbury:',
      'Waggoner, in The Atonement, with Pemberton:',
      'Haskell: as John Byington says,',
      'Haskell: as Amadon says,',
      'Haskell: as Joseph Wolff says,',
      'Haskell: as George Croly says,',
      'Haskell: as Charles Beecher says,',
    ],
    ...[
      'Haskell, with Pemberton, says',
      'With Pemberton, he says',
      'Haskell: Pemberton, in a tract:',
      'In the order told, Pemberton, in a tract:',
      'Haskell, with Story:',
      'With Story:',
      'Story:',
    ],
    ...[
      'As Pemberton says,',
      'In the Pemberton tract:',
      'On Pemberton 18:',
      'As Joseph Wolff says,',
    ],
    ...[
      'haskell says',
      'as haskell says,',
      'as joseph bates says,',
      'as HASKELL says,',
      'the general conference committee says',
    ],
  ])('no note may say “%s”, of a bearing, a side of a difference, a line or a place', (naming) => {
    const [event] = toCome.filter((each) => each.differs && each.bearings.some(isFromStory));
    const bearing = event?.bearings.find(isFromStory);
    const [difference] = event?.differs ?? [];
    const placed = toCome.find((each) => each.places);
    const [line] = placed?.lines ?? [];
    const [place] = placed?.places ?? [];
    expect(event && bearing && difference && line && place).toBeTruthy();
    if (!event || !bearing || !difference || !line || !place) return;
    const problemsWith = (opening: string) => {
      const note = `${opening} the plagues fall.`.trim();
      const [first, ...rest] = difference.says;
      const says = [{ by: '', ...first, note }, ...rest];
      const { differs: _differs, ...told } = event;
      const bare = { ...told, lines: [], places: [], bearings: [] };
      return [
        writersOf({ ...bare, bearings: [{ ...bearing, note }] }),
        writersOf({ ...bare, differs: [{ ...difference, says }] }),
        writersOf({ ...bare, lines: [{ ...line, note }] }),
        writersOf({ ...bare, places: [{ ...place, note }] }),
      ];
    };
    expect(problemsWith('')).toEqual([[], [], [], []]);
    for (const problems of problemsWith(naming)) expect(problems).not.toEqual([]);
  });

  test('every quotation of an event to come is given to one who wrote its work', () => {
    expect(bylineProblems(toCome.flatMap(eventQuotes), works)).toEqual([]);
  });

  test('a bearing’s quotations given to any other writer of the bearings are caught, but where the author’s line of its work names several', () => {
    const bearings = toCome.flatMap((event) => event.bearings);
    const people = [...new Set(bearings.map((bearing) => bearing.by))];
    const taken = people.flatMap((by) =>
      bearings
        .filter((bearing) => bearing.by !== by)
        .filter(({ quotes }) => {
          const given = quotes.map((quote) => ({ ...quote, by }));
          return bylineProblems(given, works).length === 0;
        })
        .map((bearing) => `${bearing.quotes[0]?.work ?? ''} to ${by}`),
    );
    expect([...new Set(taken)]).toEqual([
      'awlf to Ellen G. White',
      'review-1865 to James White',
      'awlf to Joseph Bates',
      'review-1865 to J. N. Loughborough',
    ]);
  });

  test('no note of a line, a place, a bearing or a difference names anyone: who says it, and whose words he speaks of, are fields', () => {
    expect(writerProblems(toCome, works, readNames)).toEqual([]);
    expect(toCome.flatMap((event) => event.bearings).length).toBeGreaterThan(100);
  });

  test('every note headed by its writer’s name is caught', () => {
    const headed = toCome.flatMap(({ differs: _differs, ...event }) =>
      event.bearings.map((bearing) => ({
        ...event,
        lines: [],
        places: [],
        bearings: [{ ...bearing, note: `${bearing.by}: ${bearing.note}` }],
      })),
    );
    expect(headed.length).toBeGreaterThan(100);
    expect(headed.filter((event) => writersOf(event).length === 0)).toEqual([]);
  });

  test('every note of a line or a place headed by its writer’s name, or given to one its quotations are not by, is caught', () => {
    const untold = (change: (was: EventLine | Place) => Partial<Telling>) =>
      toCome.flatMap(({ differs: _differs, ...event }) => {
        const bare = { ...event, bearings: [], lines: [], places: [] };
        return [
          ...event.lines.map((line) => ({ ...bare, lines: [{ ...line, ...change(line) }] })),
          ...(event.places ?? []).map((place) => ({
            ...bare,
            places: [{ ...place, ...change(place) }],
          })),
        ].filter((each) => writersOf(each).length === 0);
      });
    expect(untold(() => ({})).length).toBeGreaterThan(50);
    expect(untold((was) => ({ note: `${was.by}: ${was.note}` }))).toEqual([]);
    expect(untold(() => ({ by: 'Joseph Bates' }))).toEqual([]);
  });

  test('another’s words are spoken of only where the quoted work’s title names him, and a work named is one quoted', () => {
    const told = toCome.flatMap((event) =>
      event.bearings
        .filter((bearing) => bearing.onWordsOf || bearing.inWork)
        .map((bearing) => ({ event, bearing })),
    );
    const caught = (change: (was: Bearing) => Partial<Bearing>) =>
      told.filter(({ event, bearing }) => {
        const { differs: _differs, ...bare } = event;
        return writersOf({ ...bare, bearings: [{ ...bearing, ...change(bearing) }] }).length > 0;
      });
    const all = told.length;
    expect(all).toBeGreaterThan(5);
    expect(caught(() => ({}))).toEqual([]);
    expect(caught(() => ({ onWordsOf: 'S. N. Haskell' }))).toHaveLength(all);
    expect(caught((was) => ({ onWordsOf: was.by }))).toHaveLength(all);
    expect(caught(() => ({ inWork: 'Pemberton' }))).toHaveLength(all);
    expect(caught(() => ({ inWork: 'Mrs. E. G. White' }))).toHaveLength(all);
  });

  test('a writer left untold in a difference, told twice, or on no side of it, is caught', () => {
    const differences = toCome.flatMap((event) =>
      (event.differs ?? []).map((difference) => ({ event, difference })),
    );
    expect(differences.length).toBeGreaterThan(5);
    const alone = { bearings: [], lines: [], places: [] };
    for (const { event, difference } of differences) {
      const problemsWith = (says: Difference['says']) =>
        writersOf({ ...event, ...alone, differs: [{ ...difference, says }] });
      const pair = `${event.id}, ${difference.event}`;
      const [first] = difference.says;
      expect(first).toBeTruthy();
      if (!first) continue;
      for (const { by } of difference.says)
        expect(problemsWith(difference.says.filter((telling) => telling.by !== by))).toEqual([
          `${pair}: ${by} is on a side and not told`,
        ]);
      expect(problemsWith([...difference.says, first])).toEqual([
        `${pair}: ${first.by} is told twice`,
      ]);
      expect(problemsWith([...difference.says, { by: 'Josiah Litch', note: 'Neither.' }])).toEqual([
        `${pair}: Josiah Litch is on no side`,
      ]);
    }
  });

  test('no quotation is cut so that the “which” its order is read from hangs on other words than its writer’s', () => {
    expect(cutProblems(toCome, pulled)).toEqual([]);
  });

  test('a quotation cut at “when they are sealed”, so that the sealing and not the blessing would enable, is caught', () => {
    const withCut = toCome.map((event) => ({
      ...event,
      bearings: event.bearings.map((bearing) => ({
        ...bearing,
        quotes: bearing.quotes.map((quote) => {
          if (quote.ref !== 'AERS 226.1') return quote;
          return { ...quote, text: quote.text.replace(/^.*(?=when they are sealed)/, '') };
        }),
      })),
    }));
    expect(cutProblems(withCut, pulled)).toEqual([
      expect.stringContaining('AERS 226.1: cut inside what “which will enable them'),
    ]);
  });

  test('wherever Waggoner’s words on the times of refreshing stand, they say it is the blessing of the Spirit that is given', () => {
    const lists = toCome.flatMap((event) => [
      event.quotes,
      ...event.lines.map((line) => line.quotes),
      ...(event.places ?? []).map((place) => place.quotes),
      ...event.bearings.map((bearing) => bearing.quotes),
      ...(event.differs ?? []).flatMap((difference) =>
        difference.sides.map((side) => [side.quote]),
      ),
    ]);
    const shown = lists
      .map((quotes) => quotes.filter((quote) => quote.ref === 'AERS 226.1'))
      .filter((quotes) => quotes.length > 0)
      .map((quotes) => quotes.map((quote) => quote.text).join(' '));
    expect(shown.length).toBeGreaterThan(3);
    expect(shown.filter((text) => !text.includes('the blessing of the Spirit'))).toEqual([]);
  });

  test('of the texts on the sealing and the close of probation, two name the latter rain, and no more', () => {
    expect(
      passagesNaming(toCome, pulled, ['sealing', 'close-of-probation'], 'loud-cry').toSorted(),
    ).toEqual(['AERS 226.1', 'GC88 613.2']);
  });

  test('a pair whose texts are said to name no third event is caught when a pulled paragraph names it', () => {
    const [silent] = toCome.filter((event) => event.id === 'sealing');
    const bearing = silent?.bearings.find((each) =>
      each.quotes.some((quote) => quote.ref === 'S144 4.2'),
    );
    expect(silent && bearing).toBeTruthy();
    if (!silent || !bearing) return;
    const only = [
      { ...silent, bearings: [bearing] },
      ...toCome.filter((event) => event.id === 'loud-cry'),
    ];
    const pair = ['sealing', 'close-of-probation'] as const;
    expect(passagesNaming(only, pulled, pair, 'loud-cry')).toEqual([]);
    const saying = {
      ...pulled,
      paragraph: (work: string, ref: string) =>
        Option.map(pulled.paragraph(work, ref), (paragraph) => ({
          ...paragraph,
          text: `${paragraph.text} The latter rain falls.`,
        })),
    };
    expect(passagesNaming(only, saying, pair, 'loud-cry')).toEqual(['S144 4.2']);
  });

  const corpusOf = new Map(
    Object.entries(corpusForms).map(([stem, { searched, leftOut }]) => [
      stem,
      { searched: Object.keys(searched), leftOut: Object.keys(leftOut) },
    ]),
  );
  const formsOf = (term: SearchTerm): ReadonlyArray<string> => {
    const { searched, leftOut } = corpusOf.get(term.stem) ?? { searched: [], leftOut: [] };
    return [...searched, ...leftOut];
  };

  /** The words a term leaves out that the count of the corpus has as searched, or the other way about, and the forms of its own word it leaves out. */
  const leftOutProblems = (term: SearchTerm): ReadonlyArray<string> => {
    const counted = new Set(corpusOf.get(term.stem)?.leftOut);
    const out = new Set(excludedBy(term));
    return [
      ...[...out.symmetricDifference(counted)].map(
        (word) => `${term.stem}: ${word} is not as the corpus was searched`,
      ),
      ...ownFormsLeftOut(term, formsOf(term)).map(
        (word) => `${term.stem}: ${word} is a form of it`,
      ),
    ];
  };

  test('every word left out of the search is one the count of the whole corpus left out, and no form of the word searched for', () => {
    expect(searchTerms.flatMap(leftOutProblems)).toEqual([]);
  });

  test('any searched word of the corpus left out by name is caught, whatever paragraph holds it', () => {
    const without = (term: SearchTerm, word: string): SearchTerm => ({
      ...term,
      excluded: [...term.excluded, { reason: 'A name.', words: [word] }],
    });
    const searched = searchTerms.flatMap((term) =>
      (corpusOf.get(term.stem)?.searched ?? []).map((word) => ({ term, word })),
    );
    expect(searched.length).toBeGreaterThan(200);
    expect(
      searched.filter(({ term, word }) => leftOutProblems(without(term, word)).length === 0),
    ).toEqual([]);
    const forms = searched
      .filter(({ term, word }) =>
        ownFormsLeftOut(without(term, word), formsOf(term)).includes(word),
      )
      .map(({ word }) => word);
    expect(forms).toEqual(
      expect.arrayContaining([
        'sealeth',
        'probationers',
        'stationer',
        'ceaseth',
        'stepped',
        'filthiness',
      ]),
    );
  });

  test('every word of the searched works that begins with a stem is searched, or left out by name', () => {
    expect(searchTerms.map((term) => term.stem).toSorted()).toEqual(
      Object.keys(corpusForms).toSorted(),
    );
    const missed = searchTerms.flatMap((term) =>
      formsOf(term)
        .filter((word) => isSearchedBy(term, word) === excludedBy(term).includes(word))
        .map((word) => `${term.stem}: ${word}`),
    );
    expect(missed).toEqual([]);
  });

  test('a word left out of the search is a word of the works, left out once, with its reason, and is in no paragraph the sealing or the close of probation is drawn from', () => {
    const drawnFrom = toCome
      .flatMap((event) => event.bearings.map((bearing) => ({ from: event.id, bearing })))
      .filter(({ from, bearing }) =>
        [from, bearing.event].every((id) =>
          ['sealing', 'close-of-probation', 'michael-stands-up'].includes(id),
        ),
      )
      .flatMap(({ bearing }) => bearing.quotes)
      .map((quote) =>
        Option.match(pulled.paragraph(quote.work, quote.ref), {
          onNone: () => quote.text,
          onSome: ({ text }) => text,
        }),
      );
    const wrong = searchTerms.flatMap((term) => {
      const out = excludedBy(term);
      const used = new Set(drawnFrom.flatMap((text) => wordsWith(term.stem, text)));
      return [
        ...out.filter((word) => !formsOf(term).includes(word)),
        ...out.filter((word, index) => out.indexOf(word) !== index),
        ...out.filter((word) => used.has(word)),
        ...term.excluded.filter(({ reason }) => reason.trim().length < 6).map(() => term.stem),
        ...[...used].filter((word) => !formsOf(term).includes(word)),
      ].map((word) => `${term.stem}: ${word}`);
    });
    expect(wrong).toEqual([]);
  });

  test('every name the data has for the sealing, the close of probation and the standing up of Michael is one the search finds', () => {
    const finds = (name: string) =>
      searchPhrases.some((phrase) => name.toLowerCase().includes(phrase)) ||
      searchTerms.some((term) =>
        wordsWith(term.stem, name).some((word) => isSearchedBy(term, word)),
      );
    const names = toCome
      .filter((event) => ['sealing', 'close-of-probation', 'michael-stands-up'].includes(event.id))
      .flatMap((event) => event.names);
    expect(names.length).toBeGreaterThan(40);
    expect(names.filter((name) => !finds(name))).toEqual([]);
  });

  const readTwoWays = toCome.flatMap((event) =>
    event.bearings.filter((bearing) => bearing.alsoRead).map((bearing) => ({ event, bearing })),
  );

  test('words that can be read two ways stand on both sides, with the words for each, and their difference tells it', () => {
    expect(
      readTwoWays.flatMap(({ bearing }) => bearing.quotes.map((quote) => quote.ref)),
    ).toContain('EW 48.1');
    expect(otherReadingProblems(toCome, orderWords)).toEqual([]);
    expect(untoldReadings(toCome)).toEqual([]);
    expect(differenceProblems(toCome)).toEqual([]);
  });

  test('words read two ways, drawn under one side alone, are caught', () => {
    expect(readTwoWays.length).toBeGreaterThan(0);
    for (const { event, bearing } of readTwoWays) {
      for (const relation of relationsOf(bearing)) {
        const oneSided = toCome.map((each) => ({
          ...each,
          differs: (each.differs ?? []).map((difference) => ({
            ...difference,
            sides: difference.sides.filter(
              (side) =>
                side.relation !== relation ||
                !bearing.quotes.some((quote) => isSameQuote(quote, side.quote)),
            ),
          })),
        }));
        expect(differenceProblems(oneSided)).toContain(
          `${event.id}, ${bearing.event}: no side is ${bearing.by}'s ${relation}`,
        );
      }
      const { differs: _event, ...bare } = event;
      const other = toCome.find((each) => each.id === bearing.event);
      expect(other).toBeTruthy();
      if (!other) continue;
      const { differs: _other, ...rest } = other;
      const alone = [
        { ...bare, bearings: [bearing] },
        { ...rest, bearings: [] },
      ];
      expect(openingOrder(alone).differ(event.id, other.id)).toBe(true);
      expect(openingOrder(alone).together(event.id, other.id)).toBe(false);
      expect(openingOrder(alone).opensFirst(event.id, other.id)).toBe(false);
    }
  });

  test('a second reading that is the first again, not in the quotations, or with no word of its order is caught', () => {
    const [found] = readTwoWays;
    expect(found).toBeTruthy();
    if (!found) return;
    const withOther = (alsoRead: NonNullable<Bearing['alsoRead']>) =>
      otherReadingProblems(
        [{ ...found.event, bearings: [{ ...found.bearing, alsoRead }] }],
        orderWords,
      );
    const words = found.bearing.alsoRead?.words ?? '';
    expect(withOther({ relation: found.bearing.relation, words })).toContain(
      `${found.event.id}, ${found.bearing.event}, ${found.bearing.by}: it is read the same way twice`,
    );
    expect(withOther({ relation: 'before', words: 'before the sealing' })).toHaveLength(1);
    expect(withOther({ relation: 'before', words: 'will pardon all' })).toHaveLength(1);
  });

  test('a bearing drawn from two passages, or from two writers, is caught', () => {
    const [quote] = toCome[0]?.quotes ?? [];
    expect(quote).toBeTruthy();
    if (!quote) return;
    const at = (ref: string, by = quote.by) => ({ ...quote, ref, by });
    expect(isOnePassage(quote.by, [at('GC88 613.1'), at('GC88 613.2')])).toBe(true);
    expect(isOnePassage(quote.by, [at('GC88 613.2'), at('GC88 613.2')])).toBe(true);
    expect(isOnePassage(quote.by, [at('GC88 613.1'), at('GC88 613.3')])).toBe(false);
    expect(isOnePassage(quote.by, [at('GC88 613.1'), at('GC88 614.1')])).toBe(false);
    expect(isOnePassage(quote.by, [at('GC88 613.1'), { ...at('GC88 613.2'), work: 'ew' }])).toBe(
      false,
    );
    expect(isOnePassage(quote.by, [at('GC88 613.1'), at('GC88 613.2', 'probe')])).toBe(false);
    expect(isOnePassage(quote.by, [])).toBe(false);
  });

  test("every name of an event is a pioneer's, in the event's quotations, and names no other", () => {
    expect(nameProblems(toCome)).toEqual([]);
  });

  test('no order is read through an event the pioneers place differently against the first', () => {
    const opens = (events: ReadonlyArray<ToComeEvent>) =>
      openingOrder(events).opensFirst('loud-cry', 'king-of-the-north');
    const isDisputed = (id: string, other: string) =>
      [id, other].toSorted().join(' ') === 'loud-cry sealing';
    const undisputed = toCome.map((event) => ({
      ...event,
      bearings: event.bearings.filter((bearing) => !isDisputed(event.id, bearing.event)),
    }));
    expect(openingOrder(toCome).differ('loud-cry', 'sealing')).toBe(true);
    expect(opens(undisputed)).toBe(true);
    expect(opens(toCome)).toBe(false);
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

  test("every event runs on a line a pioneer's words place it on, and the note says no more than they do", () => {
    expect(toCome.flatMap(lineProblems)).toEqual([]);
    expect(
      [...new Set(toCome.flatMap((event) => event.lines.map((line) => line.line)))].toSorted(),
    ).toEqual(['church', 'heaven', 'satan', 'world']);
  });

  test('an event on no line, on one twice, or with a line or a name no quotation gives is caught', () => {
    const [first] = toCome;
    const [line] = first?.lines ?? [];
    expect(first && line).toBeTruthy();
    if (!first || !line) return;
    expect(lineProblems({ ...first, lines: [] })).toEqual([`${first.id}: on no line`]);
    expect(lineProblems({ ...first, lines: [line, line] })).toEqual([
      `${first.id}: on one line twice`,
    ]);
    expect(lineProblems({ ...first, lines: [{ ...line, quotes: [] }] })).toEqual([
      `${first.id}: no quotation for: ${line.note}`,
    ]);
    const note = 'Seen in Babylon.';
    expect(lineProblems({ ...first, lines: [{ ...line, note }] })).toEqual([
      `${first.id}: Seen is not said: ${note}`,
      `${first.id}: Babylon is not said: ${note}`,
    ]);
  });

  test('every place is one a pioneer names, and a point on the map stands inside its degrees with its reference', () => {
    const placed = toCome.flatMap((event) =>
      (event.places ?? []).map((place) => ({ event, place })),
    );
    expect(placed.length).toBeGreaterThan(0);
    expect(placed.flatMap(({ event, place }) => notedProblems(event, place))).toEqual([]);
    const points = placed.flatMap(({ place }) => Option.toArray(Option.fromUndefinedOr(place.at)));
    expect(
      points
        .filter(
          (point) =>
            Math.abs(point.latitude) > 90 ||
            Math.abs(point.longitude) > 180 ||
            !point.reference.startsWith('https://'),
        )
        .map((point) => point.name),
    ).toEqual([]);
  });

  test('where the pioneers place two events differently both stand as bearings, and the event says so in their words', () => {
    expect(differenceProblems(toCome)).toEqual([]);
    expect(toCome.flatMap((event) => event.differs ?? []).length).toBeGreaterThan(0);
  });

  test('bearings that differ unrecorded, and a difference no bearings give, are caught', () => {
    const [first, next] = toCome;
    expect(first && next).toBeTruthy();
    if (!first || !next) return;
    const { differs: _first, ...one } = first;
    const { differs: _next, ...two } = next;
    const bearing = { by: 'probe', note: 'probe', quotes: [], event: two.id };
    const before = { ...bearing, relation: 'before' as const };
    const together = { ...bearing, relation: 'at the same time' as const };
    const second = { ...two, bearings: [] };
    expect(differenceProblems([{ ...one, bearings: [before, together] }, second])).toContain(
      `${one.id}, ${two.id}: the bearings differ and no event says so`,
    );
    const differs = [{ event: two.id, says: [{ by: 'probe', note: 'probe' }], sides: [] }];
    expect(differenceProblems([{ ...one, bearings: [before], differs }, second])).toEqual([
      `${one.id}, ${two.id}: the bearings do not differ`,
    ]);
    const against = { ...bearing, relation: 'after' as const };
    expect(orderProblems([{ ...one, bearings: [against, together] }, second])).toEqual([
      `${one.id} after ${two.id}: the order has it before`,
    ]);
  });

  test("a side of a difference no bearing gives, and a line with another event's words, are caught", () => {
    const event = toCome.find((each) => each.id === 'sealing');
    const [difference, ...rest] = event?.differs ?? [];
    const [side, ...others] = difference?.sides ?? [];
    const [line] = event?.lines ?? [];
    const rain = toCome.find((each) => each.id === 'loud-cry')?.lines[0]?.quotes ?? [];
    expect(event && difference && side && line && rain.length > 0).toBeTruthy();
    if (!event || !difference || !side || !line) return;
    const withSides = (sides: Difference['sides']) =>
      differenceProblems(
        toCome.map((each) => {
          if (each !== event) return each;
          return { ...event, differs: [{ ...difference, sides }, ...rest] };
        }),
      );
    expect(withSides(others)).toHaveLength(1);
    expect(withSides([{ ...side, relation: opposite(side.relation) }, ...others])).toHaveLength(2);
    expect(lineProblems({ ...event, lines: [{ ...line, quotes: rain }] })).toContain(
      `sealing: its church line has other words: ${rain[0]?.text}`,
    );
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

const decodeChapter = Schema.decodeUnknownExit(StoryChapter, { onExcessProperty: 'error' });

/** Every quotation a chapter of the story carries. */
const chapterQuotes = (chapter: StoryChapter): ReadonlyArray<Quote> =>
  chapter.lines.flatMap((line) => line.quotes);

/** Every Scripture a chapter of the story carries. */
const chapterScriptures = (chapter: StoryChapter): ReadonlyArray<Scripture> =>
  chapter.lines.flatMap((line) => line.scriptures);

/** Whether a line of the story rests on a quotation or a Scripture. */
const grounded = (line: StoryLine) => line.quotes.length + line.scriptures.length > 0;

/** A chapter with nothing quoted, or a why line tied to no quotation or Scripture. */
const groundProblems = (chapters: ReadonlyArray<StoryChapter>): ReadonlyArray<string> =>
  chapters.flatMap((chapter) => [
    ...[`${chapter.id}: no quotation or Scripture`].filter(() => !chapter.lines.some(grounded)),
    ...chapter.lines
      .filter((line) => line.kind === 'why' && !grounded(line))
      .map((line) => `${chapter.id}: why with no source: ${line.text}`),
  ]);

/** Where a chapter stands, as a year of the astronomical count, or none before the earth. */
const startOf = (chapter: StoryChapter) =>
  Option.map(Option.fromUndefinedOr(chapter.at), (at) => astronomical(at.start.year, at.start.era));

/**
 * What is wrong with the story's order: a chapter before the earth after a dated one, a chapter that starts before
 * the one ahead of it, a year after 1844, or a last dated chapter that is not at 1844.
 */
const storyOrderProblems = (chapters: ReadonlyArray<StoryChapter>): ReadonlyArray<string> => {
  const problems: string[] = [];
  let last = Option.none<number>();
  for (const chapter of chapters) {
    const start = startOf(chapter);
    if (Option.isNone(start) && Option.isSome(last))
      problems.push(`${chapter.id}: undated after a dated chapter`);
    if (Option.isSome(start) && Option.isSome(last) && start.value < last.value)
      problems.push(`${chapter.id}: starts before the chapter ahead of it`);
    const years = Option.match(Option.fromUndefinedOr(chapter.at), {
      onNone: () => [],
      onSome: (at) =>
        [at.start, ...Option.toArray(Option.fromUndefinedOr(at.end))].map((year) =>
          astronomical(year.year, year.era),
        ),
    });
    if (years.some((year) => year > 1844)) problems.push(`${chapter.id}: a year after 1844`);
    if (Option.isSome(start)) last = start;
  }
  if (!Option.contains(last, 1844)) problems.push('the last dated chapter is not at 1844');
  return problems;
};

/** A year after 1844 in a chapter's own words. */
const storyLaterYears = (chapter: StoryChapter): ReadonlyArray<string> =>
  [chapter.title, ...chapter.lines.map((line) => line.text)].flatMap((text) =>
    [...text.matchAll(/\b(18\d\d|19\d\d|20\d\d)\b/g)]
      .map((found) => found[1] ?? '')
      .filter((year) => Number(year) > 1844),
  );

/** A work a chapter quotes that has no year, or one printed after 1890. */
const lateWorks = (chapter: StoryChapter): ReadonlyArray<string> =>
  chapterQuotes(chapter).flatMap((quote) => {
    const year = Option.fromUndefinedOr(workById.get(quote.work)?.year);
    if (Option.isNone(year)) return [`${chapter.id}: ${quote.work} has no year`];
    if (year.value > 1890) return [`${chapter.id}: ${quote.work} printed ${year.value}`];
    return [];
  });

/** The words of a text: runs of letters, digits and apostrophes. */
const wordsOf = (text: string): ReadonlyArray<string> =>
  text.replace(/[\u2018\u2019]/g, "'").match(/[A-Za-z0-9']+/g) ?? [];

/**
 * Syllables in a word: a number one a digit, an abbreviation in capitals one a letter, any other word its groups of
 * vowels, less a silent final e or es and ed, and never fewer than one.
 */
const syllablesOf = (word: string): number => {
  if (/\d/.test(word)) return word.replace(/\D/g, '').length;
  if (/^[A-Z]{2,}$/.test(word)) return word.length;
  const lower = word.toLowerCase().replace(/[^a-z]/g, '');
  if (lower.length <= 3) return 1;
  const stem = lower.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  return Math.max(1, (stem.match(/[aeiouy]{1,2}/g) ?? []).length);
};

/** The US school grade of a text by the Flesch-Kincaid formula, its sentences ended by a full stop, ! or ?. */
const fleschKincaid = (text: string): number => {
  const words = wordsOf(text);
  const sentences = text.split(/[.!?]+(?:\s|$)/).filter((sentence) => wordsOf(sentence).length > 0);
  const syllables = words.reduce((sum, word) => sum + syllablesOf(word), 0);
  return 0.39 * (words.length / sentences.length) + 11.8 * (syllables / words.length) - 15.59;
};

/** A chapter's own words, quotations excluded. */
const ownText = (chapter: StoryChapter) => chapter.lines.map((line) => line.text).join(' ');

/** A chapter whose own words are fewer than 40 or more than 90, or read above the eighth grade. */
const plainProblems = (chapter: StoryChapter): ReadonlyArray<string> => {
  const text = ownText(chapter);
  const count = wordsOf(text).length;
  const grade = fleschKincaid(text);
  return [
    ...[`${chapter.id}: ${count} words`].filter(() => count < 40 || count > 90),
    ...[`${chapter.id}: grade ${grade.toFixed(1)}`].filter(() => grade > 8),
  ];
};

const lightable = new Set([...linkable, ...toCome.map((event) => event.id)]);

/** A record a chapter lights that does not exist, and each period or chart-element group no chapter lights. */
const coverageProblems = (chapters: ReadonlyArray<StoryChapter>): ReadonlyArray<string> => {
  const lit = new Set(chapters.flatMap((chapter) => chapter.lights));
  const groups = new Set(
    chartElements.filter((element) => lit.has(element.id)).map((element) => element.group),
  );
  return [
    ...chapters.flatMap((chapter) =>
      chapter.lights.filter((id) => !lightable.has(id)).map((id) => `${chapter.id} -> ${id}`),
    ),
    ...periods.filter((period) => !lit.has(period.id)).map((period) => `period ${period.id} unlit`),
    ...[...new Set(chartElements.map((element) => element.group))]
      .filter((group) => !groups.has(group))
      .map((group) => `group ${group} unlit`),
  ];
};

describe('the story, oldest first', () => {
  test('every chapter is what its schema says, with no key the schema does not declare', () => {
    expect(
      story
        .filter((chapter) => Exit.isFailure(decodeChapter(chapter)))
        .map((chapter) => chapter.id),
    ).toEqual([]);
  });

  test('ids are unique among the chapters', () => {
    const ids = story.map((chapter) => chapter.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test.each(story.map((chapter) => [chapter.id, chapter] as const))(
    '%s: every quotation is word for word in its paragraph, every Scripture in the KJV',
    (_, chapter) => {
      expect([
        ...chapterQuotes(chapter).flatMap(over.quoteProblems),
        ...chapterScriptures(chapter).flatMap(over.scriptureProblems),
      ]).toEqual([]);
    },
  );

  test('every chapter quotes a source, and every why is tied to a quotation or Scripture', () => {
    expect(groundProblems(story)).toEqual([]);
  });

  test('every record a chapter lights exists, and every period and chart-element group is lit', () => {
    expect(coverageProblems(story)).toEqual([]);
  });

  test('before the earth first with no year, then by start year, to 1844 and no later', () => {
    expect(storyOrderProblems(story)).toEqual([]);
    expect(
      story.flatMap((chapter) => storyLaterYears(chapter).map((year) => `${chapter.id}: ${year}`)),
    ).toEqual([]);
  });

  test('every work a chapter quotes was printed by 1890', () => {
    expect(story.flatMap(lateWorks)).toEqual([]);
  });

  test('each chapter says it in 40 to 90 words of our own, at or below the eighth grade', () => {
    expect(story.flatMap(plainProblems)).toEqual([]);
  });
});

describe('the law over the story', () => {
  const [first, second] = story;
  const dated = story.filter((chapter) => Option.isSome(Option.fromUndefinedOr(chapter.at)));
  const last = dated.at(-1);

  test('a chapter out of order, undated after a dated one, or after 1844 is caught', () => {
    expect(first && second && last).toBeTruthy();
    if (!first || !second || !last) return;
    expect(storyOrderProblems([...dated, first])).toContain(
      `${first.id}: undated after a dated chapter`,
    );
    expect(storyOrderProblems([last, ...dated.slice(0, 1)])).toContain(
      `${dated[0]?.id}: starts before the chapter ahead of it`,
    );
    const late = { ...last, at: { start: { year: 1845, era: 'AD' as const } } };
    expect(storyOrderProblems([...dated, late])).toContain(`${last.id}: a year after 1844`);
    expect(storyOrderProblems(dated.slice(0, -2))).toContain(
      'the last dated chapter is not at 1844',
    );
    expect(storyLaterYears({ ...last, title: 'In 1901' })).toEqual(['1901']);
  });

  test('a why with no source, a chapter with none, an unlit period and a missing record are caught', () => {
    expect(first).toBeTruthy();
    if (!first) return;
    const bare = { kind: 'why' as const, text: 'Because.', quotes: [], scriptures: [] };
    expect(groundProblems([{ ...first, lines: [bare] }])).toEqual([
      `${first.id}: no quotation or Scripture`,
      `${first.id}: why with no source: Because.`,
    ]);
    const unlit = periods[0]?.id ?? '';
    expect(
      coverageProblems(
        story.map((chapter) => ({
          ...chapter,
          lights: chapter.lights.filter((id) => id !== unlit),
        })),
      ),
    ).toEqual([`period ${unlit} unlit`]);
    expect(coverageProblems([{ ...first, lights: ['no-such'] }])).toContain(
      `${first.id} -> no-such`,
    );
  });

  test('a work printed after 1890 or with no year is caught', () => {
    expect(first).toBeTruthy();
    if (!first) return;
    const quote = { work: 'dar', ref: 'DAR 354.2', by: 'Uriah Smith', text: 'probe' };
    const undated = { ...quote, work: 'ew' };
    const line = { kind: 'what' as const, text: 'probe', quotes: [quote, undated], scriptures: [] };
    expect(lateWorks({ ...first, lines: [line] })).toEqual([
      `${first.id}: dar printed 1897`,
      `${first.id}: ew has no year`,
    ]);
  });

  test('the grade rises with long sentences and long words, and the word bounds hold', () => {
    expect(fleschKincaid('God made the earth. He saw that it was good.')).toBeLessThan(2);
    expect(
      fleschKincaid(
        'The indisputable chronological demonstration necessitates comprehensive consideration of interpretative methodology.',
      ),
    ).toBeGreaterThan(12);
    expect(syllablesOf('Babylon')).toBe(3);
    expect(syllablesOf('1844')).toBe(4);
    expect(first && plainProblems({ ...first, lines: first.lines.slice(0, 1) })).toEqual([
      `${first?.id}: ${wordsOf(first?.lines[0]?.text ?? '').length} words`,
    ]);
  });
});
