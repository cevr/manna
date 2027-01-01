import { Effect, FileSystem, Path } from 'effect';

import { makeStore } from './fixtures.ts';
import type { World } from './suite.ts';
import { root } from './world.ts';

const digest = (bytes: Uint8Array) =>
  `sha256:${new Bun.CryptoHasher('sha256').update(bytes).digest('hex')}`;

export const PAGE = `
INSERT INTO topics VALUES ('grace', 'Grace', '[]', '[]', 1);
INSERT INTO topic_aliases VALUES ('grace', 'Grace', 'grace', 1);`;

/** What an install writes in a store: where it came from, and the release's
 *  place in the order when it has one. */
export const provenance = (source: string, revision: string, generation = '') => {
  const rows = { source, revision, digest: `sha256:${'ab'.repeat(32)}`, generation };
  return Object.entries(rows)
    .filter(([, value]) => value !== '')
    .map(([key, value]) => `INSERT OR REPLACE INTO meta VALUES ('corpus_${key}', '${value}');`)
    .join('\n');
};

/** Topics stores by the names that a suite gives them, as the SQL that makes each
 *  of the empty one in packages/core/data, and `live` ones with their last
 *  writes in a log beside them. */
export const topicStores = Effect.fn('topicStores')(function* (
  world: World,
  stores: Readonly<{ [file: string]: string }>,
  live: ReadonlyArray<string> = [],
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const from = 'topics-none.db';
  yield* fs.copyFile(
    path.join(yield* root, 'packages/core/data/topics.db'),
    path.join(world.dir, from),
  );
  yield* Effect.forEach(Object.entries(stores), ([file, sql]) =>
    makeStore(world, { file, from, sql, live: live.includes(file) }),
  );
});

/** A file of the world as a release: its bytes, and what a manifest says of it. */
export const released = Effect.fn('released')(function* (world: World, file: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const body = yield* fs.readFile(path.join(world.dir, file));
  return { body, sha256: digest(body), size: body.length };
});
