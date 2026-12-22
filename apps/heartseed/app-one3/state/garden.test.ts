/* oxlint-disable effect/noGlobals -- the stored records are read back as JSON to be compared with the ones written out here. */

/**
 * The recitals and the steps back over the One 3 store, through v2's own
 * garden and over v2 stores written out as text: one record a recital under
 * its key, written again only when it changed; a step back under its own;
 * and what a launch knows when the phone refuses a read once, twice or
 * always, or a record does not decode.
 */

import { describe, expect, it } from 'bun:test';
import { Effect } from 'effect';

import { stageOf } from '../../src/garden';
import type { Recall } from '../../src/sayit';
import { launch, type Live, MORNING } from './test/launch';
import { type Method, type Phone, phoneWith } from './test/phone';

const VERSE = 'John 11:35';

/** Two recitals a day and more apart whose keys sort the later one first. */
const EARLY = 900_000_000;
const LATE = 1_000_000_000;
const EARLY_KEY = 'heartseed/recall/John 11:35/900000000';
const LATE_KEY = 'heartseed/recall/John 11:35/1000000000';
const EARLY_TEXT =
  '{"reference":"John 11:35","startedAt":900000000,"offset":60,"grade":3,"suggested":3,"words":2,"missed":0,"peeked":0,"extra":0}';
const LATE_TEXT =
  '{"reference":"John 11:35","startedAt":1000000000,"grade":3,"suggested":3,"words":2,"missed":0,"peeked":0,"extra":0}';

/** A v2 store with one verse said twice, a blade; the later record from before recitals carried their zone. */
const BLADE = { [EARLY_KEY]: EARLY_TEXT, [LATE_KEY]: LATE_TEXT };

const said = (startedAt: number, more: Partial<Recall> = {}): Recall => ({
  reference: VERSE,
  startedAt,
  offset: 60,
  grade: 3,
  suggested: 3,
  words: 2,
  missed: 0,
  peeked: 0,
  extra: 0,
  ...more,
});

/** What the garden knows: `Unread`, or each verse's stage, its recitals' starts and its steps back. */
const known = (live: Live) =>
  Effect.map(live.garden.view, (view) => {
    if (view._tag === 'Unread') return 'Unread';
    return [...view.plants.values()].map((plant) => ({
      verse: plant.reference,
      stage: stageOf(plant),
      said: plant.recalls.map((recall) => recall.startedAt),
      backs: plant.backs,
    }));
  });

const blade = [{ verse: VERSE, stage: 'blade' as const, said: [EARLY, LATE], backs: [] }];

const writes = (phone: Phone) => phone.calls.filter((call) => call.startsWith('set'));

const stored = (phone: Phone, key: string) => JSON.parse(phone.disk.get(key) ?? 'null');

describe('a recital over the One 3 store', () => {
  it('is one record under its verse and start, written again when its grade or peeks change and never when nothing did, and the next launch reads it', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith();
        yield* launch(phone, (live) =>
          Effect.gen(function* () {
            yield* live.on(live.recalls.keep(said(EARLY)));
            yield* live.on(live.recalls.keep(said(EARLY)));
            expect(writes(phone)).toEqual([`set ${EARLY_KEY}`]);
            yield* live.on(live.recalls.keep(said(EARLY, { grade: 2 })));
            yield* live.on(live.recalls.keep(said(EARLY, { grade: 2, peeked: 1 })));
            yield* live.on(live.recalls.keep(said(EARLY, { grade: 2, peeked: 1 })));
          }),
        );
        expect(writes(phone)).toHaveLength(3);
        expect([...phone.disk.keys()]).toEqual([EARLY_KEY]);
        expect(stored(phone, EARLY_KEY)).toEqual({
          reference: VERSE,
          startedAt: EARLY,
          offset: 60,
          grade: 2,
          suggested: 3,
          words: 2,
          missed: 0,
          peeked: 1,
          extra: 0,
        });
        expect(yield* launch(phone, known)).toEqual([
          { verse: VERSE, stage: 'seed', said: [EARLY], backs: [] },
        ]);
      }),
    ));

  it('keeps the day its start was first kept under when the start is used again, the plants read or not', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        for (const refusals of [0, 9]) {
          const phone = phoneWith(BLADE);
          phone.refuse('keys', refusals);
          yield* launch(phone, (live) =>
            Effect.andThen(
              live.on(live.recalls.keep(said(EARLY, { grade: 2, offset: -300 }))),
              live.on(live.recalls.keep(said(LATE, { grade: 2, offset: -300 }))),
            ),
          );
          expect(stored(phone, EARLY_KEY)).toMatchObject({ grade: 2, offset: 60 });
          expect(stored(phone, LATE_KEY)).toMatchObject({ grade: 2 });
          expect(stored(phone, LATE_KEY)).not.toHaveProperty('offset');
        }
      }),
    ));

  it('refused by the phone leaves the plant as it was, with no chime, and is kept whole when it is handed over again', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith({ [EARLY_KEY]: EARLY_TEXT });
        phone.refuse('set', 1, 'heartseed/recall/');
        const seed = [{ verse: VERSE, stage: 'seed' as const, said: [EARLY], backs: [] }];
        yield* launch(phone, (live) =>
          Effect.gen(function* () {
            yield* live.on(live.recalls.keep(said(LATE)));
            expect(yield* known(live)).toEqual(seed);
            expect(live.chimes).toEqual([]);
            expect([...phone.disk.keys()]).toEqual([EARLY_KEY]);
            yield* live.on(live.recalls.keep(said(LATE)));
            expect(yield* known(live)).toEqual(blade);
            expect(live.chimes).toEqual(['blade']);
          }),
        );
      }),
    ));
});

describe('a step back over the One 3 store', () => {
  const ask = { reference: VERSE, from: 'blade' } as const;

  it('is one record under its verse and instant, however often the ask comes, and the next launch reads it', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith(BLADE);
        const answers = yield* launch(phone, (live) =>
          Effect.all([live.on(live.backs.back(ask)), live.on(live.backs.back(ask))]),
        );
        expect(answers).toEqual(['Moved', 'Moved']);
        const at = MORNING + 1000;
        expect(writes(phone)).toEqual([`set heartseed/back/John 11:35/${at}`]);
        expect(stored(phone, `heartseed/back/John 11:35/${at}`)).toEqual({ reference: VERSE, at });
        expect(yield* launch(phone, known)).toEqual([
          { verse: VERSE, stage: 'seed', said: [EARLY, LATE], backs: [at] },
        ]);
      }),
    ));

  it('refused by the phone answers Failed and moves nothing, and a recital after it is kept all the same', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith(BLADE);
        phone.refuse('set', 9, 'heartseed/back/');
        const next = 1_100_000_000;
        yield* launch(phone, (live) =>
          Effect.gen(function* () {
            expect(yield* live.on(live.backs.back({ ...ask }))).toBe('Failed');
            expect(yield* known(live)).toEqual(blade);
            yield* live.on(live.recalls.keep(said(next)));
          }),
        );
        expect([...phone.disk.keys()]).toEqual([
          EARLY_KEY,
          LATE_KEY,
          'heartseed/recall/John 11:35/1100000000',
        ]);
      }),
    ));

  it('writes nothing for a seed, a verse not planted, a stage the verse has left, or unread plants', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const seed = phoneWith({ [EARLY_KEY]: EARLY_TEXT });
        const read = phoneWith(BLADE);
        const unread = phoneWith(BLADE);
        unread.refuse('keys', 9);
        const answers = [
          yield* launch(seed, (live) =>
            live.on(live.backs.back({ reference: VERSE, from: 'seed' })),
          ),
          yield* launch(read, (live) =>
            live.on(live.backs.back({ reference: 'Genesis 1:1', from: 'blade' })),
          ),
          yield* launch(read, (live) =>
            live.on(live.backs.back({ reference: VERSE, from: 'ear' })),
          ),
          yield* launch(unread, (live) => live.on(live.backs.back({ ...ask }))),
        ];
        expect(answers).toEqual(['Failed', 'Failed', 'Failed', 'Failed']);
        expect([seed, read, unread].flatMap(writes)).toEqual([]);
      }),
    ));
});

describe('the plants over a store that refuses its reads', () => {
  const retries = (live: Live) => live.logs.filter((line) => line.includes(' garden.read.'));

  it('are read whole at the second or third try, 10 and 20 ms apart, wherever the refusal falls', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const cases: ReadonlyArray<readonly [Method, string]> = [
          ['keys', ''],
          ['get', LATE_KEY],
        ];
        for (const [method, key] of cases)
          for (const times of [1, 2]) {
            const phone = phoneWith(BLADE);
            phone.refuse(method, times, key);
            yield* launch(phone, (live) =>
              Effect.gen(function* () {
                expect(yield* known(live)).toEqual(blade);
                expect(retries(live)).toEqual(
                  ['0 garden.read.retry', '10 garden.read.retry'].slice(0, times),
                );
              }),
            );
            expect(phone.count('keys')).toBe(times + 1);
          }
      }),
    ));

  it('stand unread for the launch after the third, a recital said then is written with no chime, and the next launch reads all of it', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith({ [EARLY_KEY]: EARLY_TEXT });
        phone.refuse('keys', 3);
        yield* launch(phone, (live) =>
          Effect.gen(function* () {
            expect(retries(live)).toEqual([
              '0 garden.read.retry',
              '10 garden.read.retry',
              '30 garden.read.retry',
              '30 garden.read.failed',
            ]);
            yield* live.on(live.recalls.keep(said(LATE)));
            expect(yield* known(live)).toBe('Unread');
            expect(live.chimes).toEqual([]);
          }),
        );
        expect(phone.count('keys')).toBe(3);
        expect(yield* launch(phone, known)).toEqual(blade);
      }),
    ));

  it('leave out alone a record that does not decode or is not its key’s own, at the first try, and it stays stored', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const bad = {
          'heartseed/recall/John 11:35/1100000000': '{"reference":',
          'heartseed/recall/Genesis 1:1/1150000000': LATE_TEXT.replace('1000000000', '1150000000'),
          'heartseed/back/John 11:35/1200000000': 'null',
          'heartseed/back/John 11:35/1210000000': '{"reference":"John 11:35","at":1220000000}',
          'heartseed/back/Genesis 1:1/1230000000': '{"reference":"John 11:35","at":1230000000}',
        };
        const phone = phoneWith({ ...BLADE, ...bad });
        yield* launch(phone, (live) =>
          Effect.gen(function* () {
            expect(yield* known(live)).toEqual(blade);
            expect(retries(live)).toEqual([]);
          }),
        );
        expect(Object.fromEntries(phone.disk)).toEqual({ ...BLADE, ...bad });
      }),
    ));
});
