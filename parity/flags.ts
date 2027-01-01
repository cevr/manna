import { Flag } from 'effect/cli';

/** The suite to run: a file name of `suites/`. */
export const caseFlag = Flag.String('case').pipe(
  Flag.withDescription('The suite: a file name of parity/suites'),
);

/** The seed of the suite's generated steps. */
export const seedFlag = Flag.Int('seed').pipe(Flag.withDefault(42));

/** The candidate, from the repository's root. */
export const binaryFlag = Flag.String('binary').pipe(Flag.withDefault('bin/manna-ergo'));

/** How many mutants are judged side by side: each run has worlds of its own. */
export const atOnceFlag = Flag.Int('at-once').pipe(
  Flag.withDescription('Judge so many mutants side by side'),
  Flag.withDefault(1),
);
