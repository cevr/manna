#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Console, Effect, FileSystem, Option, Path, Schema, Stream } from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { apiRecords, elementTypes, references } from './egw-records.ts';
import { entriesOf, paragraphsOf, question, quoted, storesFlag, treeOf } from './egw-stores.ts';
import { loosely, malformed, plainly } from './html.ts';
import { generator } from './suite.ts';

const SEEDS = [42, 7];

/** The two programs gave a different number of answers than they were asked. */
class AnswersMissing extends Schema.TaggedError<AnswersMissing>()('AnswersMissing', {
  asked: Schema.Finite,
  original: Schema.Finite,
  port: Schema.Finite,
}) {
  override get message() {
    return `asked ${this.asked}, the original answered ${this.original}, the port ${this.port}`;
  }
}

/** The port reads something otherwise than the original. */
class ReadOtherwise extends Schema.TaggedError<ReadOtherwise>()('ReadOtherwise', {
  names: Schema.Array(Schema.String),
}) {
  override get message() {
    return `not equal: ${this.names.join(', ')}`;
  }
}

/** A line to ask both programs, and the answer the store holds, if it does. */
interface Question {
  readonly line: string;
  readonly stored: Option.Option<string>;
}
const asked = (line: string): Question => ({ line, stored: Option.none() });

interface Tally {
  readonly asked: number;
  readonly equal: number;
  readonly kept: number;
  readonly asStored: number;
  readonly unlike: ReadonlyArray<string>;
}
const NONE: Tally = { asked: 0, equal: 0, kept: 0, asStored: 0, unlike: [] };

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

/** An answer with half a UTF-16 pair as U+FFFD: htmlparser2 cuts a character in
 *  two where a tag is cut off after it, and an Ergo string holds none by half. */
const whole = (answer: string) => answer.replaceAll(/\\ud[89a-f][\da-f]{2}/g, '\ufffd');

/** Asks both programs and adds what they answered to a tally. */
const compare = (port: string) =>
  Effect.fn('compare')(function* (tally: Tally, questions: ReadonlyArray<Question>) {
    const input = new TextEncoder().encode(questions.map(({ line }) => `${line}\n`).join(''));
    const original = `${import.meta.dir}/egw-text-original.ts`;
    const [theirs, ours] = yield* Effect.all(
      [answersOf(['bun', original], input), answersOf([port], input)],
      { concurrency: 2 },
    );
    if (theirs.length !== questions.length || ours.length !== questions.length) {
      return yield* AnswersMissing.make({
        asked: questions.length,
        original: theirs.length,
        port: ours.length,
      });
    }
    const unlike = Arr.zip(questions, Arr.zip(theirs, ours))
      .filter(([, [original, port]]) => whole(original) !== port)
      .map(([{ line }, [original, port]]) => `${line}\n  original ${original}\n  port     ${port}`);
    const kept = Arr.zip(questions, ours).flatMap(([{ stored }, port]) =>
      Option.toArray(Option.map(stored, (text) => text === port)),
    );
    return {
      asked: tally.asked + questions.length,
      equal: tally.equal + questions.length - unlike.length,
      kept: tally.kept + kept.length,
      asStored: tally.asStored + kept.filter(Boolean).length,
      unlike: [...tally.unlike, ...unlike].slice(0, 3),
    };
  });

/** The HTML of the API's answers that the repository's studies keep. */
const Kept = Schema.fromJsonString(
  Schema.Array(Schema.Struct({ content: Schema.OptionFromOptional(Schema.String) })),
);
const KEPT = 'packages/cli/outputs/studies/daniel-revelation/reference/egw/_raw';

const keptContents = Effect.fn('keptContents')(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const folder = path.join(import.meta.dir, '..', KEPT);
  const files = (yield* fs.readDirectory(folder)).filter((file) => file.endsWith('.json'));
  const answers = yield* Effect.forEach(files, (file) =>
    Effect.flatMap(fs.readFileString(path.join(folder, file)), Schema.decodeEffect(Kept)),
  );
  return answers.flat().flatMap(({ content }) => Option.toArray(content));
});

/** Reads the same HTML with the TypeScript readers and with ergo/cmd/egw-text,
 *  and holds every answer byte-equal: each paragraph of the EGW store, each
 *  entry of Webster, the API answers the studies keep, and generated HTML and
 *  records. The store keeps a paragraph's tree and not its HTML, so its HTML is
 *  written from the tree, once as the API writes it and once carelessly. */
const main = Effect.fn('main')(function* (flags: {
  readonly binary: string;
  readonly stores: Option.Option<string>;
  readonly most: number;
  readonly cases: number;
}) {
  const path = yield* Path.Path;
  const ask = compare(path.resolve(flags.binary));
  const judged: Array<readonly [string, Tally]> = [];
  const judge = Effect.fnUntraced(function* <E, R>(
    name: string,
    questions: Stream.Stream<ReadonlyArray<Question>, E, R>,
  ) {
    const tally = yield* Stream.runFoldEffect(questions, () => NONE, ask);
    judged.push([name, tally]);
    yield* Console.log(`${name}: ${tally.equal} of ${tally.asked} equal`);
    if (tally.kept > 0)
      yield* Console.log(`  ${tally.asStored} of ${tally.kept} as the store holds them`);
    yield* Effect.forEach(tally.unlike, (unlike) => Console.log(unlike.slice(0, 2000)));
  });
  const once = (questions: ReadonlyArray<Question>) => Stream.make(questions);

  for (const seed of SEEDS) {
    const g = generator(seed);
    const htmls = Arr.makeBy(flags.cases, () => malformed(g));
    yield* judge(
      `generated HTML, events, seed ${seed}`,
      once(htmls.map((html) => asked(question('events', html)))),
    );
    yield* judge(
      `generated HTML, trees and definitions, seed ${seed}`,
      once(
        htmls.flatMap((html) => [
          asked(question('nodes', html)),
          asked(question('definition', 'word', html)),
        ]),
      ),
    );
    const records = [
      ...Arr.makeBy(flags.cases, () => question('reference', references(g))),
      ...Arr.makeBy(flags.cases, () => question('kinds', elementTypes(g))),
      ...Arr.makeBy(flags.cases, () => question(...apiRecords(g))),
    ];
    yield* judge(`generated references and records, seed ${seed}`, once(records.map(asked)));
  }

  const contents = yield* keptContents();
  yield* judge(
    'API answers kept by the studies',
    once(
      contents.flatMap((html) => [asked(question('nodes', html)), asked(question('events', html))]),
    ),
  );

  const entries = yield* entriesOf(flags.stores, flags.most);
  yield* judge(
    'Webster entries, trees',
    Stream.map(entries, (rows) => rows.map((row) => asked(question('nodes', row.source_html)))),
  );
  yield* judge(
    'Webster entries, definitions',
    Stream.map(entries, (rows) =>
      rows.map((row) => ({
        line: question('definition', row.headword, row.source_html),
        stored: Option.some(quoted(row.definition)),
      })),
    ),
  );

  const paragraphs = yield* paragraphsOf(flags.stores, flags.most);
  yield* judge(
    'EGW paragraphs, as the API writes them',
    Stream.map(paragraphs, (rows) =>
      rows.map((row) => ({
        line: question('nodes', plainly(treeOf(row.nodes_json))),
        stored: Option.some(`${row.nodes_json}\t${quoted(row.content_text)}`),
      })),
    ),
  );
  yield* judge(
    'EGW paragraphs, written carelessly',
    Stream.map(paragraphs, (rows) =>
      rows.map((row) =>
        asked(question('nodes', loosely(treeOf(row.nodes_json), generator(row.rowid)))),
      ),
    ),
  );

  const names = judged
    .filter(([, { asked, equal }]) => asked === 0 || equal < asked)
    .map(([name]) => name);
  if (names.length > 0) return yield* ReadOtherwise.make({ names });
  yield* Console.log('EGW TEXT EXIT: 0');
}, Effect.scoped);

Command.make(
  'egw-text',
  {
    binary: Flag.String('binary').pipe(
      Flag.withDescription('ergo/cmd/egw-text, built'),
      Flag.withDefault('bin/egw-text'),
    ),
    stores: storesFlag,
    most: Flag.Int('most').pipe(
      Flag.withDescription('Read at most so many rows of a store'),
      Flag.withDefault(Number.MAX_SAFE_INTEGER),
    ),
    cases: Flag.Int('cases').pipe(
      Flag.withDescription('Generated cases for each seed'),
      Flag.withDefault(4000),
    ),
  },
  main,
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
