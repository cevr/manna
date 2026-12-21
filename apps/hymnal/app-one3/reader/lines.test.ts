import type * as Chord from '@manna/hymnal/chord';
import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import type { HymnChords } from '~/hymns/chords';
import type { HymnText } from '~/hymns/hymns';

import { boxesOf, pageOf } from './lines';

const G = { root: 7, quality: 'major' } as unknown as Chord.Chord;
const D = { root: 2, quality: 'major' } as unknown as Chord.Chord;

const hymn: HymnText = {
  number: 100,
  title: 'Great Is Thy Faithfulness',
  firstLine: 'Great is Thy faithfulness',
  topic: 'Faithfulness of God',
  sections: [
    { kind: 'stanza', n: 1, lines: ['Great is Thy faithfulness'] },
    { kind: 'refrain', stanza: 0, lines: ['Great is Thy faithfulness!'] },
  ],
};

const sung = (last: string): HymnChords['stanzas'][number] => ({
  _tag: 'Sung',
  level: 'syllable',
  lines: [
    [
      [{ text: 'Great', chords: [G] }],
      [{ text: 'is', chords: [] }],
      [{ text: 'Thy', chords: [] }],
      [
        { text: 'faith', chords: [D] },
        { text: 'ful', chords: [] },
        { text: last, chords: [] },
      ],
    ],
  ],
});

const chords: HymnChords = {
  number: 100,
  key: { tonic: 'C', minor: false },
  stanzas: [sung('ness')],
  refrain: Option.some(sung('ness!')),
};

describe('boxesOf', () => {
  test('starts a box at a change and after one, and joins the syllables after', () => {
    const word = [
      { text: 'faith', chords: [D] },
      { text: 'ful', chords: [] },
      { text: 'ness', chords: [] },
    ];
    expect(boxesOf(word, 3)).toEqual([
      { chords: [D], syllables: ['faith'] },
      { chords: [], syllables: ['ful', 'ness'] },
    ]);
  });

  test('starts a box at a change inside the word', () => {
    const word = [
      { text: 'faith', chords: [] },
      { text: 'ful', chords: [G] },
      { text: 'ness', chords: [] },
    ];
    expect(boxesOf(word, 3)).toEqual([
      { chords: [], syllables: ['faith'] },
      { chords: [G], syllables: ['ful'] },
      { chords: [], syllables: ['ness'] },
    ]);
  });

  test("the line's first syllable stands alone", () => {
    const word = [
      { text: 'A', chords: [] },
      { text: 'men', chords: [] },
    ];
    expect(boxesOf(word, 0)).toHaveLength(2);
  });
});

describe('pageOf', () => {
  test('labels each section and splits plain lines into words without a bundle', () => {
    const page = pageOf(hymn, Option.none(), Option.none());
    expect(page.map((s) => [s.label, s.name])).toEqual([
      ['1', 'Stanza 1'],
      ['Refrain', 'Refrain'],
    ]);
    expect(page[0]?.lines[0]?.map((w) => w.syllables.join('-'))).toEqual([
      'Great',
      'is',
      'Thy',
      'faithfulness',
    ]);
  });

  test('shows the bundled syllables with chords off, and boxes them with chords on', () => {
    const off = pageOf(hymn, Option.some(chords), Option.none());
    expect(off[0]?.lines[0]?.[3]).toEqual({
      syllables: ['faith', 'ful', 'ness'],
      boxes: Option.none(),
    });
    const on = pageOf(hymn, Option.some(chords), Option.some(chords));
    expect(Option.getOrThrow(on[1]?.lines[0]?.[0]?.boxes ?? Option.none())).toEqual([
      { chords: [G], syllables: ['Great'] },
    ]);
  });

  test('a line whose first syllable carries no chord shows no chord held over from the line before, as v2 shows only changes', () => {
    const two: HymnText = {
      ...hymn,
      sections: [{ kind: 'stanza', n: 1, lines: ['Great is Thy faithfulness', 'O God my'] }],
    };
    const held: HymnChords = {
      ...chords,
      stanzas: [
        {
          _tag: 'Sung',
          level: 'syllable',
          lines: [
            [
              [{ text: 'Great', chords: [G] }],
              [{ text: 'is', chords: [] }],
              [{ text: 'Thy', chords: [] }],
              [
                { text: 'faith', chords: [D] },
                { text: 'ful', chords: [] },
                { text: 'ness', chords: [] },
              ],
            ],
            [
              [{ text: 'O', chords: [] }],
              [{ text: 'God', chords: [G] }],
              [{ text: 'my', chords: [] }],
            ],
          ],
        },
      ],
      refrain: Option.none(),
    };
    const page = pageOf(two, Option.some(held), Option.some(held));
    expect(page[0]?.lines[1]?.map((word) => Option.getOrThrow(word.boxes))).toEqual([
      [{ chords: [], syllables: ['O'] }],
      [{ chords: [G], syllables: ['God'] }],
      [{ chords: [], syllables: ['my'] }],
    ]);
  });
});
