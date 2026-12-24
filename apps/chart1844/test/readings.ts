import { Array as Arr, Option, Predicate } from 'effect';

import {
  blockTexts,
  headingOf,
  isOurs,
  type LABELS,
  LOADING,
  type MARKS,
  texts,
  type Text,
} from '../src/data/stops/approval.ts';
import { chartElements, periods, story, toCome, witnesses, works } from '../src/data/index.ts';
import { quotationId } from '../src/data/stops/find.ts';
import { STOP_IDS, WORDS_QUOTED } from '../src/data/stops/ids.ts';
import { stops } from '../src/data/stops/index.ts';
import type { Block, Fact, Section, Stop } from '../src/data/stops/stop.ts';
import type { Moment, Quote } from '../src/schema.ts';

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

/** A mark that stands alone: a letter or a figure is none, and stands for nothing. */
const mark = (text: (typeof MARKS)[keyof typeof MARKS][number]): Parts =>
  [{ class: 'label', of: text, text } as const].filter((each) => !/[\p{L}\p{N}]/u.test(each.text));

const joined = (by: Mark, each: ReadonlyArray<Parts>): Parts =>
  each.flatMap((parts, at) => {
    if (at === 0) return parts;
    return [by, ...parts];
  });

const shortly = (by: string) => by.replace(/ \(.*$/, '');
/** The surname in a reckoner's name, or his initials where he signed no more. */
const surname = (who: string) => shortly(who).match(/^(?:[A-Z]\. ?)+$|\S+$/)?.[0] ?? '';
const writer = (by: string) => record('a writer', by);
const reference = (ref: string) => record('a reference', ref);
const references = (refs: ReadonlyArray<string>) => joined('; ', refs.map(reference));

const SEASONS: ReadonlyArray<string> = ['spring', 'summer', 'autumn', 'winter'];

/** A year: its season, if it has one of the four, its figures, and its era where it is not plain. */
const moment = ({ year, era, season }: Pick<Moment, 'year' | 'era' | 'season'>): string => {
  const figures = String(year);
  const dated = [
    [era === 'BC', `${figures} B.C.`],
    [era === 'AD' && year < 1000, `A.D. ${figures}`],
    [era === 'AD' && year >= 1000, figures],
  ] as const;
  return [
    ...SEASONS.filter((each) => each === season),
    ...dated.filter(([is]) => is).map(([, words]) => words),
  ].join(' ');
};

const recordOf = (id: string) =>
  [...witnesses, ...toCome, ...chartElements, ...periods].filter((each) => each.id === id);
const periodOf = (id: string) => periods.filter((each) => each.id === id);
const chapterOf = (id: string) => story.filter((each) => each.id === id);
const lineOf = (at: { readonly chapter: string; readonly line: number }) =>
  chapterOf(at.chapter).flatMap(({ lines }) => lines.slice(at.line, at.line + 1));

const quotations: ReadonlyArray<Quote> = [
  ...periods.flatMap(({ quotes, arithmetic, standing }) => [
    ...quotes,
    arithmetic.quote,
    ...standing.quotes,
  ]),
  ...[...witnesses, ...chartElements, ...toCome].flatMap(({ quotes }) => quotes),
  ...story.flatMap(({ lines }) => lines.flatMap(({ quotes }) => quotes)),
];
const quotationOf = (id: string) =>
  quotations.filter((quote) => quotationId(quote) === id).slice(0, 1);

/** The words a heading is, as the data has them. */
const headingWords = (heading: Section['heading']): ReadonlyArray<string> => {
  if (heading._tag === 'Title') return recordOf(heading.record).map(({ title }) => title);
  if (heading._tag === 'Chapter') return chapterOf(heading.chapter).map(({ title }) => title);
  return [heading.text];
};

/** The words a block sets as a paragraph, as the data has them, one for each text of it. */
const blockWords = (block: Block): ReadonlyArray<string> => {
  if (block._tag === 'Joining') return block.sentences.map(({ text }) => text);
  if (block._tag === 'Line') return lineOf(block).map(({ text }) => text);
  if (block._tag === 'Paragraph') return recordOf(block.record).map(({ depth }) => depth.paragraph);
  if (block._tag === 'Standing')
    return periodOf(block.record).map(({ standing }) => standing.summary);
  return [];
};

/** Words without what setting them in type changes: the curl of a quotation mark, and the stops of an era. */
const unset = (text: string) =>
  text
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\b(?:BC|B\.C)\./g, 'BC')
    .replace(/\bA\.D\. /g, 'AD ');

/** The shortest words between quotation marks that get the note of the quotation they are from. */
const A_PHRASE = 16;

const spoken = (text: string) => unset(text).toLowerCase();

/** The quotations a paragraph's phrases are from, each phrase in the first that has it, its own first. */
const phrased = (text: string, own: ReadonlyArray<Quote>): ReadonlyArray<Quote> =>
  [...unset(text).matchAll(/"([^"]+)"/g)]
    .map(([, phrase = '']) => phrase)
    .filter((phrase) => phrase.length >= A_PHRASE)
    .map((phrase) => spoken(phrase.replace(/[.,;]$/, '')))
    .flatMap((phrase) =>
      [...own, ...quotations].filter((quote) => spoken(quote.text).includes(phrase)).slice(0, 1),
    );

/** The quotations a paragraph rests on, by id: those its phrases are from, then the rest behind it. */
interface Resting {
  readonly phrases: ReadonlyArray<string>;
  readonly behind: ReadonlyArray<string>;
}
const restingOn = (
  words: string,
  own: ReadonlyArray<Quote>,
  shown: ReadonlyArray<Quote> = own,
): Resting => {
  const phrases = Arr.dedupe(phrased(words, own).map((quote) => quotationId(quote)));
  const behind = Arr.dedupe(shown.map((quote) => quotationId(quote)));
  return { phrases, behind: behind.filter((id) => !phrases.includes(id)) };
};

/** The quotations a block shows, by the record or the line it points at. */
const restingOf = (block: Block): ReadonlyArray<Resting> => {
  if (block._tag === 'Pull') return [{ phrases: [block.quotation], behind: [] }];
  if (block._tag === 'Line')
    return lineOf(block).map(({ text, quotes }) => restingOn(text, quotes));
  if (block._tag === 'Paragraph')
    return recordOf(block.record).map(({ depth, quotes }) =>
      restingOn(depth.paragraph, quotes, quotes.slice(0, block.quotations)),
    );
  if (block._tag === 'Standing')
    return periodOf(block.record).map(({ standing }) =>
      restingOn(standing.summary, standing.quotes),
    );
  return [];
};
const shownBy = (block: Block): ReadonlyArray<string> =>
  restingOf(block).flatMap(({ phrases, behind }) => [...phrases, ...behind]);

const A_MINUTE = 220;

/** The minutes the words of a stop take: its headings, paragraphs and verses, as the page draws them. */
export const minutesOf = (drawn: ReadonlyArray<string>): number =>
  Math.max(1, Math.round(drawn.flatMap((text) => text.match(/\S+/g) ?? []).length / A_MINUTE));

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
  works
    .filter(({ id }) => id === work)
    .flatMap(({ year }) => Option.toArray(Option.fromUndefinedOr(year)))
    .filter((year) => !ref.includes(String(year)))
    .map((year) => record('a year', String(year)));

/** What the live region may say of the stop, beside nothing. */
export const loading: ReadonlyArray<Known> = Object.values(LOADING)
  .flat()
  .map((text) => piece('stop-heard', 'text', label(text)));

/**
 * Every piece the data has a stop give at rest, as often as it gives it. `opened` says whether its
 * list of quotations is; `read` gives the minutes of each written stop, counted on its page.
 * `store` is the texts the approval store holds, approved or waiting: words of ours are taken from
 * it by name, and only where they are the data's own, so words that either does not hold are in no
 * piece. Nothing the page prints with makes a piece: a year, a name or a count is worked out here.
 */
export const knownOf = (
  stop: Stop,
  opened: boolean,
  read: ReadonlyMap<string, number>,
  store: ReadonlyArray<Pick<Text, 'name' | 'text'>> = texts,
): ReadonlyArray<Known> => {
  const held = (name: string): Parts =>
    store
      .filter((text) => text.name === name)
      .map(({ name: of, text }) => ({ class: 'text', of, text }));
  const as = (name: string, words: string): Parts =>
    held(name).filter((part) => !Predicate.isString(part) && unset(part.text) === unset(words));
  const own = (name: string, words: string) => as(`${stop.id}/${name}`, words);
  const minutesFor = (id: string) =>
    Option.toArray(Option.fromUndefinedOr(read.get(id))).flatMap(minutes);
  const every = (name: string) => held(`every-stop/${name}`);
  const order = Arr.dedupe(stop.sections.flatMap(({ blocks }) => blocks.flatMap(shownBy)));
  const place = STOP_IDS.indexOf(stop.id) + 1;
  const written = (number: number) =>
    stops.filter(({ id }) => number > 0 && STOP_IDS.indexOf(id) + 1 === number);

  const quoted = (ids: ReadonlyArray<string>) =>
    ids.flatMap((id) =>
      quotationOf(id).map((quote) => ({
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
      return lineOf(block)
        .flatMap(({ scriptures }) => scriptures.filter(({ ref }) => ref === block.ref).slice(0, 1))
        .flatMap(({ ref, text }) => [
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
    const behind = restingOf(block).flatMap((each) => each.behind);
    const notes = quoted(shownBy(block));
    const lead = (['behind', 'also'] as const)[Number(behind.length < notes.length)] ?? 'behind';
    const names = blockTexts(`${where}/block-${String(at + 1)}`, block).map(({ name }) => name);
    const refs = [block].flatMap((each) => {
      if (each._tag !== 'Line') return [];
      return Arr.dedupe(lineOf(each).flatMap(({ scriptures }) => scriptures.map(({ ref }) => ref)));
    });
    return [
      piece(where, 'text', joined(' ', Arr.zipWith(names, blockWords(block), own))),
      ...behind.slice(0, 1).map(() => piece(where, 'text', every(lead))),
      piece(where, 'text', references(refs)),
      ...notes.flatMap((each) => note(where, each)),
      ...sources(where, notes),
    ];
  };

  const section = ({ id, heading, blocks }: Section) => {
    const names = headingOf(id, heading).map(({ name }) => name);
    const title = Arr.zipWith(names, headingWords(heading), own).flat();
    return [
      piece(id, 'text', title),
      piece(id, 'text', mark('§')),
      piece(id, 'aria-label', label('Link to …', title)),
      ...blocks.flatMap((block, at) => blockPieces(id, block, at)),
    ];
  };

  const nameOf = ({ name }: Fact, row: string) => {
    if (isOurs(name)) return own(`${row}/name`, name.text);
    return periodOf(name.record).flatMap(({ reckonedBy }) => writer(surname(reckonedBy)));
  };
  const valueOf = ({ value }: Fact, row: string) => {
    if (isOurs(value)) return own(`${row}/value`, value.text);
    if (value._tag === 'References') return references(value.refs);
    return periodOf(value.record).flatMap(({ start, end }) => {
      const years = `${moment(start)} to ${moment(end)}`;
      return computed('years', `${years.charAt(0).toUpperCase()}${years.slice(1)}`);
    });
  };

  const quotation = ({ id, quote, number }: Noted) => [
    piece(id, '::marker', number),
    piece(id, 'text', record('a quotation', quote.text)),
    piece(id, 'text', joined(', ', [writer(quote.by), reference(quote.ref), ...yearOf(quote)])),
    piece(id, 'text', label('Back to the text')),
    piece(id, 'aria-label', label('Back to the text')),
    piece(id, 'text', label('Copy link')),
  ];

  const title = own('title', stop.title.text);
  const opening = Option.match(stop.opening, {
    onNone: () => [piece('stop-head', 'text', title)],
    onSome: ({ headline, standfirst }) => [
      piece('stop-head', 'text', own('headline', headline.text)),
      ...[stop.title]
        .filter(({ text }) => text !== headline.text)
        .map(() => piece('stop-head', 'text', title)),
      piece(
        'stop-head',
        'text',
        joined(
          ' ',
          standfirst.map(({ text }, at) => own(`standfirst-${String(at + 1)}`, text)),
        ),
      ),
    ],
  });
  const when = chapterOf(stop.chapter).flatMap(({ at }) =>
    Option.toArray(Option.fromUndefinedOr(at)),
  );
  const summary = (['Open', 'Close'] as const)[Number(opened)] ?? 'Open';

  return [
    piece(
      'page',
      'title',
      label('…, stop … of …', title, computed('place', place), computed('count', STOP_IDS.length)),
    ),
    piece('stop-head', 'text', label('Stop'), ' ', ...stopAt(place)),
    ...when.map(({ start }) => piece('stop-head', 'text', computed('years', moment(start)))),
    ...opening,
    piece('stop-head', 'text', minutesFor(stop.id)),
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
    piece(WORDS_QUOTED, 'text', computed('count', quoted(order).length), ' ', every('each')),
    piece(WORDS_QUOTED, '::after', label(summary)),
    ...quoted(order).flatMap(quotation),
    piece('stop-see', 'text', every('see')),
    ...stop.see.map((id) =>
      piece(
        'stop-see',
        'text',
        headingWords({ _tag: 'Title', record: id }).flatMap((words) =>
          own(`record/${id}/title`, words),
        ),
      ),
    ),
    piece('stop-ours', 'text', every('ours')),
    piece('stop-onward', 'aria-label', label('The tour')),
    ...written(place + 1).flatMap(({ id, title: named, opening: opens }) => [
      piece('stop-onward', 'text', label('Next: stop'), ' ', ...stopAt(place + 1)),
      piece('stop-onward', 'text', as(`${id}/title`, named.text)),
      piece(
        'stop-onward',
        'text',
        Option.toArray(opens).flatMap(({ line }) => as(`${id}/line`, line.text)),
        ' ',
        minutesFor(id),
        '.',
      ),
    ]),
    ...written(place - 1).map(({ id, title: named }) =>
      piece(
        'stop-onward',
        'text',
        label('Previous:'),
        ' ',
        computed('place', place - 1),
        '. ',
        as(`${id}/title`, named.text),
      ),
    ),
  ].filter(({ text }) => text !== '');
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
