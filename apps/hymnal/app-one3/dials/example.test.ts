import type * as Chord from '@manna/hymnal/chord';
import type { Placement } from '@manna/hymnal/placement';
import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import type { HymnChords } from '~/hymns/chords';
import type { HymnText } from '~/hymns/hymns';
import { defaultReading } from '~/reader/reading';

import { alikeNote, exampleOf, pictureOf, pictureStyle, standingOf } from './example';

const C: Chord.Chord = { root: 0, quality: '' };
const G: Chord.Chord = { root: 7, quality: '' };

const hymn: HymnText = {
  number: 1,
  title: 'Two lines',
  firstLine: 'Praise to God',
  topic: 'Praise',
  sections: [{ kind: 'stanza', n: 1, lines: ['Praise to God', 'Sing for ever'] }],
};

type Changes = ReadonlyArray<ReadonlyArray<Chord.Chord>>;

/** The hymn's chords: the first line's the same always, the second's as given on its four syllables. */
const chords = ([sing = [], fore = [], ev = [], er = []]: Changes): HymnChords => ({
  number: 1,
  key: { tonic: 'C', minor: false },
  refrain: Option.none(),
  stanzas: [
    {
      _tag: 'Sung',
      level: 'syllable',
      lines: [
        [
          [{ text: 'Praise', chords: [C] }],
          [{ text: 'to', chords: [] }],
          [{ text: 'God', chords: [] }],
        ],
        [
          [{ text: 'Sing', chords: sing }],
          [{ text: 'for', chords: fore }],
          [
            { text: 'ev', chords: ev },
            { text: 'er', chords: er },
          ],
        ],
      ],
    },
  ],
});

const laid = (by: Record<Placement, Changes>) =>
  Option.getOrThrow(exampleOf(hymn, (placement) => Option.some(chords(by[placement]))));

const threeWays = { beat: [[C], [], [G], [C]], simpler: [[C], [], [G]], file: [[C], [G], [], [C]] };

describe('the line that shows what a chord placement does', () => {
  test('it is the line the placements lay differently, each with its own chords', () => {
    const example = laid(threeWays);
    const said = (placement: Placement) => pictureOf(example.lines[placement], example.key);
    expect(said('beat')).toBe('Example: Sing for ever Chords: C on Sing, G on ev, C on er');
    expect(said('simpler')).toBe('Example: Sing for ever Chords: C on Sing, G on ev');
    expect(said('file')).toBe('Example: Sing for ever Chords: C on Sing, G on for, C on er');
    expect(example.ways).toBe(3);
    expect(alikeNote(example.alike('beat'))).toEqual(Option.none());
  });
  test('a hymn two placements lay alike says so for those two alone', () => {
    const example = laid({ ...threeWays, simpler: threeWays.beat });
    expect(alikeNote(example.alike('simpler'))).toEqual(
      Option.some('Same in this hymn: On the beat.'),
    );
    expect(alikeNote(example.alike('file'))).toEqual(Option.none());
  });
  test('a hymn every placement lays alike shows a line with chords and says so', () => {
    const example = laid({ beat: [], simpler: [], file: [] });
    expect(pictureOf(example.lines.file, example.key)).toBe(
      'Example: Praise to God Chords: C on Praise',
    );
    expect(alikeNote(example.alike('file'))).toEqual(
      Option.some('Same in this hymn: On the beat, Simpler.'),
    );
  });
  test('a hymn with no chords has none', () => {
    expect(exampleOf(hymn, () => Option.none())).toEqual(Option.none());
  });
});

describe('the size the line is drawn at', () => {
  test('it grows with the system text size to the largest step of the page, never past it', () => {
    const drawn = (size: number, scale: number) =>
      pictureStyle({ ...defaultReading, size }, scale).words.fontSize * scale;
    expect(drawn(2, 1)).toBe(17);
    expect(drawn(2, 1.5)).toBe(25.5);
    expect(drawn(2, 3.1)).toBeCloseTo(32);
    expect(drawn(7, 3.1)).toBeCloseTo(32);
  });
});

describe('what Use global says', () => {
  test('a hymn that follows says what all hymns use; one that does not says its own too', () => {
    expect(standingOf(true, 'beat', 'beat')).toBe('All hymns: On the beat');
    expect(standingOf(false, 'simpler', 'beat')).toBe('This hymn: Simpler. All hymns: On the beat');
  });
});
