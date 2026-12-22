/**
 * The passages, the lists and the single verses over the One 3 store,
 * through v2's own service and over v2 stores written out as text: each
 * under its key; the older one-verse passages moved once, with no verse lost
 * when the phone refuses either write; and what a launch holds when a key
 * is refused once, twice or always, or does not decode.
 */

import { describe, expect, it } from 'bun:test';
import { Effect } from 'effect';

import { launch, type Live } from './test/launch';
import { type Phone, phoneWith } from './test/phone';

const PASSAGES = 'heartseed/passages';
const LISTS = 'heartseed/lists';
const SINGLES = 'heartseed/singles';

const VINE = { book: 43, chapter: 15, first: 1, last: 5 };
const VINE_TEXT = '{"book":43,"chapter":15,"first":1,"last":5}';
const WEPT = { book: 43, chapter: 11, first: 35, last: 35 };
const WEPT_TEXT = '{"book":43,"chapter":11,"first":35,"last":35}';
const HEART = { book: 20, chapter: 4, first: 23, last: 23 };
const HEART_TEXT = '{"book":20,"chapter":4,"first":23,"last":23}';

/** A Handbook list this build knows, and the id of one it does not. */
const KNOWN = 'bhb-1695';
const UNKNOWN = 'bhb-gone';

const held = (live: Live) => live.passages.view;

const storedIn = (phone: Phone) => Object.fromEntries(phone.disk);

const writes = (phone: Phone) => phone.calls.filter((call) => call.startsWith('set'));

const nothing = { _tag: 'Read', passages: [], lists: [], singles: [] } as const;

describe('passages, lists and single verses over the One 3 store', () => {
  it('are each kept under their own key, taken out of it again, and read by the next launch', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith();
        yield* launch(phone, (live) =>
          Effect.gen(function* () {
            expect(yield* live.on(live.passages.add(VINE))).toBe('Added');
            expect(yield* live.on(live.passages.plant(KNOWN))).toBe('Added');
            expect(yield* live.on(live.passages.join(WEPT))).toBe('Added');
          }),
        );
        expect(storedIn(phone)).toEqual({
          [PASSAGES]: `[${VINE_TEXT}]`,
          [LISTS]: '["bhb-1695"]',
          [SINGLES]: `[${WEPT_TEXT}]`,
        });
        yield* launch(phone, (live) =>
          Effect.gen(function* () {
            expect(yield* held(live)).toEqual({
              _tag: 'Read',
              passages: [VINE],
              lists: [KNOWN],
              singles: [WEPT],
            });
            expect(yield* live.on(live.passages.remove(VINE))).toBe('Removed');
            expect(yield* live.on(live.passages.uproot(KNOWN))).toBe('Removed');
            expect(yield* live.on(live.passages.part(WEPT))).toBe('Removed');
          }),
        );
        expect(storedIn(phone)).toEqual({ [PASSAGES]: '[]', [LISTS]: '[]', [SINGLES]: '[]' });
      }),
    ));

  it('lose the single verse taken out alone, wherever it stands among those held', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const GAVE = { book: 43, chapter: 3, first: 16, last: 16 };
        const GAVE_TEXT = '{"book":43,"chapter":3,"first":16,"last":16}';
        const all = [HEART, WEPT, GAVE];
        for (const out of all) {
          const phone = phoneWith({ [SINGLES]: `[${HEART_TEXT},${WEPT_TEXT},${GAVE_TEXT}]` });
          const singles = all.filter((each) => each !== out);
          yield* launch(phone, (live) =>
            Effect.gen(function* () {
              expect(yield* live.on(live.passages.part(out))).toBe('Removed');
              expect(yield* held(live)).toEqual({ ...nothing, singles });
            }),
          );
          expect(yield* launch(phone, held)).toEqual({ ...nothing, singles });
        }
      }),
    ));

  it('keep stored a list id this build does not know, unshown, through a remove and a plant', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith({ [LISTS]: '["bhb-gone","bhb-1695"]' });
        yield* launch(phone, (live) =>
          Effect.gen(function* () {
            expect(yield* held(live)).toEqual({ ...nothing, lists: [KNOWN] });
            yield* live.on(live.passages.uproot(KNOWN));
            expect(phone.disk.get(LISTS)).toBe('["bhb-gone"]');
            expect(yield* live.on(live.passages.uproot(UNKNOWN))).toBe('Absent');
            yield* live.on(live.passages.plant(KNOWN));
          }),
        );
        expect(phone.disk.get(LISTS)).toBe('["bhb-gone","bhb-1695"]');
      }),
    ));

  it('answer Failed to each save the phone refuses, hold what they held, and take the same save when it can', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const full = {
          [PASSAGES]: `[${VINE_TEXT}]`,
          [LISTS]: '["bhb-1695"]',
          [SINGLES]: `[${WEPT_TEXT}]`,
        };
        const saves = [
          [{}, 'Added', (live: Live) => live.passages.add(VINE)],
          [{}, 'Added', (live: Live) => live.passages.plant(KNOWN)],
          [{}, 'Added', (live: Live) => live.passages.join(WEPT)],
          [full, 'Removed', (live: Live) => live.passages.remove(VINE)],
          [full, 'Removed', (live: Live) => live.passages.uproot(KNOWN)],
          [full, 'Removed', (live: Live) => live.passages.part(WEPT)],
        ] as const;
        for (const [disk, landed, save] of saves) {
          const phone = phoneWith(disk);
          phone.refuse('set', 2);
          yield* launch(phone, (live) =>
            Effect.gen(function* () {
              const before = yield* held(live);
              expect(yield* live.on(save(live))).toBe('Failed');
              expect(yield* live.on(save(live))).toBe('Failed');
              expect(yield* held(live)).toEqual(before);
              expect(storedIn(phone)).toEqual(disk);
              expect(yield* live.on(save(live))).toBe(landed);
            }),
          );
        }
      }),
    ));
});

describe('the older one-verse passages of a v2 store', () => {
  const RECORDS = {
    'heartseed/back/John 11:35/1100000000': '{"kept":"as stored, a"}',
    'heartseed/recall/John 11:35/1000000000': '{"kept":"as stored, b"}',
  };
  const GAVE = { book: 43, chapter: 3, first: 16, last: 16 };
  const GAVE_TEXT = '{"book":43,"chapter":3,"first":16,"last":16}';
  /** One-verse passages either side of a longer one, one of them twice and one already a single verse, their order not the same read backwards. */
  const OLDER = {
    ...RECORDS,
    [PASSAGES]: `[${WEPT_TEXT},${VINE_TEXT},${HEART_TEXT},${WEPT_TEXT},${GAVE_TEXT}]`,
    [SINGLES]: `[${HEART_TEXT}]`,
  };
  const moved = { ...nothing, passages: [VINE], singles: [HEART, WEPT, GAVE] };
  const after = {
    ...RECORDS,
    [PASSAGES]: `[${VINE_TEXT}]`,
    [SINGLES]: `[${HEART_TEXT},${WEPT_TEXT},${GAVE_TEXT}]`,
  };

  it('move to the single verses at the first launch, each once, after those held, and never again', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith(OLDER);
        yield* launch(phone, (live) =>
          Effect.gen(function* () {
            expect(yield* held(live)).toEqual(moved);
            expect(live.logs.filter((line) => line.includes(' passages.'))).toHaveLength(1);
          }),
        );
        expect(writes(phone)).toEqual([`set ${SINGLES}`, `set ${PASSAGES}`]);
        expect(storedIn(phone)).toEqual(after);
        expect(yield* launch(phone, held)).toEqual(moved);
        expect(writes(phone)).toHaveLength(2);
      }),
    ));

  it('show once each, as single verses, in a launch whose write of the single verses is refused, stay stored as they were, and move at the next', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith(OLDER);
        phone.refuse('set', 1);
        expect(yield* launch(phone, held)).toEqual(moved);
        expect(storedIn(phone)).toEqual(OLDER);
        expect(yield* launch(phone, held)).toEqual(moved);
        expect(storedIn(phone)).toEqual(after);
      }),
    ));

  it('are neither lost nor doubled when the passages’ write is refused after the single verses’ landed', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith(OLDER);
        phone.refuse('set', 1, PASSAGES);
        expect(yield* launch(phone, held)).toEqual(moved);
        expect(storedIn(phone)).toEqual({ ...after, [PASSAGES]: OLDER[PASSAGES] });
        expect(yield* launch(phone, held)).toEqual(moved);
        expect(storedIn(phone)).toEqual(after);
      }),
    ));

  it('finish their move at a verse’s removal, after a list planted and uprooted since a refused one, and the verse stays gone', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        for (const key of [SINGLES, PASSAGES]) {
          const phone = phoneWith(OLDER);
          phone.refuse('set', 1, key);
          const singles = [HEART, GAVE];
          yield* launch(phone, (live) =>
            Effect.gen(function* () {
              expect(yield* live.on(live.passages.plant(KNOWN))).toBe('Added');
              expect(yield* held(live)).toEqual({ ...moved, lists: [KNOWN] });
              expect(yield* live.on(live.passages.uproot(KNOWN))).toBe('Removed');
              expect(phone.disk.get(PASSAGES)).toBe(OLDER[PASSAGES]);
              expect(yield* live.on(live.passages.part(WEPT))).toBe('Removed');
              expect(yield* held(live)).toEqual({ ...moved, singles });
            }),
          );
          expect(storedIn(phone)).toEqual({
            ...after,
            [LISTS]: '[]',
            [SINGLES]: `[${HEART_TEXT},${GAVE_TEXT}]`,
          });
          expect(yield* launch(phone, held)).toEqual({ ...moved, singles });
        }
      }),
    ));

  it('are not lost when a passage is removed while their move is unfinished: refused, or taken with them still stored there', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith(OLDER);
        phone.refuse('set', 2);
        yield* launch(phone, (live) =>
          Effect.gen(function* () {
            expect(yield* live.on(live.passages.remove(VINE))).toBe('Failed');
            expect(yield* held(live)).toEqual(moved);
            expect(storedIn(phone)).toEqual(OLDER);
            expect(yield* live.on(live.passages.remove(VINE))).toBe('Removed');
          }),
        );
        expect(storedIn(phone)).toEqual({
          ...OLDER,
          [PASSAGES]: `[${WEPT_TEXT},${HEART_TEXT},${WEPT_TEXT},${GAVE_TEXT}]`,
        });
        expect(yield* launch(phone, held)).toEqual({ ...moved, passages: [] });
        expect(storedIn(phone)).toEqual({ ...after, [PASSAGES]: '[]' });
      }),
    ));

  it('do not move while any of the three keys is unread', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith({ ...OLDER, [LISTS]: 'garbled' });
        expect(yield* launch(phone, held)).toEqual({ _tag: 'Unread' });
        expect(writes(phone)).toEqual([]);
      }),
    ));
});

describe('the passages over a store that refuses its reads', () => {
  const STORE = { [PASSAGES]: `[${VINE_TEXT}]`, [LISTS]: '["bhb-1695"]', [SINGLES]: '[]' };
  const read = { ...nothing, passages: [VINE], lists: [KNOWN] };
  const lines = (live: Live) => live.logs.filter((line) => line.includes(' passages.'));

  it('are read at the second or third try of the key refused, 10 and 20 ms apart, and stand unread for the launch after the third', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const tries = ['0 passages.read.retry', '10 passages.read.retry', '30 passages.read.retry'];
        for (const key of [PASSAGES, LISTS, SINGLES])
          for (const times of [1, 2, 3]) {
            const phone = phoneWith(STORE);
            phone.refuse('get', times, key);
            yield* launch(phone, (live) =>
              Effect.gen(function* () {
                if (times < 3) {
                  expect(yield* held(live)).toEqual(read);
                  expect(lines(live)).toEqual(tries.slice(0, times));
                  return;
                }
                expect(yield* held(live)).toEqual({ _tag: 'Unread' });
                expect(lines(live)).toEqual([...tries, '30 passages.read.failed']);
              }),
            );
            expect(phone.calls.filter((call) => call === `get ${key}`)).toHaveLength(
              Math.min(3, times + 1),
            );
            expect(yield* launch(phone, held)).toEqual(read);
          }
      }),
    ));

  it('stand unread at once over a key that does not decode, take no save, and leave the text stored', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        for (const key of [PASSAGES, LISTS, SINGLES]) {
          const phone = phoneWith({ ...STORE, [key]: '[{"book":' });
          yield* launch(phone, (live) =>
            Effect.gen(function* () {
              expect(yield* held(live)).toEqual({ _tag: 'Unread' });
              expect(lines(live)).toEqual(['0 passages.read.failed']);
              const answers = yield* Effect.all([
                live.on(live.passages.add(VINE)),
                live.on(live.passages.join(WEPT)),
                live.on(live.passages.plant(KNOWN)),
                live.on(live.passages.remove(VINE)),
                live.on(live.passages.part(WEPT)),
                live.on(live.passages.uproot(KNOWN)),
              ]);
              expect(new Set(answers)).toEqual(new Set(['Unread']));
            }),
          );
          expect(storedIn(phone)).toEqual({ ...STORE, [key]: '[{"book":' });
        }
      }),
    ));
});
