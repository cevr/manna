/* oxlint-disable effect/noAsyncFunction, effect/noThrowStatement, effect/noNewError -- a React screen test: it drives the sheet in happy-dom through React's promise-based `act` over the device's disk, one case after another, and refuses a write by throwing from the stand-in disk as a refused device write does. */

/**
 * The Add a list sheet's plants that the device refuses, through its rig
 * (`src/test/shelves-rig.tsx`, whose frames hold the foot to one line):
 *
 * - A plant whose own write is refused is said, with no limit reached and
 *   at each of the two, in place of the limit's line; the same `Plant`
 *   tapped again puts the limit's line back before its answer, and lands.
 * - A plant while an older one-verse passage could not be moved lands by
 *   its own key's write alone, as with no such passage.
 * - With both limits reached, the lists' line is the one that stands.
 * - An answer `Full` for one limit is said while the other stands, until a
 *   tap of a shelf's head.
 *
 * It catches a failure swallowed by a limit's line, a failure that outlives
 * the next tap, a limit's line lost after one, the single verses' line
 * standing where the lists' should, and a plant that waits for
 * the move of another key's verses.
 */

import { describe, expect, it } from 'bun:test';

import { device } from '../test/one';
import { KEY, SINGLES, storedText, type Span } from '../test/passages-model';
import { LIMIT_WORDS, SINGLES_LIMIT_WORDS } from '../test/shelves-model';
import { mountShelves, readSheet } from '../test/shelves-rig';

const WEPT: Span = { book: 43, chapter: 11, first: 35, last: 35 };
const HEART: Span = { book: 20, chapter: 4, first: 23, last: 23 };
const REFUGE: Span = { book: 19, chapter: 46, first: 1, last: 3 };
const THREE: Span[] = [
  { book: 43, chapter: 15, first: 1, last: 5 },
  { book: 19, chapter: 1, first: 1, last: 3 },
  { book: 45, chapter: 8, first: 1, last: 4 },
];
/** The first `count` verses of Psalm 119, each a single verse. */
const singlesOf = (count: number): Span[] =>
  Array.from({ length: count }, (_, index) => ({
    book: 19,
    chapter: 119,
    first: index + 1,
    last: index + 1,
  }));

type Rig = Awaited<ReturnType<typeof mountShelves>>;

/** Runs `body` over the sheet mounted on `disk`, whose device refuses the next `refusals` writes of `key`, every one of them met by the end unless without end, and takes the rest. */
const onDevice = async (
  disk: ReadonlyMap<string, string>,
  key: string,
  refusals: number,
  body: (rig: Rig) => Promise<void>,
) => {
  device.launch(disk);
  let left = refusals;
  const stored = device.disk;
  const set = stored.set.bind(stored);
  stored.set = (at, value) => {
    if (at !== key || left === 0) return set(at, value);
    left -= 1;
    throw new Error('test device: set refused');
  };
  const rig = await mountShelves();
  const run = async () => {
    expect(await rig.activate()).toBe(true);
    await body(rig);
    expect([0, Infinity]).toContain(left);
    expect(rig.faults).toEqual([]);
  };
  await run().finally(rig.leave);
};

const lineNow = () => {
  const seen = readSheet();
  if (seen === 'closed') return 'closed';
  return seen.line;
};

const pick = { shelf: 'Proverbs', title: 'Proverbs 4:23', key: SINGLES };
const psalm = { shelf: 'Psalms', title: 'Psalms 46:1-3', key: KEY };

describe('a plant the device refuses', () => {
  for (const [state, disk, plant, standing] of [
    ['with no limit reached', new Map<string, string>(), pick, ''],
    ['at 3 passages', new Map([[KEY, storedText(THREE)]]), pick, LIMIT_WORDS],
    [
      'at 20 single verses',
      new Map([[SINGLES, storedText(singlesOf(20))]]),
      psalm,
      SINGLES_LIMIT_WORDS,
    ],
  ] as const)
    it(`is said ${state} until Plant is tapped again, before its answer, and then lands`, () =>
      onDevice(disk, plant.key, 1, async (rig) => {
        const words = `${plant.title} was not planted. Try again.`;
        const label = `Plant ${plant.title}`;
        expect(await rig.tap(plant.shelf)).toBe(true);
        expect(lineNow()).toBe(standing);
        expect(await rig.tap(label)).toBe(true);
        expect(await rig.until(() => lineNow() === words)).toBe(true);
        expect(rig.counts).toEqual({ done: 0, any: 0, added: 0 });
        expect(device.disk.get(plant.key)).toBe(disk.get(plant.key));

        const during: string[] = [];
        const came = await rig.plantHeld(label, 'once', async () => {
          during.push(lineNow());
        });
        expect({ came, during }).toEqual({ came: true, during: [standing] });
        expect(await rig.until(() => rig.counts.added === 1)).toBe(true);
        expect(lineNow()).toBe('closed');
      }));
});

describe('the foot with both limits reached', () => {
  it('shows the lists’ line on a shelf of verses and on a shelf of passages', () => {
    const disk = new Map([
      [KEY, storedText(THREE)],
      [SINGLES, storedText(singlesOf(20))],
    ]);
    return onDevice(disk, SINGLES, 0, async (rig) => {
      expect(await rig.tap(pick.shelf)).toBe(true);
      expect(lineNow()).toBe(LIMIT_WORDS);
      expect(await rig.tap(psalm.shelf)).toBe(true);
      expect(lineNow()).toBe(LIMIT_WORDS);
    });
  });
});

describe('a plant answered Full', () => {
  it('is said by its own limit’s line while the other limit stands, until the next tap', () => {
    const disk = new Map([
      [KEY, storedText(THREE)],
      [SINGLES, storedText(singlesOf(20))],
    ]);
    return onDevice(disk, SINGLES, 0, async (rig) => {
      await rig.show({
        field: { rows: [], sown: 0, harvest: 0 },
        passages: { _tag: 'Read', passages: THREE, lists: [], singles: singlesOf(19) },
      });
      expect(await rig.tap(pick.shelf)).toBe(true);
      expect(lineNow()).toBe(LIMIT_WORDS);
      expect(await rig.tap(`Plant ${pick.title}`)).toBe(true);
      expect(await rig.until(() => lineNow() === SINGLES_LIMIT_WORDS)).toBe(true);
      expect(await rig.tap(pick.shelf)).toBe(true);
      expect(lineNow()).toBe(LIMIT_WORDS);
    });
  });
});

describe('a plant while an older one-verse passage is not moved yet', () => {
  it('puts a verse among the single verses at 3 passages though every write of the passages is refused', () => {
    const older = storedText([WEPT, ...THREE]);
    return onDevice(new Map([[KEY, older]]), KEY, Infinity, async (rig) => {
      expect(await rig.tap(pick.shelf)).toBe(true);
      expect(lineNow()).toBe(LIMIT_WORDS);
      expect(await rig.tap(`Plant ${pick.title}`)).toBe(true);
      expect(await rig.until(() => rig.counts.added === 1)).toBe(true);
      expect(device.disk.get(KEY)).toBe(older);
      expect(device.disk.get(SINGLES)).toBe(storedText([WEPT, HEART]));
    });
  });

  it('adds a passage at 20 single verses though every write of the single verses is refused, the older one still stored', () => {
    const nineteen = storedText(singlesOf(19));
    const disk = new Map([
      [KEY, storedText([WEPT])],
      [SINGLES, nineteen],
    ]);
    return onDevice(disk, SINGLES, Infinity, async (rig) => {
      expect(await rig.tap(psalm.shelf)).toBe(true);
      expect(lineNow()).toBe(SINGLES_LIMIT_WORDS);
      expect(await rig.tap(`Plant ${psalm.title}`)).toBe(true);
      expect(await rig.until(() => rig.counts.added === 1)).toBe(true);
      expect(device.disk.get(KEY)).toBe(storedText([WEPT, REFUGE]));
      expect(device.disk.get(SINGLES)).toBe(nineteen);
    });
  });
});
