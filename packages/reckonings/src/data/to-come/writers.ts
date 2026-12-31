import { Option } from 'effect';

import type { Bearing, Difference, EventLine, Place, ToComeEvent, Work } from '../../schema.ts';
import { unsaidNames } from '../lives/said.ts';

/** A person's name as printed, in its words: given names or initials, then the family name. */
interface Name {
  readonly given: ReadonlyArray<string>;
  readonly family: string;
}

const nameOf = (printed: string): Name => {
  const words = printed.toLowerCase().match(/\p{L}+/gu) ?? [];
  return { given: words.slice(0, -1), family: words.at(-1) ?? '' };
};

const isSameGiven = (a: string, b: string) =>
  a === b || (a.length === 1 && b.startsWith(a)) || (b.length === 1 && a.startsWith(b));

/** Whether one name's given names stand in another's in their order, each whole or by its initial. */
const standIn = (said: ReadonlyArray<string>, given: ReadonlyArray<string>): boolean => {
  const [first = '', ...rest] = said;
  if (first === '') return true;
  const at = given.findIndex((each) => isSameGiven(first, each));
  return at >= 0 && standIn(rest, given.slice(at + 1));
};

/** Whether a name as printed can be a person's: his family name, with no given name or initial that is not his. */
export const isNameOf = (printed: string, person: string): boolean => {
  const said = nameOf(printed);
  const known = nameOf(person);
  return said.family === known.family && standIn(said.given, known.given);
};

const PERSON = /^(?!The )(?:\p{Lu}\p{L}*\.? )+\p{Lu}\p{L}+$/u;
const PERIODICAL = /\b(?:Review|Herald|Signs|Standard|Conference|Committee)\b/;

/** A person given by his family name alone. */
const FAMILY = /^\p{Lu}\p{L}+$/u;

/** Whether a byline is one person's name, and not a periodical's or a body's. */
export const isPerson = (by: string): boolean => PERSON.test(by) && !PERIODICAL.test(by);

/** Reads the names of a set of writers in a text: a person by his family name with what given names stand before it, a body by its whole name, in capitals or in lower case alike. */
export const namesReader = (writers: ReadonlyArray<string>) => {
  const isOne = (writer: string) => isPerson(writer) || FAMILY.test(writer);
  const people = writers.filter(isOne).map((writer) => writer.toLowerCase());
  const families = new Set(people.flatMap((person) => person.match(/\p{L}+$/u) ?? []));
  const given = new Set(people.flatMap((person) => person.match(/\p{L}{2,}(?= )/gu) ?? []));
  const person = new RegExp(
    `(?<!\\p{L})(?:(?:\\p{L}\\.|${[...given].join('|')})\\s*)*(?:${[...families].join('|')})(?!\\p{L})`,
    'gu',
  );
  const bodies = new Set(
    writers.filter((writer) => !isOne(writer)).map((body) => body.toLowerCase()),
  );
  return (text: string): ReadonlyArray<string> => {
    const lowered = text.toLowerCase();
    return [
      ...(lowered.match(person) ?? []),
      ...[...bodies].filter((body) => lowered.includes(body)),
    ];
  };
};
type NamesReader = ReturnType<typeof namesReader>;

/** The words two events are told in: their titles, their Scriptures, and what is quoted for them and for their bearings. */
const heardOf = (events: ReadonlyArray<ToComeEvent>): string =>
  events
    .flatMap(({ title, scriptures, quotes, bearings }) => [
      title,
      ...scriptures.flatMap((verse) => [verse.ref, verse.text]),
      ...[...quotes, ...bearings.flatMap((bearing) => bearing.quotes)].map((quote) => quote.text),
    ])
    .join(' \n ');

/** The names a note gives: anyone the data knows, and any capitalised word its two events are not told in. */
const namesIn = (note: string, heard: string, read: NamesReader): ReadonlyArray<string> => [
  ...new Set([...read(note), ...unsaidNames(note, heard)]),
];

/** What is wrong with whose words a bearing's writer is told as speaking of, and with the work he is told as saying it in. */
const fieldProblems = (
  { by, quotes, onWordsOf, inWork }: Bearing,
  titleOf: ReadonlyMap<string, string>,
  read: NamesReader,
): ReadonlyArray<string> => {
  const titles = quotes.flatMap((quote) => titleOf.get(quote.work) ?? []);
  const told = titles.flatMap(read);
  return [
    ...Option.toArray(Option.fromUndefinedOr(onWordsOf))
      .filter((person) => person === by || !told.some((name) => isNameOf(name, person)))
      .map((person) => `no work it quotes names ${person} in its title`),
    ...Option.toArray(Option.fromUndefinedOr(inWork))
      .filter(
        (work) =>
          read(work).length > 0 ||
          !titles.some((title) => title.includes(work.replace(/^the /, ''))),
      )
      .map((work) => `it quotes no work called ${work}`),
  ];
};

const tellingProblems = (
  { says, sides }: Difference,
  heard: string,
  read: NamesReader,
): ReadonlyArray<string> => {
  const writers = says.map((telling) => telling.by);
  const sided = sides.map((side) => side.quote.by);
  return [
    ...says.flatMap(({ by, note }) => {
      if (!sided.includes(by)) return [`${by} is on no side`];
      return namesIn(note, heard, read).map((name) => `the note of ${by} names ${name}`);
    }),
    ...writers.filter((by, at) => writers.indexOf(by) !== at).map((by) => `${by} is told twice`),
    ...[...new Set(sided)]
      .filter((by) => !writers.includes(by))
      .map((by) => `${by} is on a side and not told`),
  ];
};

/** The names in the note of a line or a place that its own quotations do not carry, and the quotations that are not its writer's. */
const placingProblems = (
  { by, note, quotes }: EventLine | Place,
  read: NamesReader,
): ReadonlyArray<string> => [
  ...namesIn(note, quotes.map((quote) => quote.text).join(' \n '), read).map(
    (name) => `the note names ${name}`,
  ),
  ...quotes.filter((quote) => quote.by !== by).map((quote) => `it quotes ${quote.by}`),
];

/**
 * What is wrong with who the lines, places, bearings and differences are told as by. A note names no one: its writer is
 * `by`, and another he speaks of is `onWordsOf`. Each writer on a side of a difference has one note there, and no one else has.
 * `among` is where the words of a pair of events are read.
 */
export const writerProblems = (
  events: ReadonlyArray<ToComeEvent>,
  works: ReadonlyArray<Work>,
  read: NamesReader,
  among: ReadonlyArray<ToComeEvent> = events,
): ReadonlyArray<string> => {
  const titleOf = new Map(works.map((work) => [work.id, work.title]));
  const heardWith = (event: ToComeEvent, other: string) =>
    heardOf(among.filter((each) => each.id === event.id || each.id === other));
  return events.flatMap((event) => [
    ...[...event.lines, ...(event.places ?? [])].flatMap((noted) =>
      placingProblems(noted, read).map((problem) => `${event.id}, ${noted.by}: ${problem}`),
    ),
    ...event.bearings.flatMap((bearing) =>
      [
        ...namesIn(bearing.note, heardWith(event, bearing.event), read).map(
          (name) => `the note names ${name}`,
        ),
        ...fieldProblems(bearing, titleOf, read),
      ].map((problem) => `${event.id}, ${bearing.event}, ${bearing.by}: ${problem}`),
    ),
    ...(event.differs ?? []).flatMap((difference) =>
      tellingProblems(difference, heardWith(event, difference.event), read).map(
        (problem) => `${event.id}, ${difference.event}: ${problem}`,
      ),
    ),
  ]);
};
