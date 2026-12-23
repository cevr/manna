import * as BunCrypto from '@effect/platform-bun/BunCrypto';
import * as BunServices from '@effect/platform-bun/BunServices';
import { EGWParagraphDatabase } from '@manna/core/egw-db';
import { layerBunWithClient } from '@manna/core/egw-db/bun';
import { addLocalBook, removeLocalBook, type LocalBook } from '@manna/core/local-book';
import { Effect, FileSystem, Layer } from 'effect';

import { allPoints, CODE, PARAGRAPHS, pointLaws } from './link-rows.testing.ts';

const book: LocalBook = {
  meta: {
    code: CODE,
    title: 'Bible Readings',
    author: 'Review and Herald',
    year: 1889,
    publisher: 'Review and Herald',
    shelf: 'pioneer-library',
    source: { url: 'https://example.org/scan', sha256: 'a'.repeat(64), note: '' },
  },
  paragraphs: PARAGRAPHS.map((text) => ({ page: 1, kind: 'answer', text })),
};

/** The functions `manna egw remove`, `add` and `relink` run. */
const commands = {
  remove: removeLocalBook(CODE).pipe(
    Effect.asVoid,
    Effect.catchTag('LocalBookRefusedError', () => Effect.void),
  ),
  add: addLocalBook(book, { dryRun: false }),
  relink: Effect.flatMap(EGWParagraphDatabase, (database) => database.relinkBibleRefs([CODE])).pipe(
    Effect.map((done) => done.links),
  ),
};

const pointsAt = (path: string) =>
  allPoints(path, commands).pipe(
    Effect.provide(layerBunWithClient(path).pipe(Layer.provideMerge(BunCrypto.layer))),
  );

// oxlint-disable-next-line effect/noAsyncFunction -- every case runs once over one open database as the file loads, so no case's time limit holds it (film/no-lazy-test-fixture)
const points = await Effect.runPromise(
  Effect.flatMap(FileSystem.FileSystem, (fs) => fs.makeTempDirectoryScoped()).pipe(
    Effect.flatMap((folder) => pointsAt(`${folder}/corpus.db`)),
    Effect.scoped,
    Effect.provide(BunServices.layer),
  ),
);

pointLaws(points);
