/**
 * What a note states, read whole: a `pair` of father and son a book has; the men it is said to set `among` a man's
 * sons; the `children` a book names with neither son among them; the `fathers` its words can be read as giving; and
 * the `count` of the names set between. `unread` is a part the law has no form for.
 */
export type Stated =
  | { readonly as: 'pair'; readonly book: string; readonly father: string; readonly son: string }
  | { readonly as: 'before'; readonly book: string; readonly first: string; readonly son: string }
  | { readonly as: 'mother'; readonly son: string; readonly mother: string }
  | { readonly as: 'childless'; readonly book: string; readonly father: string }
  | { readonly as: 'fathers'; readonly book: string; readonly fathers: ReadonlyArray<string> }
  | { readonly as: 'between'; readonly names: ReadonlyArray<string>; readonly count: string }
  | { readonly as: 'lives'; readonly book: string }
  | { readonly as: 'unread'; readonly text: string };

const NAME = '\\p{Lu}\\p{L}+';
const BOOK = '(?<book>Matthew|Luke|Genesis|Chronicles|Ezra|Haggai)';
const S = `(?<son>${NAME}|him)`;
const F = `(?<father>${NAME})`;
const LIST = `(?:${NAME}(?:, | and ))*${NAME}`;

type Told = { readonly father: string; readonly son: string };
type Read = {
  readonly groups: Partial<Readonly<Record<string, string>>>;
  readonly book: string;
  readonly father: string;
  readonly entry: Told;
  readonly told: ReadonlyArray<Told & { readonly book: string }>;
};
type Form = readonly [string, (read: Read) => ReadonlyArray<Stated>];

const listed = (text: string) => text.split(/, | and /).filter((name) => name !== '');
const chain = (book: string, names: ReadonlyArray<string>): ReadonlyArray<Stated> =>
  names
    .slice(1)
    .map((son, index) => ({ as: 'pair', book, father: names[index] ?? '', son }) as const);
const pair = ({ groups, book, father }: Read): ReadonlyArray<Stated> =>
  [book, ...listed(groups['others'] ?? '')].map((each) => ({
    as: 'pair',
    book: each,
    father: groups['father'] ?? father,
    son: groups['son'] ?? '',
  }));
const AS = `(?:, as (?<others>${LIST}) do(?:es)?)?`;

/** Every form a note may state a pair in, or say what a book has beside it. A part of a note in none of them is unread. */
const FORMS: ReadonlyArray<Form> = [
  [`${BOOK} (?:comes down|goes on|passes) from ${F} (?:by|to) ${S}`, pair],
  [`${BOOK} (?:makes|has|names|calls) ${S} (?:for )?(?:the|a) son of ${F}${AS}`, pair],
  [`${BOOK} (?:makes|has|names|calls) ${F} (?:for )?the father of ${S}${AS}`, pair],
  [`(?:in )?${BOOK},? ${F} (?:begat|begets) ${S}${AS}`, pair],
  [`${BOOK} has ${F} beget ${S}${AS}`, pair],
  [`(?:in ${BOOK} )?${S} (?:is|was) (?:the|a) son of ${F}`, pair],
  [`(?:in ${BOOK} )?${F} (?:is|was) the father of ${S}`, pair],
  [`${F} (?:begat|begets) ${S}`, pair],
  [
    `${BOOK} sets ${S} among the sons of ${F}, after (?<first>${NAME})`,
    (read) => [
      ...pair(read),
      {
        as: 'before',
        book: read.book,
        first: read.groups['first'] ?? '',
        son: read.groups['son'] ?? '',
      },
    ],
  ],
  [
    `${BOOK} sets a (?<middle>${NAME}) between ${S} and ${F}`,
    ({ groups, book }) =>
      chain(book, [groups['father'] ?? '', groups['middle'] ?? '', groups['son'] ?? '']),
  ],
  [
    `${BOOK} (?:sets|names) (?<middle>${LIST}) between them(?:, (?<count>[a-z]+) kings of Miller's table)?(?:, in words that can be read with (?<one>${NAME}) or with (?<two>${NAME}) as the father)?`,
    ({ groups, book, entry }) => {
      const names = listed(groups['middle'] ?? '');
      const fathers = [groups['one'] ?? '', groups['two'] ?? ''].filter((name) => name !== '');
      return [
        ...chain(book, [entry.father, ...names, ...[entry.son].filter(() => fathers.length === 0)]),
        { as: 'between', names, count: groups['count'] ?? '' },
        ...[{ as: 'fathers', book, fathers } as const].filter(() => fathers.length > 0),
      ];
    },
  ],
  [
    `${BOOK} names the children of ${F}, and neither is among them`,
    ({ groups, book }) => [{ as: 'childless', book, father: groups['father'] ?? '' }],
  ],
  [
    `both sons of ${F} by (?<mother>${NAME})`,
    ({ groups, told }) =>
      told
        .slice(-2)
        .flatMap(({ book, son }) => [
          { as: 'pair', book, father: groups['father'] ?? '', son } as const,
          { as: 'mother', son, mother: groups['mother'] ?? '' } as const,
        ]),
  ],
  [`the line of lives follows ${BOOK}`, ({ book }) => [{ as: 'lives', book }]],
  [`${BOOK} (?:by )?${S}`, pair],
];
const readers = FORMS.map(([form, state]) => ({
  form: new RegExp(`^(?:${form})(?=$|[;,.] | and |\\.$)`, 'u'),
  state,
}));

type Reading = {
  readonly rest: string;
  readonly stated: ReadonlyArray<Stated>;
  readonly book: string;
};
const readOn = (reading: Reading, entry: Told): ReadonlyArray<Stated> => {
  const rest = reading.rest.replace(/^(?:[;,.] ?)?(?:and |but )?/, '');
  if (rest === '') return reading.stated;
  const told = reading.stated.filter((each) => each.as === 'pair');
  const found = readers.flatMap(({ form, state }) => {
    const match = form.exec(rest);
    if (!match) return [];
    return [{ match, state }];
  })[0];
  if (!found) return [...reading.stated, { as: 'unread', text: rest }];
  const groups = found.match.groups ?? {};
  const book = groups['book'] ?? reading.book;
  const son = (groups['son'] ?? '').replace(/^him$/, entry.son);
  const stated = found.state({
    groups: { ...groups, son },
    book,
    father: told.at(-1)?.father ?? entry.father,
    entry,
    told,
  });
  return readOn(
    { rest: rest.slice(found.match[0].length), stated: [...reading.stated, ...stated], book },
    entry,
  );
};
/** Everything a difference's note states, in order, by the forms above; its first part that has no form ends the reading, unread. */
export const statedBy = (note: string, by: string, entry: Told): ReadonlyArray<Stated> =>
  readOn({ rest: note, stated: [], book: by }, entry);
