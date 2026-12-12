/**
 * How the About sheet goes home, as v2's (`src/reader/About.tsx`
 * `homeSteps`): from the stack shown (the sheet on top), the screens over
 * its first are closed when there are any, and the first is replaced by home
 * when it is not home (a hymn or the sheet opened by a link, nothing under
 * it). Closing to a first screen that is home keeps it as it was.
 */

import { Array as Arr, Option } from 'effect';

/** The stack as the router tells it: its screens by route name, the one shown at `index`. */
export interface Stacked {
  readonly index: number;
  readonly routes: ReadonlyArray<{ readonly name: string }>;
}

/** The home route's name, as the stack names its screens. */
const homeRoute = 'index';

export const homeSteps = (state: Stacked) => ({
  dismiss: state.index > 0,
  replace: !Arr.head(state.routes).pipe(Option.exists((route) => route.name === homeRoute)),
});

/** Where a hymn row of the sheet goes: the sheet closes and the hymn is pushed where it was, or takes its place when nothing is under it. */
export const hymnGoes = (state: Stacked): 'push' | 'replace' =>
  (state.index > 0 && 'push') || 'replace';
