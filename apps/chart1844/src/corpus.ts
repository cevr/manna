import { Effect, FileSystem, Path, Schema } from 'effect';

import { works } from './data/index.ts';
import { ChartManifest, type ChartImage } from './schema.ts';
import { checklistItems, paragraphsOf, type Paragraph } from './sources.ts';

/** One committed source file: the work it holds, where it came from and when it was taken. */
export const ManifestEntry = Schema.Struct({
  file: Schema.String,
  work: Schema.String,
  title: Schema.String,
  url: Schema.String.check(Schema.isNonEmpty()),
  via: Schema.String,
  retrieved: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)),
  paragraphs: Schema.Int.check(Schema.isGreaterThan(0)),
});
export type ManifestEntry = typeof ManifestEntry.Type;

/** `sources/manifest.json`: every committed source file. */
export const Manifest = Schema.fromJsonString(Schema.Array(ManifestEntry));

/** The committed sources, read: each work's paragraphs, the verses, and the manifest. */
export interface Sources {
  readonly byWork: ReadonlyMap<string, ReadonlyArray<Paragraph>>;
  readonly verses: ReadonlyArray<Paragraph>;
  readonly manifest: ReadonlyArray<ManifestEntry>;
}

/** The `sources/` folder of this workspace. */
export const sourcesDir = (path: Path.Path) => path.resolve(import.meta.dir, '..', 'sources');

/** Reads every committed source file: `corpus/<work>.txt` for each work, `kjv.txt` and `manifest.json`. */
export const loadSources = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const dir = sourcesDir(path);
  const read = (file: string) => fs.readFileString(path.join(dir, file));
  const byWork = yield* Effect.forEach(works, (work) =>
    Effect.map(read(`corpus/${work.id}.txt`), (text) => [work.id, paragraphsOf(text)] as const),
  );
  const verses = paragraphsOf(yield* read('kjv.txt'));
  const manifest = yield* Schema.decodeEffect(Manifest)(yield* read('manifest.json'));
  return { byWork: new Map(byWork), verses, manifest } satisfies Sources;
});

/** A committed chart image as its manifest gives it, with its transcription checklist's items and whether the image is in hand. */
export interface ChartSource {
  readonly image: ChartImage;
  readonly items: ReadonlyArray<string>;
  readonly bytes: number;
}

/** Reads `sources/charts`: its manifest, each chart's transcription checklist, and the size of each image. */
export const loadCharts = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const dir = path.join(sourcesDir(path), 'charts');
  const manifest = yield* Schema.decodeEffect(ChartManifest)(
    yield* fs.readFileString(path.join(dir, 'manifest.json')),
  );
  return yield* Effect.forEach(manifest, (image) =>
    Effect.gen(function* () {
      const items = checklistItems(yield* fs.readFileString(path.join(dir, image.transcription)));
      const { size } = yield* fs.stat(path.join(dir, image.file));
      return { image, items, bytes: Number(size) } satisfies ChartSource;
    }),
  );
});
