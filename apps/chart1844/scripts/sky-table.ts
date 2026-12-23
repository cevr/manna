import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Option, Stdio } from 'effect';

import {
  answerOf,
  dayText,
  firstMonthInDoubt,
  fullMoonText,
  hows,
  numbered,
} from '../src/data/sky/answers.ts';
import {
  claims,
  differences,
  unanswering,
  eclipses,
  moons,
  observations,
  regnals,
  years,
} from '../src/data/sky/index.ts';
import { printed, standing } from '../src/data/sky/print.ts';
import { awaiting } from '../src/data/sky/awaiting.ts';
import { readings } from '../src/data/sky/readings.ts';
import { rules } from '../src/data/sky/rules.ts';
import type {
  Claim,
  Difference,
  Instant,
  Lunation,
  MoonYear,
  Phase,
  Quote,
  Voice,
} from '../src/data/sky/schema.ts';
import {
  claimWitnesses,
  differenceWitnesses,
  quoteOf,
  type Witness,
} from '../src/data/sky/speakers.ts';
import { works } from '../src/data/index.ts';
import type { Scripture } from '../src/schema.ts';
import { astronomical } from '../src/reckon.ts';

/** Why the page could not be written. */
class PageError extends Data.TaggedError('PageError')<{ readonly message: string }> {}

const cell = (text: string) => text.replaceAll('|', '\\|').replaceAll('\n', ' ');
const row = (cells: ReadonlyArray<string>) => `| ${cells.map(cell).join(' | ')} |`;
const table = (head: ReadonlyArray<string>, rows: ReadonlyArray<ReadonlyArray<string>>) =>
  [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n');
const era = (at: { readonly year: number; readonly era: 'BC' | 'AD' }) =>
  ({ BC: `${at.year} B.C.`, AD: `A.D. ${at.year}` })[at.era];
/** What a value the record may lack adds to the page: nothing where it lacks it. */
const having = <A>(value: Option.Option<A>, says: (value: A) => string): string =>
  Option.match(value, { onNone: () => '', onSome: says });
const listed = (before: string, words: ReadonlyArray<string>, between: string, after: string) => {
  if (words.length === 0) return '';
  return `${before}${words.join(between)}${after}`;
};
const verdict = (holds: boolean) => {
  if (holds) return 'as said';
  return '**not as said**';
};
const instant = (at: Instant) => `${dayText(at)} ${at.time}`;
const phase = (at: Phase) => `${instant(at.computed)} (NASA ${at.catalogue.time}, ${at.apart} min)`;
const place = (ref: string) => ref.replaceAll('  ', ' ');
const spokenBy = ({ by, original, quotedIn = [] }: Voice) => {
  const chain = quotedIn.map((step) => {
    const names = having(
      Option.fromUndefinedOr(step.names),
      (each) => `, named by “${each.text}”, ${place(each.ref)}`,
    );
    return `, quoted by ${step.by} (“${step.how}”, ${place(step.ref)}${names})`;
  });
  return `${by}${having(Option.fromUndefinedOr(original), (first) => `, ${first}`)}${chain.join('')}`;
};
const quoted = (quote: Quote) => {
  const last = (quote.quotedIn ?? []).slice(-1).map((step) => step.by);
  return `“${printed(quote)}” (${quote.by}${listed(', in ', last, '', '')}, ${place(quote.ref)})`;
};
/** Another printing of a reading's words, by its work, its year where that is known, and its place. */
const printedIn = ({ ref, work }: { readonly ref: string; readonly work: string }) =>
  works
    .filter(({ id }) => id === work)
    .map((each) =>
      [
        each.title,
        ...Option.toArray(Option.fromUndefinedOr(each.year)).map(String),
        place(ref),
      ].join(', '),
    )
    .join('');
/** The titles of those of some works that carry no year. */
const undated = (ids: ReadonlyArray<string>) =>
  works.filter((work) => ids.includes(work.id) && !('year' in work)).map(({ title }) => title);
const plural = (count: number, one: string, many: string) =>
  `${count} ${new Map([[1, one]]).get(count) ?? many}`;
const witnessed = (witnesses: ReadonlyArray<Witness>) => {
  const each = witnesses.map(
    ({ by, reprinters }) =>
      `${by}${listed(`, ${plural(reprinters.length, 'reprint', 'reprints')} (`, reprinters, '; ', ')')}`,
  );
  return `${plural(witnesses.length, 'witness', 'witnesses')}: ${each.join('; ')}`;
};
const verse = (scripture: Scripture) => `“${scripture.text}” (${scripture.ref})`;
const orderOf = (claim: Claim) =>
  Option.match(Option.fromUndefinedOr(claim.at), {
    onNone: () => Infinity,
    onSome: (at) => astronomical(at.year, at.era),
  });

const claimLines = (claim: Claim) => [
  `### ${having(Option.fromUndefinedOr(claim.at), (at) => `${era(at)}: `)}${claim.what}`,
  '',
  `- Said by ${spokenBy(claim)}. Fixes: ${claim.fixes.replace(/\.$/, '')}. Bears on: ${claim.bears.map((each) => `${each.kind} \`${each.id}\``).join(', ')}.${listed(' Names: ', claim.authorities, ', ', '.')}`,
  ...claim.quotes.map((quote) => `- ${quoted(quote)}`),
  ...(claim.scriptures ?? []).map((each) => `- ${verse(each)}`),
  ...claim.asks.map((asked) => {
    const { holds, found } = answerOf(asked);
    return `- Computed (${asked._tag}): ${found || 'none'}, ${verdict(holds)}.`;
  }),
  having(Option.fromUndefinedOr(claim.unasked), (why) => `- Not computed: ${why}`),
  ...(claim.asides ?? []).map(({ says, why }) => `- Not asked: “${says}”. ${why}`),
  '',
];

const moonRow = (numbers: ReadonlyArray<number>) => (moon: Lunation) => [
  moon.month,
  phase(moon.newMoon),
  `${dayText(moon.crescent.evening)}, ${moon.crescent.hours} h, q ${moon.crescent.q}${listed(' (or a day ', moon.crescent.doubt, ' or ', ')')}`,
  ...numbers.map((number) =>
    Option.match(numbered(moon, number), { onNone: () => '', onSome: dayText }),
  ),
  phase(moon.fullMoon),
  fullMoonText(moon),
];

const PHASES = ['New moon, UT', 'Crescent evening', '1st'];

const autumnTable = (autumn: ReadonlyArray<Lunation>) => {
  if (autumn.length === 0) return '';
  return table(
    ['Seventh month from', ...PHASES, '10th', 'Full moon, UT', 'Full moon, by the day from sunset'],
    autumn.map(moonRow([1, 10])),
  );
};

/** The line of a year whose first month a doubt of the crescent could move: its moon before has its fourteenth the day before the equinox, and its crescent may have been seen a day later. */
const firstMonthDoubt = (at: MoonYear): ReadonlyArray<string> =>
  [at]
    .filter(firstMonthInDoubt)
    .flatMap(() => [
      '',
      'The first month of this year is in doubt. Had the crescent of the moon called before been seen a day later, its fourteenth would fall on the equinox, that moon would be the first month, and every date here would be a moon earlier.',
    ]);

const yearLines = (at: MoonYear) => [
  `### ${era(at)}, equinox ${instant(at.equinox)} UT`,
  ...firstMonthDoubt(at),
  '',
  table(
    ['Moon', ...PHASES, '14th', 'Full moon, UT', 'Full moon, by the day from sunset'],
    at.spring.map(moonRow([1, 14])),
  ),
  '',
  autumnTable(at.autumn),
  '',
];

/** How an answer of a difference stands, by the reply that gives it. */
const sideOf = (difference: Difference, says: string): string =>
  claims
    .flatMap((claim) => (claim.replies ?? []).map((reply) => ({ claim: claim.id, reply })))
    .filter(({ reply }) => reply.to === difference.id && reply.says === says)
    .slice(0, 1)
    .map(({ claim, reply }) =>
      standing(
        reply,
        difference.of.some((each) => each.claim === claim),
      ),
    )
    .join('');

const page = [
  '# The witness of the sky',
  '',
  `${claims.length} claims, ${observations.length} observations, ${regnals.length} regnal records, ${eclipses.length} eclipses, ${years.length} years of moons, ${moons.length} single moons, ${differences.length} differences. Written by \`scripts/sky-table.ts\` from \`src/data/sky\`.`,
  '',
  '## The rules every date is told by',
  '',
  ...rules.flatMap((each) => [
    `- **${each.name}.** ${each.says}`,
    ...each.quotes.map((quote) => `  - ${quoted(quote)}`),
  ]),
  '',
  'How the tables answer each kind of question a claim puts to them:',
  '',
  table(
    ['Question', 'Answered by'],
    Object.entries(hows).map(([tag, how]) => [tag, how]),
  ),
  '',
  '## The witnesses',
  '',
  'Each original once, however many later writers print him again. A paper is one witness in all its issues.',
  '',
  table(
    ['Said by', 'Claims', 'Reprinted by'],
    claimWitnesses(claims)
      .toSorted((a, b) => b.claims.length - a.claims.length)
      .map((each) => [each.by, String(each.claims.length), each.reprinters.join('; ')]),
  ),
  '',
  '## The speakers read, where the source has no mark of quotation',
  '',
  'A quotation another writer prints is known by the marks of quotation in the source. These paragraphs keep none: who speaks in them is read from the words given here. The last column gives another printing of the same words, not known to be later than this one, nor than any other we hold, by the years of the works and by the issues that cite a work with no year. Where a work has no year the row says that which of the two is earlier is not known.',
  '',
  table(
    ['Paragraphs', 'Said by', 'Named in', 'By the words', 'The same words also printed in'],
    readings.map((each) => [
      `${each.refs.join('; ')}${having(Option.fromUndefinedOr(each.says), () => ' (in part)')}`,
      each.by,
      each.names.ref,
      `“${each.names.text}”`,
      having(
        Option.fromUndefinedOr(each.same),
        (same) =>
          `${printedIn(same)}${listed('. Which is earlier is not known: no year is printed in ', undated([each.work, same.work]), ' or in ', '')}`,
      ),
    ]),
  ),
  '',
  '## The claims, by the date they bear on',
  '',
  ...claims.toSorted((a, b) => orderOf(a) - orderOf(b)).flatMap(claimLines),
  '## The observations',
  '',
  ...observations.flatMap((each) => [
    `### ${each.name}`,
    '',
    `${each.what}${having(Option.fromUndefinedOr(each.differs), (differs) => ` ${differs}`)}`,
    '',
    `- ${each.source.work}, ${each.source.place}. Dated: ${each.dated}.`,
    `- Bears on: ${each.bears.map((bearing) => `${bearing.kind} \`${bearing.id}\``).join(', ')}.`,
    ...each.scriptures.map((scripture) => `- ${verse(scripture)}`),
    ...each.quotes.map((quote) => `- ${quoted(quote)}`),
    ...each.references.map(
      (reference) => `- ${reference.title} (${reference.source}): ${reference.note}`,
    ),
    ...each.eclipses.map((id) => `- Eclipse: \`${id}\``),
    having(Option.fromUndefinedOr(each.moon), (moon) => `- Moon: \`${moon}\``),
    '',
  ]),
  '## The eclipses, computed and by the catalogue',
  '',
  'Greatest instants in Universal Time; the local column is mean time at the place. Covered: hundredths of the breadth of the moon, or of the sun as the place saw it.',
  '',
  table(
    [
      'Eclipse',
      'Computed',
      'NASA',
      'Apart',
      'Type',
      'Covered / NASA magnitude',
      'Place, local time',
      'Height',
      'Seen',
      'ΔT and its standard error, s',
    ],
    eclipses.map((each) => [
      `${each.kind} ${era(each.greatest)}`,
      instant(each.greatest),
      `${instant(each.catalogue.greatest)}, no. ${each.catalogue.number}, ${each.catalogue.printed}`,
      having(Option.fromUndefinedOr(each.apart), (apart) => `${apart} min`),
      `${each.type} / ${each.catalogue.type}`,
      `${each.covered} / ${each.catalogue.magnitude}`,
      `${each.sight.place}, ${instant(each.sight.local)}`,
      `${each.sight.altitude}°`,
      each.sight.seen,
      `${each.deltaT} ± ${each.deltaTError}`,
    ]),
  ),
  '',
  '## The moons of each year at Jerusalem',
  '',
  'By the rules above. *Equinox* is the first month by the Rabbinical rule, *barley* by the Caraite. A doubt beside a crescent moves every day of that row by one. A doubt that would move the moon called *before* a day later, where its fourteenth is the day before the equinox, would make that moon the first month.',
  '',
  ...years.flatMap(yearLines),
  '## The single moons',
  '',
  table(
    ['Moon', 'Phase', 'Instant, UT', 'Days'],
    moons.map((each) => [
      each.id,
      each.phase,
      phase(each.moon),
      each.days
        .map((day) => `${day.number}: from sunset of ${dayText(day.begins)} ${era(day.begins)}`)
        .join(', '),
    ]),
  ),
  '',
  '## The seventh year of Artaxerxes',
  '',
  ...regnals.flatMap((each) => [
    `### ${each.name} (${each.known})`,
    '',
    `${each.what} Fixes: ${each.fixes}`,
    '',
    ...each.scriptures.map((scripture) => `- ${verse(scripture)}`),
    ...each.quotes.map((quote) => `- ${quoted(quote)}`),
    ...each.references.map(
      (reference) => `- ${reference.title} (${reference.source}): ${reference.note}`,
    ),
    '',
  ]),
  '## The differences',
  '',
  ...differences.flatMap((each) => [
    `### ${each.id}`,
    '',
    `${each.question}`,
    '',
    ...each.of.map(
      (of) =>
        `- ${having(quoteOf(of, claims), (quote) => quote.by)} (\`${of.claim}\`): “${of.says}”`,
    ),
    `- ${witnessed(differenceWitnesses(each, claims))}.`,
    `- Computed: ${each.computed}`,
    ...each.answers.map((quote) => `- ${sideOf(each, quote.text)}: ${quoted(quote)}`),
    ...each.references.map((reference) => `- ${reference.title}: ${reference.note}`),
    ...unanswering
      .filter(({ to }) => to === each.id)
      .map(({ claim, why }) => `- Read and set aside, \`${claim}\`: ${why}`),
    ...awaiting
      .filter(({ to }) => to === each.id)
      .map(
        ({ figures, holder, ref, why }) =>
          `- Awaiting entry, ${figures.join(', ')} by ${holder} (${place(ref)}): ${why}`,
      ),
    '',
  ]),
].join('\n');

/** Writes the sky's data as one page to read. Run: `bun scripts/sky-table.ts <file>`. */
const write = Effect.gen(function* () {
  const [file] = yield* (yield* Stdio.Stdio).args;
  if (!file) return yield* new PageError({ message: 'usage: bun scripts/sky-table.ts <file>' });
  yield* (yield* FileSystem.FileSystem).writeFileString(
    file,
    `${page.replaceAll(/\n{3,}/g, '\n\n')}\n`,
  );
  yield* Console.log(`wrote ${file}`);
});

write.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
