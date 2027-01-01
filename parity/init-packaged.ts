#!/usr/bin/env bun

import { Database } from 'bun:sqlite';

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, Equal, FileSystem, Path, Schema } from 'effect';
import { Command } from 'effect/cli';

import { binaryFlag } from './flags.ts';
import { execute } from './process.ts';
import { step } from './suite.ts';
import { topicStores } from './topic-stores.ts';
import { root, worldFor } from './world.ts';

/** Where an install keeps its topics: beside the program, beside its folder, or in
 *  a checkout that it is run from; and with a `+` the ones whose last writes are in a
 *  log. */
const PLACES = {
  beside: 'bin/data/topics.db',
  above: 'data/topics.db',
  checkout: 'work/packages/core/data/topics.db',
} as const;
const LAYOUTS: ReadonlyArray<Readonly<{ [place in keyof typeof PLACES]?: string }>> = [
  { beside: 'page' },
  { above: 'page' },
  { beside: 'page', above: 'page', checkout: 'page' },
  { above: 'page', checkout: 'page' },
  { beside: 'none', above: 'page' },
  { beside: 'page+' },
  { checkout: 'page+' },
  {},
];

class PackagedFailed extends Schema.TaggedError<PackagedFailed>()('PackagedFailed', {
  reason: Schema.String,
}) {
  override get message() {
    return `INIT PACKAGED EXIT: 1 (${this.reason})`;
  }
}

const pageOf = (place: string) => `
INSERT INTO topics VALUES ('${place}', 'Grace', '[]', '[]', 1);
INSERT INTO topic_aliases VALUES ('${place}', 'Grace', 'grace', 1);`;
const WRITTEN = 1_767_225_600.1239;

/** What `manna init` says and installs in a world with its program installed
 *  there. A store taken out of a log has a digest of the SQLite that did so. */
const installs = Effect.fn('installs')(function* (
  program: string,
  layout: (typeof LAYOUTS)[number],
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const world = yield* worldFor({ stores: {}, mutants: [], sessions: () => [] });
  const own = path.join(world.dir, 'bin', path.basename(program));
  yield* fs.copyFile(program, own);
  yield* Effect.forEach(['bible', 'webster', 'hymnal'], (name) =>
    fs.writeFileString(path.join(world.dir, `home/.bible/${name}.db`), 'kept'),
  );
  yield* Effect.forEach(['beside', 'above', 'checkout'] as const, (place) =>
    Effect.gen(function* () {
      const kind = layout[place] ?? '';
      if (kind === '') return;
      const file = PLACES[place];
      const sql = `${['PRAGMA journal_mode = WAL;'].filter(() => kind.endsWith('+')).join('')}${['SELECT 1;', pageOf(place)][Number(kind !== 'none')]}`;
      yield* topicStores(
        world,
        { [file]: sql },
        [file].filter(() => kind.endsWith('+')),
      );
      yield* fs.utimes(path.join(world.dir, file), WRITTEN, WRITTEN);
    }),
  );
  const said = yield* execute([own], step('init'), world);
  const store = path.join(world.dir, 'home/.bible/topics.db');
  if (!(yield* fs.exists(store))) return { said, rows: [] };
  const logged = Object.values(layout).some((kind) => kind.endsWith('+'));
  const rows = yield* Effect.acquireUseRelease(
    Effect.sync(() => new Database(store, { readonly: true })),
    (db) =>
      Effect.sync(() => [
        ...db.query('SELECT slug FROM topics ORDER BY 1').values(),
        ...db
          .query('SELECT key, value FROM meta ORDER BY 1')
          .values()
          .filter(([key]) => !logged || key !== 'corpus_digest'),
      ]),
    (db) => Effect.sync(() => db.close()),
  );
  return { said, rows: rows.map((row) => row.map(String)) };
}, Effect.scoped);

const check = Effect.fn('check')(function* ({ binary }: { readonly binary: string }) {
  const path = yield* Path.Path;
  const base = yield* root;
  const programs = [path.join(base, 'packages/cli/bin/manna'), path.resolve(base, binary)];
  const wrong = yield* Effect.forEach(
    LAYOUTS,
    (layout, index) =>
      Effect.gen(function* () {
        const [recorded, actual] = yield* Effect.forEach(programs, (program) =>
          installs(program, layout),
        );
        if (Equal.equals(recorded, actual)) return [];
        yield* Console.error(`differs: layout ${index}`, recorded, actual);
        return [index];
      }),
    { concurrency: 2 },
  );
  if (wrong.flat().length > 0)
    return yield* PackagedFailed.make({ reason: `layouts ${wrong.flat().join(', ')}` });
  yield* Console.log(`INIT PACKAGED EXIT: 0 (${LAYOUTS.length} layouts)`);
});

Command.make('init-packaged', { binary: binaryFlag }, check).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
