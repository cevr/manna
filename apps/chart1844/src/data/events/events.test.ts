import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, Match, Option, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { loadSources } from '../../corpus.ts';
import { periods } from '../index.ts';
import {
  axisProblems,
  edgeOf,
  present,
  printsYear,
  quoteProblems,
  referenceProblems,
  scriptureProblems,
  unless,
} from '../lives/check.ts';
import { lives, steps } from '../lives/index.ts';
import { BibleEvent } from '../lives/schema.ts';
import { events } from './index.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const sources = await Effect.runPromise(loadSources.pipe(Effect.provide(BunServices.layer)));

const periodById = new Map(periods.map((period) => [period.id, period]));
const stepById = new Map(steps.map((step) => [step.id, step]));
const eventById = new Map(events.map((event) => [event.id, event]));

/** The events the owner named, by id. */
const named = [
  'flood',
  'babel',
  'call-of-abraham',
  'jacob-into-egypt',
  'exodus',
  'sinai',
  'into-canaan',
  'saul',
  'david',
  'temple-built',
  'kingdom-divided',
  'samaria-falls',
  'jerusalem-falls',
  'decree-of-cyrus',
  'temple-rebuilt',
  'decree-of-darius',
  'decree-of-artaxerxes',
  'malachi',
  'birth-of-christ',
  'baptism',
  'cross',
  'pentecost',
  'stephen',
  'jerusalem-ad-70',
  'patmos',
];

describe("the Bible's events on the axis", () => {
  test('every event is what its schema says, with no key it does not declare', () => {
    expect(
      events
        .filter(
          (event) =>
            Schema.decodeExit(BibleEvent, { onExcessProperty: 'error' })(event)._tag === 'Failure',
        )
        .map((event) => event.id),
    ).toEqual([]);
  });

  test('ids are unique beside the lives and the rows of the table', () => {
    const ids = [...events, ...lives, ...steps].map((record) => record.id);
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
  });

  test('every event the owner named is here', () => {
    const ids = new Set(events.map((event) => event.id));
    expect(named.filter((id) => !ids.has(id))).toEqual([]);
  });

  test('every year on the axis is the year of the era its year from creation gives, oldest first, none after 1844', () => {
    expect(events.flatMap((event) => axisProblems(event.id, event.at))).toEqual([]);
    const order = events.map((event) => event.at.am);
    expect(order).toEqual(order.toSorted((a, b) => a - b));
    expect(events.filter((event) => event.at.am > 4157 + 1844).map((event) => event.id)).toEqual(
      [],
    );
  });

  test('an event a period draws takes its year from that period', () => {
    const problems = events.flatMap((event) => {
      if (!event.period) return [];
      const period = periodById.get(event.period.period);
      if (!period) return [`${event.id}: no period ${event.period.period}`];
      const at = edgeOf(period, event.period.role);
      return unless(
        at.year === event.at.year && at.era === event.at.era,
        `${event.id}: ${event.at.year} ${event.at.era} is not ${at.year} ${at.era}`,
      );
    });
    expect(problems).toEqual([]);
  });

  test("every other event's year is printed in a quotation of its source, or follows from a row of Miller's table", () => {
    const problems = events.flatMap((event) => {
      if (event.period) return [];
      const reckoned = event.reckoned;
      if (reckoned) {
        const base = Match.value(reckoned).pipe(
          Match.when({ step: Match.string }, (row) =>
            present(stepById.get(row.step)?.[row.edge].am),
          ),
          Match.orElse((earlier) => present(eventById.get(earlier.event)?.at.am)),
        );
        return Option.match(base, {
          onNone: () => [`${event.id}: reckoned from nothing in hand`],
          onSome: (from) =>
            unless(
              from + reckoned.plus === event.at.am,
              `${event.id}: reckoned A.M. ${from + reckoned.plus}, not ${event.at.am}`,
            ),
        });
      }
      return unless(
        printsYear(event.quotes, event.at),
        `${event.id}: no quotation prints A.M. ${event.at.am}`,
      );
    });
    expect(problems).toEqual([]);
  });

  test('every quotation is found word for word in the committed sources, and every verse in the KJV', () => {
    const quotes = events.flatMap((event) => [
      ...event.quotes,
      ...event.readings.flatMap((reading) => reading.quotes),
    ]);
    const verses = events.flatMap((event) => [
      ...event.scriptures,
      ...event.readings.flatMap((reading) => reading.scriptures),
    ]);
    expect([
      ...quotes.flatMap((quote) => quoteProblems(sources, quote)),
      ...verses.flatMap((verse) => scriptureProblems(sources, verse)),
    ]).toEqual([]);
  });

  test('every reference names its source and says what it backs', () => {
    expect(
      events.flatMap((event) =>
        (event.references ?? []).flatMap((reference) => referenceProblems(event.id, reference)),
      ),
    ).toEqual([]);
  });

  test('a reading that differs records a different figure', () => {
    expect(
      events.flatMap((event) =>
        event.readings.filter((reading) => reading.axis === reading.reads).map(() => event.id),
      ),
    ).toEqual([]);
  });
});
