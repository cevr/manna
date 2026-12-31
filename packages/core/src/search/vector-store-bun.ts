import { Database } from 'bun:sqlite';
import { Clock, Effect, FileSystem, Option, Path, Schema } from 'effect';

import { paragraphIdentity } from '../egw-db/book-database.js';
import { KJV_BOOK_ID } from '../egw-db/kjv-text.js';
import { pioneerLine, type PioneerBook } from '../pioneer-line/index.js';
import { isApparatus, isBookType } from '../writings/corpus-class.js';
import type { QueryEmbedderUnavailable } from './embedder.js';
import { vectorDocument } from './vector-document.js';
import { VECTOR_PARTS, vectorPartFile, vectorPartOf, type VectorPart } from './vector-parts.js';
import {
  DIMENSIONS,
  MODEL_FINGERPRINT,
  parseVectorIndex,
  VectorBookRange,
  vectorIndexHead,
  VectorManifest,
} from './vector-index.js';

/** The order a build embeds in, so one stopped early has done what a reader misses most: the pioneer
 *  line's kept books; the KJV and the other local books; the rest of the library; and last the
 *  dictionaries, indexes and Bibles a search leaves out unless asked. */
const TIERS = ['kept books', 'the KJV and local books', 'other books', 'reference works'] as const;
type VectorTier = (typeof TIERS)[number];

/** How many new texts are gathered before they are sorted by length and embedded: enough that a batch
 *  holds texts of one length, few enough that a stopped build leaves few books in part. */
const WINDOW = 1024;

/** How many texts the model takes at once, and how many characters they may hold together when each is
 *  padded to the longest. */
const BATCH_TEXTS = 16;
const BATCH_CHARACTERS = 16_000;

/** How often a build says how far it is. */
const PROGRESS_MILLIS = 60_000;

/** The vector index could not be built: a corpus or store that cannot be read or written. */
export class VectorBuildFailed extends Schema.TaggedError<VectorBuildFailed>()(
  'Search/VectorBuildFailed',
  { message: Schema.String },
) {}

/** Encodes paragraph texts, one stored vector for each, in order. */
export type EmbedDocuments = (
  texts: readonly string[],
) => Effect.Effect<readonly Int8Array[], QueryEmbedderUnavailable>;

/** The corpus a build reads, the store it keeps every text's vector in, and the index it writes, the
 *  other parts of it beside this one (`vectorPartFile`). */
export interface VectorPaths {
  readonly writings: string;
  readonly store: string;
  readonly index: string;
}

/** How many of one tier's paragraphs the index can hold, and how many have their vector. */
export interface TierCoverage {
  readonly tier: VectorTier;
  readonly books: number;
  readonly paragraphs: number;
  readonly held: number;
}

/** What a build is doing, for whoever prints it. */
export type VectorProgress =
  | { readonly _tag: 'adopted'; readonly paragraphs: number; readonly changed: number }
  | { readonly _tag: 'planned'; readonly coverage: readonly TierCoverage[]; readonly texts: number }
  | {
      readonly _tag: 'embedding';
      readonly tier: VectorTier;
      readonly done: number;
      readonly texts: number;
      readonly perSecond: number;
      readonly hoursLeft: number;
    }
  | { readonly _tag: 'written'; readonly paragraphs: number };

/** What a build did. */
export interface VectorsBuilt {
  readonly adopted: number;
  readonly embedded: number;
  readonly paragraphs: number;
  readonly written: boolean;
  readonly coverage: readonly TierCoverage[];
}

/** Which books the pioneer line keeps. */
type Ruling = Pick<PioneerBook, 'id' | 'ruling'>;

interface CorpusBook {
  readonly id: number;
  readonly code: string;
  readonly tier: number;
  readonly part: VectorPart;
}

/** A paragraph the index holds: its identity, its text and the key its vector is stored under. */
interface CorpusDocument {
  readonly identity: string;
  readonly text: string;
  readonly hash: Uint8Array;
  readonly updatedAt: string;
}

const HASH_BYTES = 16;

/** The key a text's vector is stored under: the first 16 bytes of its SHA-256. */
const hashOf = (text: string): Uint8Array =>
  new Uint8Array(new Bun.CryptoHasher('sha256').update(text).digest().buffer).slice(0, HASH_BYTES);

const keyOf = (hash: Uint8Array): string => Buffer.from(hash).toString('latin1');

const attempt = <A>(what: string, run: () => A): Effect.Effect<A, VectorBuildFailed> =>
  Effect.try({
    try: run,
    catch: (cause) => VectorBuildFailed.make({ message: `${what}: ${String(cause)}` }),
  });

const heldBy = (db: Database, table: string): boolean =>
  (db
    .query<{ readonly n: number }, [string]>(
      "SELECT count(*) AS n FROM sqlite_master WHERE type = 'table' AND name = ?",
    )
    .get(table)?.n ?? 0) > 0;

/** Every corpus book, in the order a build embeds them. */
const booksOf = (corpus: Database, list: readonly Ruling[]): readonly CorpusBook[] => {
  const kept = new Set(list.filter((book) => book.ruling === 'kept').map((book) => book.id));
  const local = new Set<string>();
  if (heldBy(corpus, 'local_books')) {
    for (const row of corpus
      .query<{ readonly code: string }, []>('SELECT book_code AS code FROM local_books')
      .all())
      local.add(row.code);
  }
  return corpus
    .query<
      {
        readonly id: number;
        readonly code: string;
        readonly author: string;
        readonly type: string;
      },
      []
    >(
      `SELECT book_id AS id, book_code AS code, book_author AS author, coalesce(book_type, '') AS type
       FROM books ORDER BY book_id`,
    )
    .all()
    .map(({ id, code, author, type }) => {
      const kind = Option.some(type);
      const tierOf = (): number => {
        if (kept.has(id)) return 0;
        if (id === KJV_BOOK_ID || local.has(code)) return 1;
        if (!isApparatus({ type: Option.filter(kind, isBookType), author })) return 2;
        return 3;
      };
      return { id, code, tier: tierOf(), part: vectorPartOf({ author, type: kind }) };
    })
    .toSorted((a, b) => a.tier - b.tier || a.id - b.id);
};

/** The paragraphs of one book the index holds (`vectorDocument`), in the book's order. */
const documentsOf = (corpus: Database) => {
  const query = corpus.prepare<
    {
      readonly refCode: string;
      readonly paraId: string;
      readonly refcodeShort: string;
      readonly text: string;
      readonly updatedAt: string;
    },
    [number]
  >(
    `SELECT ref_code AS refCode, coalesce(para_id, '') AS paraId,
       coalesce(refcode_short, ref_code) AS refcodeShort, coalesce(content_text, '') AS text, coalesce(updated_at, '') AS updatedAt
     FROM paragraphs WHERE book_id = ? ORDER BY puborder`,
  );
  return (book: CorpusBook): readonly CorpusDocument[] =>
    query.all(book.id).flatMap((row) =>
      Option.toArray(
        Option.map(
          vectorDocument({
            bookCode: book.code,
            refCode: row.refCode,
            paraId: Option.some(row.paraId),
            refcodeShort: Option.some(row.refcodeShort),
            contentText: row.text,
          }),
          (document) => ({
            identity: paragraphIdentity(book.code, Option.some(document.paraId), document.refcode),
            text: document.text,
            hash: hashOf(document.text),
            updatedAt: row.updatedAt,
          }),
        ),
      ),
    );
};

/** The store: each text's vector by the text's hash, under the model that made them. */
const storeOver = (db: Database) => {
  db.run('PRAGMA journal_mode = WAL');
  db.run('PRAGMA synchronous = NORMAL');
  db.run('PRAGMA locking_mode = EXCLUSIVE');
  db.run('CREATE TABLE IF NOT EXISTS built (key TEXT PRIMARY KEY, value TEXT NOT NULL)');
  db.run(
    'CREATE TABLE IF NOT EXISTS vectors (hash BLOB PRIMARY KEY, vector BLOB NOT NULL) WITHOUT ROWID',
  );
  const read = db.prepare<{ readonly value: string }, [string]>(
    'SELECT value FROM built WHERE key = ?',
  );
  const write = db.prepare('INSERT OR REPLACE INTO built (key, value) VALUES (?, ?)');
  const insert = db.prepare('INSERT OR REPLACE INTO vectors (hash, vector) VALUES (?, ?)');
  const select = db.prepare<{ readonly vector: Uint8Array }, [Uint8Array]>(
    'SELECT vector FROM vectors WHERE hash = ?',
  );
  const said = (key: string): Option.Option<string> => Option.fromNullishOr(read.get(key)?.value);
  if (!Option.contains(said('fingerprint'), MODEL_FINGERPRINT)) {
    db.run('DELETE FROM vectors');
    db.run('DELETE FROM built');
    write.run('fingerprint', MODEL_FINGERPRINT);
  }
  return {
    said,
    say: (key: string, value: string) => {
      write.run(key, value);
    },
    has: (hash: Uint8Array): boolean => Option.isSome(Option.fromNullishOr(select.get(hash))),
    vector: (hash: Uint8Array): Option.Option<Uint8Array> =>
      Option.fromNullishOr(select.get(hash)?.vector),
    keep: db.transaction((rows: readonly (readonly [Uint8Array, Int8Array])[]) => {
      for (const [hash, vector] of rows)
        insert.run(hash, new Uint8Array(vector.buffer, vector.byteOffset, vector.byteLength));
    }),
    close: () => {
      for (const statement of [read, write, insert, select]) statement.finalize();
      db.close(true);
    },
  };
};
type VectorStore = ReturnType<typeof storeOver>;

/** Takes the vectors of one part of an index into the store: each paragraph's, under the hash of its text
 *  today, unless the corpus changed the paragraph after the part was written. */
const adoptPart = Effect.fn('Search.adoptVectorPart')(function* (
  index: string,
  store: VectorStore,
  corpus: Database,
  books: readonly CorpusBook[],
) {
  const none = { paragraphs: 0, changed: 0 };
  const fs = yield* FileSystem.FileSystem;
  const found = yield* Effect.option(fs.stat(index));
  const writtenAt = Option.flatMap(found, (info) => info.mtime);
  if (Option.isNone(writtenAt)) return none;
  const bytes = yield* Effect.mapError(fs.readFile(index), (cause) =>
    VectorBuildFailed.make({ message: `cannot read ${index}: ${cause.message}` }),
  );
  const parsed = parseVectorIndex(Uint8Array.from(bytes).buffer);
  if (parsed._tag !== 'ok' || !('index' in parsed)) return none;
  const { manifest, vectors } = parsed.index;
  return yield* attempt(`cannot take the vectors of ${index}`, () => {
    const rowOf = new Map(manifest.paragraphIds.map((id, row) => [id, row]));
    const before = writtenAt.value.toISOString();
    const read = documentsOf(corpus);
    let paragraphs = 0;
    let changed = 0;
    for (const book of books) {
      const held = read(book).flatMap((document) =>
        Option.toArray(
          Option.map(Option.fromNullishOr(rowOf.get(document.identity)), (row) => ({
            document,
            row,
          })),
        ),
      );
      const rows = held
        .filter(({ document }) => document.updatedAt < before)
        .map(
          ({ document, row }) =>
            [document.hash, vectors.subarray(row * DIMENSIONS, (row + 1) * DIMENSIONS)] as const,
        );
      changed += held.length - rows.length;
      store.keep(rows);
      paragraphs += rows.length;
    }
    return { paragraphs, changed };
  });
});

/** Takes the vectors of an index already installed into an empty store, once. */
const adopt = Effect.fn('Search.adoptVectors')(function* (
  index: string,
  store: VectorStore,
  corpus: Database,
  books: readonly CorpusBook[],
) {
  if (Option.isSome(store.said('adopted'))) return { paragraphs: 0, changed: 0 };
  const taken = yield* Effect.forEach(VECTOR_PARTS, (part) =>
    adoptPart(vectorPartFile(index, part), store, corpus, books),
  );
  const paragraphs = taken.reduce((sum, part) => sum + part.paragraphs, 0);
  store.say('adopted', String(paragraphs));
  return { paragraphs, changed: taken.reduce((sum, part) => sum + part.changed, 0) };
});

/** What a build has to do: how much of each tier has its vector, each book of the first `tiers` with a
 *  text to embed, and how many texts and characters those are, a text that stands in several books
 *  counting once. */
const plan = (
  corpus: Database,
  store: VectorStore,
  books: readonly CorpusBook[],
  tiers: number,
) => {
  const read = documentsOf(corpus);
  const missing = new Set<string>();
  const coverage = TIERS.map((tier) => ({ tier, books: 0, paragraphs: 0, held: 0 }));
  let characters = 0;
  const wanting = books.filter((book) => {
    const tier = coverage[book.tier];
    let lacks = false;
    if (tier) tier.books += 1;
    for (const { hash, text } of read(book)) {
      if (tier) tier.paragraphs += 1;
      if (store.has(hash)) {
        if (tier) tier.held += 1;
        continue;
      }
      if (book.tier >= tiers) continue;
      lacks = true;
      if (missing.has(keyOf(hash))) continue;
      missing.add(keyOf(hash));
      characters += text.length;
    }
    return lacks;
  });
  return { coverage, wanting, texts: missing.size, characters };
};

/** Texts cut into the model's batches, the shortest first, so a batch pads little. */
const batchesOf = (
  documents: readonly CorpusDocument[],
): readonly (readonly CorpusDocument[])[] => {
  const batches: CorpusDocument[][] = [];
  let batch: CorpusDocument[] = [];
  for (const document of documents.toSorted((a, b) => a.text.length - b.text.length)) {
    const full =
      batch.length === BATCH_TEXTS || (batch.length + 1) * document.text.length > BATCH_CHARACTERS;
    if (full && batch.length > 0) {
      batches.push(batch);
      batch = [];
    }
    batch.push(document);
  }
  if (batch.length > 0) batches.push(batch);
  return batches;
};

/** The paragraphs that have a vector, laid out as the index holds them, by book code and the book's own
 *  order, with each book's text hashes end to end and a digest of the whole. */
const layoutOf = (corpus: Database, store: VectorStore, books: readonly CorpusBook[]) => {
  const read = documentsOf(corpus);
  const digest = new Bun.CryptoHasher('sha256');
  const ranges: VectorBookRange[] = [];
  const paragraphIds: string[] = [];
  const hashes: Uint8Array[] = [];
  const byCode = [...Map.groupBy(books, (book) => book.code)].toSorted(([a], [b]) => {
    if (a < b) return -1;
    return Number(a > b);
  });
  for (const [bookCode, own] of byCode) {
    const offset = paragraphIds.length;
    const kept: Uint8Array[] = [];
    for (const { identity, hash } of own.flatMap(read)) {
      if (!store.has(hash)) continue;
      digest.update(`${identity}\n`).update(hash);
      paragraphIds.push(identity);
      kept.push(hash);
    }
    if (kept.length === 0) continue;
    ranges.push(VectorBookRange.make({ bookCode, offset, count: kept.length }));
    hashes.push(Buffer.concat(kept));
  }
  return { ranges, paragraphIds, hashes, digest: digest.digest('hex') };
};

/** Writes one part of the index over every vector the store has for its books, beside the old one and then
 *  in its place; nothing when it already holds exactly those. */
const writePart = Effect.fn('Search.writeVectorPart')(function* (
  index: string,
  key: string,
  corpus: Database,
  store: VectorStore,
  books: readonly CorpusBook[],
) {
  const fs = yield* FileSystem.FileSystem;
  const layout = yield* attempt('cannot lay the index out', () => layoutOf(corpus, store, books));
  const paragraphs = layout.paragraphIds.length;
  const head = vectorIndexHead(
    MODEL_FINGERPRINT,
    VectorManifest.make({ books: layout.ranges, paragraphIds: layout.paragraphIds }),
  );
  const stands = yield* Effect.option(fs.stat(index));
  const whole = Option.exists(
    stands,
    (info) => info.size === BigInt(head.byteLength + paragraphs * DIMENSIONS),
  );
  if (
    (whole && Option.contains(store.said(key), layout.digest)) ||
    (paragraphs === 0 && Option.isNone(stands))
  )
    return { paragraphs, written: false };
  const vectorsOf = (hashes: Uint8Array): Uint8Array => {
    const count = hashes.byteLength / HASH_BYTES;
    const rows = new Uint8Array(count * DIMENSIONS);
    for (let row = 0; row < count; row += 1)
      Option.map(store.vector(hashes.slice(row * HASH_BYTES, (row + 1) * HASH_BYTES)), (vector) =>
        rows.set(vector, row * DIMENSIONS),
      );
    return rows;
  };
  const part = `${index}.part`;
  yield* Effect.gen(function* () {
    const file = yield* fs.open(part, { flag: 'w' });
    yield* file.writeAll(head);
    for (const hashes of layout.hashes) yield* file.writeAll(vectorsOf(hashes));
    yield* file.sync;
  }).pipe(
    Effect.scoped,
    Effect.andThen(fs.rename(part, index)),
    Effect.mapError((cause) =>
      VectorBuildFailed.make({ message: `cannot write ${index}: ${cause.message}` }),
    ),
  );
  yield* attempt('cannot record the index', () => store.say(key, layout.digest));
  return { paragraphs, written: true };
});

/** Brings the vector index up to the corpus: embeds each text the store has no vector for, in the order
 *  of `TIERS`, keeping every batch as it is made, and writes the index at the end of each tier.
 *
 *  A text is embedded once whatever books it stands in and however often the build runs, so a new or
 *  changed book costs its own new texts alone, and a build that was killed goes on after its last
 *  batch. An interrupted build writes the index over what it has before it ends. */
export const buildVectorIndex = Effect.fn('Search.buildVectorIndex')(function* (input: {
  readonly paths: VectorPaths;
  /** The model, loaded only when there is a text to embed. */
  readonly embedder: Effect.Effect<EmbedDocuments, QueryEmbedderUnavailable>;
  readonly progress: (event: VectorProgress) => Effect.Effect<void>;
  /** Leaves the reference works' missing vectors for another run. */
  readonly skipReference?: boolean;
  readonly list?: readonly Ruling[];
}) {
  const { paths, progress } = input;
  const tiers = TIERS.length - Number(input.skipReference ?? false);
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  yield* Effect.mapError(
    fs.makeDirectory(path.dirname(paths.store), { recursive: true }),
    (cause) =>
      VectorBuildFailed.make({
        message: `cannot make ${path.dirname(paths.store)}: ${cause.message}`,
      }),
  );
  const corpus = yield* Effect.acquireRelease(
    attempt(
      `cannot open ${paths.writings}`,
      () => new Database(paths.writings, { readonly: true }),
    ),
    (db) => Effect.sync(() => db.close()),
  );
  const store = yield* Effect.acquireRelease(
    attempt(`cannot open ${paths.store} (is another build running?)`, () =>
      storeOver(new Database(paths.store, { create: true })),
    ),
    (opened) => Effect.sync(opened.close),
  );
  const books = yield* attempt(`cannot read ${paths.writings}`, () =>
    booksOf(corpus, input.list ?? pioneerLine().books),
  );
  const taken = yield* adopt(paths.index, store, corpus, books);
  if (taken.paragraphs + taken.changed > 0) yield* progress({ _tag: 'adopted', ...taken });
  const planned = yield* attempt(`cannot read ${paths.writings}`, () =>
    plan(corpus, store, books, tiers),
  );
  yield* progress({ _tag: 'planned', coverage: planned.coverage, texts: planned.texts });

  let written = false;
  let embedded = 0;
  let characters = 0;
  const write = Effect.gen(function* () {
    const wrote = yield* Effect.forEach(VECTOR_PARTS, (part) =>
      writePart(
        vectorPartFile(paths.index, part),
        `index ${part}`,
        corpus,
        store,
        books.filter((book) => book.part === part),
      ),
    );
    const paragraphs = wrote.reduce((sum, part) => sum + part.paragraphs, 0);
    if (wrote.some((part) => part.written)) {
      written = true;
      yield* progress({ _tag: 'written', paragraphs });
    }
    return paragraphs;
  });

  const embedAll = Effect.gen(function* () {
    if (planned.texts === 0) return;
    const embed = yield* input.embedder;
    const read = documentsOf(corpus);
    const startedAt = yield* Clock.currentTimeMillis;
    let saidAt = startedAt;
    const embedWindow = Effect.fn('Search.embedWindow')(function* (
      window: ReadonlyMap<string, CorpusDocument>,
      tier: VectorTier,
    ) {
      for (const batch of batchesOf([...window.values()])) {
        const vectors = yield* embed(batch.map((document) => document.text));
        yield* attempt(`cannot write ${paths.store}`, () =>
          store.keep(
            batch.flatMap((document, at) =>
              Option.toArray(
                Option.map(
                  Option.fromNullishOr(vectors[at]),
                  (vector) => [document.hash, vector] as const,
                ),
              ),
            ),
          ),
        );
        embedded += batch.length;
        for (const { text } of batch) characters += text.length;
        const now = yield* Clock.currentTimeMillis;
        if (now - saidAt < PROGRESS_MILLIS) continue;
        saidAt = now;
        const seconds = (now - startedAt) / 1000;
        yield* progress({
          _tag: 'embedding',
          tier,
          done: embedded,
          texts: planned.texts,
          perSecond: embedded / seconds,
          hoursLeft: ((planned.characters - characters) * seconds) / characters / 3600,
        });
      }
    });
    for (const [at, tier] of TIERS.entries()) {
      const own = planned.wanting.filter((book) => book.tier === at);
      if (own.length === 0) continue;
      let window = new Map<string, CorpusDocument>();
      for (const book of own) {
        const documents = yield* attempt(`cannot read ${paths.writings}`, () => read(book));
        for (const document of documents) {
          if (window.has(keyOf(document.hash)) || store.has(document.hash)) continue;
          window.set(keyOf(document.hash), document);
          if (window.size < WINDOW) continue;
          yield* embedWindow(window, tier);
          window = new Map();
        }
      }
      yield* embedWindow(window, tier);
      yield* write;
    }
  });
  yield* embedAll.pipe(Effect.onInterrupt(() => Effect.ignore(write)));
  const paragraphs = yield* write;
  const { coverage } = yield* attempt(`cannot read ${paths.writings}`, () =>
    plan(corpus, store, books, tiers),
  );
  return {
    adopted: taken.paragraphs,
    embedded,
    paragraphs,
    written,
    coverage,
  } satisfies VectorsBuilt;
}, Effect.scoped);
