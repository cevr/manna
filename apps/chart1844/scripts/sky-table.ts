import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Option, Stdio } from 'effect';

import { answerOf, dayText, numbered } from '../src/data/sky/answers.ts';
import {
  claims,
  differences,
  eclipses,
  moons,
  observations,
  regnals,
  years,
} from '../src/data/sky/index.ts';
import type { Claim, Instant, Lunation, MoonYear, Phase } from '../src/data/sky/schema.ts';
import type { Quote, Scripture } from '../src/schema.ts';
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
  if (holds) return 'as he says';
  return '**not as he says**';
};
const instant = (at: Instant) => `${dayText(at)} ${at.time}`;
const phase = (at: Phase) => `${instant(at.computed)} (NASA ${at.catalogue.time}, ${at.apart} min)`;
const quoted = (quote: Quote) =>
  `“${quote.text}” (${quote.by}, ${quote.ref.replaceAll('  ', ' ')})`;
const verse = (scripture: Scripture) => `“${scripture.text}” (${scripture.ref})`;
const orderOf = (claim: Claim) =>
  Option.match(Option.fromUndefinedOr(claim.at), {
    onNone: () => Infinity,
    onSome: (at) => astronomical(at.year, at.era),
  });

const claimLines = (claim: Claim) => [
  `### ${having(Option.fromUndefinedOr(claim.at), (at) => `${era(at)}: `)}${claim.what}`,
  '',
  `- Said by ${claim.by}. Fixes: ${claim.fixes.replace(/\.$/, '')}. Bears on: ${claim.bears.map((each) => `${each.kind} \`${each.id}\``).join(', ')}.${listed(' Names: ', claim.authorities, ', ', '.')}`,
  ...claim.quotes.map((quote) => `- ${quoted(quote)}`),
  ...(claim.scriptures ?? []).map((each) => `- ${verse(each)}`),
  ...claim.asks.map((asked) => {
    const { holds, found } = answerOf(asked);
    return `- Computed (${asked._tag}): ${found || 'none'}, ${verdict(holds)}.`;
  }),
  having(Option.fromUndefinedOr(claim.unasked), (why) => `- Not computed: ${why}`),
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
];

const PHASES = ['New moon, UT', 'Crescent evening', '1st'];

const autumnTable = (autumn: ReadonlyArray<Lunation>) => {
  if (autumn.length === 0) return '';
  return table(
    ['Seventh month from', ...PHASES, '10th', 'Full moon, UT'],
    autumn.map(moonRow([1, 10])),
  );
};

const yearLines = (at: MoonYear) => [
  `### ${era(at)}, equinox ${instant(at.equinox)} UT`,
  '',
  table(['Moon', ...PHASES, '14th', 'Full moon, UT'], at.spring.map(moonRow([1, 14]))),
  '',
  autumnTable(at.autumn),
  '',
];

const page = [
  '# The witness of the sky',
  '',
  `${claims.length} claims, ${observations.length} observations, ${regnals.length} regnal records, ${eclipses.length} eclipses, ${years.length} years of moons, ${moons.length} single moons, ${differences.length} differences. Written by \`scripts/sky-table.ts\` from \`src/data/sky\`.`,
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
  "The first of a month is the daylight after the evening the crescent could first be seen by the bare eye (Yallop's q above -0.014 at the best time of the evening, NAO Technical Note 69). *Equinox* is the first moon whose 14th is on or after the equinox (the Rabbinical rule as the pioneers state it), *barley* the moon after it (the Karaite reckoning they used). A doubt beside a crescent moves every day of that row by one.",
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
    ...each.of.map(
      (of) =>
        `- ${claims.find((claim) => claim.id === of.claim)?.by} (\`${of.claim}\`): “${of.says}”`,
    ),
    `- Computed: ${each.computed}`,
    ...each.answers.map((quote) => `- Answered: ${quoted(quote)}`),
    ...each.references.map((reference) => `- ${reference.title}: ${reference.note}`),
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
