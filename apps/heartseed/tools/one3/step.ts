import type { Effect } from 'effect';

import type { Peach } from './peach';
import type { Simulator } from './simulator';

/**
 * One check of a unit, on the phone that can make it. Peach is the first
 * asked; a step for a simulator says what Peach `lacks` for it.
 */
export type Step =
  | {
      readonly on: 'peach';
      readonly name: string;
      readonly run: (peach: Peach) => Effect.Effect<void, unknown>;
    }
  | {
      readonly on: 'simulator';
      readonly name: string;
      readonly lacks: string;
      readonly run: (phone: Simulator) => Effect.Effect<void, unknown>;
    };
