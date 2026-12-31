import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, Option, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { loadSources } from '../../corpus.ts';
import { events } from '../events/index.ts';
import { periods, works } from '../index.ts';
import { landmarks } from '../landmarks/index.ts';
import { printsYear, referenceProblems, unless } from '../lives/check.ts';
import { astronomical } from '../../reckon.ts';
import { paragraphNamed } from '../../sources.ts';
import { answerOf, firstMonthInDoubt, hows } from './answers.ts';
import { calendarOf, civilOf, egyptianDay } from './calendar.ts';
import {
  citedProblems,
  differenceProblems,
  listedProblems,
  nightProblems,
  numberOf,
  unsaidProblems,
  yearProblems,
} from './check.ts';
import { bareProblems } from './bare.ts';
import { besideProblems, figureProblems, raisedFor } from './figures.ts';
import { holderProblems } from './holders.ts';
import { awaiting } from './awaiting.ts';
import { missing, nameless } from './neighbours.ts';
import { listed } from './pedersen.ts';
import { printed, standing } from './print.ts';
import { citing, readings } from './readings.ts';
import { replyProblems, unreadProblems } from './replies.ts';
import { rules } from './rules.ts';
import { runProblems } from './runs.ts';
import { statedProblems } from './stated.ts';
import { cited, spoken } from './cited.ts';
import { himself } from './speaking.ts';
import { unentered } from './unentered.ts';
import {
  claimVoiceProblems,
  differenceWitnesses,
  readingProblems,
  speakerProblems,
  twoMouths,
} from './speakers.ts';
import {
  claims,
  differences,
  eclipses,
  moons,
  observations,
  regnals,
  unanswering,
  years,
} from './index.ts';
import {
  Awaiting,
  Cites,
  Claim,
  type Day,
  type Ground,
  type Unentered as UnenteredEntry,
  Difference,
  Eclipse,
  Himself,
  Listed,
  LoneMoon,
  type Lunation,
  MoonYear,
  Nameless,
  Observation,
  Reading,
  Regnal,
  Rule,
  Unanswering,
  Unentered,
} from './schema.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const sources = await Effect.runPromise(loadSources.pipe(Effect.provide(BunServices.layer)));

/** The paragraphs the manifest counts in the works, the verses apart. */
const paragraphsHeld = sources.manifest
  .filter((entry) => sources.byWork.has(entry.work))
  .reduce((sum, entry) => sum + entry.paragraphs, 0);

/** Records with a text, and how many of them have had it read. */
const watched = <Told extends { readonly text: string }>(records: ReadonlyArray<Told>) => {
  const read = new Set<number>();
  const seen = records.map((record, index) => ({
    ...record,
    get text() {
      read.add(index);
      return record.text;
    },
  }));
  return { seen, count: () => read.size };
};

/** The sources, and how many of their paragraphs have had their text read. */
const watchedSources = () => {
  const works = [...sources.byWork].map(([work, all]) => ({ work, ...watched(all) }));
  return {
    seen: { ...sources, byWork: new Map(works.map(({ seen, work }) => [work, seen])) },
    count: () => works.reduce((sum, { count }) => sum + count(), 0),
  };
};

const strict = { onExcessProperty: 'error' } as const;
const bearable = {
  period: new Set(periods.map((each) => each.id)),
  landmark: new Set(landmarks.map((each) => each.id)),
  event: new Set(events.map((each) => each.id)),
};
const eclipseIds = new Set(eclipses.map((each) => each.id));
const observationIds = new Set(observations.map((each) => each.id));
const moonIds = new Set(moons.map((each) => each.id));

const TABLE = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
const NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** The weekday of a day by Sakamoto's table of the months, with no Julian day number: the Julian calendar to 1582, the Gregorian after. */
const weekdayByTable = (at: Day) => {
  const year = astronomical(at.year, at.era) - Number(at.month < 3) + 2800;
  const gregorian = Math.floor(year / 400) - Math.floor(year / 100);
  const leaps =
    Math.floor(year / 4) + { julian: -2, gregorian }[calendarOf(astronomical(at.year, at.era))];
  return NAMES[(year + leaps + (TABLE[at.month - 1] ?? 0) + at.day) % 7];
};

const lunarDays = (moon: Lunation): ReadonlyArray<Day> => [
  moon.newMoon.computed,
  moon.newMoon.catalogue,
  moon.crescent.evening,
  moon.fullMoon.computed,
  moon.fullMoon.catalogue,
  ...moon.days.flatMap((day) => [day.begins, day.day]),
];

describe('the witness of the sky', () => {
  test('every record is what its schema says, with no key it does not declare, and no id twice', () => {
    const decoded = [
      Schema.decodeExit(Schema.Array(Claim), strict)(claims),
      Schema.decodeExit(Schema.Array(Observation), strict)(observations),
      Schema.decodeExit(Schema.Array(Regnal), strict)(regnals),
      Schema.decodeExit(Schema.Array(Difference), strict)(differences),
      Schema.decodeExit(Schema.Array(Unanswering), strict)(unanswering),
      Schema.decodeExit(Schema.Array(Himself), strict)(himself),
      Schema.decodeExit(Schema.Array(Unentered), strict)(unentered),
      Schema.decodeExit(Schema.Array(Awaiting), strict)(awaiting),
      Schema.decodeExit(Schema.Array(Cites), strict)(citing),
      Schema.decodeExit(Schema.Array(Nameless), strict)(nameless),
      Schema.decodeExit(Schema.Array(Listed), strict)(listed),
      Schema.decodeExit(Schema.Array(Rule), strict)(rules),
      Schema.decodeExit(Schema.Array(Reading), strict)(readings),
      Schema.decodeExit(Schema.Array(Eclipse), strict)(eclipses),
      Schema.decodeExit(Schema.Array(MoonYear), strict)(years),
      Schema.decodeExit(Schema.Array(LoneMoon), strict)(moons),
    ];
    expect(decoded.map((exit) => exit._tag)).toEqual(decoded.map(() => 'Success'));
    const ids = [...claims, ...observations, ...regnals, ...differences, ...eclipses].map(
      (record) => record.id,
    );
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
  });

  test('every quotation and verse is word for word in its source, and every authority a claim names is in a paragraph it quotes', () => {
    const problems = [...claims, ...observations, ...regnals, ...rules].flatMap((record) =>
      citedProblems(sources, { scriptures: [], ...record }),
    );
    const answers = differences.flatMap((difference) =>
      citedProblems(sources, { quotes: difference.answers, scriptures: [] }),
    );
    const authorities = claims.flatMap((claim) => {
      const paragraphs = claim.quotes.flatMap((quote) =>
        Option.toArray(paragraphNamed(sources.byWork.get(quote.work) ?? [], quote.ref)),
      );
      return claim.authorities
        .filter((name) => !paragraphs.some((paragraph) => paragraph.text.includes(name)))
        .map((name) => `${claim.id}: ${name} is in none of its paragraphs`);
    });
    expect([...problems, ...answers, ...authorities]).toEqual([]);
  });

  test('every quotation is said by the writer whose words they are, with each who reprints him and the words that introduce him', () => {
    expect([
      ...spoken.flatMap(([id, quote]) => speakerProblems(sources, id, quote)),
      ...claims.flatMap(claimVoiceProblems),
      ...twoMouths(spoken.map(([, quote]) => quote)),
    ]).toEqual([]);
  });

  test('where the source marks no quotation, the speaker is the one read there, by words of the source that name him', () => {
    expect(readingProblems(sources, spoken, readings)).toEqual([]);
  });

  test('twelve words in a row that two quotations or an earlier work share are one speaker’s, or a reading names where they are the same', () => {
    const { seen, count } = watchedSources();
    expect(runProblems(spoken, readings, seen, works, citing)).toEqual([]);
    expect(count()).toBe(paragraphsHeld);
  });

  test('the same words are not named in a print that cites the earlier one: Hawley’s of December 1843 answers Litch’s, so the earlier is Litch’s though it has no year', () => {
    const held = new Set(['mwv1', 'prex1', 'signs-1843-winter']);
    const { byWork, ...rest } = sources;
    const seen = { ...rest, byWork: new Map([...byWork].filter(([work]) => held.has(work))) };
    const extract = readings.filter(({ work }) => work === 'mwv1');
    const said = spoken.filter(([, { work }]) => work === 'mwv1');
    const same = { work: 'signs-1843-winter', ref: 'HST December 20,  1843, page 147.7' };
    const named = extract.map((reading) => ({ ...reading, same }));
    expect(runProblems(said, extract, seen, works, citing)).toEqual([]);
    expect(
      runProblems(said, named, seen, works, citing).filter((each) => each.includes('PREX1 139.2')),
    ).toEqual([
      'MWV1 244.1, MWV1 246.5, MWV1 247.1, MWV1 247.2, MWV1 248.2: HST December 20,  1843, page 147.7 is named, and PREX1 139.2 is earlier',
    ]);
  });

  test('a text a paper printed once and three writers reprint is one witness with three reprints', () => {
    const canon = differences.filter((difference) => difference.id === 'canon-year-seven-and-457');
    const herald = canon
      .flatMap((difference) => differenceWitnesses(difference, claims))
      .filter((witness) => witness.by === 'The Advent Herald');
    expect(herald).toEqual([
      {
        by: 'The Advent Herald',
        claims: ['andrews-canon-457', 'smith-canon-457', 'loughborough-canon-457'],
        reprinters: ['John N. Andrews', 'Uriah Smith', 'John N. Loughborough'],
      },
    ]);
  });

  test('a page number the corpus leaves inside a sentence is printed as a page, and a number of the writer is left alone', () => {
    const told = spoken
      .map(([, quote]) => printed(quote))
      .flatMap((text) => text.match(/\S+ \[page \d+\] \S+/g) ?? []);
    expect([...new Set(told)].toSorted()).toEqual([
      'Longimanus [page 80] was',
      'computations [page 27] of',
      'contradiction [page 31] of',
      'found, [page 178] by',
      'his [page 62] commission',
    ]);
    expect(printed({ ref: 'HST April 3,  1844, page 69.3', text: 'with the 70 weeks' })).toBe(
      'with the 70 weeks',
    );
  });

  test('every date, weekday and year a claim states is asked of the tables, or the claim says why it is not', () => {
    expect(claims.flatMap(statedProblems)).toEqual([]);
  });

  test('every claim, observation and regnal record bears on a period, landmark or event of the page, and a claim appeals to observations that exist', () => {
    const problems = [...claims, ...observations, ...regnals].flatMap((record) =>
      record.bears
        .filter((bearing) => !bearable[bearing.kind].has(bearing.id))
        .map((bearing) => `${record.id}: no ${bearing.kind} ${bearing.id}`),
    );
    const unknown = claims.flatMap((claim) =>
      claim.observations
        .filter((id) => !observationIds.has(id))
        .map((id) => `${claim.id}: no observation ${id}`),
    );
    expect([...problems, ...unknown]).toEqual([]);
  });

  test('every claim is asked of the tables, or says why it is not', () => {
    expect(
      claims
        .filter((claim) => (claim.asks.length === 0) !== 'unasked' in claim)
        .map((claim) => claim.id),
    ).toEqual([]);
  });

  test('the year of our era a claim is set at is printed in its words or their reference, turned from their Julian period, or asked of the tables', () => {
    const unfounded = claims.filter(({ at, quotes, asks }) => {
      if (!at) return false;
      const period = 4713 + astronomical(at.year, at.era);
      const printed = [{ text: quotes.map((quote) => `${quote.text} ${quote.ref}`).join(' ') }];
      return !(
        printsYear(printed, { year: at.year }) ||
        printsYear(printed, { year: period }) ||
        asks.some((asked) => 'year' in asked && asked.year === at.year)
      );
    });
    expect(unfounded.map((claim) => claim.id)).toEqual([]);
  });

  test('every observation has a reference read for it, and its eclipses and moon are in the tables', () => {
    const problems = observations.flatMap((observation) => [
      ...unless(observation.references.length > 0, `${observation.id}: no reference`),
      ...observation.references.flatMap((reference) =>
        referenceProblems(observation.id, reference),
      ),
      ...observation.eclipses
        .filter((id) => !eclipseIds.has(id))
        .map((id) => `${observation.id}: no eclipse ${id}`),
      ...[observation.moon ?? 'dark-day-1780']
        .filter((id) => !moonIds.has(id))
        .map((id) => `${observation.id}: no moon ${id}`),
    ]);
    const others = [...regnals, ...differences].flatMap((record) =>
      record.references.flatMap((reference) => referenceProblems(record.id, reference)),
    );
    expect([...problems, ...others]).toEqual([]);
  });

  test("every computed eclipse and moon agrees with NASA's catalogue row beside it", () => {
    const minutes = (at: { readonly time: string }) => {
      const [hour = 0, minute = 0] = at.time.split(':').map(Number);
      return hour * 60 + minute;
    };
    const eclipsed = eclipses.flatMap((eclipse) => {
      const { catalogue, greatest } = eclipse;
      const shift =
        (numberOf(greatest) - numberOf(catalogue.greatest)) * 1440 +
        minutes(greatest) -
        minutes(catalogue.greatest);
      if (eclipse.kind === 'solar')
        return unless(Math.abs(shift) <= 300, `${eclipse.id}: ${shift} minutes apart`);
      const listed = catalogue.type.replace(/^T.*/, 'total').replace(/^P.*/, 'partial');
      return [
        ...unless(
          Math.abs(shift) <= 5 && Math.abs(Math.abs(shift) - (eclipse.apart ?? Infinity)) <= 1,
          `${eclipse.id}: ${shift} minutes apart, recorded ${eclipse.apart}`,
        ),
        ...unless(eclipse.type === listed, `${eclipse.id}: ${eclipse.type}, listed ${listed}`),
        ...unless(
          Math.abs(eclipse.covered / 100 - catalogue.magnitude) <= 0.02,
          `${eclipse.id}: ${eclipse.covered} hundredths, listed ${catalogue.magnitude}`,
        ),
        ...unless(
          Math.abs((eclipse.minutes ?? 0) - (catalogue.minutes ?? 0)) <= 4,
          `${eclipse.id}: ${eclipse.minutes} minutes, listed ${catalogue.minutes}`,
        ),
      ];
    });
    const phases = [
      ...years.flatMap((row) =>
        [...row.spring, ...row.autumn].flatMap((moon) => [moon.newMoon, moon.fullMoon]),
      ),
      ...moons.map((moon) => moon.moon),
    ];
    const apart = phases.flatMap(({ computed, catalogue }) => {
      const shift =
        (numberOf(computed) - numberOf(catalogue)) * 1440 + minutes(computed) - minutes(catalogue);
      return unless(
        Math.abs(shift) <= 8,
        `${computed.year} ${computed.era} ${computed.month}/${computed.day}: ${shift} minutes apart`,
      );
    });
    expect([...eclipsed, ...apart]).toEqual([]);
  });

  test('every weekday agrees with a formula that uses no Julian day number', () => {
    const days = [
      ...eclipses.flatMap((eclipse) => [
        eclipse.greatest,
        eclipse.catalogue.greatest,
        eclipse.sight.local,
      ]),
      ...years.flatMap((row) => [
        row.equinox,
        ...[...row.spring, ...row.autumn].flatMap(lunarDays),
      ]),
      ...moons.flatMap((moon) => [
        moon.moon.computed,
        moon.moon.catalogue,
        ...moon.days.flatMap((day) => [day.begins, day.day]),
      ]),
    ];
    expect(days.length).toBeGreaterThan(500);
    expect(
      days
        .filter((day) => weekdayByTable(day) !== day.weekday)
        .map((day) => `${day.year} ${day.era} ${day.month}/${day.day} ${day.weekday}`),
    ).toEqual([]);
  });

  test('the passover tables are complete for each year A.D. 26 to 36 and for 1844, each day counted from the crescent', () => {
    const wanted = [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 1844];
    expect(
      wanted.filter((year) => !years.some((row) => row.year === year && row.era === 'AD')),
    ).toEqual([]);
    expect(years.flatMap(yearProblems)).toEqual([]);
    expect(years.filter(firstMonthInDoubt).map((row) => row.year)).toEqual([26]);
    expect(
      years
        .filter((row) => row.year === 1844)
        .flatMap((row) => row.autumn.map((moon) => moon.month)),
    ).toEqual(['equinox', 'barley']);
  });

  test("every eclipse dated by a king's year falls on the night Ptolemy's Egyptian calendar gives", () => {
    expect(observations.flatMap((observation) => nightProblems(observation, eclipses))).toEqual([]);
    expect(observations.filter((observation) => observation.egyptian).length).toBe(11);
  });

  test('the reference of the eclipse of year 31 of Darius says what the lines of its page print, the year 256 of Nabonassar among them', () => {
    expect(listed.map((each) => each.observation)).toEqual(
      observations
        .filter(({ egyptian }) => 'printed' in (egyptian ?? {}))
        .map((observation) => observation.id),
    );
    expect(listed.flatMap((each) => listedProblems(each, observations))).toEqual([]);
  });

  test('the seventh Egyptian year of Artaxerxes and the papyrus of his accession stand where the calendar puts them', () => {
    const year = (nabonassar: number) => 1 - civilOf(egyptianDay(nabonassar, 1, 1)).year;
    const seventh = regnals.find((record) => record.id === 'egyptian-year')?.seventh;
    expect(seventh).toEqual({ from: year(290), to: year(291) });
    const kislev = moons.filter((moon) => moon.id === 'kislev-465bc').flatMap((moon) => moon.days);
    expect(kislev.map((day) => [day.number, numberOf(day.begins)])).toEqual([
      [18, egyptianDay(284, 1, 17)],
    ]);
  });

  test('a difference is recorded wherever a claim and the computed tables disagree, and nowhere else', () => {
    expect(differenceProblems(claims, differences)).toEqual([]);
  });

  test('every answer is one claim’s committed reply, by words of its quotation that name what is asked and give the side it is said to give', () => {
    expect(replyProblems(claims, differences, unanswering)).toEqual([]);
  });

  test('every claim that asks the tables what a difference asks, or names it with a figure, replies to it or is set aside with what its words lack, and no other is set aside', () => {
    expect(unreadProblems(claims, differences, unanswering)).toEqual([]);
  });

  test('every answer whose sentence shows another holder of its figure reports him, or is set down as the speaker’s own with why', () => {
    expect(holderProblems(claims, differences, sources, himself)).toEqual([]);
  });

  test('every paragraph held that names what a difference asks and gives a figure of its kind is quoted for it, or set down as read with why it is not entered', () => {
    const { seen, count } = watchedSources();
    const unnamed = watched(nameless);
    expect(
      figureProblems(raisedFor(claims, differences, seen, unnamed.seen), unentered, awaiting),
    ).toEqual([]);
    expect([count(), unnamed.count()]).toEqual([paragraphsHeld, nameless.length]);
  });

  test('a year given for the king’s seventh year, with no word of how it is counted, is entered under its holder and never left out for being bare', () => {
    const { seen, count } = watchedSources();
    const raised = raisedFor(claims, differences, sources, nameless);
    expect(bareProblems(raised, differences, unentered, unanswering, seen)).toEqual([]);
    expect(count()).toBeGreaterThan(0);
    const to = 'seventh-year-autumn-457-or-458';
    const browne = { work: 'herald-1844-autumn', ref: 'HST January 15,  1845, page 178.10' };
    const without = claims.filter(({ id }) => id !== 'brown-browne-459');
    const unsaid = differences.map((each) => ({
      ...each,
      answers: each.answers.filter(({ ref }) => ref !== browne.ref),
      sides: { ...each.sides, neither: each.sides.neither.filter((word) => word !== '459') },
    }));
    const left = raisedFor(without, unsaid, sources, nameless);
    const filed = (entry: Partial<UnenteredEntry>) => [
      ...unentered.filter(({ ref }) => ref !== browne.ref),
      { ...browne, to: [to], why: 'It gives B. C. 459 for the seventh year by Browne.', ...entry },
    ];
    const told = (entry: Partial<UnenteredEntry>) =>
      bareProblems(left, unsaid, filed(entry), unanswering, sources);
    const why =
      'It gives B. C. 459 for the seventh year by Browne, and does not say when the king’s year began.';
    const unfounded = `${to}: ${browne.work} ${browne.ref} gives b. c. 459, b. c. 464 for the king’s year, and is neither entered under its holder nor left out by its own words`;
    expect(told({})).toEqual([unfounded]);
    expect(told({ why })).toEqual([
      `${to}: ${browne.ref} is left out for what makes a year bare: ${why}`,
      unfounded,
    ]);
    const text = 'fell in the year B. C. 459:';
    const grounds: ReadonlyArray<Ground> = [
      { _tag: 'Canon', ref: browne.ref, text },
      { _tag: 'Asks', text },
      { _tag: 'Counted', text },
      { _tag: 'Other', text },
    ];
    expect(grounds.map((ground) => told({ ground }))).toEqual(
      grounds.map(() => [
        `${to}: ${browne.work} ${browne.ref}: "${text}" is no ground to leave its year out`,
      ]),
    );
  });

  test('a figure that awaits entry is a third state, neither quoted nor set down as read and not entered', () => {
    const at = { work: 'sdp', ref: 'SDP 170.3', to: 'seventh-year-autumn-457-or-458' };
    const raised = [{ ...at, quoted: false, left: ['457 b. c', '171'], sided: ['457'] }];
    const waits = {
      ...at,
      figures: ['457 b. c'],
      holder: 'Humphrey Prideaux',
      why: 'Its reading is not agreed.',
    };
    const page = { ...at, to: [at.to], besides: ['171'], why: 'The figure left is a page number.' };
    const key = `${at.to}: ${at.work} ${at.ref}`;
    expect(figureProblems(raised, [page], [waits])).toEqual([]);
    expect(figureProblems(raised, [], [waits])).toEqual([
      `${key} holds 171, neither entered nor awaiting entry nor set down as read`,
    ]);
    expect(
      figureProblems(raised, [{ ...page, besides: ['457 b. c', '171'] }], [waits]).length,
    ).toBeGreaterThan(0);
    expect(figureProblems(raised, [page], [{ ...waits, figures: ['457 b. c', '171'] }])).toEqual([
      `${key} awaits entry, and is set down as read`,
    ]);
    expect(figureProblems([], [], [waits])).toEqual([`${key} is listed, and nothing raises it`]);
    const filed = { ...at, to: [at.to], why: 'It gives 457 B. C., and is not yet entered.' };
    expect(figureProblems(raised, [filed], [])).toEqual([
      `${at.ref} is set down as read, and only awaits entry: ${filed.why}`,
    ]);
  });

  test('a figure of his calculation, with no verb of telling and no name, still shows another holder', () => {
    const his = claims
      .filter(({ id }) => id === 'signs-ferguson-twenty-years')
      .map((claim) => ({
        ...claim,
        replies: (claim.replies ?? []).map(({ says, side, to }) => ({ says, side, to })),
      }));
    expect(holderProblems(his, differences, sources, [])).toEqual([
      'full-moon-of-33-friday-or-thursday: signs-ferguson-twenty-years HST December 5,  1843, page 133.19: "His calculation" may give the figure to another, and it neither reports him nor is said to speak for himself',
    ]);
  });

  test('Everts is shown handing on the 445 of the preacher he writes against, in his own words', () => {
    const told = claims
      .filter(({ id }) => id === 'everts-preacher-445')
      .flatMap(({ replies = [] }) => replies)
      .map((reply) => standing(reply, false));
    expect(told).toEqual([
      'Handed on, with the tables, the figure not the writer’s own but as he has it from “a preacher”, and he writes against it: “The strong delusion is going through Maine, N. H., Mass. and part of Conn., like fire in stubble, as one of its advocates told me;”, read on from “Let us examine this new doctrine in part, as far as I learned from a preacher of it.”',
    ]);
  });

  test('the paragraph before and the one after each paragraph cited are held, or kept by their id where they have no reference', () => {
    expect(besideProblems(cited, sources, nameless, missing)).toEqual([]);
  });

  test('every name and number our sentences give is in the words, verses, references or computed figures of the record', () => {
    const problems = [
      ...claims.flatMap((claim) =>
        unsaidProblems(claim.id, [claim.what, claim.fixes], {
          quotes: claim.quotes,
          scriptures: claim.scriptures,
        }),
      ),
      ...observations.flatMap((observation) =>
        unsaidProblems(
          observation.id,
          [observation.name, observation.what, observation.dated, observation.differs ?? ''],
          {
            ...observation,
            found: Option.toArray(
              Option.map(Option.fromUndefinedOr(observation.egyptian), (at) => `year ${at.year}`),
            ),
          },
        ),
      ),
      ...regnals.flatMap((record) =>
        unsaidProblems(record.id, [record.name, record.what, record.fixes], record),
      ),
      ...differences.flatMap((difference) => {
        const own = claims.filter((claim) => difference.of.some((each) => each.claim === claim.id));
        return unsaidProblems(difference.id, [difference.question, difference.computed], {
          quotes: [...difference.answers, ...own.flatMap((claim) => claim.quotes)],
          references: difference.references,
          found: own.flatMap((claim) =>
            claim.asks.flatMap((asked) => [answerOf(asked).found, hows[asked._tag]]),
          ),
        });
      }),
    ];
    expect(problems).toEqual([]);
  });
});
