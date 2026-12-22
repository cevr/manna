/* oxlint-disable effect/noNullish -- a host names no scheme as null or undefined. */

/**
 * Which scheme the screens show, apart from the host that names the
 * system's: the reader's appearance shown now, laid over the system's
 * (`schemeOf`, `../appearance`), and the watchers told of a change. A tree
 * makes one (`shownAppearance`), tells it of each change of the system's
 * and repaints its screens as its watchers are told. Until an appearance is
 * shown it is System.
 */

import { MutableRef } from 'effect';

import { schemeOf as schemeUnder, type Choice } from '../appearance';
import type { Scheme } from '../theme';

/** The appearance the screens are drawn under, System until one is shown. */
export const shownAppearance = () => {
  const shown = MutableRef.make<Choice>('system');
  const watchers = new Set<() => void>();
  const tell = () => {
    for (const watcher of watchers) watcher();
  };
  return {
    /** Tells every watcher that the scheme may have changed. */
    tell,

    /** Has `watcher` told of each change until the function it answers is called. */
    watch: (watcher: () => void) => {
      watchers.add(watcher);
      return () => {
        watchers.delete(watcher);
      };
    },

    /** The scheme the screens show for what the system names, under the appearance shown: Light's and Dark's own, and for System dark for `dark` and light for anything else. */
    schemeOf: (system: string | null | undefined): Scheme =>
      schemeUnder(MutableRef.get(shown), system),

    /** Draws every screen under `choice` from now on, each mounted one repainted at once. */
    showAppearance: (choice: Choice): void => {
      if (MutableRef.get(shown) === choice) return;
      MutableRef.set(shown, choice);
      tell();
    },
  };
};
