import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, Option, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { loadSources } from '../../corpus.ts';
import { chartElements, periods } from '../index.ts';
import { events } from '../events/index.ts';
import { landmarks } from '../landmarks/index.ts';
import { lineOf, present, quoteProblems, unless } from '../lives/check.ts';
import { history } from './index.ts';
import { HistoryRecord } from './schema.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const sources = await Effect.runPromise(loadSources.pipe(Effect.provide(BunServices.layer)));

const symbolIds = new Set([
  ...chartElements.map((element) => element.id),
  ...periods.map((period) => period.id),
]);
const landmarkIds = new Set([...landmarks, ...events].map((record) => record.id));
const sentences = (text: string) =>
  text.split(/[.!?](?=\s+["“A-Z0-9]|$)/).filter((part) => part.trim().length > 0).length;
const plainName = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

describe('the records of history', () => {
  test('every record is what its schema says, with no key it does not declare', () => {
    expect(
      history
        .filter(
          (record) =>
            Schema.decodeExit(HistoryRecord, { onExcessProperty: 'error' })(record)._tag ===
            'Failure',
        )
        .map((record) => record.id),
    ).toEqual([]);
  });

  test('ids and names are unique, so no event stands twice under two names', () => {
    const ids = history.map((record) => record.id);
    const names = history.map((record) => plainName(record.name));
    expect([
      ...ids.filter((id, index) => ids.indexOf(id) !== index),
      ...names.filter((name, index) => names.indexOf(name) !== index),
    ]).toEqual([]);
  });

  test('a landmark or Bible event is joined by one record at most', () => {
    const joined = history.flatMap((record) => Option.toArray(present(record.landmark)));
    expect(joined.filter((id, index) => joined.indexOf(id) !== index)).toEqual([]);
  });

  test('every quotation is word for word in the committed sources', () => {
    expect(
      history.flatMap((record) =>
        record.mentions.flatMap((mention) => quoteProblems(sources, mention.quote)),
      ),
    ).toEqual([]);
  });

  test('every context runs to three sentences or more and rests on a reference', () => {
    expect(
      history
        .filter(
          (record) =>
            sentences(record.context) < 3 ||
            record.references.length === 0 ||
            record.references.some((reference) => !/^https:\/\//.test(reference.url)),
        )
        .map((record) => record.id),
    ).toEqual([]);
  });

  test('every span runs forward, and a year a pioneer gives outside it is stated as a difference', () => {
    const problems = history.flatMap((record) => {
      const from = lineOf(record.when.from);
      const to = lineOf(Option.getOrElse(present(record.when.to), () => record.when.from));
      const slack = Number(record.when.circa) * 2;
      const outside = record.mentions.flatMap((mention) =>
        Option.toArray(present(mention.dated))
          .filter((dated) => lineOf(dated.year) < from - slack || lineOf(dated.year) > to + slack)
          .map((dated) => record.id + ': ' + mention.quote.ref + ' gives ' + dated.words),
      );
      return [
        ...unless(to >= from, record.id + ': ends before it begins'),
        ...outside.filter(() => record.differs.length === 0),
      ];
    });
    expect(problems).toEqual([]);
  });

  test('every linked id is a record of the page', () => {
    expect(
      history.flatMap((record) => [
        ...Option.toArray(present(record.landmark))
          .filter((id) => !landmarkIds.has(id))
          .map((id) => record.id + ': no landmark ' + id),
        ...record.mentions.flatMap((mention) =>
          Option.toArray(present(mention.prophecy))
            .flatMap((prophecy) => prophecy.links)
            .filter((id) => !symbolIds.has(id))
            .map((id) => record.id + ': no symbol ' + id),
        ),
      ]),
    ).toEqual([]);
  });
});
