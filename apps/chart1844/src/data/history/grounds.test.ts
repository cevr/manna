import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Path, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { unless } from '../lives/check.ts';
import { copied, uncarried } from './carried.ts';
import { GroundsFile, PagesFile } from './grounds.ts';
import { history } from './index.ts';
import { addressOf } from './reads.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const { grounds, pages } = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    return {
      grounds: yield* fs
        .readFileString(path.join(import.meta.dir, 'grounds.json'))
        .pipe(Effect.flatMap(Schema.decodeEffect(GroundsFile))),
      pages: yield* fs
        .readFileString(path.join(import.meta.dir, 'pages.json'))
        .pipe(Effect.flatMap(Schema.decodeEffect(PagesFile))),
    };
  }).pipe(Effect.provide(BunServices.layer)),
);

const sentences = Object.entries(grounds).flatMap(([id, each]) =>
  each.map(({ says, grounds: spans }) => ({ id, says, spans: spans.map(({ words }) => words) })),
);

describe('the grounds of the contexts', () => {
  test('the sentences of a record in grounds.json are its context, whole and in order', () => {
    const ids = new Set(history.map((record) => record.id));
    expect(Object.keys(grounds).filter((id) => !ids.has(id))).toEqual([]);
    expect(
      history
        .filter(
          (record) =>
            (grounds[record.id] ?? []).map(({ says }) => says).join(' ') !== record.context,
        )
        .map((record) => record.id),
    ).toEqual([]);
  });

  test('every span stands in the text of its page, and the page is a reference of the record', () => {
    expect(
      history.flatMap((record) => {
        const cited = new Set(record.references.map(addressOf));
        return (grounds[record.id] ?? []).flatMap((sentence) =>
          sentence.grounds.flatMap(({ page, words }) => [
            ...unless(cited.has(page), record.id + ': does not cite ' + page),
            ...unless(
              (pages[page] ?? []).some((passage) => passage.includes(words)),
              record.id + ': ' + page + ' does not say: ' + words,
            ),
          ]),
        );
      }),
    ).toEqual([]);
  });

  test('every reference carries a sentence of the context', () => {
    expect(
      history.flatMap((record) => {
        const standing = new Set(
          (grounds[record.id] ?? []).flatMap((sentence) =>
            sentence.grounds.map(({ page }) => page),
          ),
        );
        return record.references
          .map(addressOf)
          .filter((address) => !standing.has(address))
          .map((address) => record.id + ': ' + address);
      }),
    ).toEqual([]);
  });

  test('every year, number and proper name of a context stands in a span of its sentence', () => {
    expect(
      sentences.flatMap(({ id, says, spans }) => {
        const missing = uncarried(says, spans);
        return unless(missing.length === 0, id + ': ' + missing.join(', ') + ' in: ' + says);
      }),
    ).toEqual([]);
  });

  test('no sentence of ours runs twelve words with the page, and no span runs past forty-five', () => {
    expect(
      sentences.flatMap(({ id, says, spans }) => [
        ...copied(says, spans, 12).map((run) => id + ': ' + run),
        ...spans
          .filter((words) => words.split(' ').length > 45)
          .map((words) => id + ': ' + words.slice(0, 60)),
      ]),
    ).toEqual([]);
  });

  test.each([
    ['Lucius Bassus took Machaerus in 72', ['Bassus besieged Machaerus in 71'], ['Lucius', '72']],
    ['He reigned for fifteen years', ['his reign of 15 years'], []],
    ['The Persians under Mohammed', ['the Persian troops of Muhammad'], []],
    ['Three of the kings fell', ['the kings fell'], ['Three']],
    ['The first emperor, in 527', ['emperor from 527'], ['first']],
    ['The first emperor, in 527', ['the founder of the empire, crowned in 527'], []],
    ['Two brothers ruled in 440', ['Bleda II ruled in 440'], ['Two']],
  ])('%s, carried by %j, leaves %j', (sentence, spans, missing) => {
    expect([...uncarried(sentence, spans)]).toEqual(missing);
  });

  test('a run of words shared with the page is found whatever its case and points', () => {
    expect(copied('He was King of Persia, then', ['was king of Persia'], 4)).toHaveLength(1);
    expect(copied('He was King of Persia, then', ['a king of Persia'], 4)).toEqual([]);
  });
});
