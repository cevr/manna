#!/usr/bin/env bun

import { BunCrypto, BunRuntime, BunServices } from '@effect/platform-bun';
import type { CitationReading, VerseText } from '@manna/core/local-book';
import type { Database } from 'bun:sqlite';
import { Config, Console, Effect, FileSystem, Layer, Option, Path, Runtime, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';
import { Digest } from 'effect/crypto';

import {
  allParagraphs,
  kjvHas,
  linkedParagraphs,
  paragraphAt,
  readOne,
  readBook,
  withCorpus,
  type Paragraph,
} from './corpus.ts';
import { blindTokens, oracleLinks, type TokenClass } from './oracle.ts';
import {
  add,
  conversionRow,
  EMPTY,
  scoreParagraph,
  tallyRows,
  type Finding,
  type Tally,
  type TrueLink,
} from './score.ts';
import { platformLinks, type Verse } from './spans.ts';
import { kjvAll, kjvText, quotes } from './verse.ts';

/** The measurement could not run: a changed sample, a missing paragraph, a bad flag. */
class MeasureFailed extends Schema.TaggedError<MeasureFailed>()('MeasureFailed', {
  message: Schema.String,
}) {
  override readonly [Runtime.errorReported] = false;
}
const fail = (message: string) => Effect.fail(MeasureFailed.make({ message }));

/** Where the frozen sample lives: beside this file. */
const SAMPLE_DIR = new URL('./sample', import.meta.url).pathname;
const SEED = 1;
const VERSION = 2;
const PER_BOOK = 200;
const ROMAN_COUNT = 300;
/** The fresh held-out of round 2: a new seed, a hundred paragraphs a book, none in the
 *  first sample, so no rule was ever read against them. The first sample is all dev. */
const FRESH_SEED = 2;
const FRESH_PER_BOOK = 100;
/** The Present Truth, vol. 14: the one source in the corpus that prints Roman chapters at
 *  scale, with no platform links. */
const ROMAN_BOOK = 12445;

/** The books and periodicals the linked sample is drawn from, each a different printing
 *  habit: Smith's Daniel and the Revelation, the 1888 Handbook for Bible Students, Bliss's
 *  chronology, a written debate, three periodicals of the 1840s to 1850s, Waggoner's Signs
 *  and Present Truth, and Haskell's Seer of Patmos. */
const BOOKS: readonly (readonly [number, string])[] = [
  [12861, 'DAR'],
  [932, 'HBS'],
  [959, 'ASC'],
  [1446, 'WDUS'],
  [1640, 'ADRE'],
  [1653, 'HST'],
  [1645, 'ARSH'],
  [1541, 'SITI'],
  [1518, 'PTUK'],
  [1237, 'SSP'],
];

/** FNV-1a as eight hex digits: the seeded order, the split and each paragraph's text sum. */
export const fnvHex = (text: string): string => {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
};

const Split = Schema.Literals(['dev', 'held-out']);
type Split = typeof Split.Type;
const SampleRow = Schema.Struct({
  split: Split,
  book: Schema.Finite,
  ref: Schema.String,
  sum: Schema.String,
});
const RomanRow = Schema.Struct({
  split: Split,
  book: Schema.Finite,
  ref: Schema.String,
  sum: Schema.String,
  expected: Schema.Array(
    Schema.Tuple([Schema.Finite, Schema.Finite, Schema.Finite, Schema.Finite, Schema.Finite]),
  ),
  dropped: Schema.Finite,
});
const decodeSample = Schema.decodeUnknownEffect(Schema.fromJsonString(SampleRow));
const decodeRoman = Schema.decodeUnknownEffect(Schema.fromJsonString(RomanRow));
const encodeSample = Schema.encodeSync(Schema.fromJsonString(SampleRow));
const encodeRoman = Schema.encodeSync(Schema.fromJsonString(RomanRow));

const splitOf = (book: number, ref: string): Split => {
  if (Number.parseInt(fnvHex(`split:${String(SEED)}:${String(book)}:${ref}`), 16) % 2 === 0)
    return 'dev';
  return 'held-out';
};

const drawn = (
  paragraphs: readonly Paragraph[],
  book: number,
  count: number,
  seed = SEED,
): readonly Paragraph[] =>
  paragraphs
    .map((paragraph) => ({
      paragraph,
      rank: fnvHex(`${String(seed)}:${String(book)}:${paragraph.ref}`),
    }))
    .toSorted(
      (a, b) => a.rank.localeCompare(b.rank) || a.paragraph.ref.localeCompare(b.paragraph.ref),
    )
    .slice(0, count)
    .map(({ paragraph }) => paragraph);

const FILES = ['sample.jsonl', 'roman.jsonl'] as const;

const sha256Of = Effect.fn('citeForms.sha256Of')(function* (file: string) {
  const fs = yield* FileSystem.FileSystem;
  const hasher = yield* Digest.Digest;
  return yield* hasher.digestHex(Digest.sha256, yield* fs.readFile(file));
});

const lines = (text: string) => text.split('\n').filter((line) => line.length > 0);

/** Draws the sample once and writes it with its lock; a second run refuses. */
const freeze = Effect.fn('citeForms.freeze')(function* (db: string, bible: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  if (yield* fs.exists(path.join(SAMPLE_DIR, 'lock.txt')))
    return yield* fail(`${SAMPLE_DIR}/lock.txt exists: the sample is frozen`);
  const drawnRows = yield* withCorpus(db, (database) =>
    Effect.sync(() => ({
      linked: BOOKS.flatMap(([book]) =>
        drawn(linkedParagraphs(database, book), book, PER_BOOK).map((paragraph) => ({
          book,
          paragraph,
        })),
      ),
      roman: drawn(
        allParagraphs(database, ROMAN_BOOK).filter(
          (paragraph) => oracleLinks(paragraph.text).length > 0,
        ),
        ROMAN_BOOK,
        ROMAN_COUNT,
      ),
    })),
  );
  const romanRows = yield* withCorpus(bible, (database) =>
    Effect.sync(() =>
      drawnRows.roman.map((paragraph) => {
        const found = oracleLinks(paragraph.text);
        const kept = found.filter((link) => kjvHas(database, link.book, link.chapter, link.verse));
        return encodeRoman({
          split: splitOf(ROMAN_BOOK, paragraph.ref),
          book: ROMAN_BOOK,
          ref: paragraph.ref,
          sum: fnvHex(paragraph.text),
          expected: kept.map(
            (link) => [link.start, link.end, link.book, link.chapter, link.verse] as const,
          ),
          dropped: found.length - kept.length,
        });
      }),
    ),
  );
  const sampleRows = drawnRows.linked.map(({ book, paragraph }) =>
    encodeSample({
      split: splitOf(book, paragraph.ref),
      book,
      ref: paragraph.ref,
      sum: fnvHex(platformLinks(paragraph.nodes).text),
    }),
  );
  yield* fs.makeDirectory(SAMPLE_DIR, { recursive: true });
  yield* fs.writeFileString(path.join(SAMPLE_DIR, 'sample.jsonl'), `${sampleRows.join('\n')}\n`);
  yield* fs.writeFileString(path.join(SAMPLE_DIR, 'roman.jsonl'), `${romanRows.join('\n')}\n`);
  const sums = yield* Effect.forEach(FILES, (file) => sha256Of(path.join(SAMPLE_DIR, file)));
  yield* fs.writeFileString(
    path.join(SAMPLE_DIR, 'lock.txt'),
    [
      `cite-forms v${String(VERSION)}`,
      `seed ${String(SEED)}`,
      ...FILES.map((file, index) => `sha256 ${sums[index] ?? ''} ${file}`),
    ].join('\n') + '\n',
  );
  yield* Console.log(
    `froze ${String(sampleRows.length)} linked and ${String(romanRows.length)} Roman paragraphs in ${SAMPLE_DIR}`,
  );
});

/** Draws the fresh held-out once, from the same books by a new seed and none of the first
 *  sample's paragraphs, and writes it with its own lock; a second run refuses. */
const freezeFresh = Effect.fn('citeForms.freezeFresh')(function* (db: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  if (yield* fs.exists(path.join(SAMPLE_DIR, 'fresh-lock.txt')))
    return yield* fail(`${SAMPLE_DIR}/fresh-lock.txt exists: the fresh held-out is frozen`);
  const first = new Set(
    (yield* Effect.forEach(
      lines(yield* fs.readFileString(path.join(SAMPLE_DIR, 'sample.jsonl'))),
      (line) => decodeSample(line),
    )).map((row) => row.ref),
  );
  const rows = yield* withCorpus(db, (database) =>
    Effect.sync(() =>
      BOOKS.flatMap(([book]) =>
        drawn(
          linkedParagraphs(database, book).filter((paragraph) => !first.has(paragraph.ref)),
          book,
          FRESH_PER_BOOK,
          FRESH_SEED,
        ).map((paragraph) =>
          encodeSample({
            split: 'held-out',
            book,
            ref: paragraph.ref,
            sum: fnvHex(platformLinks(paragraph.nodes).text),
          }),
        ),
      ),
    ),
  );
  yield* fs.writeFileString(path.join(SAMPLE_DIR, 'fresh.jsonl'), `${rows.join('\n')}\n`);
  const sum = yield* sha256Of(path.join(SAMPLE_DIR, 'fresh.jsonl'));
  yield* fs.writeFileString(
    path.join(SAMPLE_DIR, 'fresh-lock.txt'),
    [`cite-forms v2`, `seed ${String(FRESH_SEED)}`, `sha256 ${sum} fresh.jsonl`].join('\n') + '\n',
  );
  yield* Console.log(`froze ${String(rows.length)} fresh held-out paragraphs in ${SAMPLE_DIR}`);
});

/** The sample's files, each checked against its lock's sum: the first sample's paragraphs
 *  all dev, the fresh ones held-out, the Roman stratum as split at its freeze. */
const loadSample = Effect.fn('citeForms.loadSample')(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const lock = lines(yield* fs.readFileString(path.join(SAMPLE_DIR, 'lock.txt')));
  for (const file of FILES) {
    const sum = yield* sha256Of(path.join(SAMPLE_DIR, file));
    if (!lock.includes(`sha256 ${sum} ${file}`))
      return yield* fail(`${file} changed since sample/lock.txt`);
  }
  const freshLock = lines(yield* fs.readFileString(path.join(SAMPLE_DIR, 'fresh-lock.txt')));
  if (
    !freshLock.includes(
      `sha256 ${yield* sha256Of(path.join(SAMPLE_DIR, 'fresh.jsonl'))} fresh.jsonl`,
    )
  )
    return yield* fail('fresh.jsonl changed since sample/fresh-lock.txt');
  const first = yield* Effect.forEach(
    lines(yield* fs.readFileString(path.join(SAMPLE_DIR, 'sample.jsonl'))),
    (line) => decodeSample(line),
  );
  const fresh = yield* Effect.forEach(
    lines(yield* fs.readFileString(path.join(SAMPLE_DIR, 'fresh.jsonl'))),
    (line) => decodeSample(line),
  );
  return {
    linked: [...first.map((row) => ({ ...row, split: 'dev' as const })), ...fresh],
    roman: yield* Effect.forEach(
      lines(yield* fs.readFileString(path.join(SAMPLE_DIR, 'roman.jsonl'))),
      (line) => decodeRoman(line),
    ),
  };
});

interface Scored {
  readonly split: Split;
  readonly code: string;
  readonly ref: string;
  readonly tally: Tally;
  readonly findings: readonly Finding[];
  readonly blind: readonly { readonly printed: string; readonly class: TokenClass }[];
  readonly text: string;
}

const CODES = new Map<number, string>([...BOOKS, [ROMAN_BOOK, 'PTUK14']]);

const books = new Map<number, ReadonlyMap<string, CitationReading>>();

/** A book's readings, each book read once a run. */
const readingIn = (
  database: Database,
  book: number,
  textOf: (at: Paragraph) => string,
  verseText: VerseText,
) =>
  Option.getOrElse(Option.fromUndefinedOr(books.get(book)), () => {
    const read = readBook(database, book, textOf, verseText);
    books.set(book, read);
    return read;
  });

const scoreOne = (
  database: Database,
  verseText: VerseText,
  row: { readonly split: Split; readonly book: number; readonly ref: string; readonly sum: string },
  truthOf: (paragraph: Paragraph, text: string) => readonly TrueLink[],
  roman: boolean,
): Effect.Effect<Scored, MeasureFailed> => {
  const found = paragraphAt(database, row.book, row.ref);
  if (Option.isNone(found)) return fail(`no paragraph ${row.ref} in book ${String(row.book)}`);
  const paragraph = found.value;
  let textOf = (at: Paragraph) => platformLinks(at.nodes).text;
  if (roman) textOf = (at: Paragraph) => at.text;
  const text = textOf(paragraph);
  if (fnvHex(text) !== row.sum) return fail(`${row.ref} text changed since the freeze`);
  const reading =
    readingIn(database, row.book, textOf, verseText).get(row.ref) ??
    readOne(paragraph, Option.none(), textOf, verseText);
  const scored = scoreParagraph(text, truthOf(paragraph, text), reading, unlinkedOf(reading));
  let blind: Scored['blind'] = [];
  if (roman) blind = blindTokens(text);
  return Effect.succeed({
    split: row.split,
    code: CODES.get(row.book) ?? String(row.book),
    ref: row.ref,
    ...scored,
    blind,
    text,
  });
};

/** The relative citations a reading left unlinked and reported, where they lie. */
const unlinkedOf = (
  reading: CitationReading,
): readonly { readonly start: number; readonly end: number; readonly printed: string }[] => {
  if ('unlinked' in reading && Array.isArray(reading.unlinked)) return reading.unlinked;
  return [];
};

/** What the verse text shows of one finding: a wrong link whose paragraph quotes the reader's
 *  verse and not the platform's shows the platform wrong ('platform'), the other way the
 *  reader wrong ('reader'); an extra link whose paragraph quotes its verse shows it right. */
type Shown = 'platform' | 'reader' | 'extra-right' | 'none';

const shownBy = (bible: Database, text: string, finding: Finding): Shown => {
  const quoted = (verse: Option.Option<Verse>) =>
    Option.exists(
      Option.flatMap(verse, (at) => kjvText(bible, at)),
      (said) => quotes(text, said),
    );
  if (finding.kind === 'extra' && quoted(finding.readerVerse)) return 'extra-right';
  if (finding.kind !== 'wrong') return 'none';
  const reader = quoted(finding.readerVerse);
  const platform = quoted(finding.truthVerse);
  if (reader && !platform) return 'platform';
  if (platform && !reader) return 'reader';
  return 'none';
};

/** The verse text's verdicts on one half's wrong and extra links, and the share of links made
 *  that stay wrong once the cases it shows right are counted for neither side. */
const shownRow = (bible: Database, name: string, items: readonly Scored[]): string => {
  const counts = new Map<Shown, number>();
  const tally = sum(items);
  for (const item of items)
    for (const finding of item.findings) {
      const shown = shownBy(bible, item.text, finding);
      counts.set(shown, (counts.get(shown) ?? 0) + 1);
    }
  const platform = counts.get('platform') ?? 0;
  const extraRight = counts.get('extra-right') ?? 0;
  const left = tally.wrong - platform + tally.extra - extraRight;
  let share = '-';
  if (tally.made > 0) share = `${((100 * left) / tally.made).toFixed(2)}%`;
  return `verse text, ${name}: wrong it shows the platform's link wrong ${String(platform)}, the reader's wrong ${String(counts.get('reader') ?? 0)}; extra it shows right ${String(extraRight)}; wrong+extra not shown right ${String(left)} / made ${share}`;
};

const met = (part: number, whole: number, bound: number): string => {
  if (whole === 0) return `- (bound ${String(bound)}%)`;
  const share = (100 * part) / whole;
  let verdict = 'NOT MET';
  if (share < bound) verdict = 'met';
  return `${share.toFixed(2)}% (bound < ${String(bound)}%: ${verdict})`;
};

/** One half's explicit and relative tables, with the bounds of round 2's law: the platform's
 *  links the verse text shows wrong and the extras it shows right are taken out first. */
const splitRows = (bible: Database, name: string, items: readonly Scored[]): readonly string[] => {
  const tally = sum(items);
  const shown = {
    explicit: { platform: 0, extraRight: 0 },
    relative: { platform: 0, extraRight: 0 },
  };
  for (const item of items)
    for (const finding of item.findings) {
      const verdict = shownBy(bible, item.text, finding);
      if (verdict === 'platform') shown[finding.kind2].platform += 1;
      if (verdict === 'extra-right') shown[finding.kind2].extraRight += 1;
    }
  const row = (cls: 'explicit' | 'relative') => {
    const at = tally[cls];
    return `${cls}: platform links ${String(at.truth)}  made ${String(at.made)}  right ${String(at.right)}  wrong ${String(at.wrong)} (platform's shown wrong ${String(shown[cls].platform)})  extra ${String(at.extra)} (shown right ${String(shown[cls].extraRight)})  missed ${String(at.missed)} (silent ${String(at.silent)})`;
  };
  const wrongOf = (cls: 'explicit' | 'relative') =>
    tally[cls].wrong - shown[cls].platform + tally[cls].extra - shown[cls].extraRight;
  return [
    `## ${name}: explicit and relative`,
    row('explicit'),
    `  explicit wrong+extra / made ${met(wrongOf('explicit'), tally.explicit.made, 0.5)}`,
    `  explicit missed / platform's explicit ${met(tally.explicit.missed, tally.explicit.truth, 1.5)}`,
    row('relative'),
    `  relative wrong (each extra not shown right counted wrong) / made ${met(wrongOf('relative'), tally.relative.made, 2)}`,
    `  relative citations left unlinked and reported ${String(tally.unlinked)}, of them the platform links ${String(tally.unlinkedLinked)}`,
  ];
};

/** One half's relative extras the verse text does not show right, forty drawn by a seed for
 *  an eye check. */
const extraSample = (bible: Database, items: readonly Scored[]): readonly string[] =>
  items
    .flatMap((item) =>
      item.findings
        .filter(
          (finding) =>
            finding.kind === 'extra' &&
            finding.kind2 === 'relative' &&
            shownBy(bible, item.text, finding) !== 'extra-right',
        )
        .map((finding) => ({
          rank: fnvHex(
            `extras:${String(FRESH_SEED)}:${item.ref}:${finding.printed}:${finding.reader}`,
          ),
          line: `  extra ${item.code} ${item.ref}: "${finding.printed}" reader ${finding.reader} | …${item.text.slice(Math.max(0, item.text.indexOf(finding.printed) - 160), item.text.indexOf(finding.printed)).replaceAll('\n', ' ')}⟦${finding.printed}⟧`,
        })),
    )
    .toSorted((a, b) => a.rank.localeCompare(b.rank))
    .slice(0, 40)
    .map((entry) => entry.line);

const sum = (items: readonly Scored[]) =>
  items.reduce((total, item) => add(total, item.tally), EMPTY);

const report = (name: string, items: readonly Scored[]) =>
  (['dev', 'held-out'] as const).map((split) =>
    tallyRows(`${name}, ${split}`, sum(items.filter((item) => item.split === split))),
  );

const blindRows = (items: readonly Scored[]) =>
  (['dev', 'held-out'] as const).map((split) => {
    const counts = new Map<string, number>();
    for (const item of items.filter((at) => at.split === split))
      for (const token of item.blind) counts.set(token.class, (counts.get(token.class) ?? 0) + 1);
    return `Roman tokens no oracle link covers, ${split}: ${[...counts].map(([key, count]) => `${key} ${String(count)}`).join(', ') || 'none'}`;
  });

const listed = (items: readonly Scored[], split: Split, kinds: ReadonlySet<string>) =>
  items
    .filter((item) => item.split === split)
    .flatMap((item) =>
      item.findings
        .filter((finding) => kinds.has(finding.kind))
        .map(
          (finding) =>
            `  ${finding.kind} ${finding.kind2} ${item.code} ${item.ref}: "${finding.printed}" truth ${finding.truth} reader ${finding.reader}`,
        ),
    );

/** Scores the frozen sample and prints its tables, and the items of one half when asked. */
const measure = Effect.fn('citeForms.measure')(function* (
  db: string,
  bible: string,
  list: Option.Option<string>,
) {
  const sample = yield* loadSample();
  const verses = yield* withCorpus(bible, (database) => Effect.sync(() => kjvAll(database)));
  const verseText: VerseText = (book, chapter, verse) =>
    Option.fromUndefinedOr(verses.get(`${String(book)}|${String(chapter)}|${String(verse)}`));
  const scored = yield* withCorpus(db, (database) =>
    Effect.all({
      linked: Effect.forEach(sample.linked, (row) =>
        scoreOne(
          database,
          verseText,
          row,
          (paragraph) => platformLinks(paragraph.nodes).links,
          false,
        ),
      ),
      roman: Effect.forEach(sample.roman, (row) =>
        scoreOne(
          database,
          verseText,
          row,
          (_paragraph, text) =>
            row.expected.map(([start, end, book, chapter, verse]) => ({
              start,
              end,
              printed: text.slice(start, end),
              verse: Option.some({ book, chapter, verse }),
            })),
          true,
        ),
      ),
    }),
  );
  const shown = yield* withCorpus(bible, (database) =>
    Effect.sync(() =>
      (['dev', 'held-out'] as const).map((split) =>
        shownRow(
          database,
          `platform-linked, ${split}`,
          scored.linked.filter((item) => item.split === split),
        ),
      ),
    ),
  );
  const splitTables = yield* withCorpus(bible, (database) =>
    Effect.sync(() =>
      (['dev', 'held-out'] as const).flatMap((half) =>
        splitRows(
          database,
          `platform-linked, ${half}`,
          scored.linked.filter((item) => item.split === half),
        ),
      ),
    ),
  );
  const dropped = sample.roman.reduce((total, row) => total + row.dropped, 0);
  yield* Console.log(
    [
      `cite-forms v${String(VERSION)}: ${String(sample.linked.length)} platform-linked paragraphs from ${String(BOOKS.length)} books, ${String(sample.roman.length)} Roman paragraphs (PTUK vol. 14, oracle; ${String(dropped)} oracle verses not in the KJV left out)`,
      ...report('platform-linked', scored.linked),
      ...shown,
      ...splitTables,
      ...BOOKS.map(([book, code]) => {
        const tally = sum(scored.linked.filter((item) => item.code === code));
        return `  ${code} (${String(book)}): made ${String(tally.made)} right ${String(tally.right)} wrong ${String(tally.wrong)} extra ${String(tally.extra)} missed ${String(tally.missed)} silent ${String(tally.silent)} noise ${String(tally.noise)}`;
      }),
      ...report('Roman (PTUK vol. 14)', scored.roman),
      ...(['dev', 'held-out'] as const).map((split) =>
        conversionRow(`Roman ${split}`, sum(scored.roman.filter((item) => item.split === split))),
      ),
      ...blindRows(scored.roman),
    ].join('\n'),
  );
  if (Option.isNone(list)) return;
  const [set, split] = list.value.split(':');
  if ((set !== 'linked' && set !== 'roman') || (split !== 'dev' && split !== 'held-out'))
    return yield* fail(
      `--list takes linked:dev, linked:held-out, roman:dev or roman:held-out, not ${list.value}`,
    );
  const kinds = new Set(['wrong', 'extra', 'missed', 'silent', 'noise', 'unparsed']);
  yield* Console.log(`\n# ${list.value} items\n${listed(scored[set], split, kinds).join('\n')}`);
  if (set !== 'linked') return;
  const items = scored.linked.filter((item) => item.split === split);
  const platformWrong = yield* withCorpus(bible, (database) =>
    Effect.sync(() =>
      items.flatMap((item) =>
        item.findings
          .filter((finding) => shownBy(database, item.text, finding) === 'platform')
          .map(
            (finding) =>
              `  ${finding.kind2} ${item.code} ${item.ref}: "${finding.printed}" platform ${finding.truth} reader ${finding.reader}`,
          ),
      ),
    ),
  );
  const sampled = yield* withCorpus(bible, (database) =>
    Effect.sync(() => extraSample(database, items)),
  );
  yield* Console.log(
    [
      `\n# ${list.value}: the platform's links the verse text shows wrong`,
      ...platformWrong,
      `\n# ${list.value}: forty relative extras for the eye, by seed ${String(FRESH_SEED)}`,
      ...sampled,
    ].join('\n'),
  );
});

const freshFlag = Flag.Boolean('freeze-fresh').pipe(
  Flag.withDefault(false),
  Flag.withDescription('Draw the fresh held-out and write it with its lock (once)'),
);
const freezeFlag = Flag.Boolean('freeze').pipe(
  Flag.withDefault(false),
  Flag.withDescription('Draw the sample and write it with its lock (once)'),
);
const dbFlag = Flag.String('db').pipe(
  Flag.optional,
  Flag.withDescription('The paragraph database (default ~/.bible/egw-paragraphs.db)'),
);
const listFlag = Flag.String('list').pipe(
  Flag.optional,
  Flag.withDescription(
    'Print each finding of one half: linked:dev, linked:held-out, roman:dev, roman:held-out',
  ),
);

const command = Command.make(
  'cite-forms',
  { freeze: freezeFlag, freezeFresh: freshFlag, db: dbFlag, list: listFlag },
  (args) =>
    Effect.gen(function* () {
      const path = yield* Path.Path;
      const home = yield* Config.String('HOME');
      const db = Option.getOrElse(args.db, () => path.join(home, '.bible', 'egw-paragraphs.db'));
      if (args.freeze) return yield* freeze(db, path.join(home, '.bible', 'bible.db'));
      if (args.freezeFresh) return yield* freezeFresh(db);
      yield* measure(db, path.join(home, '.bible', 'bible.db'), args.list);
    }).pipe(
      Effect.tapErrorTag('MeasureFailed', (error) => Console.error(`cite-forms: ${error.message}`)),
    ),
).pipe(
  Command.withDescription(
    "Score the local-book reader's citations against the platform's links on a frozen sample",
  ),
);

Command.run(command, { version: '1.0.0' }).pipe(
  Effect.provide(Layer.mergeAll(BunServices.layer, BunCrypto.layer)),
  BunRuntime.runMain,
);
