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

const PERSON = /^(?:\p{Lu}\p{L}*\.? )+\p{Lu}\p{L}+$/u;
const PERIODICAL = /\b(?:Review|Herald|Signs|Standard|Conference|Committee)\b/;

/** Whether a byline is one person's name, and not a periodical's or a body's. */
export const isPerson = (by: string): boolean => PERSON.test(by) && !PERIODICAL.test(by);

/** Reads the names of a set of writers in a text: a person by his family name with what given names stand before it, a body by its whole name. */
export const namesReader = (writers: ReadonlyArray<string>) => {
  const people = writers.filter(isPerson);
  const families = new Set(people.flatMap((person) => person.match(/\p{L}+$/u) ?? []));
  const given = new Set(people.flatMap((person) => person.match(/\p{L}{2,}(?= )/gu) ?? []));
  const person = new RegExp(
    `(?<!\\p{L})(?:(?:\\p{Lu}\\.|${[...given].join('|')})\\s*)*(?:${[...families].join('|')})(?!\\p{L})`,
    'gu',
  );
  const bodies = [...new Set(writers.filter((writer) => !isPerson(writer)))];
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
 * The names a note gives that are no writer's of its quotations. A signature given whole is its own law's. In “on
 * Ellen White’s words” the writer tells of another's, who is then the one the quoted work's title names.
 */
const strangersIn = (
  note: string,
  writers: ReadonlyArray<string>,
  titles: ReadonlyArray<string>,
  read: NamesReader,
): ReadonlyArray<string> => {
  const toldOf = titles.flatMap(read);
  const own = note.replaceAll(SIGNATURE, '').replaceAll(WORDS_OF, (whole, name: string) => {
    if (toldOf.some((told) => isNameOf(name, told))) return '';
    return whole;
  });
  return read(own).filter((name) => !writers.some((by) => isWriter(name, by)));
};

/** The names in the notes of bearings and differences that are not the bearing's writer or the writer of a quotation it cites. */
export const strangerProblems = (
  events: ReadonlyArray<ToComeEvent>,
  works: ReadonlyArray<Work>,
  read: NamesReader,
): ReadonlyArray<string> => {
  const titleOf = new Map(works.map((work) => [work.id, work.title]));
  const titlesOf = (quotes: ReadonlyArray<Quote>) =>
    quotes.flatMap((quote) => titleOf.get(quote.work) ?? []);
  return events.flatMap((event) => [
    ...event.bearings.flatMap(({ by, note, quotes, event: other }) =>
      strangersIn(note, [by, ...quotes.map((quote) => quote.by)], titlesOf(quotes), read).map(
        (name) => `${event.id}, ${other}, ${by}: ${name} wrote none of it`,
      ),
    ),
    ...(event.differs ?? []).flatMap(({ note, sides, event: other }) =>
      strangersIn(
        note,
        sides.map((side) => side.quote.by),
        titlesOf(sides.map((side) => side.quote)),
        read,
      ).map((name) => `${event.id}, ${other}: ${name} is on no side`),
    ),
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
