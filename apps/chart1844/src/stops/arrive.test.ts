import { Array as Arr, Effect, Schema } from 'effect';
import * as Arbitrary from 'effect/Arbitrary';
import { describe, expect, it } from 'effect-bun-test';
import { simulate } from 'effect-machine';

import { ArriveEvent, arriveMachine, type ArriveState } from './arrive.ts';

const EVENTS = {
  Arrived: ArriveEvent.Arrived,
  Asked: ArriveEvent.Asked,
  Shifted: ArriveEvent.Shifted,
  Moved: ArriveEvent.Moved,
  Settled: ArriveEvent.Settled({ time: 1 }),
  SettledAgain: ArriveEvent.Settled({ time: 2 }),
} as const;
const Happens = Schema.Literals([
  'Arrived',
  'Asked',
  'Shifted',
  'Moved',
  'Settled',
  'SettledAgain',
]);
type Happens = typeof Happens.Type;

/** The state after each event, the first state before them. */
const run = (happened: ReadonlyArray<Happens>) =>
  Effect.forEach(['', ...happened], (_, at) =>
    Effect.map(
      simulate(
        arriveMachine,
        happened.slice(0, at).map((name) => EVENTS[name]),
      ),
      ({ finalState }) => finalState,
    ),
  );

/** Whether the page moves the reader on going from one state to the next. */
const placed = (from: ArriveState, to: ArriveState) =>
  to._tag === 'Placing' && (from._tag !== 'Placing' || from.time !== to.time);

const ends = (happened: ReadonlyArray<Happens>) =>
  Effect.map(run(happened), (states) => states.at(-1)?._tag);

describe('arriving at a stop', () => {
  it.effect('puts the reader at his place once the words are here', () =>
    Effect.gen(function* () {
      expect(yield* ends([])).toBe('Fetching');
      expect(yield* ends(['Shifted', 'Settled'])).toBe('Fetching');
      expect(yield* ends(['Arrived'])).toBe('Placing');
      expect(yield* ends(['Arrived', 'Settled'])).toBe('Reading');
      expect(yield* ends(['Arrived', 'Shifted', 'Settled'])).toBe('Placing');
      expect(yield* ends(['Arrived', 'Shifted', 'SettledAgain'])).toBe('Reading');
      expect(yield* ends(['Arrived', 'Settled', 'Asked'])).toBe('Placing');
      expect(yield* ends(['Moved', 'Asked', 'Arrived'])).toBe('Placing');
    }),
  );

  it.effect('never moves a reader who has moved himself, until he asks for a place', () =>
    Effect.gen(function* () {
      const result = yield* Arbitrary.checkEffect(
        Arbitrary.schema(Schema.Array(Happens).check(Schema.isMaxLength(12))),
        (happened) =>
          Effect.map(run(happened), (states) =>
            Arr.zip(states, states.slice(1)).every(([from, to], at) => {
              const before = happened.slice(0, at + 1);
              const his = before.lastIndexOf('Moved') > before.lastIndexOf('Asked');
              return !(his && placed(from, to));
            }),
          ),
        { runs: 400 },
      );
      expect(Arbitrary.formatCheckFailure(result)).toBeUndefined();
    }),
  );
});
