import type * as Chord from '@manna/hymnal/chord';
import type { Placement } from '@manna/hymnal/placement';
import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import type { HymnChords } from '~/hymns/chords';
import type { HymnText } from '~/hymns/hymns';
import { chordBook } from '~/hymns/chords';
import { styled } from '~/hymns/simple';
import { defaultReading } from '~/reader/reading';

import { readChords } from '../../vite/chords';
import { readWords } from '../../vite/words';
import {
  alikeNote,
  describes,
  type Example,
  exampleOf,
  nameOf,
  pictureOf,
  pictureStyle,
  SAMPLE,
  shownOf,
  spotsOf,
  standingOf,
} from './example';
import { placements } from './placements';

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

/** Whose line is drawn for an open hymn with this example. */
const shown = (example: Example) =>
  Option.getOrThrow(
    shownOf(Option.some({ from: 'own', example }), () => Option.some({ from: 'sample', example })),
  ).from;

const threeWays = { beat: [[C], [], [G], [C]], simpler: [[C], [], [G]], file: [[C], [G], [], [C]] };

describe('the line that shows what a chord placement does', () => {
  test('it is the line the placements lay differently, each with its own chords', () => {
    const example = laid(threeWays);
    const said = (placement: Placement) => pictureOf(example.lines[placement], example.key);
    expect(said('beat')).toBe('Example: Sing for ever Chords: C on Sing, G on ev, C on er');
    expect(said('simpler')).toBe('Example: Sing for ever Chords: C on Sing, G on ev');
    expect(said('file')).toBe('Example: Sing for ever Chords: C on Sing, G on for, C on er');
    expect(example.ways).toBe(3);
    expect(shown(example)).toBe('own');
    expect(alikeNote(example, 'beat')).toEqual(Option.none());
  });
  test('a hymn two placements lay alike says so for those two alone', () => {
    const example = laid({ ...threeWays, simpler: threeWays.beat });
    expect(alikeNote(example, 'simpler')).toEqual(Option.some('Same in this hymn: On the beat.'));
    expect(alikeNote(example, 'file')).toEqual(Option.none());
    expect(shown(example)).toBe('own');
  });
  test('where two lay the line shown alike but not the hymn, it says so for the line', () => {
    const example: Example = {
      ...laid({ ...threeWays, simpler: threeWays.beat }),
      alike: () => [],
    };
    expect(alikeNote(example, 'simpler')).toEqual(Option.some('Same on this line: On the beat.'));
    expect(alikeNote(example, 'file')).toEqual(Option.none());
  });
  test('the fixed sample lays two chords or more each way, each way on other syllables, in both chord styles', () => {
    const text = Option.fromUndefinedOr(readWords().find((one) => one.number === SAMPLE));
    const book = chordBook(readChords());
    for (const style of ['simple', 'advanced'] as const) {
      const { lines } = Option.getOrThrow(
        Option.flatMap(text, (of) =>
          exampleOf(of, (placement) =>
            Option.map(book.of(SAMPLE, placement), (laidOut) => styled(laidOut, style)),
          ),
        ),
      );
      const spots = [lines.beat, lines.simpler, lines.file].map(spotsOf);
      expect(new Set(spots.map((at) => at.join(' '))).size).toBe(3);
      expect(Math.min(...spots.map((at) => at.length))).toBeGreaterThanOrEqual(2);
    }
  });
  test('a hymn every placement lays alike gives way to the sample and says so', () => {
    const example = laid({ beat: [], simpler: [], file: [] });
    expect(shown(example)).toBe('sample');
    expect(alikeNote(example, 'file')).toEqual(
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

describe('the words a reader meets', () => {
  test('no name, mark or sentence of a placement says file; the kept value stays', () => {
    const each = placements.map(({ value }) => value);
    const alike: Example = { ...laid(threeWays), alike: () => each, same: () => each };
    const line: Example = { ...alike, alike: () => [] };
    const said = placements.flatMap(({ value, label, mark }) => [
      label,
      mark,
      nameOf(value),
      describes[value],
      standingOf(true, value, value),
      standingOf(false, value, value),
      ...[alike, line].flatMap((example) => Option.toArray(alikeNote(example, value))),
    ]);
    expect(said.filter((words) => /file/i.test(words))).toEqual([]);
    expect(said).toContain('Same in this hymn: On the beat, Simpler, As the tune plays.');
    expect(placements.map(({ value, mark }) => `${value}: ${mark}`)).toEqual([
      'beat: Beat',
      'simpler: Simpler',
      'file: Tune',
    ]);
  });
});

describe('what Use global says', () => {
  test('a hymn that follows says what all hymns use; one that does not says its own too', () => {
    expect(standingOf(true, 'beat', 'beat')).toBe('All hymns: On the beat');
    expect(standingOf(false, 'simpler', 'beat')).toBe('This hymn: Simpler. All hymns: On the beat');
  });
});
