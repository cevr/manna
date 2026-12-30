/**
 * The App property's tests over `cases` (`property.ts`): `sim` parses each
 * app's ports, readiness target and platforms and refuses an app outside
 * `App`'s domain before any step; the live Drive asks each tool for the
 * commands the app's fields make, in one process, app after app; every file
 * it touches lies in the place; `clean` refuses an escape before it
 * deletes; and every kind of value is covered at least once.
 */
import { describe, expect, it } from 'effect-bun-test';
import { Console, Effect, Schema } from 'effect';

import { hermesApp } from './hermes-app.ts';
import { type Case, checkParsing, checkSteps, coverage } from './property.ts';

const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.toType(Schema.Unknown)));

/** The property's coverage test: `cases` hold every kind of value at least once. */
export const appCoverage = (title: string, cases: ReadonlyArray<Case>) =>
  describe(title, () => {
    it.effect('covers every field, platform set, port edge, escaped string and escape', () =>
      Effect.gen(function* () {
        const counts = coverage(cases);
        yield* Console.log(`App property: ${cases.length} apps, coverage ${encodeJson(counts)}`);
        expect(Object.entries(counts).filter(([, count]) => count === 0)).toEqual([]);
      }),
    );
  });

/** The property's parsing and driving tests over `cases`, under `title`. */
export const appProperty = (title: string, cases: ReadonlyArray<Case>) =>
  describe(title, () => {
    it.scoped('parses each app by its own values and refuses one outside the domain', () =>
      Effect.gen(function* () {
        const { problems, ports } = yield* checkParsing(cases, yield* hermesApp);
        expect(problems.slice(0, 5)).toEqual([]);
        expect(ports).toBeGreaterThan(cases.length * 2);
      }),
    );

    it.live('drives each app with its own values through one Drive, app after app', () =>
      Effect.gen(function* () {
        const { problems, ran } = yield* checkSteps(cases);
        expect(problems.slice(0, 5)).toEqual([]);
        expect(ran).toBeGreaterThan(cases.length * 10);
      }),
    );
  });
