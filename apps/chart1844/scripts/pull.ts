import { Database } from 'bun:sqlite';
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, DateTime, Effect, FileSystem, Path, Schema, Stdio } from 'effect';
import { ChildProcess, ChildProcessSpawner } from 'effect/process';

import { Manifest, ManifestEntry, sourcesDir } from '../src/corpus.ts';
import { bases } from '../src/basis.ts';
import {
  chartElements,
  periods,
  questions,
  story,
  toCome,
  witnesses,
  works,
} from '../src/data/index.ts';
import { livesQuotes, livesScriptures } from '../src/data/lives/cited.ts';
import { signedPieces } from '../src/data/to-come/signed.ts';
import { skyQuotes, skyScriptures } from '../src/data/sky/cited.ts';
import type { Work } from '../src/schema.ts';

/** Why the sources could not be pulled. */
class PullError extends Data.TaggedError('PullError')<{ readonly message: string }> {}

const Verses = Schema.fromJsonString(
  Schema.Struct({
    verses: Schema.Array(
      Schema.Struct({
        book: Schema.Int,
        chapter: Schema.Int,
        verse: Schema.Int,
        text: Schema.String,
      }),
    ),
  }),
);

const Row = Schema.Struct({ ref: Schema.String, id: Schema.String, text: Schema.String });

/** Every refcode the data cites from a work: its quotations, where a period was first printed and the bases. */
const refsOf = (work: Work) =>
  [
    ...new Set(
      [
        ...periods.flatMap((period) => [
          period.arithmetic.quote,
          ...period.quotes,
          ...period.standing.quotes,
          period.firstPrinted,
        ]),
        ...witnesses.flatMap((witness) => witness.quotes),
        ...chartElements.flatMap((element) => element.quotes),
        ...toCome.flatMap((event) => [
          ...event.quotes,
          ...event.bearings.flatMap((bearing) => bearing.quotes),
          ...(event.standing?.quotes ?? []),
        ]),
        ...questions.flatMap((question) =>
          question.findings.flatMap((finding) => [
            ...finding.for,
            ...finding.against,
            ...finding.beside,
          ]),
        ),
        ...story.flatMap((chapter) => chapter.lines.flatMap((line) => line.quotes)),
        ...bases,
        ...livesQuotes,
        ...signedPieces.map((piece) => piece.signature),
        ...skyQuotes,
      ]
        .filter((cited) => cited.work === work.id)
        .map((cited) => cited.ref),
    ),
  ].toSorted();

/**
 * Writes `sources/`: each cited paragraph, by work, from a copy of the manna EGW corpus
 * (`~/.bible/egw-paragraphs.db`, copied first and opened read-only; never the store itself), and
 * each cited verse from `manna verse`. Run: `bun scripts/pull.ts <copy of egw-paragraphs.db>`.
 */
const pull = Effect.gen(function* () {
  const [corpus] = yield* (yield* Stdio.Stdio).args;
  if (!corpus)
    return yield* new PullError({
      message: 'usage: bun scripts/pull.ts <copy of egw-paragraphs.db>',
    });
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const root = sourcesDir(path);
  const retrieved = DateTime.formatIsoDate(yield* DateTime.now);
  const previous = yield* fs.readFileString(path.join(root, 'manifest.json')).pipe(
    Effect.flatMap(Schema.decodeEffect(Manifest)),
    Effect.orElseSucceed((): ReadonlyArray<ManifestEntry> => []),
  );
  const takenOn = new Map(previous.map((entry) => [entry.file, entry.retrieved]));
  /** Writes a source file and gives the day it was taken: the day before, when its text is unchanged. */
  const writeSource = (file: string, text: string) =>
    Effect.gen(function* () {
      const at = path.join(root, file);
      const before = yield* fs.readFileString(at).pipe(Effect.orElseSucceed(() => ''));
      if (before === text) return takenOn.get(file) ?? retrieved;
      yield* fs.writeFileString(at, text);
      return retrieved;
    });

  const db = yield* Effect.acquireRelease(
    Effect.sync(() => new Database(corpus, { readonly: true })),
    (open) => Effect.sync(() => open.close()),
  );
  const lookup = db.query(
    'select refcode_short as ref, cast(para_id as text) as id, content_text as text from paragraphs where book_id = ? and refcode_short = ?',
  );

  yield* fs.makeDirectory(path.join(root, 'corpus'), { recursive: true });
  const entries: ManifestEntry[] = [];
  for (const work of works) {
    const refs = refsOf(work);
    if (refs.length === 0)
      return yield* new PullError({ message: `work ${work.id} is cited nowhere` });
    const blocks: string[] = [];
    for (const ref of refs) {
      const rows = yield* Schema.decodeUnknownEffect(Schema.Array(Row))(
        lookup.all(work.bookId, ref),
      );
      const [row] = rows;
      if (rows.length !== 1 || !row) {
        return yield* new PullError({ message: `${work.id} ${ref}: ${rows.length} paragraphs` });
      }
      blocks.push(
        `@ ${row.ref} | p${row.id} | https://egwwritings.org/read?panels=p${row.id}\n${row.text}\n`,
      );
    }
    const file = `corpus/${work.id}.txt`;
    const taken = yield* writeSource(
      file,
      `# ${work.title}. ${work.author}. egwwritings.org book ${work.bookId}\n\n${blocks.join('\n')}`,
    );
    entries.push({
      file,
      work: work.id,
      title: work.title,
      url: `https://egwwritings.org/read?panels=p${work.bookId}`,
      via: 'the manna EGW corpus (egw-paragraphs.db, synced from egwwritings.org), read from a copy',
      retrieved: taken,
      paragraphs: refs.length,
    });
  }

  const cited = [
    ...new Set(
      [
        ...periods.flatMap((period) => period.scriptures),
        ...witnesses.flatMap((witness) => witness.scriptures),
        ...chartElements.flatMap((element) => element.scriptures),
        ...toCome.flatMap((event) => event.scriptures),
        ...questions.flatMap((question) => question.scriptures),
        ...story.flatMap((chapter) => chapter.lines.flatMap((line) => line.scriptures)),
        ...livesScriptures,
        ...skyScriptures,
      ].map((scripture) => scripture.ref),
    ),
  ].toSorted();
  const verses: string[] = [];
  for (const ref of cited) {
    const json = yield* spawner.string(
      ChildProcess.make('manna', ['verse', '--json', ref], { forceKillAfter: '5 seconds' }),
    );
    const { verses: found } = yield* Schema.decodeEffect(Verses)(json);
    const [verse] = found;
    if (found.length !== 1 || !verse) {
      return yield* new PullError({ message: `${ref}: ${found.length} verses` });
    }
    verses.push(
      `@ ${ref} | kjv.${verse.book}.${verse.chapter}.${verse.verse} | manna:verse\n${verse.text}\n`,
    );
  }
  const versesTaken = yield* writeSource(
    'kjv.txt',
    `# The King James Version, from manna verse\n\n${verses.join('\n')}`,
  );
  entries.push({
    file: 'kjv.txt',
    work: 'kjv',
    title: 'The Holy Bible, King James Version',
    url: 'manna:verse',
    via: "manna verse --json, the KJV of manna's bible.db",
    retrieved: versesTaken,
    paragraphs: verses.length,
  });

  const manifest = yield* Schema.encodeEffect(
    Schema.fromJsonString(Schema.Array(ManifestEntry), { space: 2 }),
  )(entries);
  yield* writeSource('manifest.json', `${manifest}\n`);
  yield* Console.log(`pulled ${entries.length} files`);
});

pull.pipe(Effect.scoped, Effect.provide(BunServices.layer), BunRuntime.runMain);
