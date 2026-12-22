/**
 * Minutes, the voice and the appearance over the One 3 store, through v2's
 * own services and over v2 stores written out as text: each under its key,
 * any text that is no choice read as the default, the older voice switch
 * read while no choice is stored or the choice is refused, and a refused save shown for its launch
 * alone.
 */

import { describe, expect, it } from 'bun:test';
import { Effect } from 'effect';

import { launch, type Live } from './test/launch';
import { type Phone, phoneWith } from './test/phone';

const MINUTES = 'heartseed/session/minutes';
const CHOICE = 'heartseed/voice/choice';
const OLDER = 'heartseed/voice/enabled';
const LOOK = 'heartseed/appearance';

const shown = (live: Live) =>
  Effect.gen(function* () {
    const { minutes } = yield* live.session.view;
    const { choice } = yield* live.voice.view;
    return [minutes, choice, yield* live.appearance.view];
  });

const storedIn = (phone: Phone) => Object.fromEntries(phone.disk);

const choose = (live: Live) =>
  Effect.gen(function* () {
    yield* live.on(live.session.choose(20));
    yield* live.on(live.voice.choose('him'));
    yield* live.on(live.appearance.choose('dark'));
  });

describe('Minutes, the voice and the appearance over the One 3 store', () => {
  it('read each stored text as its choice, any other as 5, Her and System, and write nothing by reading', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const texts = [
          [
            MINUTES,
            0,
            5,
            { '2': 2, '5': 5, '10': 10, '20': 20, '7': 5, '020': 5, ten: 5, ' 10 ': 5, '20\n': 5 },
          ],
          [
            CHOICE,
            1,
            'her',
            { off: 'off', her: 'her', him: 'him', Him: 'her', ' him ': 'her', '': 'her' },
          ],
          [
            LOOK,
            2,
            'system',
            {
              system: 'system',
              light: 'light',
              dark: 'dark',
              Dark: 'system',
              ' dark ': 'system',
              auto: 'system',
            },
          ],
        ] as const;
        for (const [key, place, unset, cases] of texts) {
          expect((yield* launch(phoneWith(), shown))[place]).toBe(unset);
          for (const [text, read] of Object.entries(cases)) {
            const phone = phoneWith({ [key]: text });
            expect([key, text, (yield* launch(phone, shown))[place]]).toEqual([key, text, read]);
            expect(phone.count('set')).toBe(0);
          }
        }
      }),
    ));

  it('are each written under their own key when chosen, and read by the next launch', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith();
        yield* launch(phone, choose);
        expect(storedIn(phone)).toEqual({ [MINUTES]: '20', [CHOICE]: 'him', [LOOK]: 'dark' });
        expect(yield* launch(phone, shown)).toEqual([20, 'him', 'dark']);
      }),
    ));

  it('take the older voice switch while no choice is stored: Off for false alone, and it is never written', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const older = (enabled: string, choice: Record<string, string> = {}) =>
          Effect.gen(function* () {
            const phone = phoneWith({ [OLDER]: enabled, ...choice });
            const [, voice] = yield* launch(phone, shown);
            return voice;
          });
        expect(yield* older('false')).toBe('off');
        expect(yield* older('true')).toBe('her');
        expect(yield* older('False')).toBe('her');
        expect(yield* older('false', { [CHOICE]: 'him' })).toBe('him');
        expect(yield* older('false', { [CHOICE]: 'loud' })).toBe('off');

        const phone = phoneWith({ [OLDER]: 'false' });
        yield* launch(phone, choose);
        expect(phone.disk.get(OLDER)).toBe('false');
        expect((yield* launch(phone, shown))[1]).toBe('him');
      }),
    ));

  it('take the older voice switch for a launch whose read of the choice alone is refused, and Her for one whose read of the switch is', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const cases = [
          [{ [CHOICE]: 'him', [OLDER]: 'false' }, CHOICE, 'off', 'him'],
          [{ [CHOICE]: 'him', [OLDER]: 'true' }, CHOICE, 'her', 'him'],
          [{ [CHOICE]: 'him' }, CHOICE, 'her', 'him'],
          [{ [OLDER]: 'false' }, CHOICE, 'off', 'off'],
          [{ [OLDER]: 'false' }, OLDER, 'her', 'off'],
          [{ [CHOICE]: 'him', [OLDER]: 'false' }, OLDER, 'him', 'him'],
        ] as const;
        for (const [stored, refused, during, after] of cases) {
          const phone = phoneWith(stored);
          phone.refuse('get', 1, refused);
          const first = (yield* launch(phone, shown))[1];
          phone.heal();
          const next = (yield* launch(phone, shown))[1];
          expect([stored, refused, first, next]).toEqual([stored, refused, during, after]);
          expect(phone.count('set')).toBe(0);
        }
      }),
    ));

  it('show a choice the phone refuses to save for this launch, and the next reads the stored one', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const before = { [MINUTES]: '2', [CHOICE]: 'off', [LOOK]: 'light' };
        const phone = phoneWith(before);
        phone.refuse('set', 9);
        const during = yield* launch(phone, (live) => Effect.andThen(choose(live), shown(live)));
        expect(during).toEqual([20, 'him', 'dark']);
        expect(phone.count('set')).toBe(3);
        expect(storedIn(phone)).toEqual(before);
        expect(yield* launch(phone, shown)).toEqual([2, 'off', 'light']);
      }),
    ));

  it('are read once: a refused read shows 5, Her and System for the launch, and the next reads the stored ones', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith({ [MINUTES]: '20', [CHOICE]: 'off', [LOOK]: 'dark' });
        for (const key of [MINUTES, 'heartseed/voice/', LOOK]) phone.refuse('get', 1, key);
        phone.refuse('get', 1, OLDER);
        expect(yield* launch(phone, shown)).toEqual([5, 'her', 'system']);
        for (const key of [MINUTES, CHOICE, LOOK])
          expect(phone.calls.filter((call) => call === `get ${key}`)).toHaveLength(1);
        expect(phone.count('set')).toBe(0);
        expect(yield* launch(phone, shown)).toEqual([20, 'off', 'dark']);
      }),
    ));
});

describe('every service of the reader’s data', () => {
  it('shares one open database a launch, and reads all it holds when the first open is refused', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith({ [MINUTES]: '20', [CHOICE]: 'off', [LOOK]: 'dark' });
        phone.refuse('open', 1);
        expect(yield* launch(phone, shown)).toEqual([20, 'off', 'dark']);
        expect(phone.count('open')).toBe(2);
        expect(phone.count('close')).toBe(1);
      }),
    ));
});
