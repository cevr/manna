import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, test } from 'bun:test';
import { Effect, FileSystem, Option, Predicate } from 'effect';
import { it } from 'effect-bun-test';

import {
  LABELS,
  MARKS,
  approved,
  approvedFiles,
  digestOf,
  documentOf,
  documentProblems,
  isOurs,
  sealOf,
  outlineTextOf,
  stateOf,
  storeOf,
  storeProblems,
  texts,
  textsOf,
  unapproved,
  wordForPage,
  type Store,
  type Text,
} from './approval.ts';
import { notesOf } from '../../stops/words.ts';
import { stopWordsOf } from './cut.ts';
import { first } from './first.ts';
import { stops } from './index.ts';
import { oursOf, pointersResolve } from './law.ts';
import { differencesOf, outlineOf, readingViewOf, rowsOf } from './outline.ts';
import {
  label,
  line,
  paragraph,
  pull,
  said,
  type Block,
  type Ours,
  type Section,
  type Stop,
} from './stop.ts';

/** The texts that wait for the owner's word today: a new text joins them, and only his word takes one off. */
const WAITING = [
  'the-seven-times/line',
  'the-seven-times/shape',
  'the-great-jubilee/fact-1/name',
  'the-great-jubilee/story/great-jubilee/title',
  'the-great-jubilee/story/great-jubilee/line-0',
  'the-great-jubilee/record/jubilee-miller/title',
  'the-great-jubilee/record/jubilee-miller/paragraph',
  'the-great-jubilee/story/great-jubilee/line-2',
  'the-great-jubilee/record/jubilee-1844/title',
  'the-great-jubilee/record/jubilee-1844/paragraph',
  'the-great-jubilee/afterwards/heading',
  'the-great-jubilee/record/jubilee-1844/standing',
  'the-great-jubilee/shape',
];

/**
 * The seal of each word of the owner, over the word and every entry resting on it. A word once
 * answered is closed: its seal is never replaced, and a changed text waits for a new word.
 */
const SEALS = { q275: 'fad8dd4bb9ac02b6' };

const stop = Option.getOrThrow(Option.fromUndefinedOr(first[0]));
const opening = Option.getOrThrow(stop.opening);
const word = Option.getOrThrow(Option.fromUndefinedOr(approved.words[0]));
const entry = Option.getOrThrow(Option.fromUndefinedOr(approved.entries[0]));

/** All that entering a word of the owner changes: the files of `approved/`, and the two lists above. */
interface Approvals {
  readonly words: Store['words'];
  readonly files: typeof approvedFiles;
  readonly seals: Readonly<Record<string, string>>;
  readonly waiting: ReadonlyArray<string>;
}

const today: Approvals = {
  words: approved.words,
  files: approvedFiles,
  seals: SEALS,
  waiting: WAITING,
};

const storeIn = ({ words, files }: Approvals): Store => ({
  words,
  entries: files.flatMap(({ entries }) => entries),
});

/** The words of the owner whose seal is not the one pinned, each with the seal it has. */
const sealProblems = ({ words, files, seals }: Approvals): ReadonlyArray<string> =>
  words
    .filter((each) => seals[each.question] !== sealOf(each, files))
    .map((each) => `${each.question}: ${sealOf(each, files)} is not its pinned seal`);

/** A made-up word for some texts of one stop, of that stop's page. */
const wordFor = ([name = '']: ReadonlyArray<string>) => ({
  ...word,
  question: 'q9999',
  asked: 'Is this approved?',
  answered: 'Yes',
  page: `/stops/${name.split('/')[0]}`,
});

const read = documentOf(storeIn(today));

/** README, steps 1 and 2: his word joins `words.json`, and each text he read joins its file by the digest in the document. */
const entered = (names: ReadonlyArray<string>): Approvals => {
  const newWord = wordFor(names);
  const digestIn = (name: string) =>
    Option.getOrThrow(
      Option.fromUndefinedOr(read.split(`### ${name}\n`)[1]?.match(/- Digest: `(\w+)`/)?.[1]),
    );
  return {
    ...today,
    words: [...today.words, newWord],
    files: today.files.map(({ file, entries }) => ({
      file,
      entries: [
        ...entries,
        ...names
          .filter(() => file === 'first.json')
          .map((text) => ({ text, digest: digestIn(text), word: newWord.question })),
      ],
    })),
  };
};

/** README, steps 3 and 4: the seal the law asks for is pinned, and what he approved waits no more. */
const closed = (names: ReadonlyArray<string>): Approvals => {
  const open = entered(names);
  const newWord = wordFor(names);
  return {
    ...open,
    seals: { ...open.seals, [newWord.question]: sealOf(newWord, open.files) },
    waiting: open.waiting.filter((name) => !names.includes(name)),
  };
};

/** What waits, as he may answer it: each text by itself, or all of a stop at once. */
const ANSWERS = [
  ...WAITING.map((name) => [name]),
  ...stops.map(({ id }) => WAITING.filter((name) => name.startsWith(`${id}/`))),
].filter((names) => names.length > 0);

/** The approvals as they stand, and as each of those answers would leave them: the laws hold in all. */
const STORES = [today, ...ANSWERS.map(closed)];

const STOP_FOUR = {
  'the-seven-times/line': '033d7b3e331a4e8f',
  'the-seven-times/shape': 'bfc2cd52163103db',
} as const;

/** A store with what still waits of stop 4, its line and its shape, approved in it, for the law alone. */
const stopFourIn = (store: Store): Store => ({
  ...store,
  entries: [
    ...store.entries,
    ...Object.entries(STOP_FOUR)
      .filter(([text]) => !store.entries.some((each) => each.text === text))
      .map(([text, digest]) => ({ text, digest, word: word.question })),
  ],
});
const withStopFour = stopFourIn(approved);

/** The word a text rests on in a store. */
const wordUnder = (name: string, store: Store) =>
  store.words.find(
    ({ question }) => store.entries.find(({ text }) => text === name)?.word === question,
  );

/** A text with one character changed at its start, middle or end, one added, and one taken away. */
const changesOf = (text: string): ReadonlyArray<string> =>
  [
    ...[0, Math.floor(text.length / 2), text.length - 1].map(
      (at) => `${text.slice(0, at)}#${text.slice(at + 1)}`,
    ),
    `${text} `,
    `${text}.`,
    text.slice(1),
    text.slice(0, -1),
    `${text}\u00a0`,
    text.replace(' ', '\u00a0'),
  ].filter((changed) => changed !== text);

/** A string of a source file, with the code on either side of it. */
interface Literal {
  readonly text: string;
  readonly before: string;
  readonly after: string;
}

/** The strings of a source file, its types and comments taken off, each value put into one written as "…". */
const literalsOf = (path: string, source: string): ReadonlyArray<Literal> => {
  const inner: string[] = [];
  const loaders = { true: 'tsx', false: 'ts' } as const;
  const code = new Bun.Transpiler({ loader: loaders[`${path.endsWith('.tsx')}`] })
    .transformSync(source)
    .replace(/\$\{([^{}]*)\}/g, (_, value: string) => {
      inner.push(value);
      return '…';
    });
  expect(code).not.toContain('${');
  return [code, ...inner].flatMap((each) =>
    [...each.matchAll(/(["'`])((?:(?!\1)[^\\]|\\[^])*)\1/g)].map((found) => ({
      text: found[2] ?? '',
      before: each.slice(0, found.index),
      after: each.slice(found.index + found[0].length),
    })),
  );
};

const WIRING = /(?:\b(?:class|id|href|rel)|"aria-(?:labelledby|expanded|busy)"): $/;
const SHOWN = /(?:\b(?:title|alt|label|placeholder|content)|"aria-[\w-]+"|children): (?:\[\s*)?$/;

/** The calls that take a selector. */
const SELECTS = /\.(?:querySelector|querySelectorAll|closest|matches)\($/;
/** A selector as a string alone gives it away: a class, an id or an attribute, with no space in it but before `li`. */
const SELECTOR = /^[.#[][\w-]\S*(?: li)?$/;

/** Whether a string can be words a reader meets, and not a name the code goes by. */
const isShown = ({ text, before, after }: Literal): boolean => {
  if (!/\p{L}/u.test(text)) return false;
  if (WIRING.test(before) || /[!=]== $/.test(before) || after.startsWith(':')) return false;
  if (SELECTS.test(before) || SELECTOR.test(text)) return false;
  if (/\bTaggedStruct\($/.test(before) && /^\p{L}+$/u.test(text)) return false;
  const alone = /\n\s*$/.test(before) && /^,?\n/.test(after) && /^[\p{L}\p{P}]+$/u.test(text);
  return SHOWN.test(before) || alone || /\s|^\p{Lu}/u.test(text);
};

/** Every string of a stylesheet with its escapes read, and the sheet around it with its addresses, comments and strings blanked. */
const sheetLiteralsOf = (sheet: string): ReadonlyArray<Literal> => {
  const inside =
    /(?<![\w-])url\(\s*(?!["'\s])(?:[^)\\]|\\[^])*(?:\)|$)|\/\*[^]*?(?:\*\/|$)|(["'])((?:(?!\1)[^\\]|\\[^])*)(?:\1|$)/gi;
  const bare = sheet.replace(inside, (found) =>
    found.replace(/^(url\()?([^]*?)(\))?$/i, (_, open = '', within: string, close = '') =>
      [open, ' '.repeat(within.length), close].join(''),
    ),
  );
  return [...sheet.matchAll(inside)]
    .filter(([whole]) => /^["']/.test(whole))
    .map((found) => ({
      text: (found[2] ?? '')
        .replace(/\\([0-9a-f]{1,6})\s?/gi, (_, hex: string) =>
          String.fromCodePoint(Number.parseInt(hex, 16)),
        )
        .replace(/\\\n/g, '')
        .replace(/\\([^])/g, '$1'),
      before: bare.slice(0, found.index),
      after: bare.slice(found.index + found[0].length),
    }));
};

/** The strings of a stylesheet that are no words, each by what it is. Any other with a letter in it is read as words. */
const NO_WORDS = {
  'empty, or marks and figures alone': ({ text }) => !/\p{L}/u.test(text),
  'the value a selector matches an attribute with': ({ before, after }) =>
    /\[[\w-]+[~|^$*]?=$/.test(before) && /^(?: [is])?\]/.test(after),
  'the address of a file': ({ before }) => /\burl\(\s*$/.test(before),
  'the format of a font file': ({ before }) => /\)\s*format\(\s*$/.test(before),
  'the name of a font': ({ before }) => /[;{}]\s*font(?:-family)?\s*:[^;{}]*$/.test(before),
  'the name of a font in a list a custom property keeps, which ends in a generic family': ({
    before,
    after,
  }) =>
    /[;{}]\s*--[\w-]+\s*:(?:[\w\s-]*,)*\s*$/.test(before) &&
    /^\s*,(?:[\w\s-]*,)*\s*(?:sans-serif|serif|monospace)\s*[;}]/.test(after),
} satisfies Readonly<Record<string, (literal: Literal) => boolean>>;

/** The reasons of a list that give none. */
const unreasoned = (
  reasons: Readonly<Record<string, ReadonlyArray<string>>>,
): ReadonlyArray<string> => Object.keys(reasons).filter((reason) => !/\p{L}/u.test(reason));

/** The words a file of the view holds that are no text of the store: in its strings, or set by its sheet. */
const strangersIn = (path: string, source: string): ReadonlyArray<string> => {
  const known = new Set(texts.map(({ text }) => text));
  const drawn = [
    ...[source]
      .filter(() => path.endsWith('.css'))
      .flatMap(sheetLiteralsOf)
      .filter((literal) => !Object.values(NO_WORDS).some((rule) => rule(literal)))
      .map(({ text }) => text),
    ...[source]
      .filter(() => !path.endsWith('.css'))
      .flatMap((code) => literalsOf(path, code))
      .filter(isShown)
      .map(({ text }) => text),
  ];
  return drawn.map((text) => text.trim()).filter((text) => /\p{L}/u.test(text) && !known.has(text));
};

const reworded = (ours: Ours, from: string, to: string): Ours => {
  const text = ours.text.replace(from, to);
  if (ours._tag === 'Label') return label(text);
  return said(text, ...ours.grounds);
};
const headed = (from: string, to: string) => (section: Section) => {
  const { heading } = section;
  if (!isOurs(heading)) return section;
  return { ...section, heading: reworded(heading, from, to) };
};
const valued = (from: string, to: string): Stop['facts'] =>
  stop.facts.map((fact) => {
    if (!isOurs(fact.value)) return fact;
    return { ...fact, value: reworded(fact.value, from, to) };
  });

describe('what the owner has approved', () => {
  test('every text of ours he read is approved, and the ones that wait are these', () => {
    expect(unapproved()).toEqual(WAITING);
    expect(storeProblems()).toEqual([]);
    for (const each of STORES) {
      expect(unapproved(texts, storeIn(each))).toEqual(each.waiting);
      expect(storeProblems(storeIn(each))).toEqual([]);
    }
  });

  test('no text of ours is left out of the reading', () => {
    const known = (each: ReadonlyArray<Pick<Text, 'text'>>) => each.map(({ text }) => text).sort();
    for (const each of stops) {
      const typed = textsOf(each).filter(({ field }) => Option.isNone(field));
      expect(known(typed)).toEqual(known(oursOf(each)));
    }
    const joined: Stop = {
      ...stop,
      picture: { _tag: 'Plate', plate: 'baruch', alt: 'Baruch in prison' },
      sections: [
        {
          id: 'planted',
          heading: label('More'),
          blocks: [{ _tag: 'Joining', sentences: [said('He wrote.'), said('He waited.')] }],
        },
      ],
    };
    expect(unapproved(textsOf(joined), withStopFour)).toEqual([
      'the-seven-times/picture',
      'the-seven-times/planted/heading',
      'the-seven-times/planted/block-1-1',
      'the-seven-times/planted/block-1-2',
    ]);
  });

  test('what the view is given to draw is held as it is drawn', () => {
    for (const each of stops) {
      const { title, headline, sections, see, next } = stopWordsOf(each, (quote) => quote);
      const drawn = [
        title,
        headline,
        ...sections.flatMap(({ heading, blocks }) => [
          heading,
          ...blocks.flatMap((block) => {
            if (block._tag !== 'Passage') return [];
            return [block.runs.map(({ text }) => text).join('')];
          }),
        ]),
        ...see.map((record) => record.title),
      ];
      const held = textsOf(each).map(({ text }) => text);
      expect(drawn.filter((text) => !held.includes(text))).toEqual([]);
      const ahead = Option.toArray(next).flatMap((at) => [at.title, ...Option.toArray(at.line)]);
      expect(ahead.filter((text) => !texts.some((other) => other.text === text))).toEqual([]);
    }
  });

  test('one character changed in any approved text makes that text, and no other, unapproved', () => {
    for (const each of STORES) {
      const store = stopFourIn(storeIn(each));
      expect(texts.length - unapproved(texts, store).length).toBe(store.entries.length);
    }
    const waiting = unapproved(texts, withStopFour);
    const held = texts.filter(({ name }) => !waiting.includes(name));
    for (const { name, text } of held)
      for (const changed of changesOf(text)) {
        const each = texts.map((other) => {
          if (other.name !== name) return other;
          return { ...other, text: changed };
        });
        expect(unapproved(each, withStopFour).filter((at) => !waiting.includes(at))).toEqual([
          name,
        ]);
      }
  });

  test('a change made in the stop is found where it is made', () => {
    const planted: ReadonlyArray<readonly [string, Partial<Stop>]> = [
      [
        'headline',
        {
          opening: Option.some({
            ...opening,
            headline: reworded(opening.headline, 'Seven', 'seven'),
          }),
        },
      ],
      [
        'standfirst-2',
        {
          opening: Option.some({
            ...opening,
            standfirst: opening.standfirst.map((each) => ({
              ...each,
              text: each.text.replace('1843', '1844'),
            })),
          }),
        },
      ],
      [
        'line',
        {
          opening: Option.some({
            ...opening,
            line: { ...opening.line, text: opening.line.text.replace('it,', 'it') },
          }),
        },
      ],
      ['title', { title: reworded(stop.title, 'seven times', 'seven  times') }],
      ['fact-2/value', { facts: valued('years:', 'years;') }],
      ['edson/heading', { sections: stop.sections.map(headed('Edson begins', 'Edson begin')) }],
    ];
    for (const [name, change] of planted)
      expect(unapproved(textsOf({ ...stop, ...change }), withStopFour)).toEqual([
        `the-seven-times/${name}`,
      ]);
  });

  test('a text whose words changed says which word of his it had', () => {
    const changed = { name: entry.text, text: 'At a glance.' };
    expect(stateOf(changed)).toEqual(expect.objectContaining({ _tag: 'Changed', word }));
  });
});

/** The keys of a stop that its shape leaves out: words, what they rest on, and what no reader is shown. */
const NOT_OUTLINED = ['_tag', 'text', 'grounds', 'alt', 'shows', 'covered'];

/** Every list one entry shorter, or with two neighbours changed about, but for sentences, whose order their own entries hold. */
const movesOf = (list: ReadonlyArray<unknown>): ReadonlyArray<ReadonlyArray<unknown>> => [
  ...list.map((_, at) => list.filter((_each, other) => other !== at)),
  ...list.slice(1).flatMap((next, at) => {
    if (Predicate.isTagged(next, 'Sentence')) return [];
    return [[...list.slice(0, at), next, list[at], ...list.slice(at + 2)]];
  }),
];

/** A value of a stop with each pointer, number and flag in it changed alone, and each list moved about. */
const variantsOf = <A>(value: A): ReadonlyArray<unknown> => {
  if (Predicate.isString(value)) return [`${value}-x`];
  if (Predicate.isNumber(value)) return [value + 1];
  if (Predicate.isBoolean(value)) return [!value];
  if (Option.isOption(value))
    return Option.match(value, {
      onNone: () => [],
      onSome: (held) => [Option.none(), ...variantsOf(held).map(Option.some)],
    });
  if (Array.isArray(value))
    return [
      ...movesOf(value),
      ...value.flatMap((each, at) => variantsOf(each).map((changed) => value.with(at, changed))),
    ];
  if (!Predicate.isObject(value)) return [];
  return Object.entries(value)
    .filter(([key]) => !NOT_OUTLINED.includes(key))
    .flatMap(([key, held]) => variantsOf(held).map((changed) => ({ ...value, [key]: changed })));
};

/** Stop 4 with the blocks of one section changed. */
const blocked = (id: string, change: (blocks: ReadonlyArray<Block>) => ReadonlyArray<Block>) => ({
  ...stop,
  sections: stop.sections.map((section) => {
    if (section.id !== id) return section;
    return { ...section, blocks: change(section.blocks) };
  }),
});

describe('the shape of a stop', () => {
  const shown = (changed: Stop, store = withStopFour) =>
    unapproved([outlineTextOf(changed)], store);

  test('once approved waits again when what the stop points at changes, and is named', () => {
    const edson = 'arsh-may-1-1856-page-18-5-although-there-may-still';
    const planted = {
      'a fourth quotation': blocked('edson', () => [paragraph('2520-edson', 4)]),
      'another record': blocked('edson', () => [paragraph('2520-snow', 3)]),
      'two blocks changed about': blocked('miller', (blocks) => blocks.toReversed()),
      'a block taken away': blocked('miller', (blocks) => blocks.slice(1)),
      'a block added': blocked('edson', (blocks) => [...blocks, line('seven-times', 4)]),
      'another quotation set large': blocked('snow', ([told]) => [
        ...Option.toArray(Option.fromUndefinedOr(told)),
        pull(edson),
      ]),
    } satisfies Readonly<Record<string, Stop>>;
    for (const each of STORES) {
      const store = stopFourIn(storeIn(each));
      const under = wordUnder('the-seven-times/shape', store);
      expect(shown(stop, store)).toEqual([]);
      for (const [plant, changed] of Object.entries(planted)) {
        expect([plant, shown(changed, store)]).toEqual([plant, ['the-seven-times/shape']]);
        expect(stateOf(outlineTextOf(changed), store)).toEqual(
          expect.objectContaining({ _tag: 'Changed', word: under }),
        );
      }
    }
  });

  test('lists the quotations of each block that the page draws, in the order it draws them', () => {
    for (const each of stops) {
      const { sections, quotations } = stopWordsOf(each, (quote) => quote);
      const drawn = sections.flatMap(({ blocks }) =>
        blocks.flatMap((block) => {
          if (block._tag === 'Verse') return [];
          if (block._tag === 'Pull') return [block.note];
          return notesOf(block);
        }),
      );
      expect([...outlineOf(each).matchAll(/ \(([\w-]+)\)$/gm)].map(([, id]) => id)).toEqual(
        drawn.map((at) => quotations[at]?.id),
      );
    }
  });

  test('holds every pointer and number a stop has, one by one, or the law refuses it', () => {
    for (const { id, ...rest } of stops) {
      const outline = outlineOf({ id, ...rest });
      const same = variantsOf(rest)
        .map((changed): Stop => ({ id, ...rest, ...Object(changed) }))
        .filter((changed) => outlineOf(changed) === outline && !pointersResolve(changed).length);
      expect(same).toEqual([]);
    }
  });

  test('is not changed by words of ours, or by what no reader is shown', () => {
    const { standfirst, headline } = opening;
    const other: Stop = {
      ...stop,
      title: label('Seven'),
      covered: [],
      opening: Option.some({
        headline: label(`${headline.text}.`),
        standfirst: standfirst.map(({ text }) => said(`${text} `)),
        line: said('One warning.'),
      }),
      facts: stop.facts.map((fact) => {
        if (!isOurs(fact.name)) return fact;
        return { ...fact, name: label('A name') };
      }),
      sections: stop.sections.map((section) => ({ ...section, heading: label('A heading') })),
    };
    expect(outlineOf(other)).toBe(outlineOf(stop));
  });
});

describe('the store of approvals', () => {
  const withEntry = (planted: Store['entries'][number]): Store => ({
    ...approved,
    entries: [...approved.entries, planted],
  });

  test('refuses an entry for a text that is not there, and two for one text', () => {
    expect(storeProblems(withEntry({ ...entry, text: 'the-seven-times/hiram/heading' }))).toEqual([
      'the-seven-times/hiram/heading: no such text',
    ]);
    expect(storeProblems(withEntry(entry))).toEqual([`${entry.text}: approved twice`]);
  });

  test("refuses an entry without the owner's word, which approves nothing", () => {
    const store = { words: [], entries: [entry] };
    expect(storeProblems(store)).toEqual([`${entry.text}: q275 is no word of the owner`]);
    expect(unapproved(texts, store).length).toBe(texts.length);
    const { word: _, ...bare } = entry;
    expect(storeOf({ ...approved, entries: [bare] })).toEqual(Option.none());
    for (const part of Object.keys(word)) {
      const lacking = { ...word, [part]: '' };
      expect(storeOf({ words: [lacking], entries: [] })).toEqual(Option.none());
    }
    expect(Option.isSome(storeOf(approved))).toBe(true);
  });

  test('refuses a word given on no day of the calendar', () => {
    for (const date of ['2026-99-99', '2026-02-30', '2026-13-01', '2026-12-00', '24-12-2026'])
      expect(storeOf({ words: [{ ...word, date }], entries: [] })).toEqual(Option.none());
  });

  test('is closed under each word: nothing resting on one is changed, added, taken away or moved', () => {
    expect(Object.keys(SEALS)).toEqual(approved.words.map(({ question }) => question));
    for (const each of STORES) expect(sealProblems(each)).toEqual([]);
    for (const { files } of STORES) {
      const from = (file: string, change: (entries: Store['entries']) => Store['entries']) =>
        files.map((each) => {
          if (each.file !== file) return each;
          return { ...each, entries: change(each.entries) };
        });
      const planted = { ...entry, text: 'the-seven-times/planted' };
      const last = files
        .flatMap(({ file, entries }) => entries.filter(() => file === 'first.json'))
        .filter((each) => each.word === word.question)
        .slice(-1);
      const opened = [
        from('first.json', ([head = entry, ...rest]) => [
          { ...head, digest: digestOf('Seven times') },
          ...rest,
        ]),
        from('first.json', (entries) => [...entries, planted]),
        from('to-come.json', () => [planted]),
        from('first.json', (entries) => entries.slice(1)),
        files.map(({ file, entries }) => {
          if (file === 'first.json')
            return { file, entries: entries.filter((each) => !last.includes(each)) };
          if (file === 'middle.json') return { file, entries: last };
          return { file, entries };
        }),
      ];
      for (const changed of opened) expect(sealOf(word, changed)).not.toBe(SEALS.q275);
      expect(sealOf({ ...word, commit: '0'.repeat(40) })).not.toBe(SEALS.q275);
      const later = from('to-come.json', () => [{ ...planted, word: 'q300' }]);
      expect(sealOf(word, later)).toBe(SEALS.q275);
    }
  });

  test('takes a new word by the steps of the README, and holds what it covers from then on', () => {
    for (const names of ANSWERS) {
      const open = entered(names);
      const newWord = wordFor(names);
      const seal = sealOf(newWord, open.files);
      expect(sealProblems(open)).toEqual([`q9999: ${seal} is not its pinned seal`]);
      const after = closed(names);
      const store = storeIn(after);
      expect(sealProblems(after)).toEqual([]);
      expect(storeProblems(store)).toEqual([]);
      expect(unapproved(texts, store)).toEqual(WAITING.filter((name) => !names.includes(name)));
      for (const { name, text } of texts.filter((each) => names.includes(each.name))) {
        const changed = { name, text: `${text}.` };
        expect(unapproved([changed], store)).toEqual([name]);
        expect(stateOf(changed, store)).toEqual(
          expect.objectContaining({ _tag: 'Changed', word: newWord }),
        );
      }
      expect([open, after].map(({ files }) => sealOf(word, files))).toEqual([
        SEALS.q275,
        SEALS.q275,
      ]);
    }
  });
});

describe('the words of the view', () => {
  it.effect('are the store’s, or labels', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const folder = `${import.meta.dir}/../..`;
      const files = (yield* fs.readDirectory(folder, { recursive: true })).filter(
        (file) => /\.css$|^stops\/.*\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file),
      );
      for (const file of [
        'stops/stop-view.tsx',
        'stops/words.ts',
        'stops/stop.css',
        'page/styles.css',
      ])
        expect(files).toContain(file);
      const strangers = yield* Effect.forEach(
        files,
        (file) =>
          Effect.map(fs.readFileString(`${folder}/${file}`), (source) => strangersIn(file, source)),
        { concurrency: 4 },
      );
      expect([...new Set(strangers.flat())].sort()).toEqual(Object.values(LABELS).flat().sort());
    }).pipe(Effect.provide(BunServices.layer)),
  );

  test('are found wherever they are typed', () => {
    const typed = [
      '<p>He waited long.</p>',
      '<p>he waited</p>',
      '<p>waited</p>',
      '<p>{props.name}waited</p>',
      '<p>{props.n}waited.</p>',
      '<p data-lead="He waited" />',
      '<p type="He waited" />',
      '<p>. Then he waited</p>',
      '<p>[He waited slowly.]</p>',
      '<p>.he, waited</p>',
      "<p>{'he waited'}</p>",
      '<p>{on && "He waited"}</p>',
      '<p title="waited" />',
      '<Lead words="he waited" />',
      '<p>{`${n} men waited`}</p>',
      "<p>{`${on ? 'He waited' : ''}`}</p>",
    ];
    for (const each of typed)
      expect(strangersIn('a.tsx', `const A = (props) => ${each};`).join()).toContain('waited');
    expect(strangersIn('frame.ts', "export const more = { lead: 'He waited' };")).toEqual([
      'He waited',
    ]);
  });

  test('are found in a stylesheet however its declaration is written', () => {
    const words = 'Read this stop slowly.';
    const declared = [
      `content: '${words}' / ''`,
      `content: '— ' '${words}'`,
      `content: '' / '${words}'`,
      `content: open-quote '${words}'`,
      `content: counter(x) '${words}'`,
      `--lead: '${words}'; content: var(--lead)`,
      `list-style-type: '${words}'`,
      `background: url(a/*b.png); content: '${words}'`,
      `background: url(a;font:b) '${words}'`,
      `quotes: '${words}' ''`,
      `content: /* it's */ "${words}"`,
      `content: '\\52 ead this stop slowly.'`,
    ];
    for (const each of declared)
      expect([each, strangersIn('a.css', `p::after { ${each}; }`)]).toEqual([each, [words]]);
  });

  test('are not the names a stylesheet goes by', () => {
    const sheet = `/* The reader's */ @font-face { font-family: 'A Face'; src: url('/a.woff2') format('woff2'), url(/a/*b.woff2) format('woff2'); }
      .a[data-open='false' i] { --text: 'A Face', 'Old Style', Georgia, serif; font: 1rem 'A Face'; }
      .a::before { content: '\\201C'; } .a::after { content: '— ' / ''; }`;
    expect(strangersIn('a.css', sheet)).toEqual([]);
  });

  test('are labels only with a reason given', () => {
    expect([LABELS, MARKS].flatMap(unreasoned)).toEqual([]);
    expect(unreasoned({ '': ['He waited'], ' ': ['He waited'], '-': [] })).toEqual(['', ' ', '-']);
  });
});

test('a mark that stands alone holds no letter and no figure', () => {
  const marks = Object.values(MARKS).flat();
  expect(marks.filter((mark) => /[\p{L}\p{N}]/u.test(mark))).toEqual([]);
});

describe("the owner's document", () => {
  test('holds every text of ours as it stands, with its digest', () => {
    const document = documentOf();
    expect(documentProblems(document)).toEqual([]);
    expect(documentProblems(document.replace('> Seven times over', '> Seven times'))).toEqual([
      'the-seven-times/headline: not in the document as it stands',
      'the-seven-times/headline: the digest is of other words',
    ]);
    expect(documentProblems(document.replace('with 3 sources', 'with 4 sources'))).toEqual([
      'the-seven-times/shape: not in the document as it stands',
      'the-seven-times/shape: the digest is of other words',
    ]);
    expect(document).toContain(`${texts.length} texts, ${WAITING.length} of them not approved`);
  });

  test('says whether a stop shows what it did on the page he read', () => {
    const at = (then: Stop) => documentOf(approved, { [stop.id]: { word, rows: rowsOf(then) } });
    const page = 'the page you read for q275, served at c4da72dba';
    const entire = storeIn(closed(['the-seven-times/shape']));
    expect(wordForPage(stop.id, { words: [word], entries: [] })).toEqual(Option.some(word));
    expect(wordForPage(stop.id, entire)).toEqual(Option.some(wordFor(['the-seven-times/shape'])));
    expect(wordForPage('the-great-jubilee', { words: [word], entries: [] })).toEqual(Option.none());
    expect(at(stop)).toContain(`- Same as ${page}\n`);
    const swapped = at(blocked('miller', (blocks) => blocks.toReversed()));
    expect(swapped).toContain(`- Differs from ${page}:\n  - Moved: Paragraph: `);
    expect(documentProblems(swapped)).toEqual([]);
    expect(documentOf()).not.toContain(page);
  });

  test('names what a stop shows that the page he read did not, by the words he reads', () => {
    const threat =
      'Paragraph: “Leviticus 26 threatens Israel with punishment “seven times” for disobedience…”';
    const years = 'Paragraph: “Miller saw them as the years God’s people would serve…”';
    const edson = 'Paragraph: “Miller and Snow dated one 2520 from 677 B.C., the…”';
    const from = (then: Stop) => differencesOf(rowsOf(then), rowsOf(stop));
    expect(from(stop)).toEqual([]);
    expect(
      from({
        ...stop,
        sections: stop.sections.map((each) => ({ ...each, heading: label('A heading') })),
      }),
    ).toEqual([]);
    expect(from(blocked('miller', (blocks) => blocks.toReversed()))).toEqual([
      `Moved: ${years}; it now stands after ${threat} and before **Snow asks what season it was**`,
    ]);
    expect(from(blocked('miller', (blocks) => blocks.slice(0, 1)))).toEqual([`Added: ${years}`]);
    expect(from(blocked('miller', (blocks) => [...blocks, ...blocks.slice(-1)]))).toEqual([
      `Taken away: ${years}, again`,
    ]);
    expect(from(blocked('edson', () => [paragraph('2520-edson', 2)]))).toEqual([
      expect.stringMatching(
        new RegExp(
          `^Added among the sources of ${edson}: Hiram Edson, ARSH January 10, 1856, page 114.2, “`,
        ),
      ),
    ]);
  });

  test('names a writer in the view as the page does, without what stands in brackets', () => {
    expect(readingViewOf(stop)).toContain(
      '  - 18: Review and Herald editorial, ARSH January 26, 1864, page 68.12\n',
    );
  });

  test('gives a view of each stop that shows every item of the digested list and none other', () => {
    for (const each of stops) {
      const words = stopWordsOf(each, (quote) => quote);
      const sourceSaid = (number: number) =>
        words.quotations
          .slice(number - 1, number)
          .map(
            ({ by, ref }) => `${number}: ${by.replace(/ \(.*$/, '')}, ${ref.replace(/\s+/g, ' ')}`,
          )
          .join('');
      const listed = outlineOf(each)
        .split('\n')
        .map((row) => {
          const id = row.match(/ \(([\w-]+)\)$/)?.[1];
          const number = words.quotations.findIndex((quote) => quote.id === id) + 1;
          if (row.startsWith('    - ')) return `source ${sourceSaid(number)}`;
          if (row.startsWith('- ')) return 'part';
          if (number > 0) return `item, ${sourceSaid(number)}`;
          return 'item';
        });
      const view = readingViewOf(each)
        .split('\n')
        .filter((row) => row !== '');
      const viewed = view.flatMap((row) => {
        const [, numbers = '', place = ''] = row.match(/^  - ([\d, ]+): (.*)$/) ?? [];
        if (numbers !== '')
          return numbers.split(', ').map((number) => `source ${number}: ${place}`);
        if (row.startsWith('**')) return ['part'];
        const [, large = '', by = ''] = row.match(/^- Set large: .*” \((\d+)\), (.*)$/) ?? [];
        if (large !== '') return [`item, ${large}: ${by}`];
        return ['item'];
      });
      const grouped = (rows: ReadonlyArray<string>) =>
        rows
          .join('\n')
          .split(/\n(?!source)/)
          .map((group) => group.split('\n').toSorted());
      expect(grouped(viewed)).toEqual(grouped(listed));
      const read = view.filter((row) => !row.startsWith('  - '));
      const known = [
        words.headline,
        'Picture',
        'At a glance',
        ...words.facts.map(({ name, value }) => `${name}: ${value}`),
        ...words.sections.flatMap(({ heading, blocks }) => [
          `**${heading}**`,
          ...blocks.map((block) => {
            if (block._tag === 'Verse') return `${block.ref}, “${block.text.slice(0, 20)}`;
            if (block._tag === 'Pull') return `“${words.quotations[block.note]?.text.slice(0, 20)}`;
            return `“${block.runs
              .map(({ text }) => text)
              .join('')
              .slice(0, 20)}`;
          }),
        ]),
        'See also',
        ...words.see.map(({ title }) => title),
      ];
      expect(read.length).toBe(known.length);
      expect(read.filter((row, at) => !row.includes(known[at] ?? 'nothing'))).toEqual([]);
      expect(documentOf()).toContain(`\n\n${readingViewOf(each)}\n\n`);
    }
  });

  test('approves nothing: with an empty store every text waits, and the document is no store', () => {
    const document = documentOf({ words: [], entries: [] });
    expect(document).not.toContain('- State: approved');
    expect(document.split('- State: not approved\n').length - 1).toBe(texts.length);
    expect(storeOf(document)).toEqual(Option.none());
    expect(document).toContain(digestOf('Seven times over'));
  });
});
