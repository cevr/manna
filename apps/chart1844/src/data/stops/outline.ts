import { Array as Arr, Option } from 'effect';

import { frame } from '../../stops/frame.ts';
import { sourcesOf, type Quoted, type StopWords } from '../../stops/words.ts';
import { stopWordsOf } from './cut.ts';
import { partOf, quotationOf, verseOf } from './find.ts';
import { quotationsOf, readingOf, typeset } from './read.ts';
import type { Block, Fact, Picture, Section, Stop } from './stop.ts';

const sourceSaid = (id: string): string =>
  Option.match(quotationOf(id), {
    onNone: () => `no quotation ${id}`,
    onSome: ({ by, ref }) => `${by}, ${ref} (${id})`,
  });

const blockSaid = (block: Block): string => {
  if (block._tag === 'Line')
    return `the story’s chapter ${block.chapter}, its line ${String(block.line)}`;
  if (block._tag === 'Paragraph') return `the record ${block.record}, its paragraph`;
  if (block._tag === 'Standing') return `the record ${block.record}, what became of it`;
  if (block._tag === 'Pull') return `a quotation set large: ${sourceSaid(block.quotation)}`;
  if (block._tag === 'Verse')
    return `the verse ${block.ref}, of the story’s chapter ${block.chapter}, its line ${String(block.line)}`;
  return `sentences of ours: ${String(block.sentences.length)}`;
};

const headingSaid = (heading: Section['heading']): string => {
  if (heading._tag === 'Title') return `the title of the record ${heading.record}`;
  if (heading._tag === 'Chapter') return `the title of the story’s chapter ${heading.chapter}`;
  return 'words of ours';
};

const nameSaid = (name: Fact['name']): string => {
  if (name._tag === 'Reckoner') return `who reckoned ${name.record}`;
  return 'a name of ours';
};

const valueSaid = (value: Fact['value']): string => {
  if (value._tag === 'Span') return `the years of ${value.record}`;
  if (value._tag === 'References') return `verses of ${value.record}, ${value.refs.join('; ')}`;
  return 'words of ours';
};

const factSaid = ({ name, value, opens }: Fact): string =>
  [
    `${nameSaid(name)}: ${valueSaid(value)}`,
    ...Option.toArray(opens).map((record) => `opens ${record} on the chart`),
  ].join('; ');

const pictureSaid = (picture: Picture): string => {
  if (picture._tag === 'Wanted') return 'none yet';
  return `the plate ${picture.plate}`;
};

const openingSaid = (opening: Stop['opening']): string =>
  Option.match(opening, {
    onNone: () => 'its title alone',
    onSome: ({ standfirst }) =>
      `its headline, and sentences under it: ${String(standfirst.length)}`,
  });

/** One thing a stop shows: a part of it, or an item of a part. */
interface Item {
  readonly part: boolean;
  /** What the digested list says of it. */
  readonly listed: string;
  /** What the reading view says of it, given the stop's words. */
  readonly read: (words: StopWords) => string;
  /** The quotations a reader is shown for it, by id, in the order their numbers stand in its text. */
  readonly sources: ReadonlyArray<string>;
}

const part = (listed: string, read: Item['read']): Item => ({
  part: true,
  listed,
  read,
  sources: [],
});
const item = (listed: string, read: Item['read'], sources: Item['sources'] = []): Item => ({
  part: false,
  listed,
  read,
  sources,
});

/** How many of a text's first words it is known by in the reading view. */
const FIRST_WORDS = 10;

const firstWords = (text: string): string => {
  const words = text.split(/\s+/);
  if (words.length <= FIRST_WORDS) return `“${text}”`;
  return `“${words
    .slice(0, FIRST_WORDS)
    .join(' ')
    .replace(/[.,;:]$/, '')}…”`;
};

/** A writer as the page's list of sources names him: without what stands in brackets after his name. */
const shortly = (by: string): string => by.replace(/ \(.*$/, '');

const placeOf = ({ by, ref }: Pick<Quoted, 'by' | 'ref'>): string =>
  `${shortly(by)}, ${ref.replace(/\s+/g, ' ')}`;

const counted = (count: number, one: string): string => {
  if (count === 1) return `1 ${one}`;
  return `${String(count)} ${one}s`;
};

const readAt = <A>(each: ReadonlyArray<A>, at: number, read: (one: A) => string): string =>
  Option.match(Arr.get(each, at), { onNone: () => 'nothing', onSome: read });

/** The quotations of a stop with these ids, each with the number the page gives it. */
const numberedIn = (words: StopWords, ids: ReadonlyArray<string>) =>
  ids.flatMap((id) =>
    words.quotations.flatMap((quote, at) => {
      if (quote.id !== id) return [];
      return [{ number: at + 1, quote }];
    }),
  );

const headRead =
  ({ opening }: Stop): Item['read'] =>
  ({ when, headline, title }) =>
    [
      `**Head:** ${Option.getOrElse(when, () => 'no year')}, “${headline}”`,
      ...Option.toArray(opening).flatMap(({ standfirst }) => [
        ...[title].filter((name) => name !== headline).map((name) => `“${name}” under it`),
        `then ${counted(standfirst.length, 'sentence')}: ${firstWords(standfirst.map(({ text }) => text).join(' '))}`,
      ]),
    ].join(', ');

const factItem = (fact: Fact, at: number): Item =>
  item(factSaid(fact), ({ facts }) =>
    readAt(facts, at, ({ name, value }) =>
      [
        `${name}: ${value}`,
        ...Option.toArray(Option.flatMap(fact.opens, (record) => partOf(record, 'title'))).map(
          (title) => `opens “${typeset(title)}” on the chart`,
        ),
      ].join('; '),
    ),
  );

const blockItem = (block: Block): Item => {
  if (block._tag === 'Pull')
    return item(blockSaid(block), (words) =>
      readAt(
        numberedIn(words, [block.quotation]),
        0,
        ({ number, quote }) =>
          `Set large: ${firstWords(quote.text)} (${String(number)}), ${placeOf(quote)}`,
      ),
    );
  if (block._tag === 'Verse')
    return item(blockSaid(block), () =>
      readAt(
        Option.toArray(verseOf(block)),
        0,
        ({ ref, text }) => `Verse: ${ref}, ${firstWords(text)}`,
      ),
    );
  const reading = Option.toArray(readingOf(block));
  const verses = reading
    .filter(({ refs }) => refs.length > 0)
    .map(({ refs }) => `naming ${refs.join('; ')}`);
  return item(
    [blockSaid(block), ...verses].join(', '),
    () =>
      [
        `Paragraph: ${readAt(reading, 0, ({ runs }) => firstWords(runs.map(({ text }) => text).join('')))}`,
        ...verses,
      ].join(', '),
    quotationsOf(block),
  );
};

/** All that a stop shows, in the order it is read: the digested list and the reading view are both made of it. */
const itemsOf = (stop: Stop): ReadonlyArray<Item> => [
  part(
    `Head: the year of the story’s chapter ${stop.chapter}; ${openingSaid(stop.opening)}`,
    headRead(stop),
  ),
  part(`Picture: ${pictureSaid(stop.picture)}`, () => `**Picture:** ${pictureSaid(stop.picture)}`),
  part('Facts', () => `**${frame.glance}**`),
  ...stop.facts.map(factItem),
  ...stop.sections.flatMap(({ id, heading, blocks }, at) => [
    part(`Section ${id}, headed by ${headingSaid(heading)}`, ({ sections }) =>
      readAt(sections, at, (section) => `**${section.heading}**`),
    ),
    ...blocks.map(blockItem),
  ]),
  part('See also', () => `**${frame.see}**`),
  ...stop.see.map((record, at) =>
    item(`the record ${record}`, ({ see }) => readAt(see, at, ({ title }) => title)),
  ),
];

const listedRows = ({ part: whole, listed, sources }: Item): ReadonlyArray<string> => {
  if (whole) return [`- ${listed}`];
  const count = [sources.length]
    .filter((length) => length > 0)
    .map((length) => `, with ${counted(length, 'source')}`);
  return [`  - ${listed}${count.join('')}`, ...sources.map((id) => `    - ${sourceSaid(id)}`)];
};

/**
 * What a stop shows, in the order it is read, as the list its digest covers: each block by its kind,
 * every record, line and verse it points at, and every quotation a reader is shown for it, those a
 * phrase is from among them, by writer, reference and id. Words of ours are left out, and so is what
 * no reader is shown: what a sentence rests on, and the lines told elsewhere.
 */
export const outlineOf = (stop: Stop): string => itemsOf(stop).flatMap(listedRows).join('\n');

const wordsOf = (stop: Stop): StopWords => stopWordsOf(stop, (quote) => quote);

/**
 * The same list as the owner reads it: headings in their words, a text by its first words, and the
 * sources of a paragraph with their numbers, put together by writer and page as the page draws them.
 */
export const readingViewOf = (stop: Stop): string => {
  const words = wordsOf(stop);
  return itemsOf(stop)
    .flatMap(({ part: whole, read, sources }) => {
      if (whole) return ['', read(words), ''];
      const count = [sources.length]
        .filter((length) => length > 0)
        .map((length) => `, ${counted(length, 'source')}`);
      return [
        `- ${read(words)}${count.join('')}`,
        ...sourcesOf(numberedIn(words, sources)).flatMap(({ by, pages }) =>
          pages.map(
            ({ ref, notes }) =>
              `  - ${notes.map(({ number }) => String(number)).join(', ')}: ${placeOf({ by, ref })}`,
          ),
        ),
      ];
    })
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

/** An item of a stop, or a source of one: what the digested list says of it, and the words he knows it by. */
export interface Row {
  readonly listed: string;
  readonly read: string;
  readonly sources: ReadonlyArray<Row>;
}

/** What a stop shows, row by row, for `differencesOf` to hold against what it showed at another commit. */
export const rowsOf = (stop: Stop): ReadonlyArray<Row> => {
  const words = wordsOf(stop);
  return itemsOf(stop).map(({ listed, read, sources }) => ({
    listed,
    read: read(words),
    sources: numberedIn(words, sources).map(({ quote }) => ({
      listed: sourceSaid(quote.id),
      read: `${placeOf(quote)}, ${firstWords(quote.text)}`,
      sources: [],
    })),
  }));
};

/** The most of some places that stand in rising order. */
const rising = (places: ReadonlyArray<number>): ReadonlyArray<number> => {
  const longest = (runs: ReadonlyArray<ReadonlyArray<number>>) =>
    runs.reduce((one, other) => {
      if (other.length > one.length) return other;
      return one;
    }, []);
  const runs: Array<ReadonlyArray<number>> = [];
  for (const place of places)
    runs.push([...longest(runs.filter((run) => run.every((before) => before < place))), place]);
  return longest(runs);
};

/** The rows, one that stands twice told from the first. */
const told = (rows: ReadonlyArray<Row>): ReadonlyArray<Row> =>
  rows.map((row, at) => {
    const before = rows.slice(0, at).filter(({ listed }) => listed === row.listed).length;
    const again = ', again'.repeat(before);
    return { ...row, listed: `${row.listed}${again}`, read: `${row.read}${again}` };
  });

/** What is not the same in two lists of rows, a line each by the words he reads: none when they are one list. */
export const differencesOf = (
  before: ReadonlyArray<Row>,
  after: ReadonlyArray<Row>,
  within = '',
): ReadonlyArray<string> => {
  const [then, now] = [told(before), told(after)];
  const placeIn = (rows: ReadonlyArray<Row>, row: Row) =>
    rows.findIndex(({ listed }) => listed === row.listed);
  const gone = then.filter((row) => placeIn(now, row) < 0);
  const added = now.filter((row) => placeIn(then, row) < 0);
  const kept = now.filter((row) => placeIn(then, row) >= 0);
  const still = rising(kept.map((row) => placeIn(then, row)));
  const moved = kept.filter((row) => !still.includes(placeIn(then, row)));
  const alike = (row: Row) =>
    [gone, added].every((rows) => rows.some(({ read }) => read === row.read));
  const named = (row: Row) => {
    if (alike(row)) return `${row.read} (${row.listed})`;
    return row.read;
  };
  const whereNow = (row: Row) => {
    const at = placeIn(now, row);
    const above = now.slice(0, at).slice(-1);
    const below = now.slice(at + 1, at + 2);
    return [
      ...above.map(({ read }) => `after ${read}`),
      ...below.map(({ read }) => `before ${read}`),
    ].join(' and ');
  };
  return [
    ...gone.map((row) => `Taken away${within}: ${named(row)}`),
    ...added.map((row) => `Added${within}: ${named(row)}`),
    ...moved.map((row) => `Moved${within}: ${row.read}; it now stands ${whereNow(row)}`),
    ...kept.flatMap((row) =>
      then
        .filter(({ listed }) => listed === row.listed)
        .slice(0, 1)
        .flatMap(({ sources }) =>
          differencesOf(sources, row.sources, ` among the sources of ${row.read}`),
        ),
    ),
  ];
};
