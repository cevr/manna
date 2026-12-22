import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Option, Predicate } from 'effect';
import { expect, test } from 'bun:test';

import { works } from '../works.ts';
import { pagesOf } from './pages.ts';
import { PRINTERS } from './printed.ts';
import {
  isFields,
  printedFrom,
  recordsOf,
  type Field,
  type PrintedFrom,
  type PrintedRecord,
} from './records.ts';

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

const print = (from: PrintedFrom) => Object.values(pagesOf(from)).join('\n');
const page = traced(printedFrom);
const digest = traced(printedFrom);
const [text, records] = [print(page.from), recordsOf(digest.from)];
const own = new Set([...wordsIn(printer), ...[...page.read.values()].flatMap(wordsIn)]);

/**
 * What a table prints that no digest holds: a field that is in no record's lines, and a word that is in no field and not
 * among the printer's own, as one from data the printer was not handed.
 */
const unheld = (printed: string, digested: ReadonlyArray<PrintedRecord>): ReadonlyArray<string> => {
  const held = new Set([
    ...digested.flatMap(({ key, fields }) => tagsIn([key, ...fields].join('\n'))),
    ...digest.read.keys(),
  ]);
  return [
    ...[...new Set([...tagsIn(printed), ...page.read.keys()])]
      .filter((path) => !held.has(path))
      .map((path) => `${path} is printed and under no digest`),
    ...[...new Set(wordsIn(printed.replace(TAG, ' ')))]
      .filter((word) => !own.has(word))
      .map((word) => `"${word}" is printed from no field of a record`),
  ];
};

test('every field the six tables print is under the digest of its record, and every other word is the printer own', () => {
  expect(unheld(text, records)).toEqual([]);
});

test('the page of tags is the printed page, each tag being the text of its field', () => {
  const told = (path: string): string =>
    String(
      path
        .split('.')
        .filter((name) => name !== '')
        .reduce<unknown>((value, name) => Reflect.get(Object(value), name), printedFrom),
    );
  const parts = (printed: string) => printed.split(/\n|; | \| /);
  const filled = new Set(
    parts(text.replace(TAG, (_, path: string) => told(path).replaceAll('|', '\\|'))),
  );
  expect(parts(print(printedFrom)).filter((part) => !filled.has(part))).toEqual([]);
});

test('a newly printed field is found when no digest holds it, and a word from other data when no record has it', () => {
  const title = works.find((work) => work.id === 'mwv1')?.title ?? '';
  expect(unheld(`${text} ${title}`, records)).toContainEqual(
    expect.stringContaining('is printed from no field of a record'),
  );
  const withoutPeople = records.filter(({ key }) => !key.endsWith(' person'));
  expect(unheld(text, withoutPeople)).toContain('undated.0.name. is printed and under no digest');
});
