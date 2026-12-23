/**
 * `bun run br1889 [--check]`: builds the 1889 Bible Readings for the Home
 * Circle as a local book folder from its two scans, and with `--check` adds
 * it to a scratch copy of the paragraph database through `manna egw add`,
 * the copy's own book removed first where it holds one, and prints the acceptance check's six points (exit 1 when one fails);
 * `--check --book <folder>` runs point 6, the citation check, and the
 * page's furniture and art left in the text on a folder built earlier.
 * The book is the page's text alone: the head and tail pieces are dropped
 * (each reading's headpiece, the plate above its title with its lettering
 * and the verse or epigraph set in it, citation and all; and the tailpiece
 * or mark some readings end with), as are running heads, folios and specks;
 * the charts (the seventy weeks, the seven seals, the seven churches, the
 * prophetic periods) are retyped as tables; the unnumbered plates
 * ("Religions of the World", the diagram 45.11 points to, and "Comparative
 * Cost of Liquor and Tobacco") are figures, not in the book.
 * A hymn or poem is set as its page sets it (stanzas.ts): each stanza a
 * paragraph, the stanza gap on the page's lines deciding every break, its
 * first stanza cut from the prose above and its author a paragraph; the
 * check names a stanza gap inside a paragraph, a break inside a stanza, a
 * hymn opening run on prose and an author run on a stanza.
 * Its work folder (scans, OCR cache, book, scratch database) defaults to
 * ~/.cache/manna/br1889, kept across reboots; `--work` moves it. A cold
 * cache takes about 20 minutes to rebuild (four pages at a time, local OCR
 * only) and holds about 0.9 GB; a warm build and check take under a minute.
 * The real corpus is only ever read, as a copy.
 */

import { Database } from 'bun:sqlite';

import { BunRuntime, BunServices, BunHttpClient } from '@effect/platform-bun';
import { bibleOf, writeLocalBook, type LocalBookMeta } from '@manna/core/local-book';
import { Config, Console, Effect, FileSystem, Layer, Option, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import {
  buildBook,
  NOT_READINGS,
  pageSources,
  PROSE_READINGS,
  type BuiltBook,
  type OcrPage,
} from './book.ts';
import type { Settlement } from './settle.ts';
import {
  furniturePoint,
  joinedHeadpiecesOf,
  answerOpeningsLostOf,
  structureKeyed,
  leftoversOf,
  pageTurnsOf,
  settledRowsLeft,
  misreadWordsOf,
  pioneerPoint,
  questionSample,
  referencesPoint,
  rowsPoint,
  said,
  settledSample,
  sourcePoint,
  structurePoint,
  type Point,
} from './check.ts';
import { outsideAlphabet } from './alphabet.ts';
import { cropOf, linesOfTsv } from './crop.ts';
import { pageFindings } from './page-check.ts';
import type { PlacedLine } from './turns.ts';
import { citationPoint, readStored, type ReadingsOf } from './cite-check.ts';
import { numberPages } from './layout.ts';
import { addAfresh, addThenRelink } from './link-rows.ts';
import { INDENT_KEYS, PAGE_FIXES, STRUCTURE_KEYS, TURN_KEYS } from './settled.ts';
import { SETTLED_WORDS } from './settled-words.ts';
import {
  ABBYY_B,
  cachedText,
  pageFile,
  omnipageOf,
  pinned,
  readScan,
  SCAN_A,
  SCAN_B,
  SourceError,
  visionReaderOf,
  type Scan,
} from './sources.ts';

const repo = new URL('../../../../', import.meta.url).pathname.replace(/\/$/, '');

const CODE = 'BRHC89';

/** The pages copy B gives, by printed page, for the source note. */
const ranges = (pages: readonly number[]): string => {
  const out: string[] = [];
  let start = -1;
  let last = -2;
  for (const page of [...pages, -10]) {
    if (page === last + 1) {
      last = page;
      continue;
    }
    if (start >= 0)
      out.push(said(start === last, String(start), `${String(start)}-${String(last)}`));
    start = page;
    last = page;
  }
  return out.join(', ');
};

const metaOf = (copyB: readonly number[], unchecked: number): LocalBookMeta => ({
  code: CODE,
  title: 'Bible Readings for the Home Circle',
  author: 'Review and Herald (J. O. Corliss, ed.)',
  year: 1889,
  publisher: 'Review and Herald Publishing Co., Battle Creek, Mich.',
  shelf: 'pioneer-library',
  source: {
    url: SCAN_A.url,
    sha256: SCAN_A.sha256,
    note: `Transcribed by tesseract from copy A, every Scripture citation and question number settled against macOS Vision, A's OmniPage layer and copy B (packages/scripts/src/br1889). Printed pages ${ranges(copyB)} are from copy B, ${SCAN_B.name}: ${SCAN_B.url} sha256 ${SCAN_B.sha256}. ${String(unchecked)} citations rest on the readings' agreement alone, with no quotation before them whose words were held against the verse.`,
  },
});

const run = (command: string, args: readonly string[], env: Record<string, string> = {}) =>
  Effect.flatMap(ChildProcessSpawner, (spawner) =>
    spawner.string(
      ChildProcess.make(command, args, {
        cwd: repo,
        env,
        extendEnv: true,
        forceKillAfter: '5 seconds',
      }),
    ),
  ).pipe(
    Effect.mapError((cause) =>
      SourceError.make({ message: `${command} ${args.join(' ')}: ${String(cause)}` }),
    ),
  );

/** A copy of `from` at `to` (a clone where the file system makes one), with
 *  its write-ahead log; the original is only read. Refused, before anything is
 *  deleted, when both are one file, since the old copy is deleted first. */
const copyDatabase = Effect.fn('br1889.copyDatabase')(function* (from: string, to: string) {
  const fs = yield* FileSystem.FileSystem;
  const real = (path: string) => fs.realPath(path).pipe(Effect.option);
  const given = yield* real(from);
  const old = yield* real(to);
  if (Option.isSome(given) && Option.isSome(old) && given.value === old.value)
    return yield* SourceError.make({
      message: `${from} is the check's own scratch copy, which it deletes and copies anew: give it another database`,
    });
  for (const suffix of ['', '-wal', '-shm'])
    yield* fs.remove(`${to}${suffix}`, { force: true }).pipe(Effect.orDie);
  for (const suffix of ['', '-wal']) {
    if (!(yield* fs.exists(`${from}${suffix}`).pipe(Effect.orElseSucceed(() => false)))) continue;
    yield* run('cp', ['-c', `${from}${suffix}`, `${to}${suffix}`]).pipe(
      Effect.catch(() => run('cp', [`${from}${suffix}`, `${to}${suffix}`])),
    );
  }
});

const pagesOf = Effect.fn('br1889.pages')(function* (
  scan: Scan,
  cache: string,
  omnipage: readonly string[],
) {
  return yield* Effect.forEach(
    Array.from({ length: scan.pages }, (_, index) => index + 1),
    (pdfPage) =>
      Effect.all({
        text: cachedText(cache, scan.copy, 'tess', pdfPage),
        vision: cachedText(cache, scan.copy, 'vision', pdfPage),
      }).pipe(
        Effect.map((read): OcrPage => ({
          copy: scan.copy,
          pdfPage,
          text: read.text,
          vision: read.vision,
          omnipage: omnipage[pdfPage - 1] ?? '',
        })),
      ),
  );
});

/** Each printed page's lines as tesseract's TSV places them, read from the
 *  cache; a page whose TSV is missing has it made there first, one page at
 *  a time at low priority. */
const placedOf = Effect.fn('br1889.placed')(function* (
  A: readonly OcrPage[],
  B: readonly OcrPage[],
  cache: string,
) {
  const fs = yield* FileSystem.FileSystem;
  const placed = new Map<number, readonly PlacedLine[]>();
  for (const source of pageSources(A, B)) {
    if (source.copy === 'none' || source.art) continue;
    const png = pageFile(cache, source.copy, 'png', source.pdfPage);
    const tsv = pageFile(cache, source.copy, 'tsv', source.pdfPage);
    if (!(yield* fs.exists(png).pipe(Effect.orElseSucceed(() => false)))) continue;
    if (!(yield* fs.exists(tsv).pipe(Effect.orElseSucceed(() => false)))) {
      yield* fs
        .makeDirectory(tsv.slice(0, tsv.lastIndexOf('/')), { recursive: true })
        .pipe(Effect.orDie);
      yield* run('nice', ['-n', '15', 'tesseract', png, tsv.slice(0, -4), 'tsv'], {
        OMP_THREAD_LIMIT: '1',
      });
    }
    placed.set(source.page, linesOfTsv(yield* fs.readFileString(tsv).pipe(Effect.orDie)));
  }
  return placed;
});

/** The four readings the citation check holds the book's citations
 *  against: each copy's tesseract and Vision text of a printed page and of the
 *  next, found by the copy's own running heads. */
const readingsOfPages = (A: readonly OcrPage[], B: readonly OcrPage[]): ReadingsOf => {
  const byPage = (pages: readonly OcrPage[], fixes: ReadonlyMap<number, number>) => {
    const out = new Map<number, OcrPage>();
    for (const [pdfPage, page] of numberPages(pages, fixes)) {
      const scan = pages[pdfPage - 1];
      if (scan && !out.has(page)) out.set(page, scan);
    }
    return out;
  };
  const a = byPage(A, PAGE_FIXES.A);
  const b = byPage(B, PAGE_FIXES.B);
  const of =
    (name: string, pages: ReadonlyMap<number, OcrPage>, kind: 'text' | 'vision') =>
    (page: number) => ({
      name,
      text: pages.get(page)?.[kind] ?? '',
      next: pages.get(page + 1)?.[kind] ?? '',
    });
  const all = [
    of('A-tess', a, 'text'),
    of('A-vision', a, 'vision'),
    of('B-tess', b, 'text'),
    of('B-vision', b, 'vision'),
  ];
  return (page) => all.map((reading) => reading(page));
};

const AddReport = Schema.Struct({
  paragraphs: Schema.Finite,
  ownLinks: Schema.Finite,
  links: Schema.Finite,
  unread: Schema.Array(Schema.Struct({ refCode: Schema.String, printed: Schema.String })),
});

/** The check's commands over its scratch database, each through the CLI. */
const bookCommands = (folder: string, scratch: string) => {
  const manna = (...args: readonly string[]) =>
    run('bun', ['packages/cli/src/main.ts', 'egw', ...args], {
      EGW_PARAGRAPH_DB: scratch,
      BIBLE_SEARCH_DAEMON: 'off',
    });
  return {
    remove: manna('remove', CODE, '--db', scratch),
    add: manna('add', folder, '--db', scratch, '--json').pipe(
      Effect.flatMap(Schema.decodeUnknownEffect(Schema.fromJsonString(AddReport))),
      Effect.mapError((cause) => SourceError.make({ message: `manna egw add: ${String(cause)}` })),
    ),
    relink: manna('relink', CODE).pipe(
      Effect.map((out) => Number(/(\d+) links/.exec(out)?.[1] ?? -1)),
    ),
  };
};

const checkBook = Effect.fn('br1889.check')(function* (input: {
  readonly book: BuiltBook;
  readonly folder: string;
  readonly work: string;
  readonly report: string;
  readonly cache: string;
  readonly paragraphsDb: string;
  readonly bibleDb: Database;
  readonly titleOcr: string;
  readonly backOcr: string;
  readonly scanSha: string;
  readonly readings: ReadingsOf;
  readonly placed: ReadonlyMap<number, readonly PlacedLine[]>;
}) {
  const fs = yield* FileSystem.FileSystem;
  const scratch = `${input.work}/scratch/egw-paragraphs.db`;
  yield* fs.makeDirectory(`${input.work}/scratch`, { recursive: true }).pipe(Effect.orDie);
  yield* copyDatabase(input.paragraphsDb, scratch);
  const { report, added, relinked } = yield* addThenRelink(
    scratch,
    CODE,
    bookCommands(input.folder, scratch),
  );
  const db = new Database(scratch, { readonly: true });
  const links = db
    .query<{ book: number; chapter: number; verse: number }, [string]>(
      'SELECT bible_book AS book, bible_chapter AS chapter, IFNULL(bible_verse, 1) AS verse FROM paragraph_bible_refs WHERE para_book_id = (SELECT book_id FROM books WHERE book_code = ?)',
    )
    .all(CODE);
  const shorts = db
    .query<{ refcode_short: string }, [string]>(
      'SELECT refcode_short FROM paragraphs WHERE book_id = (SELECT book_id FROM books WHERE book_code = ?) ORDER BY puborder',
    )
    .all(CODE)
    .map((row) => row.refcode_short);
  const verse = input.bibleDb.query<{ n: number }, [number, number, number]>(
    "SELECT 1 AS n FROM verses WHERE version_code = 'KJV' AND book = ? AND chapter = ? AND verse = ?",
  );
  const kjvText = input.bibleDb.query<{ text: string }, [number, number, number]>(
    "SELECT text FROM verses WHERE version_code = 'KJV' AND book = ? AND chapter = ? AND verse = ?",
  );
  const verseOf = (book: number, chapter: number, at: number) =>
    kjvText.get(book, chapter, at)?.text ?? '';
  const points: readonly Point[] = [
    sourcePoint({
      sha256: input.scanSha,
      pinned: SCAN_A.sha256,
      titleOcr: input.titleOcr,
      backOcr: input.backOcr,
      paragraphs: input.book.paragraphs,
    }),
    structurePoint(
      input.book,
      NOT_READINGS,
      PROSE_READINGS,
      STRUCTURE_KEYS,
      pageFindings(input.book.paragraphs, (page) => input.placed.get(page) ?? [], INDENT_KEYS),
    ),
    referencesPoint({
      book: input.book,
      links,
      verseExists: (book, chapter, at) => Boolean(verse.get(book, chapter, at)),
      unread: report.unread,
    }),
    rowsPoint({ db, code: CODE, added, relinked, paragraphs: report.paragraphs }),
    pioneerPoint(input.book.paragraphs),
    citationPoint(
      db,
      (book, chapter, at) => Boolean(verse.get(book, chapter, at)),
      verseOf,
      input.readings,
    ),
  ];
  db.close();
  const pageLines = input.book.sources.map(
    (source) =>
      `${String(source.page)} ${said(source.copy === 'none', 'NONE', `${source.copy} pdf ${String(source.pdfPage)}`)}${said(source.art, ' (a plate or blank: no text)', '')}`,
  );
  for (const [index, point] of points.entries()) {
    yield* Console.log(`${String(index + 1)}. ${point.title}: ${said(point.ok, 'ok', 'FAILED')}`);
    for (const line of point.lines) yield* Console.log(`   ${line}`);
  }
  yield* Console.log(
    `pages 1-${String(input.book.sources.length)} and their source (A, B or NONE):`,
  );
  yield* Console.log(`   ${pageLines.join('; ')}`);
  const questionShorts = input.book.paragraphs.map((_, index) => shorts[index] ?? '');
  yield* fs
    .writeFileString(
      `${input.report}/sample.md`,
      questionSample(input.book.paragraphs, questionShorts, 60),
    )
    .pipe(Effect.orDie);
  const crops = new Map<string, string>();
  for (const settled of input.book.settlements.filter(
    (entry) => entry.rule === 'vote' || entry.rule === 'look',
  ))
    crops.set(
      `${String(settled.page)}|${settled.read}`,
      yield* cropOf(
        input.cache,
        input.book.sources,
        settled.page,
        needlesOf(settled),
        `${input.report}/crops`,
      ).pipe(Effect.orElseSucceed(() => '')),
    );
  yield* fs
    .writeFileString(
      `${input.report}/settled-sample.md`,
      settledSample(
        input.book.settlements,
        (settled) => crops.get(`${String(settled.page)}|${settled.read}`) ?? '',
        40,
      ),
    )
    .pipe(Effect.orDie);
  yield* fs
    .writeFileString(
      `${input.report}/alphabet.md`,
      [
        "# Tokens outside the book's alphabet",
        '',
        ...input.book.paragraphs.flatMap((paragraph) =>
          outsideAlphabet(paragraph.text).map(
            (token) => `- p.${String(paragraph.page)} ${paragraph.kind}: ${token}`,
          ),
        ),
        '',
      ].join('\n'),
    )
    .pipe(Effect.orDie);
  yield* fs
    .writeFileString(
      `${input.report}/dropped.md`,
      [
        "# Paragraphs left out as the page's art and margins",
        '',
        ...input.book.dropped.map(
          (entry) => `- p.${String(entry.page)} ${entry.kind}: ${entry.text.replace(/\s+/g, ' ')}`,
        ),
        '',
      ].join('\n'),
    )
    .pipe(Effect.orDie);
  yield* Console.log(
    `wrote ${input.report}/sample.md, ${input.report}/settled-sample.md, ${input.report}/alphabet.md and ${input.report}/dropped.md`,
  );
  return (
    points.every((point) => point.ok) &&
    input.book.sources.every((source) => source.copy !== 'none')
  );
});

/** A paragraph of a book folder's paragraphs.jsonl, as the page checks
 *  read it. */
const decodeHeld = Schema.decodeUnknownSync(
  Schema.fromJsonString(
    Schema.Struct({
      page: Schema.Finite,
      kind: Schema.String,
      text: Schema.String,
      level: Schema.optional(Schema.Finite),
    }),
  ),
);

/** Points 6 and the furniture count of point 2 over a book folder built
 *  earlier: added to a scratch copy of the paragraph database, its citations
 *  held against the stored links. */
const checkFolder = Effect.fn('br1889.checkFolder')(function* (
  folder: string,
  work: string,
  paragraphsDb: string,
  home: string,
) {
  const fs = yield* FileSystem.FileSystem;
  const scratch = `${work}/scratch/egw-paragraphs.db`;
  yield* fs.makeDirectory(`${work}/scratch`, { recursive: true }).pipe(Effect.orDie);
  yield* copyDatabase(paragraphsDb, scratch);
  yield* copyDatabase(`${home}/.bible/bible.db`, `${work}/bible.db`);
  yield* addAfresh(scratch, CODE, bookCommands(folder, scratch));
  const db = new Database(scratch, { readonly: true });
  const bibleDb = new Database(`${work}/bible.db`, { readonly: true });
  const verse = bibleDb.query<{ n: number }, [number, number, number]>(
    "SELECT 1 AS n FROM verses WHERE version_code = 'KJV' AND book = ? AND chapter = ? AND verse = ?",
  );
  const kjvText = bibleDb.query<{ text: string }, [number, number, number]>(
    "SELECT text FROM verses WHERE version_code = 'KJV' AND book = ? AND chapter = ? AND verse = ?",
  );
  const verseOf = (book: number, chapter: number, at: number) =>
    kjvText.get(book, chapter, at)?.text ?? '';
  const cache = `${work}/cache`;
  const scansA = yield* pagesOf(SCAN_A, cache, []);
  const scansB = yield* pagesOf(SCAN_B, cache, []);
  const readings = readingsOfPages(scansA, scansB);
  const placed = yield* placedOf(scansA, scansB, cache);
  const point = citationPoint(
    db,
    (book, chapter, at) => Boolean(verse.get(book, chapter, at)),
    verseOf,
    readings,
  );
  const stored = readStored(db, CODE);
  const kjvWords = new Set(
    bibleDb
      .query<{ text: string }, []>("SELECT text FROM verses WHERE version_code = 'KJV'")
      .all()
      .flatMap((row) => row.text.toLowerCase().match(/[a-z]+/g) ?? []),
  );
  const turns = pageTurnsOf(stored, (page) => placed.get(page) ?? [], TURN_KEYS);
  const held = (yield* fs.readFileString(`${folder}/paragraphs.jsonl`).pipe(Effect.orDie))
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .map((line) => decodeHeld(line));
  const page = pageFindings(held, (at) => placed.get(at) ?? [], INDENT_KEYS);
  const leftovers = structureKeyed(
    [
      ...page.leftovers,
      ...leftoversOf(stored),
      ...answerOpeningsLostOf(stored, readings),
      ...joinedHeadpiecesOf(stored, readings),
      ...misreadWordsOf(stored, readings, kjvWords),
      ...settledRowsLeft(stored, SETTLED_WORDS),
      ...turns.leftovers,
    ],
    STRUCTURE_KEYS,
  );
  db.close();
  bibleDb.close();
  const furniture = furniturePoint(leftovers, {
    cache,
    pages: [...scansA, ...scansB].filter((scan) => scan.text.length > 0).length,
    turns,
  });
  yield* Console.log(`2. structure, the page's furniture: ${said(furniture.ok, 'ok', 'FAILED')}`);
  for (const line of furniture.lines) yield* Console.log(`   ${line}`);
  for (const line of page.lines) yield* Console.log(`   ${line}`);
  yield* Console.log(`6. ${point.title}: ${said(point.ok, 'ok', 'FAILED')}`);
  for (const line of point.lines) yield* Console.log(`   ${line}`);
  return point.ok && furniture.ok;
});

const check = Flag.Boolean('check').pipe(
  Flag.withDescription('Add the book to a scratch database copy and print the six checks'),
  Flag.withDefault(false),
);
const workFlag = Flag.String('work').pipe(
  Flag.withDescription(
    'Work folder: scans, OCR cache, the book, the scratch database (default ~/.cache/manna/br1889, outside the repository and the temporary folder, so a reboot keeps it)',
  ),
  Flag.optional,
);
const bookFlag = Flag.String('book').pipe(
  Flag.withDescription(
    'With --check: check this built book folder alone by point 6, the citation check (an earlier build), without building',
  ),
  Flag.optional,
);
const reportFlag = Flag.String('report').pipe(
  Flag.withDescription(
    'Folder for sample.md, settled-sample.md, alphabet.md and dropped.md (default: the work folder)',
  ),
  Flag.optional,
);

const looks = Flag.Boolean('looks').pipe(
  Flag.withDescription(
    'Write looks.md: every open citation, unexplained quotation and open break with a crop of its page, for settled.ts',
  ),
  Flag.withDefault(false),
);

/** What to find on the page for a settled citation: what tesseract read,
 *  what was chosen, each other reading's value, then their numbers alone. */
const needlesOf = (settled: Settlement): readonly string[] => {
  const values = [
    settled.read,
    settled.chosen,
    ...settled.readings.map((reading) => reading.slice(reading.indexOf(':') + 1).trim()),
  ].filter((value) => value.length > 2);
  return [...values, ...values.map((value) => value.replace(/[^0-9:]/g, '').replace(/^:+/, ''))];
};

/** Every item no rule settles, each with a crop of its page, for a person
 *  to look at and record in \`settled.ts\`. */
const writeLooks = Effect.fn('br1889.looks')(function* (
  book: BuiltBook,
  cache: string,
  report: string,
) {
  const fs = yield* FileSystem.FileSystem;
  const crop = (page: number, needles: readonly string[]) =>
    cropOf(cache, book.sources, page, needles, `${report}/looks`).pipe(
      Effect.orElseSucceed(() => ''),
    );
  const lines: string[] = ['# Items to settle by looking', ''];
  for (const settled of book.settlements.filter((entry) => entry.rule === 'open'))
    lines.push(
      `- citation p.${String(settled.page)} "${settled.read}": ${settled.readings.join(' ; ')} | ${yield* crop(settled.page, needlesOf(settled))}`,
    );
  for (const mismatch of book.mismatches.filter((entry) => entry.explanation.length === 0))
    lines.push(
      `- quotation p.${String(mismatch.page)} ${mismatch.cited} (${mismatch.score.toFixed(2)}): ${mismatch.quote} | ${yield* crop(mismatch.page, [mismatch.cited, mismatch.quote.slice(-30)])}`,
    );
  for (const found of book.breaks.filter((entry) => entry.by === 'open'))
    lines.push(
      `- break p.${String(found.page)} ${found.kind} "${found.printed}" (expected ${String(found.expected)}): ${found.text} | ${yield* crop(found.page, [found.text.slice(0, 30), found.text.slice(4, 20)])}`,
    );
  for (const fix of [...book.unusedFixes, ...book.unusedLines])
    lines.push(`- unused fix p.${String(fix.page)}: ${fix.wrong} |`);
  for (const look of book.unusedLooks) lines.push(`- unused ${look} |`);
  yield* fs.writeFileString(`${report}/looks.md`, `${lines.join('\n')}\n`).pipe(Effect.orDie);
  yield* Console.log(`wrote ${report}/looks.md: ${String(lines.length - 2)} items`);
});

const command = Command.make(
  'br1889',
  { check, looks, work: workFlag, report: reportFlag, book: bookFlag },
  (args) =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const home = yield* Config.String('HOME').pipe(Config.withDefault('.'));
      const paragraphsDb = yield* Config.String('EGW_PARAGRAPH_DB').pipe(
        Config.withDefault(`${home}/.bible/egw-paragraphs.db`),
      );
      const work = Option.getOrElse(args.work, () => `${home}/.cache/manna/br1889`);
      const report = Option.getOrElse(args.report, () => work);
      const cache = `${work}/cache`;
      yield* fs.makeDirectory(`${work}/scan`, { recursive: true }).pipe(Effect.orDie);
      yield* fs.makeDirectory(report, { recursive: true }).pipe(Effect.orDie);
      if (args.check && Option.isSome(args.book)) {
        const ok = yield* checkFolder(args.book.value, work, paragraphsDb, home);
        if (!ok) return yield* SourceError.make({ message: 'the citation check failed' });
        return;
      }
      const scanA = yield* pinned(`${work}/scan`, SCAN_A);
      const pdfA = scanA.path;
      const pdfB = (yield* pinned(`${work}/scan`, SCAN_B)).path;
      const abbyy = (yield* pinned(`${work}/scan`, ABBYY_B)).path;
      const reader = yield* visionReaderOf(
        cache,
        new URL('vision-ocr.swift', import.meta.url).pathname,
      );
      yield* readScan(SCAN_A, pdfA, cache, reader);
      yield* readScan(SCAN_B, pdfB, cache, reader);
      const omnipage = (yield* omnipageOf(pdfA, cache)).split('\f');
      const A = yield* pagesOf(SCAN_A, cache, omnipage);
      const B = yield* pagesOf(SCAN_B, cache, []);
      yield* copyDatabase(`${home}/.bible/bible.db`, `${work}/bible.db`);
      const bibleDb = new Database(`${work}/bible.db`, { readonly: true });
      const verse = bibleDb.query<{ text: string }, [number, number, number]>(
        "SELECT text FROM verses WHERE version_code = 'KJV' AND book = ? AND chapter = ? AND verse = ?",
      );
      const kjv = bibleDb
        .query<{ book: number; chapter: number; verse: number; text: string }, []>(
          "SELECT book, chapter, verse, text FROM verses WHERE version_code = 'KJV'",
        )
        .all();
      const bible = bibleOf(kjv);
      const placed = yield* placedOf(A, B, cache);
      const book = buildBook({
        placed,
        bible,
        kjvWords: new Set(kjv.flatMap((row) => row.text.toLowerCase().match(/[a-z]+/g) ?? [])),
        readings: readingsOfPages(A, B),
        meta: metaOf([], 0),
        A,
        B,
        abbyyB: yield* fs.readFileString(abbyy).pipe(Effect.orDie),
        verseText: (at, chapter, number) => verse.get(at, chapter, number)?.text ?? '',
      });
      const fromB = book.sources
        .filter((source) => source.copy === 'B' && !source.art)
        .map((source) => source.page);
      const folder = `${work}/book`;
      const unchecked = book.settlements.filter(
        (settled) => settled.rule === 'agreed' && !settled.quoted,
      ).length;
      yield* writeLocalBook(folder, {
        meta: metaOf(fromB, unchecked),
        paragraphs: book.paragraphs,
      });
      yield* Console.log(`${folder}: ${String(book.paragraphs.length)} paragraphs`);
      if (args.looks) yield* writeLooks(book, cache, report);
      if (!args.check) return;
      const ok = yield* checkBook({
        book,
        folder,
        work,
        report,
        cache,
        paragraphsDb,
        bibleDb,
        titleOcr: `${A[0]?.text ?? ''}\n${A[0]?.vision ?? ''}`,
        backOcr: `${A[1]?.text ?? ''}\n${A[1]?.vision ?? ''}`,
        scanSha: scanA.sha256,
        readings: readingsOfPages(A, B),
        placed,
      });
      bibleDb.close();
      if (!ok) return yield* SourceError.make({ message: 'a check failed' });
    }),
);

Command.run(command, { version: '1' }).pipe(
  Effect.provide(Layer.mergeAll(BunHttpClient.layer, BunServices.layer)),
  BunRuntime.runMain,
);
