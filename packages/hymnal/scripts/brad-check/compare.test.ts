/**
 * The comparison's pure parts on small charts and hymns made here: reading a
 * chart and its chord names, the agreement rule, laying his words on ours,
 * and the counts read from our hymns alone.
 */

import { describe, expect, it } from 'bun:test';
import { Option } from 'effect';

import type { Chord } from '../../src/chord.js';
import type { Hymn, Syllable } from '../../src/hymn.js';
import {
  agrees,
  chordlessOpening,
  compare,
  edSplits,
  parseChart,
  parseName,
  type Chart,
} from './compare.js';

const C: Chord = { root: 0, quality: '' };
const F: Chord = { root: 5, quality: '' };
const G7: Chord = { root: 7, quality: '7' };
const Am: Chord = { root: 9, quality: 'm' };

const bare = (text: string, word: number): Syllable => ({ text, word, notes: 1, beats: 1 });

const chorded = (text: string, word: number, guitar: Chord, full: Chord = guitar): Syllable => ({
  ...bare(text, word),
  guitar: [{ chord: guitar, at: 0 }],
  full: [{ chord: full, at: 0 }],
});

type Lines = Extract<Hymn['stanzas'][0], { _tag: 'Sung' }>['lines'];

const fit = { notes: 0, syllables: 0, melismas: 0, shared: { inWord: 0, acrossWords: 0 }, cost: 0 };

const hymnOf = (lines: Lines, level: 'syllable' | 'line' = 'syllable'): Hymn => ({
  version: 1,
  book: 'sdah-1985',
  number: 900,
  title: 'Test',
  key: { tonic: 'C', minor: false },
  meter: { numerator: 4, denominator: 4 },
  verses: { text: 1, midi: 1, exact: true },
  stanzas: [{ _tag: 'Sung', level, lines, fit, why: [] }],
});

const chartOf = (text: string): Chart =>
  Option.getOrThrowWith(parseChart(text), () => new Error('no title'));

describe('his chart', () => {
  it('reads the number and title, skips comments and directives, and cuts each line at its chords', () => {
    const chart = chartOf(
      '{title:900. Test}\n\nO [C]sing a-[F]loud[G7]!\n# a note\n{comment: x}\n',
    );
    expect(chart.number).toBe(900);
    expect(chart.title).toBe('Test');
    expect(chart.lines).toEqual([
      [
        { chord: undefined, lyric: 'O' },
        { chord: 'C', lyric: 'sing a-' },
        { chord: 'F', lyric: 'loud' },
        { chord: 'G7', lyric: '!' },
      ],
    ]);
  });

  it('is none without a numbered title', () => {
    expect(Option.isNone(parseChart('[C]sing'))).toBe(true);
  });

  it('reads his chord names into roots, qualities and basses', () => {
    expect(parseName('Bb7')).toEqual({
      _tag: 'chord',
      chord: { root: 10, quality: '7', bass: undefined, name: 'Bb7' },
    });
    expect(parseName('Csus')).toMatchObject({ chord: { root: 0, quality: 'sus4' } });
    expect(parseName('D/F#')).toMatchObject({ chord: { root: 2, quality: '', bass: 6 } });
    expect(parseName('x')).toEqual({ _tag: 'silent' });
    expect(parseName('Cadd9')).toEqual({ _tag: 'unread' });
  });
});

describe('the agreement rule', () => {
  const named = (name: string) => {
    const read = parseName(name);
    if (read._tag !== 'chord') throw new Error(name);
    return read.chord;
  };

  it('agrees on the same root and kind, a seventh or a bass aside', () => {
    expect(agrees(named('C7'), named('C'), 0)).toBe(true);
    expect(agrees(named('Am7'), named('Am/C'), 0)).toBe(true);
    expect(agrees(named('C'), named('Cm'), 0)).toBe(false);
    expect(agrees(named('C'), named('Csus4'), 0)).toBe(false);
    expect(agrees(named('F'), named('C'), 0)).toBe(false);
  });

  it('raises his chord by the transposition first', () => {
    expect(agrees(named('Bb'), named('C'), 2)).toBe(true);
    expect(agrees(named('Bb'), named('C'), 0)).toBe(false);
  });
});

describe('his chords on our syllables', () => {
  const ours = hymnOf([
    [
      bare('Sing', 0),
      chorded('to', 1, C),
      bare('the', 2),
      chorded('Sav', 3, F),
      {
        ...bare('ior', 3),
        guitar: [
          { chord: G7, at: 0 },
          { chord: C, at: 0.5 },
        ],
        full: [
          { chord: G7, at: 0 },
          { chord: C, at: 0.5 },
        ],
      },
      chorded('now!', 4, Am),
    ],
  ]);

  it('lands each chord on the syllable its words start on, across spelling and a word he cuts elsewhere', () => {
    const result = compare(
      chartOf('{title:900. Test}\n[C]Sing to the [F]Sa-[G7]viour [Am]now!'),
      ours,
    );
    expect(result.positions.map((p) => [p.raw, p.syllable, p.guitar])).toEqual([
      ['C', 'Sing', []],
      ['F', 'Sav', ['F']],
      ['G7', 'Sav', ['F']],
      ['Am', 'now!', ['Am']],
    ]);
    expect(result.positions.map((p) => p.outcome)).toEqual([
      'chordless',
      'compared',
      'compared',
      'compared',
    ]);
    expect(result.guitar).toEqual({ agree: 2, of: 3 });
  });

  it('holds a chord he writes with no words after it against our change under the syllable', () => {
    const result = compare(chartOf('{title:900. Test}\nto the [F]Sav-ior[C] [Am]now'), ours);
    expect(result.positions.map((p) => [p.raw, p.hold, p.guitar, p.guitarAgrees])).toEqual([
      ['F', false, ['F'], true],
      ['C', true, ['C'], true],
      ['Am', false, ['Am'], true],
    ]);
  });

  it('finds his chart a tone lower and compares it raised', () => {
    const result = compare(
      chartOf('{title:900. Test}\nSing [Bb]to the [Eb]Sav-[F7]ior [Gm]now!'),
      ours,
    );
    expect(result.transpose).toBe(2);
    expect(result.guitar).toEqual({ agree: 4, of: 4 });
  });

  it('tallies the full level on the same positions, and gives stanza 1 its level', () => {
    const line = hymnOf([[chorded('Sing', 0, C, Am), chorded('now', 1, F)]], 'line');
    const result = compare(chartOf('{title:900. Test}\n[C]Sing [F]now'), line);
    expect(result.level).toBe('line');
    expect(result.guitar).toEqual({ agree: 2, of: 2 });
    expect(result.full).toEqual({ agree: 1, of: 2 });
  });
});

describe('the stanza he charts', () => {
  const stanza = (lines: Lines) => ({
    _tag: 'Sung' as const,
    level: 'syllable' as const,
    lines,
    fit,
    why: [],
  });
  const two: Hymn = {
    ...hymnOf([[bare('Praise', 0)]]),
    verses: { text: 2, midi: 2, exact: true },
    stanzas: [
      stanza([[chorded('Praise', 0, C), chorded('my', 1, F), chorded('soul', 2, C)]]),
      stanza([
        [chorded('Praise', 0, C), chorded('Him', 1, G7), chorded('for', 2, Am), bare('grace', 3)],
      ]),
    ],
  };

  it('holds his chart against the stanza whose words his match best', () => {
    const result = compare(chartOf('{title:900. Test}\n[C]Praise [G7]Him [Am]for grace'), two);
    expect(result.stanza).toBe(2);
    expect(result.positions.map((p) => [p.raw, p.syllable])).toEqual([
      ['C', 'Praise'],
      ['G7', 'Him'],
      ['Am', 'for'],
    ]);
    expect(result.guitar).toEqual({ agree: 3, of: 3 });
  });

  it('keeps stanza 1 where it matches his words as well as any', () => {
    const result = compare(chartOf('{title:900. Test}\n[C]Praise'), two);
    expect(result.stanza).toBe(1);
  });
});

describe('our hymns alone', () => {
  it('counts the syllables that open stanza 1 with no guitar chord', () => {
    expect(chordlessOpening(hymnOf([[bare('A', 0), chorded('maz', 1, F), bare('ing', 1)]]))).toBe(
      1,
    );
    expect(chordlessOpening(hymnOf([[chorded('Praise', 0, C)]]))).toBe(0);
  });

  it('finds an "-ed" cut off a stem that ends in neither t nor d, and leaves sung ones', () => {
    const hymn = hymnOf([
      [
        bare('pro', 0),
        bare('mis', 0),
        bare('ed', 0),
        bare('bless', 1),
        bare('ed', 1),
        bare('want', 2),
        bare('ed', 2),
        bare('saved', 3),
      ],
    ]);
    expect(edSplits(hymn)).toEqual(['pro-mis-ed']);
  });
});
