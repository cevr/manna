/**
 * A hymn page's lines as the One 3 reader draws them: each section under its
 * label, each line as its words, each word as its syllables, and with chords
 * on, each word cut into boxes, a box starting at the word and at every
 * syllable a chord changes on (and the syllable after one), so a chord
 * stands over the syllable it changes on.
 */

import type * as Chord from '@manna/hymnal/chord';
import { Array as Arr, Option } from 'effect';

import { type HymnChords, type SectionChords, sectionsOf, type Word } from '~/hymns/chords';
import type { HymnText, Section } from '~/hymns/hymns';
import { wordStarts } from '~/reader/sung-lines';

/** A run of a word's syllables under one chord change, or none. */
export interface Box {
  readonly chords: ReadonlyArray<Chord.Chord>;
  readonly syllables: ReadonlyArray<string>;
}

/** A line's word: its syllables, and its boxes while chords are shown. */
export interface LineWord {
  readonly syllables: ReadonlyArray<string>;
  readonly boxes: Option.Option<ReadonlyArray<Box>>;
}

export interface PageSection {
  readonly kind: Section['kind'];
  /** The label over it: the stanza's number, or "Refrain". */
  readonly label: string;
  /** Its accessible name: "Stanza n" or "Refrain". */
  readonly name: string;
  readonly lines: ReadonlyArray<ReadonlyArray<LineWord>>;
}

/**
 * A word's boxes, `start` its first syllable's place in the line: a new box
 * at the word's start, at a syllable with chords, after a syllable with
 * chords, and after the line's first syllable.
 */
export const boxesOf = (word: Word, start: number): ReadonlyArray<Box> => {
  const opening = word
    .map((box, k) => ({ box, k }))
    .filter(
      ({ box, k }) =>
        k === 0 ||
        start + k - 1 === 0 ||
        box.chords.length > 0 ||
        Option.exists(Arr.get(word, k - 1), (before) => before.chords.length > 0),
    );
  return opening.map(({ box, k }, i) => ({
    chords: box.chords,
    syllables: word
      .slice(
        k,
        Option.match(Arr.get(opening, i + 1), {
          onNone: () => word.length,
          onSome: (next) => next.k,
        }),
      )
      .map((syllable) => syllable.text),
  }));
};

const plainWords = (line: string): ReadonlyArray<LineWord> =>
  line
    .split(' ')
    .filter((word) => word !== '')
    .map((word) => ({ syllables: [word], boxes: Option.none() }));

const sungWords = (words: ReadonlyArray<Word>, boxed: boolean): ReadonlyArray<LineWord> => {
  const starts = wordStarts(words);
  return words.map((word, w) => ({
    syllables: word.map((box) => box.text),
    boxes: Option.liftPredicate(boxed, Boolean).pipe(
      Option.map(() =>
        boxesOf(
          word,
          Option.getOrElse(Arr.get(starts, w), () => 0),
        ),
      ),
    ),
  }));
};

const linesOf = (
  section: Section,
  syllables: SectionChords,
  shown: SectionChords,
): ReadonlyArray<ReadonlyArray<LineWord>> => {
  if (shown._tag === 'Syllables') return shown.lines.map((words) => sungWords(words, true));
  if (syllables._tag === 'Syllables')
    return syllables.lines.map((words) => sungWords(words, false));
  return section.lines.map(plainWords);
};

const words: SectionChords = { _tag: 'Words' };

/** A section's label and accessible name, as v2's reader gives them (`src/reader/HymnPage.tsx`). */
const namesOf = (section: Section) => {
  if (section.kind === 'refrain') return { label: 'Refrain', name: 'Refrain' };
  return { label: String(section.n), name: `Stanza ${section.n}` };
};

/**
 * The page's sections: `book` the hymn's bundled syllables (shown hyphenated
 * whether chords are on or not), `chords` the chords shown, none while off.
 */
export const pageOf = (
  hymn: HymnText,
  book: Option.Option<HymnChords>,
  chords: Option.Option<HymnChords>,
): ReadonlyArray<PageSection> => {
  const per = (c: Option.Option<HymnChords>) =>
    Option.match(c, {
      onNone: () => hymn.sections.map(() => words),
      onSome: (x) => sectionsOf(hymn, x),
    });
  const syllables = per(book);
  const shown = per(chords);
  const at = (sections: ReadonlyArray<SectionChords>, k: number) =>
    Option.getOrElse(Arr.get(sections, k), () => words);
  return hymn.sections.map((section, k) => ({
    kind: section.kind,
    ...namesOf(section),
    lines: linesOf(section, at(syllables, k), at(shown, k)),
  }));
};
