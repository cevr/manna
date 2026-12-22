import type { Sources } from '../../corpus.ts';
import { quoteProblems, scriptureProblems, unless } from '../lives/check.ts';
import { unsaid } from '../lives/said.ts';
import type { Reference } from '../lives/schema.ts';
import { astronomical } from '../../reckon.ts';
import type { Quote, Scripture } from '../../schema.ts';
import { answerOf, jerusalemDay } from './answers.ts';
import { dayNumber, egyptianDay } from './calendar.ts';
import type {
  Claim,
  Day,
  Difference,
  Eclipse,
  Lunation,
  MoonYear,
  Observation,
  Listed,
} from './schema.ts';

/** The Julian day number of a day of the page. */
export const numberOf = (at: Day): number =>
  dayNumber({ ...at, year: astronomical(at.year, at.era) });

/** What is wrong with a record's quotations and verses against the committed sources. */
export const citedProblems = (
  sources: Sources,
  record: {
    readonly quotes: ReadonlyArray<Quote>;
    readonly scriptures: ReadonlyArray<Scripture>;
  },
): ReadonlyArray<string> => [
  ...record.quotes.flatMap((quote) => quoteProblems(sources, quote)),
  ...record.scriptures.flatMap((verse) => scriptureProblems(sources, verse)),
];

type Heard = {
  readonly quotes: ReadonlyArray<Quote>;
  readonly scriptures?: ReadonlyArray<Scripture>;
  readonly references?: ReadonlyArray<Reference>;
  readonly found?: ReadonlyArray<string>;
};

/** The names and numbers of our sentences that no quotation, verse, reference note or computed figure of the record gives. */
export const unsaidProblems = (
  id: string,
  sentences: ReadonlyArray<string>,
  heard: Heard,
): ReadonlyArray<string> => {
  const said = [
    ...heard.quotes.map((quote) => quote.text),
    ...(heard.scriptures ?? []).map((verse) => verse.text),
    ...(heard.references ?? []).map((reference) => reference.note),
    ...(heard.found ?? []),
  ].join(' \n ');
  const by = heard.quotes.map((quote) => quote.by).join(' \n ');
  return sentences.flatMap((sentence) =>
    unsaid(sentence, said, by).map((word) => `${id}: ${word}`),
  );
};

/** What is wrong with the differences: a question the tables answer otherwise that none records, one recorded that they answer as claimed, or words or figures that are not the claim's or the tables'. */
export const differenceProblems = (
  claims: ReadonlyArray<Claim>,
  differences: ReadonlyArray<Difference>,
): ReadonlyArray<string> => {
  const recorded = new Set(
    differences.flatMap((difference) => difference.of.map((each) => `${each.claim} ${each.ask}`)),
  );
  const unrecorded = claims.flatMap((claim) =>
    claim.asks.flatMap((asked, index) => {
      const { holds, found } = answerOf(asked);
      const label = `${claim.id} ${index}`;
      return [
        ...unless(
          holds || recorded.has(label),
          `${label} ${asked._tag}: unrecorded, the tables give ${found}`,
        ),
        ...unless(
          !holds || !recorded.has(label),
          `${label} ${asked._tag}: holds, yet a difference records it`,
        ),
      ];
    }),
  );
  const wrong = differences.flatMap((difference) =>
    difference.of.flatMap((each) => {
      const claim = claims.find((other) => other.id === each.claim);
      const asked = claim?.asks[each.ask];
      if (!claim || !asked) return [`${difference.id}: no question ${each.claim} ${each.ask}`];
      const { found } = answerOf(asked);
      return [
        ...unless(
          claim.quotes.some((quote) => quote.text.includes(each.says)),
          `${difference.id}: not the words of ${claim.id}: ${each.says}`,
        ),
        ...unless(
          difference.computed.includes(found),
          `${difference.id}: does not give the computed ${found}`,
        ),
      ];
    }),
  );
  return [...unrecorded, ...wrong];
};

const DIGITS = 12;

/** The year of Nabonassar a reference prints, and the one a sentence of ours says the list prints. */
const LISTED = /\byear (\d+) of Nabonassar\b/;
const SAID = /\blist prints (\d+)\b/;
const yearIn = (pattern: RegExp, texts: ReadonlyArray<string>) =>
  texts.flatMap((text) => (pattern.exec(text) ?? []).slice(1).map(Number));

/** What is wrong with a dated observation: its Egyptian night not the night of its eclipse, a year of Nabonassar its reference prints otherwise and it does not record as printed (or records and the reference or its own sentence does not give), or its digits or its sight unlike the computed and not said so. */
export const nightProblems = (
  observation: Observation,
  eclipses: ReadonlyArray<Eclipse>,
): ReadonlyArray<string> => {
  const { egyptian, digits, differs = '', id } = observation;
  if (!egyptian) return [];
  const [eclipse] = eclipses.filter((each) => each.id === observation.eclipses[0]);
  if (!eclipse) return [`${id}: dated with no eclipse`];
  const night = egyptianDay(egyptian.year, egyptian.month, egyptian.day);
  const at = eclipse.sight.local;
  const evening = numberOf(at) - Number(at.time < '12:00');
  const covered = (eclipse.covered * DIGITS) / 100;
  const unlike = eclipse.sight.seen === 'none' || Math.abs(covered - (digits ?? covered)) >= 1;
  const otherwise = yearIn(
    LISTED,
    observation.references.map((reference) => reference.note),
  ).filter((year) => year !== egyptian.year);
  const recorded = [egyptian.printed ?? []].flat();
  return [
    ...unless(
      otherwise.join() === recorded.join(),
      `${id}: its reference prints year ${otherwise.join() || egyptian.year} of Nabonassar, recorded as printed: ${recorded.join() || 'none'}`,
    ),
    ...unless(
      yearIn(SAID, [observation.dated]).join() === recorded.join(),
      `${id}: its date says the list prints ${yearIn(SAID, [observation.dated]).join() || 'no other year'}, recorded as printed: ${recorded.join() || 'none'}`,
    ),
    ...unless(night === evening, `${id}: its Egyptian night is not that of ${eclipse.id}`),
    ...unless(
      unlike === differs.length > 0,
      `${id}: computed ${covered.toFixed(1)} digits, seen ${eclipse.sight.seen}, said to differ: ${differs}`,
    ),
  ];
};

const PRINTED = [
  /^\d+ +(?<year>\d+) B\.C\. (?<month>[A-Z][a-z]+) (?<day>\d+)/,
  /^(?<king>[A-Z][a-z]+) (?<regnal>\d+) \(Nabonassar (?<era>\d+)\) (?<egyptian>[A-Z][a-z]+) (?<nights>\d+\/\d+)/,
  /^(?<place>[A-Z][a-z]+)\?$/,
  /partial \((?<digits>\d+) digits/,
];

/** What is wrong between an observation and the lines of the list it rests on: no such observation, a note that does not say what the lines print, or another year of Nabonassar recorded as printed. */
export const listedProblems = (
  listed: Listed,
  observations: ReadonlyArray<Observation>,
): ReadonlyArray<string> => {
  const { lines, observation: id, source, title } = listed;
  const read = new Map(
    PRINTED.flatMap((pattern) =>
      lines.flatMap((line) => Object.entries(pattern.exec(line)?.groups ?? {})),
    ),
  );
  const at = (name: string) => read.get(name) ?? '';
  const note = `Year ${at('regnal')} of ${at('king')}, year ${at('era')} of Nabonassar, ${at('nights')} ${at('egyptian')}, ${at('place')} (the list marks the place with a question): a partial eclipse of the moon of ${at('digits')} digits, ${at('day')} ${at('month')} ${at('year')} BC.`;
  const own = observations.filter((observation) => observation.id === id);
  return [
    ...unless(own.length === 1, `${id}: no observation for the lines of ${title}`),
    ...own.flatMap(({ egyptian, references }) => [
      ...unless(
        references.some(
          (reference) =>
            reference.title === title &&
            reference.source === source &&
            reference.note.startsWith(note),
        ),
        `${id}: its reference does not say what the page prints: ${note}`,
      ),
      ...unless(
        egyptian?.printed === Number(at('era')),
        `${id}: the page prints year ${at('era')}, recorded as printed: ${egyptian?.printed}`,
      ),
    ]),
  ];
};

const moonProblems = (label: string, moon: Lunation, numbers: ReadonlyArray<number>) => {
  const evening = numberOf(moon.crescent.evening);
  const change = numberOf(moon.newMoon.computed);
  const full = jerusalemDay(moon.fullMoon.computed);
  return [
    ...unless(
      [0, 1].includes(numberOf(moon.fullDay) - numberOf(full)),
      `${label}: its full moon is counted to a day that is not its own or the next`,
    ),
    ...unless(
      evening >= change && evening - change <= 3,
      `${label}: its crescent is ${evening - change} days from its new moon`,
    ),
    ...unless(
      moon.days.map((day) => day.number).join() === numbers.join(),
      `${label}: its days are not ${numbers.join()}`,
    ),
    ...moon.days.flatMap((day) =>
      unless(
        numberOf(day.day) === evening + day.number &&
          numberOf(day.begins) === evening + day.number - 1,
        `${label}: day ${day.number} is not counted from the evening of the crescent`,
      ),
    ),
  ];
};

const MONTHS = ['before', 'equinox', 'barley', 'after'];

/** What is wrong with a year's table: a moon missing, a day not counted from the crescent, or a first month that is not the first whose fourteenth is on or after the equinox. */
export const yearProblems = (row: MoonYear): ReadonlyArray<string> => {
  const label = `${row.year} ${row.era}`;
  const fourteenths = row.spring.map((moon) =>
    numberOf(moon.days.find((day) => day.number === 14)?.day ?? moon.crescent.evening),
  );
  const changes = row.spring.map((moon) => numberOf(moon.newMoon.computed));
  const equinox = numberOf(jerusalemDay(row.equinox));
  return [
    ...unless(
      row.spring.map((moon) => moon.month).join() === MONTHS.join(),
      `${label}: its spring moons are ${row.spring.map((moon) => moon.month).join()}`,
    ),
    ...row.spring.flatMap((moon) => moonProblems(`${label} ${moon.month}`, moon, [1, 14])),
    ...row.autumn.flatMap((moon) => moonProblems(`${label} autumn ${moon.month}`, moon, [1, 10])),
    ...changes
      .slice(1)
      .flatMap((change, index) =>
        unless(
          Math.abs(change - (changes[index] ?? 0) - 29.5) <= 1,
          `${label}: a moon is missing before the ${index + 2}nd`,
        ),
      ),
    ...unless(
      (fourteenths[0] ?? Infinity) < equinox && (fourteenths[1] ?? 0) >= equinox,
      `${label}: its first month is not the first after the equinox`,
    ),
  ];
};
