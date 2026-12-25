import { Array as Arr, Data, DateTime, Option, Predicate, Schema } from 'effect';

import type { Quote } from '../../schema.ts';
import { frame } from '../../stops/frame.ts';
import first from './approved/first.json' with { type: 'json' };
import everyStop from './approved/frame.json' with { type: 'json' };
import long from './approved/long.json' with { type: 'json' };
import middle from './approved/middle.json' with { type: 'json' };
import last from './approved/to-come.json' with { type: 'json' };
import words from './approved/words.json' with { type: 'json' };
import { chapterOf, lineOf, partOf, quotationId, quotationOf, recordOf, verseOf } from './find.ts';
import { STOP_IDS } from './ids.ts';
import { stops } from './index.ts';
import { readingOf, typeset } from './read.ts';
import { differencesOf, outlineOf, readingViewOf, rowsOf, type Row } from './outline.ts';
import { verse, type Block, type Ground, type Ours, type Section, type Stop } from './stop.ts';

const matching = (pattern: RegExp) => Schema.String.check(Schema.isPattern(pattern));

/** A day of the calendar, as an ISO date gives it. */
const Day = matching(/^\d{4}-\d{2}-\d{2}$/).check(
  Schema.makeFilter((date) =>
    Option.exists(DateTime.make(date), (at) => DateTime.formatIsoDateUtc(at) === date),
  ),
);

/** A word of the owner: the question he was asked and when, what he answered, and the page he had read, as the commit served it. */
const Word = Schema.Struct({
  question: matching(/^q\d+$/),
  date: Day,
  asked: matching(/\S/),
  answered: matching(/\S/),
  page: matching(/^\/stops\//),
  commit: matching(/^[0-9a-f]{40}$/),
});
type Word = typeof Word.Type;

/** One text he approved: its name, the digest of its words as he read them, and the question whose answer it rests on. */
const Entry = Schema.Struct({
  text: Schema.String,
  digest: matching(/^[0-9a-f]{16}$/),
  word: Schema.String,
});

/** What the owner has approved: his words, and the texts they cover. */
const Store = Schema.Struct({ words: Schema.Array(Word), entries: Schema.Array(Entry) });
export type Store = typeof Store.Type;

/** Reads a store, and refuses one with a part of an entry or of a word missing. */
export const storeOf = Schema.decodeUnknownOption(Store);

/** The entries of `approved/` by the file each stands in, written by hand and by no code. */
export const approvedFiles: ReadonlyArray<{
  readonly file: string;
  readonly entries: Store['entries'];
}> = [
  { file: 'frame.json', entries: everyStop },
  { file: 'first.json', entries: first },
  { file: 'middle.json', entries: middle },
  { file: 'long.json', entries: long },
  { file: 'to-come.json', entries: last },
];

/** The store of `approved/`. */
export const approved: Store = Schema.decodeSync(Store)({
  words,
  entries: approvedFiles.flatMap(({ entries }) => entries),
});

/** The labels the view draws beside the words of the store, by why each is no text the owner approves. */
export const LABELS = {
  'names a control, by what a press of it does or did': [
    'Back to the text',
    'Close',
    'Copy link',
    'Link copied',
    'Link to …',
    'Next: stop',
    'Note …, …',
    'Open',
    'Previous:',
    'The link was not copied',
  ],
  'stands with a number the page works out': [
    '1 minute',
    '1 source',
    'Stop',
    'of',
    '… minutes',
    '… sources',
  ],
  'names a part of the page, or the document, to a screen reader or a tab': [
    'Sources of this paragraph',
    'The tour',
    '…, stop … of …',
  ],
  'names to the loader what it waits for': ['the stop'],
} as const;

/** What the page says of a stop while it comes, typed in `src/page` for all it fetches: why it is no text the owner approves. */
export const LOADING = {
  'tells a reader whether the stop he opened is on its way, here or not to be had': [
    'Fetching the stop.',
    'The stop loaded.',
    'The stop did not load.',
  ],
} as const;

/** The marks the view draws alone, by why each is no text the owner approves. */
export const MARKS = {
  'the link to a section, which its label names in words': ['§'],
} as const;

/** Words of ours, as against a pointer at the data's. */
export const isOurs = Predicate.or(Predicate.isTagged('Sentence'), Predicate.isTagged('Label'));

/**
 * A text of ours: its name, its words as a reader sees them, and what they rest on. One that a stop
 * draws from a record or the story is named by the field it stands in, and `field` says which.
 */
export interface Text {
  readonly name: string;
  readonly text: string;
  readonly grounds: ReadonlyArray<Ground>;
  readonly field: Option.Option<string>;
}

const textOf = (name: string, ours: Ours): Text => {
  if (ours._tag === 'Label') return { name, text: ours.text, grounds: [], field: Option.none() };
  return { name, text: ours.text, grounds: ours.grounds, field: Option.none() };
};

const numberedAs = (name: string, each: ReadonlyArray<Ours>) =>
  each.map((ours, at) => textOf(`${name}-${String(at + 1)}`, ours));

const quoting = (quotes: ReadonlyArray<Quote>): ReadonlyArray<Ground> =>
  Arr.dedupe(quotes.map((quote) => quotationId(quote))).map((quotation) => ({
    _tag: 'Quotation',
    quotation,
  }));

const titled = (record: string): ReadonlyArray<Text> =>
  Option.toArray(partOf(record, 'title')).map((title) => ({
    name: `record/${record}/title`,
    text: typeset(title),
    grounds: [],
    field: Option.some(`the record ${record}, its title`),
  }));

/** The text a section is headed by. */
export const headingOf = (id: string, heading: Section['heading']): ReadonlyArray<Text> => {
  if (heading._tag === 'Title') return titled(heading.record);
  if (heading._tag === 'Chapter')
    return Option.toArray(chapterOf(heading.chapter)).map(({ title }) => ({
      name: `story/${heading.chapter}/title`,
      text: title,
      grounds: [],
      field: Option.some(`the story’s chapter ${heading.chapter}, its title`),
    }));
  return [textOf(`${id}/heading`, heading)];
};

/** A verse or a quotation set by itself: a writer's words. */
const isQuoted = Predicate.or(Predicate.isTagged('Verse'), Predicate.isTagged('Pull'));

/** The texts of ours a block sets, as the stop draws them. */
export const blockTexts = (name: string, block: Block): ReadonlyArray<Text> => {
  if (block._tag === 'Joining') return numberedAs(name, block.sentences);
  if (isQuoted(block)) return [];
  const text = Option.toArray(readingOf(block)).map(({ runs }) =>
    runs.map((run) => run.text).join(''),
  );
  if (block._tag === 'Line')
    return Option.toArray(lineOf(block)).flatMap(({ quotes, scriptures }) =>
      text.map((each) => ({
        name: `story/${block.chapter}/line-${String(block.line)}`,
        text: each,
        grounds: [
          ...scriptures.map(({ ref }) => verse(block.chapter, block.line, ref)),
          ...quoting(quotes),
        ],
        field: Option.some(`the story’s chapter ${block.chapter}, its line ${String(block.line)}`),
      })),
    );
  const part = ({ Paragraph: 'paragraph', Standing: 'standing' } as const)[block._tag];
  return Option.toArray(recordOf(block.record)).flatMap(({ id, quotes, standing }) =>
    text.map((each) => ({
      name: `record/${id}/${part}`,
      text: each,
      grounds: quoting({ paragraph: quotes, standing }[part]),
      field: Option.some(`the record ${id}, its ${part}`),
    })),
  );
};

/**
 * Every text of ours of a stop, in the order it is read, one that it draws twice given once; last
 * its line, which the stop before it shows under Next.
 */
export const textsOf = (stop: Stop): ReadonlyArray<Text> => {
  const opening = Option.toArray(stop.opening);
  const each: ReadonlyArray<Text> = [
    ...opening.map(({ headline }) => textOf('headline', headline)),
    textOf('title', stop.title),
    ...opening.flatMap(({ standfirst }) => numberedAs('standfirst', standfirst)),
    ...[stop.picture].flatMap((picture) => {
      if (picture._tag === 'Wanted') return [];
      return [{ name: 'picture', text: picture.alt, grounds: [], field: Option.none() }];
    }),
    ...stop.facts.flatMap(({ name, value }, at) => {
      const row = `fact-${String(at + 1)}`;
      return [
        ...[name].flatMap((each) => {
          if (!isOurs(each)) return [];
          return [textOf(`${row}/name`, each)];
        }),
        ...[value].flatMap((each) => {
          if (!isOurs(each)) return [];
          return [textOf(`${row}/value`, each)];
        }),
      ];
    }),
    ...stop.sections.flatMap(({ id, heading, blocks }) => [
      ...headingOf(id, heading),
      ...blocks.flatMap((block, at) => blockTexts(`${id}/block-${String(at + 1)}`, block)),
    ]),
    ...stop.see.flatMap(titled),
    ...opening.map(({ line }) => textOf('line', line)),
  ];
  return Arr.dedupeWith(each, (one, other) => one.name === other.name).map((text) => ({
    ...text,
    name: `${stop.id}/${text.name}`,
  }));
};

/** What a stop shows and in what order, held as its words are: a pointer or a number changed waits as a word does. */
export const outlineTextOf = (stop: Stop): Text => ({
  name: `${stop.id}/shape`,
  text: outlineOf(stop),
  grounds: [],
  field: Option.none(),
});

/** The words of the view that stand on every stop. */
const framed: ReadonlyArray<Text> = Object.entries(frame).map(([name, text]) => ({
  name: `every-stop/${name}`,
  text,
  grounds: [],
  field: Option.none(),
}));

/** All the owner is asked to approve: the texts on every stop, then those each stop draws and its shape. */
export const texts: ReadonlyArray<Text> = [
  ...framed,
  ...stops.flatMap((stop) => [...textsOf(stop), outlineTextOf(stop)]),
];

/** The digest of a text's words, every letter, space and mark of them. */
export const digestOf = (text: string): string =>
  new Bun.CryptoHasher('sha256').update(text).digest('hex').slice(0, 16);

const Sealed = Schema.fromJsonString(
  Schema.Struct({
    word: Word,
    entries: Schema.Array(Schema.Struct({ file: Schema.String, ...Entry.fields })),
  }),
);

/**
 * One digest over a word of the owner and every entry resting on it, each with its file. The test
 * pins it for each question, so nothing can be put under an old word, taken from it or changed.
 */
export const sealOf = (word: Word, files = approvedFiles): string =>
  digestOf(
    Schema.encodeSync(Sealed)({
      word,
      entries: files.flatMap(({ file, entries }) =>
        entries
          .filter((entry) => entry.word === word.question)
          .map((entry) => ({ file, ...entry })),
      ),
    }),
  );

/** Whether a text is approved: it is as the owner read it, it has changed since, or he has approved no words of it. */
type State = Data.TaggedEnum<{
  Approved: { readonly word: Word };
  Changed: { readonly word: Word };
  Unapproved: {};
}>;
const State = Data.taggedEnum<State>();

/** The state of a text by a store. */
export const stateOf = (
  { name, text }: Pick<Text, 'name' | 'text'>,
  store: Store = approved,
): State =>
  Option.match(
    Option.flatMap(
      Arr.findFirst(store.entries, (entry) => entry.text === name),
      (entry) =>
        Option.map(
          Arr.findFirst(store.words, ({ question }) => question === entry.word),
          (word) => ({ word, same: entry.digest === digestOf(text) }),
        ),
    ),
    {
      onNone: () => State.Unapproved(),
      onSome: ({ word, same }) => {
        if (same) return State.Approved({ word });
        return State.Changed({ word });
      },
    },
  );

/** The names of the texts that are not approved as they stand. */
export const unapproved = (
  each: ReadonlyArray<Pick<Text, 'name' | 'text'>> = texts,
  store: Store = approved,
): ReadonlyArray<string> =>
  each.filter((text) => stateOf(text, store)._tag !== 'Approved').map(({ name }) => name);

const twice = (names: ReadonlyArray<string>) =>
  Arr.dedupe(names.filter((name, at) => names.indexOf(name) !== at));

/** What is wrong with a store: an entry for no text, one that rests on no word of the owner, or two of one name. */
export const storeProblems = (
  store: Store = approved,
  each: ReadonlyArray<Text> = texts,
): ReadonlyArray<string> => [
  ...store.entries
    .filter((entry) => !each.some(({ name }) => name === entry.text))
    .map((entry) => `${entry.text}: no such text`),
  ...store.entries
    .filter((entry) => !store.words.some(({ question }) => question === entry.word))
    .map((entry) => `${entry.text}: ${entry.word} is no word of the owner`),
  ...twice(store.entries.map(({ text }) => text)).map((name) => `${name}: approved twice`),
  ...twice(store.words.map(({ question }) => question)).map((name) => `${name}: two words`),
  ...twice(each.map(({ name }) => name)).map((name) => `${name}: two texts`),
];

const groundSaid = (ground: Ground): string => {
  if (ground._tag === 'Count') return `a count of the data, ${ground.count}: ${String(ground.is)}`;
  if (ground._tag === 'Quotation')
    return Option.match(quotationOf(ground.quotation), {
      onNone: () => `no quotation ${ground.quotation}`,
      onSome: ({ by, ref, text }) => `${by}, ${ref}: “${text}”`,
    });
  if (ground._tag === 'Verse')
    return Option.match(verseOf(ground), {
      onNone: () => `no verse ${ground.ref}`,
      onSome: ({ ref, text }) => `${ref}: “${text}”`,
    });
  return Option.match(partOf(ground.record, ground.part), {
    onNone: () => `no ${ground.part} of ${ground.record}`,
    onSome: () => `the record ${ground.record}, its ${ground.part}: “${ground.words}”`,
  });
};

const stateSaid = (state: State): string => {
  if (state._tag === 'Unapproved') return 'not approved';
  const { question, date, answered, page, commit } = state.word;
  const word = `${question}, ${date}, “${answered}”, of ${page} at ${commit.slice(0, 9)}`;
  if (state._tag === 'Changed') return `not approved: changed since ${word}`;
  return `approved: ${word}`;
};

const restsOf = (text: Text): ReadonlyArray<string> => {
  const bare = Option.match(text.field, {
    onNone: () => ['no record: it speaks of the page and asserts nothing of the sources'],
    onSome: () => ['no quotation of its own: it names what the record tells'],
  });
  const grounds = Arr.match(text.grounds, {
    onEmpty: () => bare,
    onNonEmpty: (each) => each.map(groundSaid),
  });
  return [
    ...Option.toArray(text.field).map((field) => `- Stands in ${field}`),
    ...grounds.map((ground) => `- Rests on ${ground}`),
  ];
};

const quotedRows = ({ text }: Text) => text.split('\n').map((row) => `> ${row}`);

const signedRows = (text: Text, store: Store) => [
  `- State: ${stateSaid(stateOf(text, store))}`,
  `- Digest: \`${digestOf(text.text)}\``,
  '',
];

const printed = (text: Text, store: Store): string =>
  [`### ${text.name}`, ...quotedRows(text), '', ...restsOf(text), ...signedRows(text, store)].join(
    '\n',
  );

/** What a stop showed at the commit that served the page of it the owner read. */
export interface Served {
  readonly word: Word;
  readonly rows: ReadonlyArray<Row>;
}

/** The last word of the owner for the page of a stop, if he has read one. */
export const wordForPage = (id: string, store: Store = approved): Option.Option<Word> =>
  Arr.findLast(store.words, ({ page }) => page === `/stops/${id}`);

/** Whether a stop shows what it did on the page he read, and if not, what changed. */
const sinceServed = (stop: Stop, { word, rows }: Served): ReadonlyArray<string> => {
  const page = `the page you read for ${word.question}, served at ${word.commit.slice(0, 9)}`;
  return Arr.match(differencesOf(rows, rowsOf(stop)), {
    onEmpty: () => [`- Same as ${page}`],
    onNonEmpty: (changes) => [
      `- Differs from ${page}:`,
      ...changes.map((change) => `  - ${change}`),
    ],
  });
};

const DIGESTED =
  'The digest covers the list below: the same stop, in the order it is read, by what it points at. It lists each paragraph’s sources in the order their numbers stand in its text; the page, and the view above, put them together by writer and page. Our words are not in it: each has its own digest above.';

/** A stop's shape: the reading view he reads it by, then the list its digest covers. */
const printedOutline = (
  stop: Stop,
  served: Readonly<Record<string, Served>>,
  store: Store,
): string => {
  const text = outlineTextOf(stop);
  return [
    `### ${text.name}`,
    '',
    'What the stop shows, from top to bottom. A number before a source is its note on the page.',
    '',
    readingViewOf(stop),
    '',
    DIGESTED,
    '',
    ...quotedRows(text),
    '',
    ...Option.toArray(Option.fromUndefinedOr(served[stop.id])).flatMap((then) =>
      sinceServed(stop, then),
    ),
    ...signedRows(text, store),
  ].join('\n');
};

/** The document the owner reads: what is not approved, then every text of ours with its grounds, state and digest, and whether each stop shows what it did on the page he read. */
export const documentOf = (
  store: Store = approved,
  served: Readonly<Record<string, Served>> = {},
): string => {
  const waiting = unapproved(texts, store);
  const part = (heading: string, each: ReadonlyArray<Text>) => [
    `## ${heading}\n`,
    ...each.map((text) => printed(text, store)),
  ];
  return [
    '# The words of the tour that are ours\n',
    `${String(texts.length)} texts, ${String(waiting.length)} of them not approved\n`,
    ...waiting.map((name) => `- ${name}`),
    '',
    ...part('On every stop', framed),
    ...stops.flatMap((stop) => [
      ...part(`Stop ${String(STOP_IDS.indexOf(stop.id) + 1)}: ${stop.title.text}`, textsOf(stop)),
      printedOutline(stop, served, store),
    ]),
  ].join('\n');
};

/** What is wrong with a document: a text of ours it leaves out or gives in other words, or a digest that is not of the words above it. */
export const documentProblems = (document: string): ReadonlyArray<string> => {
  const held = [
    ...document.matchAll(
      /^### (.+)\n(?:(?!### |> ).*\n)*((?:> .*\n)+)\n(?: *- (?!Digest).*\n)+- Digest: `(\w+)`$/gm,
    ),
  ].map(([, name = '', quoted = '', digest = '']) => ({
    name,
    text: quoted.trimEnd().replace(/^> /gm, ''),
    digest,
  }));
  return [
    ...texts
      .filter(({ name, text }) => !held.some((each) => each.name === name && each.text === text))
      .map(({ name }) => `${name}: not in the document as it stands`),
    ...held
      .filter(({ text, digest }) => digestOf(text) !== digest)
      .map(({ name }) => `${name}: the digest is of other words`),
  ];
};
