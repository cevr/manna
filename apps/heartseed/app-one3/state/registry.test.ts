import { expect } from 'bun:test';
import { Effect } from 'effect';
import * as Atom from 'effect/reactivity/Atom';
import { it } from 'effect-bun-test';

import { registryKeeping } from './registry';

/** An atom over something opened, and how often it was opened and closed. */
const opened = () => {
  const seen = { opens: 0, closes: 0 };
  const atom = Atom.make((get) => {
    seen.opens += 1;
    get.addFinalizer(() => {
      seen.closes += 1;
    });
    return seen.opens;
  });
  return { seen, atom };
};

/** Every task queued now, run: the registry lets go of an atom no one holds in one. */
const queued = Effect.forEach([1, 2, 3], () => Effect.yieldNow, { discard: true });

it.live('an atom read before any screen subscribes is opened once and stays open', () =>
  Effect.gen(function* () {
    const { seen, atom } = opened();
    const registry = registryKeeping([atom]);
    registry.get(atom);
    yield* queued;
    registry.get(atom);
    yield* queued;
    expect(seen).toEqual({ opens: 1, closes: 0 });
    registry.dispose();
    expect(seen.closes).toBe(1);
  }),
);
