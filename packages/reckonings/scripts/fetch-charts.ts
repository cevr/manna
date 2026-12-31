import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Path, Schema } from 'effect';
import { FetchHttpClient, HttpClient } from 'effect/http';

import { sourcesDir } from '../src/corpus.ts';
import { ChartManifest } from '../src/schema.ts';

/** Why a chart image could not be fetched. */
class FetchError extends Data.TaggedError('FetchError')<{ readonly message: string }> {}

/**
 * Fetches each chart image the manifest keeps out of the repository (`access: protected view`) from its URL into the
 * gitignored `sources/charts/local/`. Run: `bun scripts/fetch-charts.ts`.
 */
const fetchCharts = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const client = (yield* HttpClient.HttpClient).pipe(HttpClient.filterStatusOk);
  const dir = path.join(sourcesDir(path), 'charts');
  const manifest = yield* Schema.decodeEffect(ChartManifest)(
    yield* fs.readFileString(path.join(dir, 'manifest.json')),
  );
  const kept = manifest.filter((image) => image.access === 'protected view');
  yield* Effect.forEach(kept, (image) =>
    Effect.gen(function* () {
      const response = yield* client.get(image.url);
      const contentType = response.headers['content-type'] ?? '';
      if (!contentType.startsWith('image/')) {
        return yield* new FetchError({
          message: `${image.url} answered ${contentType}, not an image`,
        });
      }
      const bytes = new Uint8Array(yield* response.arrayBuffer);
      const file = path.join(dir, image.file);
      yield* fs.makeDirectory(path.dirname(file), { recursive: true });
      yield* fs.writeFile(file, bytes);
      yield* Console.log(`fetched ${image.file}, ${bytes.length} bytes`);
    }),
  );
});

fetchCharts.pipe(Effect.provide([BunServices.layer, FetchHttpClient.layer]), BunRuntime.runMain);
