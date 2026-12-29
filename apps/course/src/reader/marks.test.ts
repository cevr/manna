import { describe, expect, test } from 'bun:test';
import { Effect, Schema } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';

import { type Marks, marksOf, nextOf, tallyOf } from './marks.ts';

const IDS = ['q1a', 'q1b', 't1a'];

const KEY = 'marks-cis-1';

/** What is read under the chapter's key of a store after `fill` wrote to it. */
const readAfter = (fill: (store: KeyValueStore.KeyValueStore) => Effect.Effect<unknown, unknown>) =>
  Effect.runSync(
    Effect.gen(function* () {
      const store = yield* KeyValueStore.KeyValueStore;
      yield* fill(store);
      return yield* KeyValueStore.toSchemaStore(store, marksOf(IDS)).get(KEY);
    }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );

describe('the marks of a chapter', () => {
  test('are counted from the marks alone: found, not yet, still to answer', () => {
    expect(tallyOf(IDS, {})).toEqual({ found: 0, notYet: 0, left: 3 });
    const marks: Marks = { q1a: 'right', t1a: 'again' };
    expect(tallyOf(IDS, marks)).toEqual({ found: 1, notYet: 1, left: 1 });
    expect(tallyOf(IDS, marks)).toEqual(tallyOf(IDS, { ...marks }));
    expect(tallyOf(IDS, { ...marks, t1a: 'right' })).toEqual({ found: 2, notYet: 0, left: 1 });
  });

  test('come back from the browser’s store as they went in', () => {
    const marks: Marks = { q1a: 'right', q1b: 'again' };
    expect(
      readAfter((store) => KeyValueStore.toSchemaStore(store, marksOf(IDS)).set(KEY, marks)),
    ).toMatchObject({ value: marks });
  });

  test('are read without the mark of a question the chapter no longer asks, or a mark that is none', () => {
    const kept = '{"q1a":"right","q99z":"right","q1b":"perhaps","t1a":4}';
    expect(readAfter((store) => store.set(KEY, kept))).toMatchObject({ value: { q1a: 'right' } });
    expect(Schema.decodeSync(marksOf(IDS))({ q99z: 'again' })).toEqual({});
  });

  test.each(['[]', '["right"]', '4', 'null', '"right"', 'true'])(
    'are none where the browser keeps %s, which is no record of them',
    (kept) => {
      expect(readAfter((store) => store.set(KEY, kept))).toMatchObject({ value: {} });
    },
  );

  test('never count more than the chapter asks, whatever is kept', () => {
    const many = Object.fromEntries(
      Array.from({ length: 40 }, (_, at) => [`q${String(at)}a`, 'right']),
    );
    const marks = Schema.decodeSync(marksOf(IDS))(many);
    expect(marks).toEqual({ q1a: 'right' });
    expect(tallyOf(IDS, marks)).toEqual({ found: 1, notYet: 0, left: 2 });
  });

  test('begin a passage at the first answer not found yet, and at its first once all are', () => {
    expect(nextOf(IDS, {})).toBe(0);
    expect(nextOf(IDS, { q1a: 'right', q1b: 'again' })).toBe(1);
    expect(nextOf(IDS, { q1a: 'right', q1b: 'right', t1a: 'right' })).toBe(0);
  });
});
