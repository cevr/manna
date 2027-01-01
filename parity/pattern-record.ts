#!/usr/bin/env bun
/* oxlint-disable no-restricted-imports, no-extend-native, effect/noGlobals, effect/noNullish, effect/noTernary, effect/noThisOutsideClass, effect/noUnknownParameters, effect/noRuntimeTypeof -- it listens at the language's own expressions while @manna/core reads: nothing stands between a pattern and its text. */

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, FileSystem, Option, Path } from 'effect';
import { Command } from 'effect/cli';

import { bibleOf } from '../packages/core/src/bible/quoted.ts';
import { readerFor } from '../packages/core/src/egw/commentary-links.ts';
import { readCitations, readTable } from '../packages/core/src/local-book/citations.ts';
import { cited, linked, TEXTS, VERSES } from './egw-citations.ts';
import { seedFlag } from './flags.ts';
import { generator } from './suite.ts';

/** Patterns for what no text of the readers shows: a group left out of a later
 *  round, a round that takes nothing, a character of two units, lazy counts. */
const FIXED: ReadonlyArray<readonly [RegExp, string]> = [
  [/(?:(a)|b)*/, 'abab'],
  [/(a*)*/, 'b'],
  [/(?:a?)*?b/, 'aab'],
  [/(z)((a+)?(b+)?(c))*/, 'zaacbbbcac'],
  [/(?=(a+))a*b\b/, 'baaabac'],
  [/(?<=(\d+)(\d+))$/, '1053'],
  [/(?<!a{2,3})b/, 'aab ab aaaab b'],
  [/(?<=[^x]{2})y/, '😀y xxy “ay'],
  [/^.$/, '😀'],
  [/./, '😀é\n“\u2028a'],
  [/[^a]{3}/, 'a😀😀“é'],
  [/[“-”]+\s\S/, '“”\u00a0é'],
  [/a{2,}?b|a{1,2}?/, 'aaab aac'],
  [/(?<one>a)?(?<two>b)?/, 'ab b a'],
  [/[A-Z]+é[^a-c]/i, 'abcéD ABéb'],
  [/\Bb\b|\D\.-/, 'ab b. x.-'],
  [/[\]\\-]+/, 'a]-\\]'],
  [/^(?:\w+|[\d ]+|(?:a|aa)+)*$/, `${'aa 1844'.repeat(4)}!`],
];

const seen = new Map<string, { readonly pattern: RegExp; readonly texts: Set<string> }>();
const listen = (pattern: unknown, text: string): void => {
  if (!(pattern instanceof RegExp)) return;
  const key = String(pattern);
  const held = seen.get(key) ?? { pattern, texts: new Set<string>() };
  seen.set(key, held);
  held.texts.add(text);
};

/** Notes every pattern and text that the language is given while work runs. */
const listening = (work: () => void): void => {
  const { exec, test } = RegExp.prototype;
  const { matchAll, match, replace, replaceAll, split } = String.prototype;
  const own = { matchAll, match, replace, replaceAll, split };
  RegExp.prototype.exec = function (text) {
    listen(this, text);
    return exec.call(this, text);
  };
  RegExp.prototype.test = function (text) {
    listen(this, text);
    return test.call(this, text);
  };
  for (const [name, method] of Object.entries(own))
    Object.assign(String.prototype, {
      [name](this: string, pattern: unknown, ...rest: ReadonlyArray<unknown>) {
        listen(pattern, String(this));
        return Reflect.apply(method, this, [pattern, ...rest]);
      },
    });
  work();
  Object.assign(RegExp.prototype, { exec, test });
  Object.assign(String.prototype, own);
};

/** An offset in units as the port counts it: bytes, two for half a character. */
const bytesTo = (text: string, at: number): number => {
  if (at < 0) return -1;
  const half = /[\ud800-\udbff]$/.test(text.slice(0, at));
  return half ? Buffer.byteLength(text.slice(0, at - 1)) + 2 : Buffer.byteLength(text.slice(0, at));
};

/** One line: a pattern, whether it folds cases, a text, and for each match its
 *  offsets and its groups'. */
const lineOf = (pattern: RegExp, text: string): string => {
  const all = new RegExp(pattern.source, pattern.flags.includes('i') ? 'dgi' : 'dg');
  const matches = [...text.matchAll(all)].map(({ indices }) =>
    (indices ?? []).flatMap((pair) => [
      bytesTo(text, pair?.[0] ?? -1),
      bytesTo(text, pair?.[1] ?? -1),
    ]),
  );
  return JSON.stringify({
    source: pattern.source,
    folds: pattern.flags.includes('i'),
    text,
    matches,
  });
};

/** Records what JavaScript matches, in ergo/pattern/testdata/matches.jsonl, for
 *  the port's test MatchesAreJavaScripts: every pattern of the readers of
 *  citations and links, with texts that they are given. */
const record = Effect.fn('record')(function* (seed: number) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const g = generator(seed);
  const bible = bibleOf(
    VERSES.map((text, at) => ({ book: 1 + at, chapter: 1, verse: 1 + at, text: text })),
  );
  const texts = [...TEXTS.cited, ...Array.from({ length: 300 }, () => cited(g))];
  listening(() => {
    for (const text of texts) {
      readCitations(text, Option.some({ book: 27, chapter: 8 }), [], bible);
      readTable(text.replaceAll('. ', '\t'), bible);
    }
    const reader = readerFor('GC', Option.some(bible));
    for (let at = 0; at < 300; at += 1) {
      const { title, printed, before, after } = linked(g);
      reader.read([
        {
          element_type: 'p',
          nodes: [
            { _tag: 'Text', text: before },
            {
              _tag: 'ScriptureRef',
              title,
              dataLink: '',
              children: [{ _tag: 'Text', text: printed }],
            },
            { _tag: 'Text', text: after },
          ],
        },
      ]);
    }
  });
  const pairs = [...seen.values()].flatMap(({ pattern, texts: given }) => {
    const matching = [...given].filter((text) =>
      new RegExp(pattern.source, pattern.flags.replace('g', '')).test(text),
    );
    const others = [...given].filter((text) => !matching.includes(text));
    return [...matching.slice(0, 8), ...others.slice(0, 3)]
      .filter((text) => text.length < 1200 && text.isWellFormed())
      .map((text) => [pattern, text] as const);
  });
  const lines = [...FIXED, ...pairs].map(([pattern, text]) => lineOf(pattern, text));
  const file = path.join(import.meta.dir, '../ergo/pattern/testdata/matches.jsonl');
  yield* fs.makeDirectory(path.dirname(file), { recursive: true });
  yield* fs.writeFileString(file, lines.map((line) => line + '\n').join(''));
  yield* Console.log(`recorded ${lines.length} texts of ${seen.size} patterns into ${file}`);
});

Command.make('pattern-record', { seed: seedFlag }, ({ seed }) => record(seed)).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
