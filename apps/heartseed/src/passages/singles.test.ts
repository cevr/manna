/* oxlint-disable effect/noAsyncFunction, effect/noGlobals -- each case launches the service over the device stand-in through its promise-run calls, and writes and compares the stored keys as JSON text. */

/**
 * The single verses at the service's seam (hsminlist): `add` of fewer than
 * 3 verses answers `Short` and writes nothing; `join` puts each verse of a
 * short pick not single already last among the single verses, answers
 * `Held` when each is single already, `Full` past 20 and `Failed` with the
 * view kept when its write is refused; `part` takes a single verse out,
 * `Absent` when it is not one. None of them counts toward the 3 lists or
 * touches the passages' key. The 20 count an older one-verse passage the
 * device has not let move yet, once each, over generated picks and removals.
 *
 * It catches a list of one or two verses stored, a verse doubled among the
 * single verses, a cap counted on the lists or not at all, a cap that leaves
 * out the verses not moved yet, a refused write that changes the view, and a
 * join or part that writes the passages.
 */

import { describe, expect, it } from 'bun:test';
import { Effect, Exit, Scope } from 'effect';

import {
  type Passages,
  PASSAGES_KEY,
  type PassagesView,
  type Range,
  SINGLES_KEY,
} from '../passages';
import { below, random } from '../test/garden-model';
import { device } from '../test/one';
import { launchPassages } from '../test/passages-rig';

const one = (verse: number): Range => ({ book: 20, chapter: 4, first: verse, last: verse });
const PAIR: Range = { book: 20, chapter: 3, first: 5, last: 6 };
const PSALM: Range = { book: 19, chapter: 23, first: 1, last: 3 };

/** Runs `body` over the service launched on the device as it stands, then closes it. */
const withPassages = async <A>(
  body: (live: Effect.Success<typeof launchPassages>) => Promise<A>,
): Promise<A> => {
  const live = await Effect.runPromise(launchPassages);
  return body(live).finally(() => Effect.runPromise(Scope.close(live.scope, Exit.void)));
};

/** How many devices the limit's walk generates, and the changes made on each. */
const DEVICES = 60;
const CHANGES = 8;

/** Verse `verse` of Psalm 119. */
const law = (verse: number): Range => ({ book: 19, chapter: 119, first: verse, last: verse });

/** What the reader holds on a walk: the single verses shown, in order, and those of them not moved yet. */
interface Held {
  readonly shown: readonly number[];
  readonly unmoved: ReadonlySet<number>;
}

/** One change of a walk: the service's call, the answer it earns, what is held after, and whether it is `Full` only by verses not moved yet. */
interface Change {
  readonly name: string;
  readonly call: (passages: Passages['Service']) => Effect.Effect<string>;
  readonly answer: string;
  readonly after: Held;
  readonly byUnmoved: boolean;
}

/** What a pick of `verses` earns while `shown` are the single verses. */
const joinAnswer = (shown: readonly number[], verses: readonly number[]) => {
  const count = new Set([...shown, ...verses]).size;
  if (count === shown.length) return 'Held';
  if (count > 20) return 'Full';
  return 'Added';
};

/** A pick of the verses `first` to `last`. */
const pickOf = (held: Held, first: number, last: number): Change => {
  const answer = joinAnswer(held.shown, [first, last]);
  const moved = held.shown.filter((verse) => !held.unmoved.has(verse));
  const change = {
    name: `join ${first}-${last}`,
    call: (passages: Passages['Service']) => passages.join({ ...law(first), last }),
    answer,
    byUnmoved: answer === 'Full' && joinAnswer(moved, [first, last]) !== 'Full',
  };
  if (answer !== 'Added') return { ...change, after: held };
  return { ...change, after: { ...held, shown: [...new Set([...held.shown, first, last])] } };
};

/** A removal of `verse`, which finishes the move when the verse is not moved yet. */
const removalOf = (held: Held, verse: number): Change => {
  const change = {
    name: `part ${verse}`,
    call: (passages: Passages['Service']) => passages.part(law(verse)),
    byUnmoved: false,
  };
  if (!held.shown.includes(verse)) return { ...change, answer: 'Absent', after: held };
  const shown = held.shown.filter((each) => each !== verse);
  if (!held.unmoved.has(verse)) return { ...change, answer: 'Removed', after: { ...held, shown } };
  return { ...change, answer: 'Removed', after: { shown, unmoved: new Set() } };
};

/** The next change over `held`: one time in eight a removal, else a pick of 1 or 2 verses. */
const changeOf = (next: () => number, held: Held): Change => {
  const verse = 1 + below(next, 28);
  if (below(next, 8) === 0) return removalOf(held, verse);
  return pickOf(held, verse, verse + below(next, 2));
};

/** The verses of the single verses in `view`, in order; none when unread. */
const versesIn = (view: PassagesView) => {
  if (view._tag === 'Unread') return [];
  return view.singles.map((range) => range.first);
};

/** One device from `seed`: 15 to 19 single verses stored, 1 to 4 older one-verse passages whose move is refused at the launch, then its changes. Yields the first answer or view not the rule's, and whether a pick was `Full` only by verses not moved yet. */
const limitWalk = (seed: number) =>
  Effect.gen(function* () {
    const next = random(seed);
    const stored = Array.from({ length: 15 + below(next, 5) }, (_, index) => index + 1);
    const older = Array.from({ length: 1 + below(next, 4) }, () => 14 + below(next, 12));
    device.launch([
      [SINGLES_KEY, JSON.stringify(stored.map(law))],
      [PASSAGES_KEY, JSON.stringify(older.map(law))],
    ]);
    device.fail('set', 1);
    const { passages, run, scope } = yield* launchPassages;
    const faults: string[] = [];
    let held: Held = { shown: [...new Set([...stored, ...older])], unmoved: new Set(older) };
    let byUnmoved = false;
    const changes = Effect.gen(function* () {
      for (let made = 0; made < CHANGES; made += 1) {
        const change = changeOf(next, held);
        const answer = yield* change.call(passages);
        const seen = `${answer}, holding ${versesIn(yield* passages.view).join()}`;
        const want = `${change.answer}, holding ${change.after.shown.join()}`;
        if (seen !== want) faults.push(`seed ${seed}: ${change.name}: ${seen}; not ${want}`);
        held = change.after;
        byUnmoved ||=
          change.byUnmoved &&
          older.every((verse) =>
            (device.disk.get(PASSAGES_KEY) ?? '').includes(JSON.stringify(law(verse))),
          );
      }
    });
    yield* Effect.promise(() => run(changes));
    yield* Scope.close(scope, Exit.void);
    return { faults: faults.slice(0, 1), byUnmoved };
  });

describe('the single verses at the service', () => {
  it('counts toward the 20 each older one-verse passage not moved yet, over generated picks and removals', async () => {
    const walks = await Effect.runPromise(
      Effect.forEach(
        Array.from({ length: DEVICES }, (_, seed) => seed),
        limitWalk,
      ),
    );
    expect(walks.flatMap((walk) => walk.faults)).toEqual([]);
    expect(walks.filter((walk) => walk.byUnmoved).length).toBeGreaterThan(DEVICES / 4);
  });

  it('answers Short for an add of 1 or 2 verses, joins a short pick verse by verse once, and parts a single verse', async () => {
    device.launch([[PASSAGES_KEY, JSON.stringify([PSALM])]]);
    await withPassages(async (live) => {
      const answers = [
        await live.run(live.passages.add(one(23))),
        await live.run(live.passages.add(PAIR)),
        await live.run(live.passages.join(PAIR)),
        await live.run(live.passages.join({ ...PAIR, first: 6, last: 6 })),
        await live.run(live.passages.join(one(23))),
        await live.run(live.passages.part({ ...PAIR, first: 5, last: 5 })),
        await live.run(live.passages.part(one(1))),
      ];
      expect(answers).toEqual(['Short', 'Short', 'Added', 'Held', 'Added', 'Removed', 'Absent']);
      expect(await live.run(live.passages.view)).toEqual({
        _tag: 'Read',
        passages: [PSALM],
        lists: [],
        singles: [{ ...PAIR, first: 6, last: 6 }, one(23)],
      });
    });
    expect({
      passages: device.disk.get(PASSAGES_KEY),
      singles: device.disk.get(SINGLES_KEY),
    }).toEqual({
      passages: JSON.stringify([PSALM]),
      singles: JSON.stringify([{ ...PAIR, first: 6, last: 6 }, one(23)]),
    });
  });

  it('parts the single verse asked for alone when it is not the first held, and stores the rest', async () => {
    const last = { ...PAIR, last: 5 };
    device.launch([[SINGLES_KEY, JSON.stringify([one(23), one(4), last])]]);
    await withPassages(async (live) => {
      expect(await live.run(live.passages.part(one(4)))).toBe('Removed');
      expect(await live.run(live.passages.view)).toMatchObject({
        _tag: 'Read',
        singles: [one(23), last],
      });
    });
    expect(device.disk.get(SINGLES_KEY)).toBe(JSON.stringify([one(23), last]));
  });

  it('answers Full past 20 single verses whatever the lists held, and Failed with the view kept when the write is refused', async () => {
    const twenty = Array.from({ length: 20 }, (_, index) => one(index + 1));
    device.launch([[SINGLES_KEY, JSON.stringify(twenty.slice(0, 19))]]);
    await withPassages(async (live) => {
      device.fail('set', 1);
      const refused = await live.run(live.passages.join(one(20)));
      device.fail('set', 0);
      const before = await live.run(live.passages.view);
      const answers = [
        refused,
        await live.run(live.passages.join(one(20))),
        await live.run(live.passages.join(one(21))),
        await live.run(live.passages.add(PSALM)),
      ];
      expect(answers).toEqual(['Failed', 'Added', 'Full', 'Added']);
      expect(before).toEqual({
        _tag: 'Read',
        passages: [],
        lists: [],
        singles: twenty.slice(0, 19),
      });
    });
    expect(device.disk.get(SINGLES_KEY)).toBe(JSON.stringify(twenty));
  });
});
