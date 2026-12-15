#!/usr/bin/env bun

import { BunCrypto, BunRuntime, BunServices } from '@effect/platform-bun';
import { BibleService } from '@manna/core/bible/service';
import * as BibleDbBun from '@manna/core/bible-db/bun';
import { Clock, Console, Effect, FileSystem, Layer, Option, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';

import { DRAW, type FindGroup, type FindItem, type TieKind, type TiePair } from './extract.ts';
import {
  EVAL_DIR,
  fail,
  FindRow,
  freeze,
  LOCK,
  lockExcludes,
  readText,
  rowsOf,
  SEED,
  TieRow,
} from './freeze.ts';
import { checkLock, parseLock } from './lock.ts';
import { reviewText } from './review.ts';
import { findToday, hitRate, tiesToday, type Ranked } from './score.ts';

interface Test {
  readonly find: readonly FindItem[];
  readonly ties: readonly TiePair[];
  readonly excluded: number;
}

/** The locked test with the struck items left out; a test file not the locked one fails. */
const loadTest = Effect.fn('tiesEval.loadTest')(function* () {
  const path = yield* Path.Path;
  const lock = yield* parseLock(yield* readText(path.join(EVAL_DIR, LOCK)));
  const checked = yield* checkLock(EVAL_DIR, lock);
  yield* Console.log(`test files (sha256 against eval/${LOCK}):`);
  yield* Effect.forEach(checked, (c) => {
    let mark = 'ok     ';
    if (!c.ok) mark = 'CHANGED';
    return Console.log(`  ${mark} ${c.sha256 || '(missing)'}  ${c.file}`);
  });
  const changed = checked.filter((c) => !c.ok).map((c) => c.file);
  if (changed.length > 0) {
    return yield* fail(`test file changed since eval/${LOCK}: ${changed.join(', ')}`);
  }
  const struck = new Set(
    rowsOf(yield* readText(path.join(EVAL_DIR, 'exclude.txt')))
      .map((line) => line.trim())
      .filter((line) => !line.startsWith('#')),
  );
  const find = yield* Effect.forEach(
    rowsOf(yield* readText(path.join(EVAL_DIR, 'find.jsonl'))),
    (row) => Schema.decodeEffect(FindRow)(row),
  );
  const ties = yield* Effect.forEach(
    rowsOf(yield* readText(path.join(EVAL_DIR, 'ties.jsonl'))),
    (row) => Schema.decodeEffect(TieRow)(row),
  );
  const kept = <A extends { readonly id: string }>(rows: readonly A[]) =>
    rows.filter((row) => !struck.has(row.id));
  const test: Test = {
    find: kept(find),
    ties: kept(ties),
    excluded: find.length + ties.length - kept(find).length - kept(ties).length,
  };
  const held = lock.files.filter(([, split]) => split === 'held-out').length;
  const counts = new Map(lock.counts);
  yield* Console.log(
    `drawn: seed ${lock.seed}, from ${counts.get('teaching files read') ?? 0} teaching files in packages/cli/outputs at ${lock.source}; items from ${lock.files.length} files (${lock.files.length - held} dev, ${held} held-out by file)`,
  );
  yield* Console.log(
    `  pools: gloss ${counts.get('pool gloss') ?? 0}, map ${counts.get('pool map') ?? 0}, garbled ${counts.get('pool garbled') ?? 0}; drawn up to gloss ${DRAW.gloss}, map ${DRAW.map}, garbled ${DRAW.garbled}`,
  );
  yield* Console.log(`  struck by eval/exclude.txt: ${test.excluded}`);
  return test;
});

const pad = (text: string | number, width: number) => String(text).padEnd(width);

const GROUPS: readonly FindGroup[] = ['gloss', 'map', 'garbled'];
const KINDS: readonly TieKind[] = ['chain', 'tangent', 'thread'];

const rankOf = (ranked: readonly Ranked[]) => new Map(ranked.map((r) => [r.id, r.rank]));

const findTable = (items: readonly FindItem[], ranks: ReadonlyMap<string, number>) =>
  GROUPS.flatMap((group) =>
    (['all', 'dev', 'held-out'] as const).map((split) => {
      const rows = items.filter(
        (item) => item.group === group && (split === 'all' || item.split === split),
      );
      const got = rows.map((item) => ranks.get(item.id) ?? 0);
      return `  ${pad(group, 8)} ${pad(split, 9)} ${pad(rows.length, 4)} ${pad(hitRate(got, 1), 7)} ${pad(hitRate(got, 3), 7)} ${hitRate(got, 10)}`;
    }),
  );

const tieTable = (pairs: readonly TiePair[], ranks: ReadonlyMap<string, number>) =>
  [...KINDS, 'all' as const].map((kind) => {
    const rows = pairs.filter((pair) => kind === 'all' || pair.kind === kind);
    const got = rows.map((pair) => ranks.get(pair.id) ?? 0);
    const dev = rows.filter((pair) => pair.split === 'dev').map((pair) => ranks.get(pair.id) ?? 0);
    const held = rows
      .filter((pair) => pair.split === 'held-out')
      .map((pair) => ranks.get(pair.id) ?? 0);
    return `  ${pad(kind, 8)} ${pad(rows.length, 4)} ${pad(hitRate(got, 10), 7)} ${pad(hitRate(dev, 10), 7)} ${hitRate(held, 10)}`;
  });

const BibleLive = BibleService.Live.pipe(Layer.provideMerge(BibleDbBun.Default));

/** The `today` leg: what exists before any mining, scored on the frozen test. */
const today = Effect.fn('tiesEval.today')(function* (test: Test) {
  const counts = GROUPS.map(
    (group) => `${group} ${test.find.filter((i) => i.group === group).length}`,
  );
  const kinds = KINDS.map((kind) => `${kind} ${test.ties.filter((t) => t.kind === kind).length}`);
  yield* Console.log(`find: ${test.find.length} items (${counts.join(', ')})`);
  yield* Console.log(`ties: ${test.ties.length} pairs (${kinds.join(', ')})`);
  const started = yield* Clock.currentTimeMillis;
  const found = rankOf(yield* findToday(test.find));
  const tied = rankOf(yield* tiesToday(test.ties));
  yield* Console.log(
    '\nfind, leg today: manna verse "<query>" through its own call (parseBibleQuery, then BibleService.search, 10 results), in one process',
  );
  yield* Console.log(
    `  ${pad('group', 8)} ${pad('split', 9)} ${pad('n', 4)} ${pad('top1', 7)} ${pad('top3', 7)} top10`,
  );
  yield* Effect.forEach(findTable(test.find, found), (line) => Console.log(line));
  yield* Console.log(
    '\nties, leg today: the to-verse among the first 10 bible.db cross_refs rows of the from-verse (BibleDatabase.getCrossRefs order)',
  );
  yield* Console.log(
    `  ${pad('kind', 8)} ${pad('n', 4)} ${pad('top10', 7)} ${pad('dev', 7)} held-out`,
  );
  yield* Effect.forEach(tieTable(test.ties, tied), (line) => Console.log(line));
  yield* Console.log(
    `\nscored in ${(((yield* Clock.currentTimeMillis) - started) / 1000).toFixed(1)} s`,
  );
}, Effect.provide(BibleLive));

const leg = Flag.String('leg').pipe(
  Flag.withDefault('today'),
  Flag.withDescription('The leg to score: today (manna verse and bible.db cross_refs)'),
);
const freezeFlag = Flag.Boolean('freeze').pipe(
  Flag.withDefault(false),
  Flag.withDescription('Write the test from the teaching files once; refused once the lock exists'),
);
const source = Flag.String('source').pipe(
  Flag.withDefault('HEAD'),
  Flag.withDescription('The commit --freeze reads packages/cli/outputs at'),
);
const lockExcludesFlag = Flag.Boolean('lock-excludes').pipe(
  Flag.withDefault(false),
  Flag.withDescription('Record the ids struck in eval/exclude.txt in the lock'),
);
const out = Flag.String('out').pipe(
  Flag.withDefault(EVAL_DIR),
  Flag.withDescription('The folder --freeze writes the test and its lock to'),
);
const review = Flag.String('review').pipe(
  Flag.optional,
  Flag.withDescription('Write the owner review sheet (30 seeded items per group and 30 ties) here'),
);

const command = Command.make(
  'ties:eval',
  { leg, freeze: freezeFlag, lockExcludes: lockExcludesFlag, source, out, review },
  (args) =>
    Effect.gen(function* () {
      if (args.freeze) return yield* freeze(args.source, args.out);
      if (args.lockExcludes) return yield* lockExcludes(args.out);
      const test = yield* loadTest();
      if (Option.isSome(args.review)) {
        const fs = yield* FileSystem.FileSystem;
        yield* fs.writeFileString(args.review.value, reviewText(test.find, test.ties, SEED));
        yield* Console.log(`review sheet: ${args.review.value}`);
      }
      if (args.leg !== 'today')
        return yield* fail(`no leg named ${args.leg}: today is the only one`);
      yield* today(test);
    }).pipe(
      Effect.tapErrorTag('EvalFailed', (error) => Console.error(`ties:eval: ${error.message}`)),
    ),
).pipe(
  Command.withDescription('Score a leg of the find and ties test frozen from the teaching files'),
);

Command.run(command, { version: '1.0.0' }).pipe(
  Effect.provide(Layer.mergeAll(BunServices.layer, BunCrypto.layer)),
  BunRuntime.runMain,
);
