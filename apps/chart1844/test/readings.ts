import { Array as Arr, Option, Predicate } from 'effect';

import {
  blockTexts,
  headingOf,
  isOurs,
  type LABELS,
  LOADING,
  texts,
  type Text,
} from '../src/data/stops/approval.ts';
import { stopWordsOf } from '../src/data/stops/cut.ts';
import { chapterOf, quotationOf, recordOf, verseOf } from '../src/data/stops/find.ts';
import { STOP_IDS, WORDS_QUOTED } from '../src/data/stops/ids.ts';
import { numbered } from '../src/data/stops/links.ts';
import { momentOf, quotationsOf, readingOf } from '../src/data/stops/read.ts';
import type { Block, Fact, Section, Stop } from '../src/data/stops/stop.ts';
import { shortName } from '../src/records/drawn-types.ts';
import { workOf } from '../src/records/whole.ts';
import type { Quote } from '../src/schema.ts';

/** Words a reader or a screen reader is given: the part of the stop they stand in, what gives them, and the words. */
export interface Piece {
  readonly where: string;
  readonly kind: string;
  readonly text: string;
}

/** The rules by which words are worked out from the data. */
const RULES = {
  place: 'the place of a stop, a note or a quotation in its list',
  count: 'how many there are of a thing',
  minutes: 'the minutes a stop takes to read',
  years: 'a year of a record with its season and era, or one to another',
} as const;

/** What stands between or around words, and is none. */
type Mark = ' ' | ', ' | '; ' | '. ' | '.' | '“' | '”';

/** Words of one class: a text the store holds, a record's, worked out, or a label; and which of them. */
interface Classed {
  readonly class: 'text' | 'record' | 'computed' | 'label';
  readonly of: string;
  readonly text: string;
}
type Parts = ReadonlyArray<Classed | Mark>;

/** A piece the data has a stop give, with the class of each of its words. */
export interface Known extends Piece {
  readonly parts: Parts;
}

const piece = (where: string, kind: string, ...parts: ReadonlyArray<Parts | Mark>): Known => {
  const each = parts.flat();
  const text = each.map((part) => {
    if (Predicate.isString(part)) return part;
    return part.text;
  });
  return { where, kind, parts: each, text: text.join('').trim() };
};

const computed = (rule: keyof typeof RULES, value: string | number): Parts => [
  { class: 'computed', of: RULES[rule], text: String(value) },
];
const record = (of: string, text: string): Parts => [{ class: 'record', of, text }];

type Lists = typeof LABELS & typeof LOADING;
type LabelText = Lists[keyof Lists][number];

/** A label of the shared lists, each "…" in it filled with what it stands for. */
const label = (text: LabelText, ...values: ReadonlyArray<Parts>): Parts =>
  text
    .split('…')
    .flatMap((words, at) => [
      { class: 'label', of: text, text: words } as const,
      ...values.slice(at, at + 1).flat(),
    ]);

const joined = (by: Mark, each: ReadonlyArray<Parts>): Parts =>
  each.flatMap((parts, at) => {
    if (at === 0) return parts;
    return [by, ...parts];
  });

const shortly = (by: string) => by.replace(/ \(.*$/, '');
const writer = (by: string) => record('a writer', by);
const reference = (ref: string) => record('a reference', ref);
const references = (refs: ReadonlyArray<string>) => joined('; ', refs.map(reference));

const minutes = (count: number): Parts => {
  if (count === 1) return label('1 minute');
  return label('… minutes', computed('minutes', count));
};
const sourceCount = (count: number): Parts => {
  if (count === 1) return label('1 source');
  return label('… sources', computed('count', count));
};
const stopAt = (number: number) => [
  computed('place', number),
  ' ' as const,
  label('of'),
  ' ' as const,
  computed('count', STOP_IDS.length),
];

/** The year a quotation's work was printed, where its reference does not give it. */
const yearOf = ({ work, ref }: Quote): ReadonlyArray<Parts> =>
  Option.toArray(Option.flatMap(workOf(work), ({ year }) => Option.fromUndefinedOr(year)))
    .filter((year) => !ref.includes(String(year)))
    .map((year) => record('a year', String(year)));

/** Whether a piece is no words: marks and spaces alone. */
export const isMarks = ({ text }: Piece): boolean => /^[\p{P}\s]*$/u.test(text);

/** What the live region may say of the stop, beside nothing. */
export const loading: ReadonlyArray<Known> = Object.values(LOADING)
  .flat()
  .map((text) => piece('stop-heard', 'text', label(text)));

/**
 * Every piece the data has a stop give at rest, as often as it gives it, but for marks alone.
 * `opened` says whether its list of quotations is. `store` is the texts the approval store holds,
 * approved or waiting: words of ours are taken from it by name, so words it does not hold are in
 * no piece.
 */
export const knownOf = (
  stop: Stop,
  opened: boolean,
  store: ReadonlyArray<Pick<Text, 'name' | 'text'>> = texts,
): ReadonlyArray<Known> => {
  const held = (name: string): Parts =>
    store
      .filter((text) => text.name === name)
      .map(({ name: of, text }) => ({ class: 'text', of, text }));
  const own = (name: string) => held(`${stop.id}/${name}`);
  const every = (name: string) => held(`every-stop/${name}`);
  const order = numbered(stop);
  const words = stopWordsOf(stop, (quote) => quote);

  const quoted = (ids: ReadonlyArray<string>) =>
    ids.flatMap((id) =>
      Option.toArray(quotationOf(id)).map((quote) => ({
        id,
        quote,
        number: computed('place', order.indexOf(id) + 1),
      })),
    );
  type Noted = ReturnType<typeof quoted>[number];

  const note = (where: string, { quote, number }: Noted) => [
    piece(where, 'text', number),
    piece(where, 'aria-label', label('Note …, …', number, writer(shortly(quote.by)))),
  ];

  const sources = (where: string, notes: ReadonlyArray<Noted>) => {
    if (notes.length === 0) return [];
    const quotes = notes.map(({ quote }) => quote);
    const writers = Arr.dedupe(quotes.map(({ by }) => by));
    const pages = Arr.dedupeWith(
      quotes,
      (one, other) => one.by === other.by && one.ref === other.ref,
    );
    return [
      piece(where, 'aria-label', label('Sources of this paragraph')),
      piece(where, 'text', sourceCount(notes.length)),
      ...writers.map((by) => piece(where, 'text', writer(shortly(by)))),
      ...pages.map(({ ref }) => piece(where, 'text', reference(ref))),
      ...notes.flatMap((each) => note(where, each)),
    ];
  };

  const blockPieces = (where: string, block: Block, at: number): ReadonlyArray<Known> => {
    if (block._tag === 'Verse')
      return Option.toArray(verseOf(block)).flatMap(({ ref, text }) => [
        piece(where, 'text', record('a verse', text)),
        piece(where, 'text', reference(ref)),
      ]);
    if (block._tag === 'Pull')
      return quoted([block.quotation]).flatMap((each) => [
        piece(where, 'text', '“', record('a quotation', each.quote.text), '”'),
        piece(where, 'text', writer(shortly(each.quote.by))),
        piece(where, 'text', ', ', reference(each.quote.ref)),
        ...note(where, each),
      ]);
    const { behind, refs } = Option.getOrThrow(readingOf(block));
    const notes = quoted(quotationsOf(block));
    const lead = (['behind', 'also'] as const)[Number(behind.length < notes.length)] ?? 'behind';
    const ours = blockTexts(`${where}/block-${String(at + 1)}`, block);
    return [
      piece(
        where,
        'text',
        joined(
          ' ',
          ours.map(({ name }) => own(name)),
        ),
      ),
      ...behind.slice(0, 1).map(() => piece(where, 'text', every(lead))),
      piece(where, 'text', references(refs)),
      ...notes.flatMap((each) => note(where, each)),
      ...sources(where, notes),
    ];
  };

  const section = ({ id, heading, blocks }: Section) => {
    const title = headingOf(id, heading).flatMap(({ name }) => own(name));
    return [
      piece(id, 'text', title),
      piece(id, 'aria-label', label('Link to …', title)),
      ...blocks.flatMap((block, at) => blockPieces(id, block, at)),
    ];
  };

  const nameOf = ({ name }: Fact, row: string) => {
    if (isOurs(name)) return own(`${row}/name`);
    return writer(shortName(Option.getOrThrow(recordOf(name.record)).who));
  };
  const valueOf = ({ value }: Fact, row: string) => {
    if (isOurs(value)) return own(`${row}/value`);
    if (value._tag === 'References') return references(value.refs);
    const { start, end } = Option.getOrThrow(Option.getOrThrow(recordOf(value.record)).span);
    const years = `${momentOf(start)} to ${momentOf(end)}`;
    return computed('years', `${years.charAt(0).toUpperCase()}${years.slice(1)}`);
  };

  const quotation = ({ id, quote, number }: Noted) => [
    piece(id, '::marker', number),
    piece(id, 'text', record('a quotation', quote.text)),
    piece(id, 'text', joined(', ', [writer(quote.by), reference(quote.ref), ...yearOf(quote)])),
    piece(id, 'text', label('Back to the text')),
    piece(id, 'aria-label', label('Back to the text')),
    piece(id, 'text', label('Copy link')),
  ];

  const opening = Option.match(stop.opening, {
    onNone: () => [piece('stop-head', 'text', own('title'))],
    onSome: ({ headline, standfirst }) => [
      piece('stop-head', 'text', own('headline')),
      ...[stop.title]
        .filter((title) => title.text !== headline.text)
        .map(() => piece('stop-head', 'text', own('title'))),
      piece(
        'stop-head',
        'text',
        joined(
          ' ',
          standfirst.map((_, at) => own(`standfirst-${String(at + 1)}`)),
        ),
      ),
    ],
  });
  const when = Option.flatMap(chapterOf(stop.chapter), ({ at }) => Option.fromUndefinedOr(at));
  const summary = (['Open', 'Close'] as const)[Number(opened)] ?? 'Open';

  return [
    piece(
      'page',
      'title',
      label(
        '…, stop … of …',
        own('title'),
        computed('place', words.number),
        computed('count', STOP_IDS.length),
      ),
    ),
    piece('stop-head', 'text', label('Stop'), ' ', ...stopAt(words.number)),
    ...Option.toArray(when).map(({ start }) =>
      piece('stop-head', 'text', computed('years', momentOf(start))),
    ),
    ...opening,
    piece('stop-head', 'text', minutes(words.minutes)),
    piece('stop-facts', 'text', every('glance')),
    ...stop.facts.flatMap((fact, at) => {
      const row = `fact-${String(at + 1)}`;
      return [
        piece('stop-facts', 'text', nameOf(fact, row)),
        piece('stop-facts', 'text', valueOf(fact, row)),
      ];
    }),
    ...stop.sections.flatMap(section),
    piece(WORDS_QUOTED, 'text', every('quoted')),
    piece(WORDS_QUOTED, 'text', computed('count', order.length), ' ', every('each')),
    piece(WORDS_QUOTED, '::after', label(summary)),
    ...quoted(order).flatMap(quotation),
    piece('stop-see', 'text', every('see')),
    ...stop.see.map((id) => piece('stop-see', 'text', own(`record/${id}/title`))),
    piece('stop-ours', 'text', every('ours')),
    piece('stop-onward', 'aria-label', label('The tour')),
    ...Option.toArray(words.next).flatMap((next) => [
      piece('stop-onward', 'text', label('Next: stop'), ' ', ...stopAt(next.number)),
      piece('stop-onward', 'text', held(`${next.id}/title`)),
      piece('stop-onward', 'text', held(`${next.id}/line`), ' ', minutes(next.minutes), '.'),
    ]),
    ...Option.toArray(words.previous).map(({ id, number }) =>
      piece(
        'stop-onward',
        'text',
        label('Previous:'),
        ' ',
        computed('place', number),
        '. ',
        held(`${id}/title`),
      ),
    ),
  ].filter((each) => !isMarks(each));
};

const sameAs = (one: Piece) => (other: Piece) =>
  one.where === other.where && one.kind === other.kind && one.text === other.text;

/** What a piece says of itself where the law fails: where it stands, what gives it, and its words. */
export const placed = ({ where, kind, text }: Piece): string => `${where}, ${kind}: ${text}`;

/** How a stop differs from the data: what it gives that is not known, or more often than it is, and what it leaves out. */
interface Strangers {
  readonly unknown: ReadonlyArray<string>;
  readonly missing: ReadonlyArray<string>;
}

/** The pieces a stop gives held against those the data has it give. */
export const strangers = (given: ReadonlyArray<Piece>, known: ReadonlyArray<Known>): Strangers => {
  const left = [...known];
  const unknown = given.filter((each) => {
    const at = left.findIndex(sameAs(each));
    if (at >= 0) left.splice(at, 1);
    return at < 0;
  });
  return { unknown: unknown.map(placed), missing: left.map(placed) };
};
