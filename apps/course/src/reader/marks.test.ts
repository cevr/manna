import { describe, expect, test } from 'bun:test';
import { Effect, Schema } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';

import { type Marks, marksOf, tallyOf } from './marks.ts';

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
  test('are counted from the marks alone: right, to look at again, still to answer', () => {
    expect(tallyOf(IDS, {})).toEqual({ right: 0, again: 0, left: 3 });
    const marks: Marks = { q1a: 'right', t1a: 'again' };
    expect(tallyOf(IDS, marks)).toEqual({ right: 1, again: 1, left: 1 });
    expect(tallyOf(IDS, marks)).toEqual(tallyOf(IDS, { ...marks }));
    expect(tallyOf(IDS, { ...marks, t1a: 'right' })).toEqual({ right: 2, again: 0, left: 1 });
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
});
