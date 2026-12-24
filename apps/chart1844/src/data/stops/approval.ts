import { Array as Arr, Data, Option, Predicate, Schema } from 'effect';

import { frame } from '../../stops/frame.ts';
import first from './approved/first.json' with { type: 'json' };
import everyStop from './approved/frame.json' with { type: 'json' };
import long from './approved/long.json' with { type: 'json' };
import middle from './approved/middle.json' with { type: 'json' };
import last from './approved/to-come.json' with { type: 'json' };
import words from './approved/words.json' with { type: 'json' };
import { partOf, quotationOf, verseOf } from './find.ts';
import { STOP_IDS } from './ids.ts';
import { stops } from './index.ts';
import type { Ground, Ours, Stop } from './stop.ts';

const matching = (pattern: RegExp) => Schema.String.check(Schema.isPattern(pattern));

/** A word of the owner: the question he was asked and when, what he answered, and the page he had read, as the commit served it. */
const Word = Schema.Struct({
  question: matching(/^q\d+$/),
  date: matching(/^\d{4}-\d{2}-\d{2}$/),
  asked: matching(/\S/),
  answered: matching(/\S/),
  page: matching(/^\/stops\//),
  commit: matching(/^[0-9a-f]{40}$/),
});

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

/** The store of `approved/`, which is written by hand and by no code. */
export const approved: Store = Schema.decodeSync(Store)({
  words,
  entries: [...everyStop, ...first, ...middle, ...long, ...last],
});

/** Words of ours, as against a pointer at the data's. */
export const isOurs = Predicate.or(Predicate.isTagged('Sentence'), Predicate.isTagged('Label'));

/** A text of ours: the name of its place, its words as a reader sees them, and what they rest on. */
export interface Text {
  readonly name: string;
  readonly text: string;
  readonly grounds: ReadonlyArray<Ground>;
}

const textOf = (name: string, ours: Ours): Text => {
  if (ours._tag === 'Label') return { name, text: ours.text, grounds: [] };
  return { name, text: ours.text, grounds: ours.grounds };
};

const numberedAs = (name: string, each: ReadonlyArray<Ours>) =>
  each.map((ours, at) => textOf(`${name}-${String(at + 1)}`, ours));

/** Every text of ours of a stop, in the order it is read; last its line, which the stop before it shows under Next. */
export const textsOf = (stop: Stop): ReadonlyArray<Text> => {
  const opening = Option.toArray(stop.opening);
  return [
    ...opening.map(({ headline }) => textOf('headline', headline)),
    textOf('title', stop.title),
    ...opening.flatMap(({ standfirst }) => numberedAs('standfirst', standfirst)),
    ...[stop.picture].flatMap((picture) => {
      if (picture._tag === 'Wanted') return [];
      return [{ name: 'picture', text: picture.alt, grounds: [] }];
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
      ...[heading].flatMap((each) => {
        if (!isOurs(each)) return [];
        return [textOf(`${id}/heading`, each)];
      }),
      ...blocks.flatMap((block, at) => {
        if (block._tag !== 'Joining') return [];
        return numberedAs(`${id}/block-${String(at + 1)}`, block.sentences);
      }),
    ]),
    ...opening.map(({ line }) => textOf('line', line)),
  ].map((each) => ({ ...each, name: `${stop.id}/${each.name}` }));
};

/** The words of the view that stand on every stop. */
const framed: ReadonlyArray<Text> = Object.entries(frame).map(([name, text]) => ({
  name: `every-stop/${name}`,
  text,
  grounds: [],
}));

/** Every text of ours in the tour: those on every stop, then each stop's own. */
export const texts: ReadonlyArray<Text> = [...framed, ...stops.flatMap(textsOf)];

/** The digest of a text's words, every letter, space and mark of them. */
export const digestOf = (text: string): string =>
  new Bun.CryptoHasher('sha256').update(text).digest('hex').slice(0, 16);

/** Whether a text is approved: it is as the owner read it, it has changed since, or he has approved no words of it. */
type State = Data.TaggedEnum<{
  Approved: { readonly word: typeof Word.Type };
  Changed: { readonly word: typeof Word.Type };
  Unapproved: {};
}>;
const State = Data.taggedEnum<State>();

/** The state of a text by a store. */
export const stateOf = ({ name, text }: Text, store: Store = approved): State =>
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
  each: ReadonlyArray<Text> = texts,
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

const printed = (text: Text, store: Store): string => {
  const grounds = Arr.match(text.grounds, {
    onEmpty: () => ['no record: it speaks of the page and asserts nothing of the sources'],
    onNonEmpty: (each) => each.map(groundSaid),
  });
  return [
    `### ${text.name}`,
    `> ${text.text}`,
    '',
    ...grounds.map((ground) => `- Rests on ${ground}`),
    `- State: ${stateSaid(stateOf(text, store))}`,
    `- Digest: \`${digestOf(text.text)}\``,
    '',
  ].join('\n');
};

/** The document the owner reads: what is not approved, then every text of ours with its grounds, state and digest. */
export const documentOf = (store: Store = approved): string => {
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
    ...stops.flatMap((stop) =>
      part(`Stop ${String(STOP_IDS.indexOf(stop.id) + 1)}: ${stop.title.text}`, textsOf(stop)),
    ),
  ].join('\n');
};

/** What is wrong with a document: a text of ours it leaves out or gives in other words, or a digest that is not of the words above it. */
export const documentProblems = (document: string): ReadonlyArray<string> => {
  const held = [
    ...document.matchAll(/^### (.+)\n> (.*)\n\n(?:- (?!Digest).*\n)+- Digest: `(\w+)`$/gm),
  ].map(([, name = '', text = '', digest = '']) => ({ name, text, digest }));
  return [
    ...texts
      .filter(({ name, text }) => !held.some((each) => each.name === name && each.text === text))
      .map(({ name }) => `${name}: not in the document as it stands`),
    ...held
      .filter(({ text, digest }) => digestOf(text) !== digest)
      .map(({ name }) => `${name}: the digest is of other words`),
  ];
};
