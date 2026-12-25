#!/usr/bin/env bun

import { Database } from 'bun:sqlite';

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import {
  Array as Arr,
  Clock,
  Console,
  Effect,
  FileSystem,
  Option,
  Path,
  Schema,
  Stream,
} from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { binaryFlag } from './flags.ts';
import { generator, type Suite, type World } from './suite.ts';
import { root, worldFor } from './world.ts';

/** A command failed, or answered otherwise than it does alone. */
class LockBroke extends Schema.TaggedError<LockBroke>()('LockBroke', {
  broken: Schema.Array(Schema.String),
}) {
  override get message() {
    return [...this.broken, 'LOCKS EXIT: 1'].join('\n');
  }
}

type Args = ReadonlyArray<string>;

/** What the store of the writings has beside it when a round starts: the files of
 *  a program that had it open and ended (the log empty), or nothing. */
const BESIDE = ['log', 'nothing'] as const;
/** Who runs at once: Ergo alone, both by turns, or both beside a writer. */
const WHO = ['ergo', 'mixed', 'writer'] as const;
/** Whose each reader is, by turns. */
const SIDES = {
  ergo: ['ergo'],
  mixed: ['ergo', 'typescript'],
  writer: ['ergo', 'typescript'],
} as const;
const AT_ONCE = [2, 4, 8];

const WRITINGS = 'egw-paragraphs.db';
const HYMNAL = 'hymnal.db';
const WEBSTER = 'webster.db';
const BOOK = '../book';
const ADD: Args = ['egw', 'add', BOOK];
const REMOVE: Args = ['egw', 'remove', 'TRACT1'];

/** The reads: four of the writings, one of the writings beside the Bible, and one
 *  of each other store. The last of the writings is of the book that comes and goes. */
const READS: Arr.NonEmptyReadonlyArray<Args> = [
  ['egw', 'lookup', 'DA 25.2'],
  ['egw', 'lookup', 'TRACT1 1.1', '--json'],
  ['egw', 'books'],
  ['egw', 'commentary', 'Philemon 1:10'],
  ['check', 'study.md'],
  ['study', 'verse', 'Jude 1:3'],
  ['hymns', 'get', '100'],
  ['webster', 'grace'],
];

const suite: Suite = {
  stores: {},
  home: [WRITINGS, 'bible.db', HYMNAL, WEBSTER],
  files: {
    'study.md':
      '- _Genesis 1:1._ "In the beginning God created"\n[SOP DA 25.2] "Christ was treated as we deserve"\n',
  },
  mutants: [],
  sessions: () => [],
};

/** The original reads a book and then its paragraph, each as the store is by then: a
 *  book taken away between the two is this failure (ergo/writings/DIFFERENCES.md). */
const TORN = /WritingsPublicationNotFoundError/;

interface Answer {
  readonly out: string;
  readonly err: string;
  readonly code: number;
  readonly took: number;
}

const sameAs = (answer: Answer) => (other: Answer) =>
  answer.code === other.code && answer.out === other.out && answer.err === other.err;

const text = <E>(stream: Stream.Stream<Uint8Array, E>) =>
  Stream.mkString(Stream.decodeText(stream));

const answerOf = Effect.fn('answerOf')(function* (program: string, args: Args, world: World) {
  const spawner = yield* ChildProcessSpawner;
  const from = yield* Clock.currentTimeMillis;
  const child = yield* spawner.spawn(
    ChildProcess.make(program, args, {
      cwd: `${world.dir}/work`,
      env: world.env,
      extendEnv: false,
      stdin: 'ignore',
      forceKillAfter: '5 seconds',
    }),
  );
  const [out, err, code] = yield* Effect.all(
    [text(child.stdout), text(child.stderr), child.exitCode],
    { concurrency: 3 },
  ).pipe(Effect.timeout('2 minutes'));
  const took = (yield* Clock.currentTimeMillis) - from;
  const answer: Answer = { out, err, code: Number(code), took };
  return answer;
}, Effect.scoped);

interface Programs {
  readonly ergo: string;
  readonly typescript: string;
}

/** A world with clones of the installed stores and a book to add. */
const shelf = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const world = yield* worldFor(suite);
  const tract = path.join(yield* root, 'packages/core/src/local-book/fixtures/tract');
  yield* fs.copy(tract, path.join(world.dir, 'book'));
  return { world, store: path.join(world.dir, 'home/.bible', WRITINGS) };
});

/** Takes the log into the store and leaves nothing beside it. */
const settle = Effect.fn('settle')(function* (store: string) {
  const fs = yield* FileSystem.FileSystem;
  yield* Effect.sync(() => {
    const db = new Database(store);
    db.run('PRAGMA busy_timeout = 5000');
    db.run('PRAGMA wal_checkpoint(TRUNCATE)');
    db.close();
  });
  yield* Effect.forEach(['-wal', '-shm'], (side) => fs.remove(store + side, { force: true }));
});

/** What a failed line said, without the line's own answer. */
const told = (args: Args, side: string, { code, out, err }: Answer) =>
  `${side} ${args.join(' ')}: exit ${code} ${(err + out).slice(0, 200)}`;

/** Law 1: commands that start together each answer as they do alone, whoever reads
 *  or writes the store beside them. */
const together = Effect.fn('together')(function* (
  { ergo, typescript }: Programs,
  seed: number,
  rounds: number,
) {
  const fs = yield* FileSystem.FileSystem;
  const { world, store } = yield* shelf;
  const lone = Effect.forEach(READS, (args) => answerOf(typescript, args, world));
  const without = yield* lone;
  const index = yield* fs.readFile(`${store}-shm`);
  yield* answerOf(typescript, ADD, world);
  const holding = yield* lone;
  yield* answerOf(typescript, REMOVE, world);
  const { next } = generator(seed);
  const broken: string[] = [];
  const turns: [Args, Args] = [ADD, REMOVE];
  const round = Effect.fn('round')(function* (
    beside: (typeof BESIDE)[number],
    who: (typeof WHO)[number],
    count: number,
  ) {
    yield* settle(store);
    if (beside === 'log') {
      yield* fs.writeFileString(`${store}-wal`, '');
      yield* fs.writeFile(`${store}-shm`, index);
    }
    const readers = Arr.makeBy(count - Number(who === 'writer'), (at) => {
      const read = next() % READS.length;
      return { read, side: SIDES[who][at % 2] ?? 'ergo' };
    });
    const write = Effect.gen(function* () {
      if (who !== 'writer') return [];
      const [args] = turns;
      turns.reverse();
      const answer = yield* answerOf(ergo, args, world);
      if (answer.code === 0) return [];
      return [told(args, 'the writer', answer)];
    });
    const read = Effect.forEach(
      readers,
      ({ read, side }) =>
        Effect.gen(function* () {
          const args = READS[read] ?? READS[0];
          const answer = yield* answerOf({ ergo, typescript }[side], args, world);
          const due = [...without.slice(read, read + 1), ...holding.slice(read, read + 1)];
          if (answer.code === 0 && due.some(sameAs(answer))) return [];
          if (side === 'typescript' && who === 'writer' && TORN.test(answer.err + answer.out))
            return [];
          return [told(args, side, answer)];
        }),
      { concurrency: 8 },
    );
    const [wrote, said] = yield* Effect.all([write, read], { concurrency: 2 });
    return [...wrote, ...said.flat()];
  });
  for (const beside of BESIDE) {
    for (const who of WHO) {
      for (const count of AT_ONCE) {
        const all = yield* Effect.forEach(Arr.makeBy(rounds, String), () =>
          round(beside, who, count),
        );
        const failed = all.filter((each) => each.length > 0);
        const line = `together ${seed}: ${beside} beside, ${who}, ${count} at once`;
        yield* Console.log(`${line}: ${failed.length} of ${rounds} rounds failed`);
        broken.push(
          ...failed
            .flat()
            .slice(0, 1)
            .map((first) => `${line}: ${failed.length} failed: ${first}`),
        );
      }
    }
  }
  return broken;
}, Effect.scoped);

/** The words of SQLite in a failure: both programs give them. */
const wordsOf = ({ out, err }: Answer) =>
  Option.getOrElse(
    Option.flatMapNullishOr(
      Option.fromNullishOr(
        /SQLiteError: (.+)|cannot answer[^\n]*?: (database is locked)/.exec(out + err),
      ),
      (found) => found[1] ?? found[2],
    ),
    () => '',
  );

/** Holds a file as a writer does that keeps every reader out, or readers alone in. */
const holding = (file: string, lock: 'EXCLUSIVE' | 'IMMEDIATE') =>
  Effect.acquireRelease(
    Effect.sync(() => {
      const db = new Database(file);
      if (lock === 'EXCLUSIVE') db.run('PRAGMA locking_mode = EXCLUSIVE');
      db.run(`BEGIN ${lock}`);
      db.run('CREATE TABLE held (one)');
      return db;
    }),
    (db) =>
      Effect.sync(() => {
        db.run('ROLLBACK');
        db.close();
      }),
  );

/** How long each file's reader waits in the original: @effect/sql-sqlite-bun gives
 *  the writings 5 s, and `new Database` the hymnal and the dictionary nothing. */
const WAITS = [
  { file: WRITINGS, wait: 5000, reads: READS.slice(0, 6) },
  { file: HYMNAL, wait: 0, reads: [['hymns', 'get', '100']] },
  { file: WEBSTER, wait: 0, reads: [['webster', 'grace']] },
];

/** Law 2: a lock that outlasts the wait ends both programs with status 1, after the
 *  same wait and with SQLite's same words; one that does not is waited out; and one
 *  that lets readers in stops no Ergo reader (ergo/writings/DIFFERENCES.md). */
const past = Effect.fn('past')(function* ({ ergo, typescript }: Programs) {
  const path = yield* Path.Path;
  const { world } = yield* shelf;
  const both = (args: Args) =>
    Effect.all([answerOf(typescript, args, world), answerOf(ergo, args, world)], {
      concurrency: 2,
    });
  const broken: string[] = [];
  const holds = Effect.fn('holds')(function* (what: string, held: boolean) {
    yield* Console.log(`past: ${what}`);
    if (!held) broken.push(`past: ${what}`);
  });
  for (const { file, wait, reads } of WAITS) {
    const at = path.join(world.dir, 'home/.bible', file);
    for (const args of reads) {
      const line = `${file} ${args.join(' ')}`;
      const [alone] = yield* both(args);
      const [original, ported] = yield* Effect.scoped(
        Effect.andThen(holding(at, 'EXCLUSIVE'), both(args)),
      );
      const inTime = [original, ported].every(({ took }) => took >= wait && took < wait + 3000);
      const words = wordsOf(ported);
      yield* holds(
        `${line} locked: ${original.code} "${wordsOf(original)}" ${original.took} ms, ${ported.code} "${words}" ${ported.took} ms`,
        original.code === 1 &&
          ported.code === 1 &&
          ported.out === '' &&
          words !== '' &&
          words === wordsOf(original) &&
          inTime,
      );
      if (wait === 0) continue;
      const released = Effect.scoped(
        Effect.andThen(holding(at, 'EXCLUSIVE'), Effect.sleep('1500 millis')),
      );
      const [, waited] = yield* Effect.all(
        [released, Effect.andThen(Effect.sleep('200 millis'), both(args))],
        { concurrency: 2 },
      );
      yield* holds(`${line} locked for 1.5 s`, waited.every(sameAs(alone)));
      const answer = yield* Effect.scoped(
        Effect.andThen(holding(at, 'IMMEDIATE'), answerOf(ergo, args, world)),
      );
      yield* holds(`${line} beside a writer`, sameAs(alone)(answer));
    }
  }
  return broken;
}, Effect.scoped);

const LAWS = ['together', 'past'] as const;

const judge = Effect.fn('judge')(function* (input: {
  readonly law: ReadonlyArray<(typeof LAWS)[number]>;
  readonly binary: string;
  readonly seed: Option.Option<number>;
  readonly rounds: number;
}) {
  const path = yield* Path.Path;
  const programs = {
    ergo: path.resolve(input.binary),
    typescript: path.join(yield* root, 'packages/cli/bin/manna'),
  };
  const wanted = (law: (typeof LAWS)[number]) => input.law.length === 0 || input.law.includes(law);
  const seeds = Option.match(input.seed, { onNone: () => [42, 7], onSome: Arr.of });
  const broken: string[] = [];
  if (wanted('past')) broken.push(...(yield* past(programs)));
  if (wanted('together')) {
    for (const seed of seeds) broken.push(...(yield* together(programs, seed, input.rounds)));
  }
  if (broken.length > 0) return yield* LockBroke.make({ broken });
  yield* Console.log('LOCKS EXIT: 0');
});

const law = Flag.Literals('law', LAWS).pipe(
  Flag.withDescription('Only this law; both without it'),
  Flag.atLeast(0),
);
const seed = Flag.Int('seed').pipe(Flag.withDescription('Only this seed'), Flag.optional);
const rounds = Flag.Int('rounds').pipe(
  Flag.withDescription('Rounds of each store, company and count'),
  Flag.withDefault(500),
);

Command.make('locks', { law, binary: binaryFlag, seed, rounds }, judge).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
