import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import {
  approved,
  digestOf,
  documentOf,
  documentProblems,
  isOurs,
  stateOf,
  storeOf,
  storeProblems,
  texts,
  textsOf,
  unapproved,
  type Store,
  type Text,
} from './approval.ts';
import { first } from './first.ts';
import { stops } from './index.ts';
import { oursOf } from './law.ts';
import { label, said, type Ours, type Section, type Stop } from './stop.ts';

/** The texts that wait for the owner's word today: a new text joins them, and only his word takes one off. */
const WAITING = [
  'the-seven-times/line',
  'the-great-jubilee/fact-1/name',
  'the-great-jubilee/afterwards/heading',
];

const stop = Option.getOrThrow(Option.fromUndefinedOr(first[0]));
const opening = Option.getOrThrow(stop.opening);
const word = Option.getOrThrow(Option.fromUndefinedOr(approved.words[0]));
const entry = Option.getOrThrow(Option.fromUndefinedOr(approved.entries[0]));

/** The store with the line he has not read approved in it, for the law alone. */
const withLine: Store = {
  ...approved,
  entries: [
    ...approved.entries,
    { text: 'the-seven-times/line', digest: '033d7b3e331a4e8f', word: word.question },
  ],
};

/** A text with one character changed at its start, middle or end, one added, and one taken away. */
const changesOf = (text: string): ReadonlyArray<string> => [
  ...[0, Math.floor(text.length / 2), text.length - 1].map(
    (at) => `${text.slice(0, at)}#${text.slice(at + 1)}`,
  ),
  `${text} `,
  `${text}.`,
  text.slice(1),
  text.slice(0, -1),
];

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
    expect(unapproved(textsOf(stop))).toEqual(['the-seven-times/line']);
    expect(storeProblems()).toEqual([]);
  });

  test('no text of ours is left out of the reading', () => {
    const known = (each: ReadonlyArray<Pick<Text, 'text'>>) => each.map(({ text }) => text).sort();
    for (const each of stops) expect(known(textsOf(each))).toEqual(known(oursOf(each)));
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
    expect(unapproved(textsOf(joined))).toEqual([
      'the-seven-times/picture',
      'the-seven-times/planted/heading',
      'the-seven-times/planted/block-1-1',
      'the-seven-times/planted/block-1-2',
      'the-seven-times/line',
    ]);
  });

  test('one character changed in any approved text makes that text, and no other, unapproved', () => {
    const waiting = unapproved(texts, withLine);
    const held = texts.filter(({ name }) => !waiting.includes(name));
    expect(held.length).toBe(withLine.entries.length);
    for (const { name, text } of held)
      for (const changed of changesOf(text)) {
        const each = texts.map((other) => {
          if (other.name !== name) return other;
          return { ...other, text: changed };
        });
        expect(unapproved(each, withLine).filter((at) => !waiting.includes(at))).toEqual([name]);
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
      expect(unapproved(textsOf({ ...stop, ...change }), withLine)).toEqual([
        `the-seven-times/${name}`,
      ]);
  });

  test('a text whose words changed says which word of his it had', () => {
    const changed = { name: entry.text, text: 'At a glance.', grounds: [] };
    expect(stateOf(changed)).toEqual(expect.objectContaining({ _tag: 'Changed', word }));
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
});

describe("the owner's document", () => {
  test('holds every text of ours as it stands, with its digest', () => {
    const document = documentOf();
    expect(documentProblems(document)).toEqual([]);
    expect(documentProblems(document.replace('> Seven times over', '> Seven times'))).toEqual([
      'the-seven-times/headline: not in the document as it stands',
      'the-seven-times/headline: the digest is of other words',
    ]);
    expect(document).toContain(`${texts.length} texts, ${WAITING.length} of them not approved`);
  });

  test('approves nothing: with an empty store every text waits, and the document is no store', () => {
    const document = documentOf({ words: [], entries: [] });
    expect(document).not.toContain('- State: approved');
    expect(document.split('- State: not approved\n').length - 1).toBe(texts.length);
    expect(storeOf(document)).toEqual(Option.none());
    expect(document).toContain(digestOf('Seven times over'));
  });
});
