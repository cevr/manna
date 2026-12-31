import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Match, Option, Path, Schema, Stdio } from 'effect';

import { recordsByChapter } from '../src/data/history/chapters.ts';
import { reviewedBesides } from '../src/data/history/beside.ts';
import { besides, cited, linksOf } from '../src/data/history/check.ts';
import { coverage, history, namedWriters, trumpetWritings } from '../src/data/history/index.ts';
import type { HistoryRecord, Span } from '../src/data/history/schema.ts';
import { lineOf, present } from '../src/data/lives/check.ts';
import type { EraYear } from '../src/data/lives/schema.ts';

/** Why the pages could not be written. */
class PrintError extends Data.TaggedError('PrintError')<{ readonly message: string }> {}

/** The strict audit of record: its seed, the paragraphs drawn, what its first read missed, the paragraphs read to name no outside history, and every round. */
const Audit = Schema.Struct({
  seed: Schema.String,
  drawn: Schema.Array(Schema.String),
  missed: Schema.Array(
    Schema.Struct({ ref: Schema.String, record: Schema.String, words: Schema.String }),
  ),
  rounds: Schema.Array(Schema.String),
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
          .map(
            (mention) =>
              `${mention.quote.by}, ${mention.quote.ref}${Option.match(present(mention.prophecy), { onNone: () => '', onSome: ({ verse }) => ` on ${cited(verse)}` })}`,
          )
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
  const named = audit.drawn.flatMap((ref) => {
    const records = history.flatMap((record) =>
      record.mentions
        .filter((mention) => mention.quote.ref === ref)
        .map((mention) => `${mention.names} → ${record.id}`),
    );
    if (records.length === 0) return [];
    return [{ ref, records, missed: audit.missed.filter((miss) => miss.ref === ref) }];
  });
  const covered = named.filter(({ missed }) => missed.length === 0).length;
  const silent = audit.drawn.filter((ref) => !named.some((row) => row.ref === ref));
  return [
    `# The strict audit: seed ${audit.seed}, ${covered} of ${named.length} paragraphs covered at the first read`,
    '',
    `${audit.drawn.length} paragraphs drawn over every work; ${named.length} name outside history. A paragraph is covered only when a mention from that same paragraph names every person, event, power or place of outside history in it. Left out: geography alone, a writer or source, the Bible's own narrative, a prophetic date or period, a general word. The names are those of the data now, with what the first read missed added.`,
    '',
    table(
      ['Ref', 'The words, and the record they name', 'Missed at the first read'],
      named.map(({ ref, records, missed }) => [
        ref,
        records.join('; '),
        missed.map((miss) => `${miss.words} → ${miss.record}`).join('; '),
      ]),
    ),
    '',
    `Read, and naming no outside history: ${silent.join(', ')}.`,
    '',
    '## Every round',
    '',
    ...audit.rounds.map((round) => `- ${round}`),
    '',
  ].join('\n');
};

/** Every verse a writer expounds, in order, with the records his paragraphs on it name. */
const versesPage = () => {
  const expounded = history.flatMap((record) =>
    record.mentions.flatMap(({ quote, prophecy }) =>
      Option.toArray(present(prophecy)).map(({ verse }) => ({
        name: record.name,
        ref: quote.ref,
        page: `${quote.by}, ${quote.work}: ${verse.book} ${verse.chapter}`,
        verse,
        first: Match.value(verse).pipe(
          Match.discriminatorsExhaustive('precision')({
            verse: (at) => at.verse,
            range: (at) => at.from,
            chapter: () => 0,
          }),
        ),
      })),
    ),
  );
  const pages = Map.groupBy(expounded, ({ page }) => page);
  return [
    "# The records of each verse, by the pioneer's own exposition",
    '',
    'For each writer, work and chapter: the verses as his paragraphs take them, and the records those paragraphs name, with the paragraphs. A range stands where he expounds the verses together; a chapter alone where neither his heading nor his paragraph gives a verse.',
    '',
    ...[...pages]
      .sort(([left], [right]) => left.localeCompare(right, 'en', { numeric: true }))
      .flatMap(([page, each]) => [
        `## ${page}`,
        '',
        table(
          ['Verse', 'Records'],
          [...Map.groupBy(each, ({ verse }) => cited(verse))]
            .sort(([, left], [, right]) => (left[0]?.first ?? 0) - (right[0]?.first ?? 0))
            .map(([verse, named]) => [
              verse,
              [...Map.groupBy(named, ({ name }) => name)]
                .map(([name, at]) => `${name} (${at.map(({ ref }) => ref).join(', ')})`)
                .join('; '),
            ]),
        ),
        '',
      ]),
  ].join('\n');
};

/** What a connective makes of the two names it parts, each form of it read in its paragraph. */
const CONNECTIVES = new Map([
  ['of', 'the name stands clear elsewhere in the paragraph'],
  ['and', 'two names side by side, each its own'],
  ['by', 'the name is the one who did it'],
  ['under', 'the name is the one who led'],
  ['against', 'the name is the side fought'],
  ['over', 'the name is the side beaten'],
  ['in', 'the name is the place or the time'],
  ['on', 'the name is the place, the time or the matter'],
  ['from', 'the name is where it came from or began'],
  ['to', 'the name is where it went or whom it reached'],
  ['for', 'the name is whom it was for'],
  ['with', 'the name is the other party'],
]);

/** Every name that hangs on a capitalised word by "of", "in" or the like, with its ruling: that of its pair in beside.ts, or that of the connective. */
const linkedTable = (why: ReadonlyMap<string, string>) => {
  const forms = Map.groupBy(
    history.flatMap((record) =>
      record.mentions.flatMap(({ quote, names }) =>
        linksOf(quote.text, names).map(({ words, by }) => ({
          id: record.id,
          words,
          by,
          ref: quote.ref,
        })),
      ),
    ),
    ({ id, words }) => `${id}: ${words}`,
  );
  return [
    '## Names reached through a connective',
    '',
    `${forms.size} forms, each read. None is a book or a stranger. "Church of England" is a church and names no nation; the paragraphs listed for it name England elsewhere, clear of it.`,
    '',
    table(
      ['Record', 'The words', 'Paragraphs', 'Ruling'],
      [...forms].map(([form, each]) => [
        each[0]?.id ?? '',
        each[0]?.words ?? '',
        [...new Set(each.map(({ ref }) => ref))].join(', '),
        why.get(form) ?? CONNECTIVES.get(each[0]?.by ?? '') ?? 'NOT READ',
      ]),
    ),
    '',
  ];
};

/** Every name that stands beside another capitalised word, with its paragraphs and why it names its record. */
const adjacentPage = () => {
  const pairs = Map.groupBy(
    history.flatMap((record) =>
      record.mentions.flatMap(({ quote, names }) =>
        [...new Set(besides(quote.text, names))].map((words) => ({
          id: record.id,
          words,
          ref: quote.ref,
        })),
      ),
    ),
    ({ id, words }) => `${id}: ${words}`,
  );
  const why = new Map<string, string>(
    reviewedBesides.flatMap(({ record, words, why: reason }) =>
      words.map((each) => [`${record}: ${each}`, reason] as const),
    ),
  );
  return [
    '# Names beside other capitalised words',
    '',
    `${pairs.size} forms. A name is listed when no place of it in the quotation stands clear of another capitalised word, of a capitalised word it hangs on by "of", and of "one", "another" and "a certain"; articles, prepositions, conjunctions, pronouns and auxiliaries that only open a sentence do not count.`,
    '',
    table(
      ['Record', 'The words', 'Paragraphs', 'Why it names the record'],
      [...pairs].map(([pair, each]) => [
        each[0]?.id ?? '',
        each[0]?.words ?? '',
        each.map(({ ref }) => ref).join(', '),
        why.get(pair) ?? 'NOT READ',
      ]),
    ),
    '',
    ...linkedTable(why),
  ].join('\n');
};

/** Writes history.md, coverage.md, differences.md, verses.md, adjacent.md and audit.md to a folder, the audit read from its audit.json. Run: \`bun scripts/history-print.ts <folder>\`. */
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
  yield* fs.writeFileString(path.join(folder, 'verses.md'), versesPage());
  yield* fs.writeFileString(path.join(folder, 'adjacent.md'), adjacentPage());
  yield* fs.writeFileString(path.join(folder, 'audit.md'), auditPage(audit));
  yield* Console.log(
    `wrote ${history.length} records, ${coverage.length} chapters and the audit of seed ${audit.seed} to ${folder}`,
  );
});

write.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
