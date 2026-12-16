/**
 * The local-book format: a book kept outside the EGW library, as a folder a
 * person or a transcription tool writes and `manna egw add` reads.
 *
 * A folder holds `book.json`, the book's metadata (`LocalBookMeta`), and
 * `paragraphs.jsonl`, one `LocalParagraph` per line in reading order. The
 * format names no database detail: ref codes, ids, nodes and link rows are
 * the installer's (`./install.ts`). `FORMAT.md` beside this file describes it
 * for a person.
 */

import { Effect, FileSystem, Option, Path, Schema } from 'effect';

import { placeOf } from './citations.js';

/** What a paragraph is in its book. A heading opens a part at its level; the
 *  rest are body text, kept apart so a reader can ask for one kind. */
export const LocalParagraphKind = Schema.Literals([
  'heading',
  'paragraph',
  'question',
  'answer',
  'table',
  'note',
]);
export type LocalParagraphKind = typeof LocalParagraphKind.Type;

const PageNumber = Schema.Int.check(Schema.isGreaterThan(0));

/** One paragraph: the printed page it starts on, its kind, and its text.
 *  Scripture citations stay in the text as printed ("Heb. 11:26",
 *  "Verse 31"); the installer finds them. A table's rows are its lines. A
 *  heading's `level` is 1 for the book's title, 2 for a part, 3 below.
 *  `place` declares the chapter the paragraph's relative citations read from
 *  ("Exodus 16") before its first explicit citation, since nothing carries
 *  in from the paragraph before: a "Verse 27" in an answer. `placed` names it
 *  for one relative citation inside the paragraph, by its printed text
 *  ("verse 35"), when a citation of another chapter stands before it in
 *  the same paragraph: each entry takes the first such citation not taken. */
const ChapterPlace = Schema.String.check(
  Schema.makeFilter(
    (printed: string) => Option.isSome(placeOf(printed)) || 'a chapter the KJV has, as "Exodus 16"',
  ),
);

export const LocalParagraph = Schema.Struct({
  page: PageNumber,
  kind: LocalParagraphKind,
  text: Schema.String.check(Schema.isTrimmed(), Schema.isNonEmpty()),
  level: Schema.optional(Schema.Literals([1, 2, 3])),
  place: Schema.optional(ChapterPlace),
  placed: Schema.optional(
    Schema.Array(
      Schema.Struct({
        printed: Schema.String.check(Schema.isTrimmed(), Schema.isNonEmpty()),
        place: ChapterPlace,
      }),
    ),
  ),
});
export type LocalParagraph = typeof LocalParagraph.Type;

/** A book's code as the corpus prints it before a page ("BRHC89 12.3"):
 *  letters and digits, a hyphen allowed after the first. */
const BookCode = Schema.String.check(Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,15}$/));

/** Where the text was taken from: the scan or file, and its SHA-256. */
export const LocalBookSource = Schema.Struct({
  url: Schema.String.check(Schema.isPattern(/^https?:\/\/\S+$/)),
  sha256: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
  note: Schema.optional(Schema.String),
});

/** A book's metadata. `shelf` is the corpus section it stands on
 *  (`pioneer-library`, `bible`, …), which search scopes read. */
export const LocalBookMeta = Schema.Struct({
  code: BookCode,
  title: Schema.String.check(Schema.isTrimmed(), Schema.isNonEmpty()),
  author: Schema.String.check(Schema.isTrimmed(), Schema.isNonEmpty()),
  year: Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 9999 })),
  publisher: Schema.String.check(Schema.isTrimmed(), Schema.isNonEmpty()),
  shelf: Schema.String.check(Schema.isPattern(/^[a-z][a-z0-9-]*$/)),
  source: LocalBookSource,
});
export type LocalBookMeta = typeof LocalBookMeta.Type;

/** A whole book: its metadata and its paragraphs in reading order, pages
 *  never going back. */
export const LocalBook = Schema.Struct({
  meta: LocalBookMeta,
  paragraphs: Schema.Array(LocalParagraph).check(
    Schema.isMinLength(1),
    Schema.makeFilter(
      (paragraphs: readonly LocalParagraph[]) =>
        paragraphs.every(
          (paragraph, index) => index === 0 || paragraph.page >= (paragraphs[index - 1]?.page ?? 0),
        ) ||
        'pages run in reading order: a paragraph never starts on an earlier page than the one before it',
    ),
  ),
});
export type LocalBook = typeof LocalBook.Type;

export class LocalBookFormatError extends Schema.TaggedError<LocalBookFormatError>()(
  'LocalBookFormatError',
  {
    path: Schema.String,
    message: Schema.String,
  },
) {}

const decodeMeta = Schema.decodeUnknownEffect(Schema.fromJsonString(LocalBookMeta));
const decodeParagraph = Schema.decodeUnknownEffect(Schema.fromJsonString(LocalParagraph));
const decodeBook = Schema.decodeUnknownEffect(LocalBook);

/** The file names a book folder holds. */
export const LOCAL_BOOK_FILES = { meta: 'book.json', paragraphs: 'paragraphs.jsonl' } as const;

/** A book folder read and checked against the format; a file that does not
 *  hold fails with its path and the line that broke. */
export const readLocalBook = Effect.fn('LocalBook.read')(function* (folder: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const metaPath = path.join(folder, LOCAL_BOOK_FILES.meta);
  const paragraphsPath = path.join(folder, LOCAL_BOOK_FILES.paragraphs);
  const refuse = (at: string) => (cause: { readonly message: string }) =>
    LocalBookFormatError.make({ path: at, message: cause.message });
  const metaText = yield* fs.readFileString(metaPath).pipe(Effect.mapError(refuse(metaPath)));
  const meta = yield* decodeMeta(metaText).pipe(Effect.mapError(refuse(metaPath)));
  const lines = (yield* fs
    .readFileString(paragraphsPath)
    .pipe(Effect.mapError(refuse(paragraphsPath)))).split('\n');
  const paragraphs = yield* Effect.forEach(
    lines.flatMap((line, index) => {
      if (line.trim().length === 0) return [];
      return [{ line, number: index + 1 }];
    }),
    ({ line, number }) =>
      decodeParagraph(line).pipe(Effect.mapError(refuse(`${paragraphsPath}:${String(number)}`))),
  );
  return yield* decodeBook({ meta, paragraphs }).pipe(Effect.mapError(refuse(folder)));
});

const encodeMeta = Schema.encodeSync(Schema.fromJsonString(LocalBookMeta));
const encodeParagraph = Schema.encodeSync(Schema.fromJsonString(LocalParagraph));

/** A book as its folder's two files hold it: the inverse of `readLocalBook`. */
export const localBookFiles = (book: LocalBook) => ({
  meta: `${encodeMeta(book.meta)}\n`,
  paragraphs: book.paragraphs.map((paragraph) => `${encodeParagraph(paragraph)}\n`).join(''),
});

/** Writes `book` as a folder `readLocalBook` reads back. */
export const writeLocalBook = Effect.fn('LocalBook.write')(function* (
  folder: string,
  book: LocalBook,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const files = localBookFiles(book);
  yield* fs.makeDirectory(folder, { recursive: true });
  yield* fs.writeFileString(path.join(folder, LOCAL_BOOK_FILES.meta), files.meta);
  yield* fs.writeFileString(path.join(folder, LOCAL_BOOK_FILES.paragraphs), files.paragraphs);
});
