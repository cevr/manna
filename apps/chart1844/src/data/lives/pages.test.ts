import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Option, Predicate } from 'effect';
import { expect, test } from 'bun:test';

import { works } from '../works.ts';
import { pagesOf } from './pages.ts';
import { PRINTERS } from './printed.ts';
import { isFields, printedFrom, recordsOf, type Field, type PrintedFrom } from './records.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const printer = await Effect.runPromise(
  FileSystem.FileSystem.pipe(
    Effect.flatMap((fs) => Effect.forEach(PRINTERS, (path) => fs.readFileString(path))),
    Effect.map((files) => files.join('')),
    Effect.provide(BunServices.layer),
  ),
);

/** An id or a kind, which the printer compares as well as prints: it is traced by being read, not by its place on the page. */
const ID = /^[a-z][a-z0-9-]*$/;
const TAG = /⟦([^⟧]*)⟧/g;
/**
 * The records with each text put in a tag that names its field, as "⟦lives.0.name⟧", and the figures and ids that are read.
 * What prints them shows, by the tags on its page, which field each printed text comes from.
 */
const traced = <A extends object>(data: A) => {
  const read = new Map<string, string>();
  const field = (value: Field, path: string) => {
    if (isFields(value)) return within(value, path);
    if (Predicate.isString(value) && !ID.test(value)) return `⟦${path}⟧`;
    read.set(path, String(value));
    return value;
  };
  const within = <B extends object>(record: B, path: string): B =>
    new Proxy(record, {
      get: (target, name) => {
        const value: Field = Reflect.get(Object(target), name);
        const own =
          Predicate.isString(name) &&
          Object.hasOwn(target, name) &&
          !(Array.isArray(target) && name === 'length');
        return Option.getOrElse(
          Option.liftPredicate(value, () => !own || Predicate.isUndefined(value)),
          () => field(value, `${path}${String(name)}.`),
        );
      },
    });
  return { from: within(data, ''), read };
};
const tagsIn = (text: string) => [...text.matchAll(TAG)].map(([, path = '']) => path);
const wordsIn = (text: string): ReadonlyArray<string> => text.match(/[A-Za-z]+/g) ?? [];

/**
 * What a table prints that no digest holds: a field that is in no record's lines, and a word that is in no field and not
 * among the printer's own, as one from data the printer was not handed.
 */
const unheld = (
  print: (from: PrintedFrom) => string,
  records: typeof recordsOf = recordsOf,
): ReadonlyArray<string> => {
  const page = traced(printedFrom);
  const text = print(page.from);
  const digest = traced(printedFrom);
  const held = new Set([
    ...records(digest.from).flatMap(({ key, fields }) => tagsIn([key, ...fields].join('\n'))),
    ...digest.read.keys(),
  ]);
  const known = new Set([...wordsIn(printer), ...[...page.read.values()].flatMap(wordsIn)]);
  return [
    ...[...new Set([...tagsIn(text), ...page.read.keys()])]
      .filter((path) => !held.has(path))
      .map((path) => `${path} is printed and under no digest`),
    ...[...new Set(wordsIn(text.replace(TAG, ' ')))]
      .filter((word) => !known.has(word))
      .map((word) => `"${word}" is printed from no field of a record`),
  ];
};
const print = (from: PrintedFrom) => Object.values(pagesOf(from)).join('\n');

test('every field the six tables print is under the digest of its record, and every other word is the printer own', () => {
  expect(unheld(print)).toEqual([]);
});

test('a page of tags prints the same fields as the page itself', () => {
  const { from } = traced(printedFrom);
  const told = (path: string): string =>
    String(
      path
        .split('.')
        .filter((name) => name !== '')
        .reduce<unknown>((value, name) => Reflect.get(Object(value), name), printedFrom),
    );
  const filled = print(from).replace(TAG, (_, path: string) => told(path).replaceAll('|', '\\|'));
  expect(filled.length).toBeGreaterThan(100_000);
  expect(
    print(printedFrom)
      .split('\n')
      .filter((line) => !filled.includes(line)).length,
  ).toBeLessThan(10);
});

test('a newly printed field is found when no digest holds it, and a word from other data when no record has it', () => {
  const title = works.find((work) => work.id === 'mwv1')?.title ?? '';
  expect(unheld((from) => `${print(from)} ${title}`)).toContainEqual(
    expect.stringContaining('is printed from no field of a record'),
  );
  const withoutPeople: typeof recordsOf = (from) => recordsOf({ ...from, undated: [] });
  expect(unheld(print, withoutPeople)).toContain('undated.0.name. is printed and under no digest');
});
