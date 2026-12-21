import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Option, Path, Schema, Stdio } from 'effect';

import { recordsByChapter } from '../src/data/history/chapters.ts';
import { coverage, history, namedWriters, trumpetWritings } from '../src/data/history/index.ts';
import type { HistoryRecord, Span } from '../src/data/history/schema.ts';
import { lineOf, present } from '../src/data/lives/check.ts';
import type { EraYear } from '../src/data/lives/schema.ts';

/** Why the pages could not be written. */
class PrintError extends Data.TaggedError('PrintError')<{ readonly message: string }> {}

/** A name read in an audited paragraph, and the record and ref it was found at, or why it is not history to record. */
const AuditName = Schema.Struct({
  name: Schema.String,
  record: Schema.String,
  at: Schema.String,
  excluded: Schema.optionalKey(Schema.Boolean),
  byRecord: Schema.optionalKey(Schema.Boolean),
});

/** The audit of record: its seed, the count at its first read, every round before it, and each paragraph drawn. */
const Audit = Schema.Struct({
  seed: Schema.String,
  firstRead: Schema.Struct({ covered: Schema.Int, of: Schema.Int, miss: Schema.String }),
  rounds: Schema.Array(Schema.String),
  paragraphs: Schema.Array(
    Schema.Struct({
      set: Schema.String,
      ref: Schema.String,
      chapter: Schema.String,
      text: Schema.String,
      covered: Schema.Boolean,
      names: Schema.Array(AuditName),
    }),
  ),
});
type Audit = typeof Audit.Type;

const cell = (text: string) => text.replaceAll('|', '\\|').replaceAll('\n', ' ');
const table = (head: ReadonlyArray<string>, rows: ReadonlyArray<ReadonlyArray<string>>) =>
  [
    `| ${head.join(' | ')} |`,
    `|${head.map(() => ' --- ').join('|')}|`,
    ...rows.map((row) => `| ${row.map(cell).join(' | ')} |`),
  ].join('\n');
const yearOf = (at: EraYear) => `${at.year} ${at.era}`;
const spanOf = (span: Span) =>
  `${Option.match(Option.filter(Option.some(span.circa), Boolean), { onNone: () => '', onSome: () => 'c. ' })}${yearOf(span.from)}${Option.match(
    Option.filter(present(span.to), (to) => yearOf(to) !== yearOf(span.from)),
    { onNone: () => '', onSome: (to) => `–${yearOf(to)}` },
  )}`;
const firstSentence = (text: string) =>
  text
    .split(/(?<=[a-z0-9)”"'][.!?])\s+(?=["“A-Z0-9])/)
    .slice(0, 1)
    .join('');
const byYear = [...history].sort(
  (left, right) =>
    lineOf(left.when.from) - lineOf(right.when.from) || left.name.localeCompare(right.name),
);
const pioneerDates = (record: HistoryRecord) =>
  record.mentions.flatMap((mention) =>
    Option.toArray(present(mention.dated)).map((dated) => `${mention.quote.ref}: "${dated.words}"`),
  );

const historyPage = () =>
  [
    '# The records of history the pioneers name, by year',
    '',
    `${history.length} records, ${history.reduce((sum, record) => sum + record.mentions.length, 0)} mentions. Each row: the reference year from general history, the lead mention and how many more, the year the pioneer gives where he gives one, and the first sentence of our context.`,
    '',
    table(
      ['Year', 'Record', 'Kind', 'Lead mention', 'Mentions', 'Pioneer gives', 'Context'],
      byYear.map((record) => [
        spanOf(record.when),
        record.name,
        record.kind,
        record.mentions
          .slice(0, 1)
          .map((mention) => `${mention.quote.by}, ${mention.quote.ref}`)
          .join(''),
        String(record.mentions.length),
        pioneerDates(record).slice(0, 2).join('; '),
        firstSentence(record.context),
      ]),
    ),
    '',
  ].join('\n');

const words = (name: string) =>
  new Set(
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .split(' ')
      .filter(
        (word) =>
          word.length > 3 &&
          ![
            'battle',
            'siege',
            'king',
            'empire',
            'kingdom',
            'council',
            'first',
            'second',
            'great',
          ].includes(word),
      ),
  );
/**
 * Pairs of records whose names share a telling word and that either begin within ten years of each other or overlap
 * in time and are named in one same paragraph: the list to read for one event under two names.
 */
const nearDuplicates = () => {
  const named = history.map((record) => ({
    record,
    words: words(record.name),
    from: lineOf(record.when.from),
    to: lineOf(Option.getOrElse(present(record.when.to), () => record.when.from)),
    refs: new Set(record.mentions.map((mention) => mention.quote.ref)),
  }));
  return named.flatMap((left, index) =>
    named
      .slice(index + 1)
      .filter(
        (right) =>
          [...left.words].some((word) => right.words.has(word)) &&
          (Math.abs(left.from - right.from) <= 10 ||
            (left.from <= right.to &&
              right.from <= left.to &&
              [...left.refs].some((ref) => right.refs.has(ref)))),
      )
      .map((right) => [left.record, right.record] as const),
  );
};

const coveragePage = () => {
  const { named, unplaced } = recordsByChapter(coverage, history);
  const works = [...new Set(coverage.map((chapter) => chapter.work))];
  const pairs = nearDuplicates();
  return [
    '# Coverage: every chapter mined, its paragraphs and its records',
    '',
    'A record counts in a chapter when one of its mentions lies in that chapter. A chapter with no records says why.',
    '',
    table(
      ['Work', 'Chapters', 'Paragraphs', 'Records named (with repeats across chapters)'],
      works.map((work) => {
        const chapters = coverage.filter((chapter) => chapter.work === work);
        return [
          work,
          String(chapters.length),
          String(chapters.reduce((sum, chapter) => sum + chapter.paragraphs, 0)),
          String(chapters.reduce((sum, chapter) => sum + (named.get(chapter)?.size ?? 0), 0)),
        ];
      }),
    ),
    '',
    table(
      ['Work', 'Chapter', 'Paragraphs from', 'to', 'Paragraphs', 'Records', 'Why none'],
      coverage.map((chapter) => [
        chapter.work,
        chapter.title,
        Option.getOrElse(present(chapter.from), () => '(among the others)'),
        Option.getOrElse(present(chapter.to), () => ''),
        String(chapter.paragraphs),
        String(named.get(chapter)?.size ?? 0),
        Option.getOrElse(present(chapter.none), () => ''),
      ]),
    ),
    '',
    `Mentions in no one chapter: ${unplaced.length}.`,
    '',
    '## Every writer James White names on the trumpets, and where his work was found',
    '',
    table(
      ['Writer', 'Work', 'Where White names him', 'Found', 'Mined as'],
      namedWriters.map((writer) => [
        writer.name,
        writer.work,
        writer.named.join('; '),
        writer.found,
        writer.mined.join(', ') || '(nothing mined)',
      ]),
    ),
    '',
    '## The pieces on the trumpets the corpus holds',
    '',
    table(
      ['Title', 'Author', 'Where', 'How handled'],
      trumpetWritings.map((writing) => [
        writing.title,
        writing.author,
        writing.where,
        writing.handled,
      ]),
    ),
    '',
    '## Near-duplicates by name and year',
    '',
    'Pairs whose names share a telling word and that begin within ten years of each other, or overlap in time and are named in one same paragraph, each read to decide whether it is one event under two names.',
    '',
    table(
      ['Record', 'Year', 'Record', 'Year'],
      pairs.map(([left, right]) => [
        `${left.name} (${left.id})`,
        spanOf(left.when),
        `${right.name} (${right.id})`,
        spanOf(right.when),
      ]),
    ),
    '',
  ].join('\n');
};

const differencesPage = () => {
  const differing = byYear.filter((record) => record.differs.length > 0);
  return [
    '# Where a pioneer and the reference history differ',
    '',
    `${differing.reduce((sum, record) => sum + record.differs.length, 0)} differences in ${differing.length} records. Both are stated; neither is corrected.`,
    '',
    table(
      ['Record', 'Reference span', 'The pioneer', 'The reference history'],
      differing.flatMap((record) =>
        record.differs.map((difference) => [
          record.name,
          spanOf(record.when),
          difference.pioneer,
          difference.reference,
        ]),
      ),
    ),
    '',
  ].join('\n');
};

const auditPage = (audit: Audit) => {
  const covered = audit.paragraphs.filter((paragraph) => paragraph.covered).length;
  const sets = [...new Set(audit.paragraphs.map((paragraph) => paragraph.set))];
  return [
    `# The audit: seed ${audit.seed}, ${covered} of ${audit.paragraphs.length} paragraphs fully covered`,
    '',
    `At the first read of this draw ${audit.firstRead.covered} of ${audit.firstRead.of} were fully covered; the miss: ${audit.firstRead.miss}.`,
    '',
    'A name counts as covered when a record holding it has a mention in the same chapter; a phrase marked "by record" stands for an event whose record has a mention there. A name marked "not recorded" is one the rules leave out (geography alone, a writer or source, the Bible\'s own narrative, a prophetic date, a general word), with why.',
    '',
    table(
      ['Set', 'Paragraphs drawn', 'Fully covered'],
      sets.map((set) => {
        const drawn = audit.paragraphs.filter((paragraph) => paragraph.set === set);
        return [
          set,
          String(drawn.length),
          String(drawn.filter((paragraph) => paragraph.covered).length),
        ];
      }),
    ),
    '',
    table(
      ['Ref', 'Chapter', 'Covered', 'Names read, and where each is recorded'],
      audit.paragraphs.map((paragraph) => [
        paragraph.ref,
        paragraph.chapter,
        String(paragraph.covered),
        paragraph.names
          .map((name) =>
            Option.match(Option.filter(present(name.excluded), Boolean), {
              onNone: () =>
                `${name.name} → ${name.record} at ${name.at}${Option.match(Option.filter(present(name.byRecord), Boolean), { onNone: () => '', onSome: () => ' (by record)' })}`,
              onSome: () => `not recorded: ${name.name}`,
            }),
          )
          .join('; ') || '(no history named)',
      ]),
    ),
    '',
    '## Every round',
    '',
    ...audit.rounds.map((round) => `- ${round}`),
    '',
  ].join('\n');
};

/** Writes history.md, coverage.md, differences.md and audit.md to a folder, the audit read from its audit.json. Run: \`bun scripts/history-print.ts <folder>\`. */
const write = Effect.gen(function* () {
  const [folder] = yield* (yield* Stdio.Stdio).args;
  if (!folder)
    return yield* new PrintError({ message: 'usage: bun scripts/history-print.ts <folder>' });
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const audit = yield* fs
    .readFileString(path.join(folder, 'audit.json'))
    .pipe(Effect.flatMap(Schema.decodeUnknownEffect(Schema.fromJsonString(Audit))));
  yield* fs.writeFileString(path.join(folder, 'history.md'), historyPage());
  yield* fs.writeFileString(path.join(folder, 'coverage.md'), coveragePage());
  yield* fs.writeFileString(path.join(folder, 'differences.md'), differencesPage());
  yield* fs.writeFileString(path.join(folder, 'audit.md'), auditPage(audit));
  yield* Console.log(
    `wrote ${history.length} records, ${coverage.length} chapters and the audit of seed ${audit.seed} to ${folder}`,
  );
});

write.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
