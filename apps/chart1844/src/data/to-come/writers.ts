import type { Difference, Quote, ToComeEvent, Work } from '../../schema.ts';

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

/** Reads the names of a set of writers in a text: a person by his family name with what given names stand before it, a body by its whole name. */
export const namesReader = (writers: ReadonlyArray<string>) => {
  const people = writers.filter((writer) => isPerson(writer) || FAMILY.test(writer));
  const families = new Set(people.flatMap((person) => person.match(/\p{L}+$/u) ?? []));
  const given = new Set(people.flatMap((person) => person.match(/\p{L}{2,}(?= )/gu) ?? []));
  const person = new RegExp(
    `(?<!\\p{L})(?:(?:\\p{Lu}\\.|${[...given].join('|')})\\s*)*(?:${[...families].join('|')})(?!\\p{L})`,
    'gu',
  );
  const bodies = [...new Set(writers.filter((writer) => !people.includes(writer)))];
  return (text: string): ReadonlyArray<string> => [
    ...(text.match(person) ?? []),
    ...bodies.filter((body) => text.includes(body)),
  ];
};
type NamesReader = ReturnType<typeof namesReader>;

const isWriter = (name: string, by: string) => {
  if (isPerson(by)) return isNameOf(name, by);
  return name === by;
};

const SIGNATURE = /\bsigned “[^”]*”/g;
const WORDS_OF = /\bon ([^:,“”]+)’s words\b/g;

/**
 * A note without the names it may give beside its writers. A signature given whole is its own law's. In “on
 * Ellen White’s words” the writer tells of another's, who is then the one the quoted work's title names.
 */
const ownWords = (note: string, titles: ReadonlyArray<string>, read: NamesReader): string => {
  const toldOf = titles.flatMap(read);
  return note.replaceAll(SIGNATURE, '').replaceAll(WORDS_OF, (whole, name: string) => {
    if (toldOf.some((told) => isNameOf(name, told))) return '';
    return whole;
  });
};

/** The names a note gives that are no writer's of its quotations. */
const strangersIn = (
  note: string,
  writers: ReadonlyArray<string>,
  titles: ReadonlyArray<string>,
  read: NamesReader,
): ReadonlyArray<string> =>
  read(ownWords(note, titles, read)).filter((name) => !writers.some((by) => isWriter(name, by)));

/** A note up to its first colon, with a second “Name:” straight after it. */
const HEADING = /^(?:[^:]|:(?=\d))*:(?:\s+(?:\p{Lu}\p{L}*\.?(?: |(?=:)))+(?=:))?/u;
const CAPITALISED = /\p{Lu}\p{L}*\.?(?: \p{Lu}\p{L}*\.?)*/gu;
/** What a heading may capitalise that is no person's name: a thing with its article (“the Review”), a chapter (“Revelation 18”), God. */
const NO_PERSON = /\bthe \p{Lu}\p{L}+|\p{Lu}\p{L}+ \d+|\bGod\b/gu;

/** The capitalised names in a note's heading that are no writer's of its quotations and no part of a quoted work's title. */
const headingStrangers = (
  note: string,
  writers: ReadonlyArray<string>,
  titles: ReadonlyArray<string>,
  read: NamesReader,
): ReadonlyArray<string> => {
  const [heading = ''] = HEADING.exec(ownWords(note, titles, read)) ?? [];
  return (heading.replaceAll(NO_PERSON, '').match(CAPITALISED) ?? []).filter(
    (name) =>
      !writers.some((by) => isWriter(name, by)) && !titles.some((title) => title.includes(name)),
  );
};

const OPENING = /^(?:\p{Lu}\p{L}*\.?(?: |(?=[:,]|$)))+/u;
/** An opening that gives what follows to someone: “Name:”, “Name, in …”, “Name has …”. */
const NAMED_FIRST = /^(?:\p{Lu}\p{L}*\.?(?: |(?=[:,])))+(?::|, (?:in|on|of) |has )/u;
const GOES_ON = /^(?:[:,] |)(?!and\b)[\p{Ll}“]|^: /u;

/**
 * How a note opens where it opens with no writer of its quotations: whoever is named there, known to the data or not.
 * It may open with the title of a work it quotes, and nobody is joined to the writer it opens with.
 */
const openingProblems = (
  note: string,
  writers: ReadonlyArray<string>,
  titles: ReadonlyArray<string>,
): ReadonlyArray<string> => {
  const [opening = ''] = OPENING.exec(note) ?? [];
  const name = opening.trim();
  const isTitle = titles.some((title) =>
    `${title} `.replace(/^The /, '').startsWith(`${name.replace(/^The /, '')} `),
  );
  if (
    (isTitle || writers.some((by) => isWriter(name, by))) &&
    GOES_ON.test(note.slice(opening.length))
  )
    return [];
  return [`it opens “${note.slice(0, 40)}”`];
};

/** The names in the notes of bearings and differences that are not the bearing's writer or the writer of a quotation it cites, and the notes that open with no such writer; a difference's note may name no one. */
export const strangerProblems = (
  events: ReadonlyArray<ToComeEvent>,
  works: ReadonlyArray<Work>,
  read: NamesReader,
): ReadonlyArray<string> => {
  const titleOf = new Map(works.map((work) => [work.id, work.title]));
  const titlesOf = (quotes: ReadonlyArray<Quote>) =>
    quotes.flatMap((quote) => titleOf.get(quote.work) ?? []);
  return events.flatMap((event) => [
    ...event.bearings.flatMap(({ by, note, quotes, event: other }) => {
      const writers = [by, ...quotes.map((quote) => quote.by)];
      const titles = titlesOf(quotes);
      return [
        ...openingProblems(note, writers, titles),
        ...headingStrangers(note, writers, titles, read).map((name) => `its heading names ${name}`),
        ...strangersIn(note, writers, titles, read).map((name) => `${name} wrote none of it`),
      ].map((problem) => `${event.id}, ${other}, ${by}: ${problem}`);
    }),
    ...(event.differs ?? []).flatMap(({ note, sides, event: other }) => {
      const writers = sides.map((side) => side.quote.by);
      const titles = titlesOf(sides.map((side) => side.quote));
      const opens = openingProblems(note, writers, titles).filter(
        () => read(note).length > 0 || NAMED_FIRST.test(note),
      );
      return [
        ...opens,
        ...headingStrangers(note, writers, titles, read).map((name) => `its heading names ${name}`),
        ...strangersIn(note, writers, titles, read).map((name) => `${name} is on no side`),
      ].map((problem) => `${event.id}, ${other}: ${problem}`);
    }),
  ]);
};

const unnamedIn = ({ note, sides }: Difference, read: NamesReader): ReadonlyArray<string> => {
  const named = read(note);
  if (named.length === 0) return [];
  return [...new Set(sides.map((side) => side.quote.by))].filter(
    (by) => !named.some((name) => isWriter(name, by)),
  );
};

/** The writers on a side of a difference that its note leaves out while it names others. */
export const unnamedProblems = (
  events: ReadonlyArray<ToComeEvent>,
  read: NamesReader,
): ReadonlyArray<string> =>
  events.flatMap((event) =>
    (event.differs ?? []).flatMap((difference) =>
      unnamedIn(difference, read).map(
        (by) => `${event.id}, ${difference.event}: ${by} is on a side and not in the note`,
      ),
    ),
  );
