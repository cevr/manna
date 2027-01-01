#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Console, Effect, FileSystem, Path, Schema, Stream } from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { question } from './egw-stores.ts';
import { filed, marked, names, quoting, words, wrapped, written } from './notes-words.ts';
import { generator } from './suite.ts';

const SEEDS = [42, 7];
const OUTPUTS = 'packages/cli/outputs';

/** The port reads something otherwise than the original. */
class ReadOtherwise extends Schema.TaggedError<ReadOtherwise>()('ReadOtherwise', {
  names: Schema.Array(Schema.String),
}) {
  override get message() {
    return `not equal: ${this.names.join(', ')}`;
  }
}

const kept = (keep: boolean, text: string): ReadonlyArray<string> => {
  if (keep) return [text];
  return [];
};

/** A text for each character that Markdown reads by its class: one with a case,
 *  as the label of a link and of its definition; and a mark, beside emphasis. */
const characters = Arr.range(0x80, 0x1ffff)
  .filter((code) => code < 0xd800 || code > 0xdfff)
  .flatMap((code) => {
    const it = String.fromCodePoint(code);
    const [lower, upper] = [it.toLowerCase(), it.toUpperCase()];
    return [
      ...kept(lower !== upper, `[${it}]\n\n[${lower}]: /l\n\n[${upper}]\n`),
      ...kept(/[\p{P}\p{S}]/u.test(it), `a*${it}b${it}*d ${it}*c*`),
    ];
  });

/** Whether a document has none of what ergo/bunmarkdown/DIFFERENCES.md names:
 *  a table, a wiki link, JavaScript, or an address without brackets. */
const drawable = (text: string) =>
  !/^[ \t>]*(?::-+:?|-+:)[ \t]*$/m.test(text) &&
  !/\||\[\[|[`~]{3} *(?:[cm]?[jt]s|[jt]sx|(?:java|type)script)\b|(?<![<a-z])(?:https?:|ftp:|www\.)|\w@\w/i.test(
    text,
  );

/** The answer of a driver that stopped before the question. */
const MISSING = 'no answer';

const answersOf = Effect.fn('answersOf')(function* (
  [program, ...args]: readonly [string, ...ReadonlyArray<string>],
  input: Uint8Array,
) {
  const spawner = yield* ChildProcessSpawner;
  const out = yield* spawner.string(
    ChildProcess.make(program, args, {
      stdin: Stream.make(input),
      stderr: 'inherit',
      forceKillAfter: '5 seconds',
    }),
  );
  return out.split('\n').slice(0, -1);
});

/** An answer with half a UTF-16 pair as U+FFFD, as JSON escapes one and as YAML
 *  does within it: an Ergo string holds none by half. */
const whole = (answer: string) =>
  answer.replaceAll(/\\"\\\\uD[89A-F][\dA-F]{2}\\"|\\ud[89a-f][\da-f]{2}/g, '\ufffd');

/** How far two answers are the same. */
const sharedLength = (one: string, other: string) => {
  let at = 0;
  while (at < one.length && one[at] === other[at]) at += 1;
  return at;
};

/** Asks what a note is made of of the TypeScript CLI's functions and of
 *  ergo/cmd/notes-text, and holds every answer byte-equal: front matter read and
 *  written again, a document's title, HTML and sections, its quotations, and the
 *  order of names; for generated texts and for every document that the
 *  repository keeps. */
const main = Effect.fn('main')(function* (flags: {
  readonly binary: string;
  readonly cases: number;
  readonly shown: number;
}) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const port = path.resolve(flags.binary);
  const original = path.join(import.meta.dir, 'notes-text-original.ts');
  const wrong: string[] = [];
  const judge = Effect.fnUntraced(function* (name: string, questions: ReadonlyArray<string>) {
    const input = new TextEncoder().encode(questions.map((line) => `${line}\n`).join(''));
    const theirs = yield* answersOf([process.execPath, original], input);
    const ours = yield* answersOf([port], input);
    const unlike = Arr.makeBy(
      questions.length,
      (i) => [questions[i], theirs[i], ours[i]] as const,
    ).filter(([, one = MISSING, other]) => whole(one) !== other);
    yield* Console.log(`${name}: ${questions.length - unlike.length} of ${questions.length} equal`);
    if (unlike.length > 0) wrong.push(name);
    for (const [line, one, other] of unlike.slice(0, flags.shown)) {
      const from = Math.max(0, sharedLength(one ?? '', other ?? '') - 40);
      yield* Console.log(
        `${line}\n  original ${one?.slice(from)}\n  port     ${other?.slice(from)}`,
      );
    }
  });

  for (const seed of SEEDS) {
    const g = generator(seed);
    const asks = (kinds: ReadonlyArray<string>, make: () => string) =>
      Arr.makeBy(flags.cases, make).flatMap((text) => kinds.map((kind) => question(kind, text)));
    yield* judge(
      `front matter, seed ${seed}`,
      asks(['matter', 'updated'], () => filed(g)),
    );
    yield* judge(
      `documents, seed ${seed}`,
      asks(['sections', 'note'], () => written(g)),
    );
    yield* judge(
      `Markdown, seed ${seed}`,
      asks(['note'], () => marked(g)),
    );
    yield* judge(
      `for a terminal, seed ${seed}`,
      [...Arr.makeBy(flags.cases, () => marked(g)), ...Arr.makeBy(flags.cases, () => wrapped(g))]
        .filter(drawable)
        .map((text) => question('drawn', text)),
    );
    yield* judge(
      `quotations, seed ${seed}`,
      asks(['citations'], () => quoting(g)),
    );
    yield* judge(
      `comparisons, seed ${seed}`,
      Arr.makeBy(flags.cases, () => {
        const text = words(g);
        return question('appears', `${words(g)} ${text}`, g.pick(text, text, words(g)));
      }),
    );
    yield* judge(
      `names, seed ${seed}`,
      asks(['sorted'], () => names(g)),
    );
  }

  const tables = yield* fs.readFileString(
    path.join(import.meta.dir, '../ergo/bunmarkdown/tables.ergo'),
  );
  const entities = [...tables.matchAll(/"([A-Za-z][A-Za-z0-9]+)"/g)].map(
    ([, name]) => `&${name}; &${name}`,
  );
  yield* judge(
    'characters and entities',
    [...characters, ...entities].map((text) => question('note', text)),
  );

  const root = path.join(import.meta.dir, '..', OUTPUTS);
  const files = (yield* fs.readDirectory(root, { recursive: true })).filter((file) =>
    file.endsWith('.md'),
  );
  const kept = yield* Effect.forEach(files.toSorted(), (file) =>
    fs.readFileString(path.join(root, file)),
  );
  yield* judge(
    'documents that the repository keeps',
    kept.flatMap((text) =>
      ['matter', 'updated', 'sections', 'note', 'citations'].map((kind) => question(kind, text)),
    ),
  );
  if (wrong.length > 0) return yield* ReadOtherwise.make({ names: wrong });
  yield* Console.log('NOTES TEXT EXIT: 0');
}, Effect.scoped);

Command.make(
  'notes-text',
  {
    binary: Flag.String('binary').pipe(
      Flag.withDescription('ergo/cmd/notes-text, built'),
      Flag.withDefault('bin/notes-text'),
    ),
    cases: Flag.Int('cases').pipe(
      Flag.withDescription('Generated cases for each seed'),
      Flag.withDefault(4000),
    ),
    shown: Flag.Int('shown').pipe(
      Flag.withDescription('How many unequal answers to show of each kind'),
      Flag.withDefault(3),
    ),
  },
  main,
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
