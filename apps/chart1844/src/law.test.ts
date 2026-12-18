import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, Equivalence, Option, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { loadSources, type Sources } from './corpus.ts';
import { periods, witnesses, works } from './data/index.ts';
import { endOf, lengthIn } from './reckon.ts';
import { Period, Witness, Work, type Quote, type Scripture } from './schema.ts';
import { paragraphNamed, quotedIn, wordCount } from './sources.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const sources = await Effect.runPromise(loadSources.pipe(Effect.provide(BunServices.layer)));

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
