/**
 * The lines a probe page shows, each keyed by its first word, as a step
 * waits on them: a wait ends on the line itself, and one that cannot be met
 * ends on what the screen says, never on how long the host took.
 */

import { Array as Arr, Effect, Option, Schedule } from 'effect';

import { must, type Phone, StepFailed } from './phone';

/** What a line says when nothing after it will come. */
const OVER = /^(?:failed|stopped|Failed|Unsupported)\b/;

/** How many readings a second apart may find the whole screen the same before a wait is given up: a slow host reads slower too. */
const STILL = 60;

/** What is said of a line that is not there. */
const ABSENT = 'not on the screen';

/** The probe's line `name`, without its name. */
export const line = <E>(phone: Phone<E>, name: string) =>
  Effect.map(phone.seen, (seen) =>
    Option.map(
      Arr.findFirst(seen, ({ label }) => label.startsWith(`${name} `)),
      ({ label }) => label.slice(name.length + 1),
    ),
  );

/** Waits for the probe's line `name` to match, and answers it: up to 4 minutes while the screen changes, and no longer once it says the thing is over or stands still. */
export const until = <E>(phone: Phone<E>, name: string, wanted: RegExp) =>
  Effect.suspend(() => {
    let screen = '';
    let still = 0;
    let given = false;
    return phone.seen.pipe(
      Effect.tapError(() =>
        Effect.sync(() => {
          still++;
          given = still >= STILL;
        }),
      ),
      Effect.flatMap((seen) => {
        const labels = seen.map(({ label }) => label);
        const text =
          labels.find((label) => label.startsWith(`${name} `))?.slice(name.length + 1) ?? ABSENT;
        if (wanted.test(text)) return Effect.succeed(text);
        const now = labels.join(' | ');
        still = Number(now === screen) * (still + 1);
        screen = now;
        given = OVER.test(text) || still >= STILL;
        return Effect.fail(
          StepFailed.make({
            message: `${name} is "${text}", not ${wanted}; the screen: ${now}`,
          }),
        );
      }),
      Effect.retry({ times: 240, schedule: Schedule.spaced('1 second'), while: () => !given }),
    );
  });

/** The probe's line `name` reads `wanted` now. */
export const reads = <E>(phone: Phone<E>, name: string, wanted: string) =>
  Effect.flatMap(line(phone, name), (said) =>
    must(
      Option.contains(said, wanted),
      `${name} is "${Option.getOrElse(said, () => ABSENT)}", not "${wanted}"`,
    ),
  );
