/**
 * What a chord placement does, shown on one line of a hymn: the line whose
 * chords the placements lay most differently, cut as the hymn page cuts it
 * (`reader/lines.ts`), so the page's own `Line` draws it. With it, each
 * placement's plain description, the other placements that lay the whole
 * hymn alike, the picture's words for VoiceOver, and what a hymn's
 * placement stands on: the global one, or its own.
 */

import * as Chord from '@manna/hymnal/chord';
import type { Placement } from '@manna/hymnal/placement';
import { Array as Arr, Option } from 'effect';

import { placements } from '~/chord-choices';
import { hasChords, type HymnChords } from '~/hymns/chords';
import type { HymnText } from '~/hymns/hymns';

import { type Reading, type ReadingStyle, readingStyle, SIZES } from '~/reader/reading';

import { type LineWord, pageOf } from '../reader/lines';

/** Each placement in a few plain words: where its chords change. */
export const describes: Record<Placement, string> = {
  beat: 'Chords change on the strong beats.',
  simpler: 'Fewer changes: brief ones are left out.',
  file: 'Chords change just as the tune plays them.',
};

/** The hymn whose line shows the placements where no open hymn's can: `Seeking the Lost`. */
export const SAMPLE = 373;

type Line = ReadonlyArray<LineWord>;

/** One line of a hymn under each placement. */
export interface Example {
  readonly key: Chord.Key;
  readonly lines: Record<Placement, Line>;
  /** How many of the placements lay the line differently, 1 to 3. */
  readonly ways: number;
  /** The other placements that lay every chord of the hymn as `placement` does. */
  readonly alike: (placement: Placement) => ReadonlyArray<Placement>;
}

const boxesOf = (line: Line) => line.flatMap((word) => Option.getOrElse(word.boxes, () => []));

const changes = (line: Line) => boxesOf(line).filter((box) => box.chords.length > 0).length;

/** A line's boxes as one string, the same for two lines only when both draw the same. */
const print = (line: Line) =>
  boxesOf(line)
    .map((box) =>
      [
        box.syllables.join('-'),
        ...box.chords.map((chord) => `${chord.root}:${chord.quality}:${chord.bass ?? ''}`),
      ].join('|'),
    )
    .join(' ');

const printAll = (lines: ReadonlyArray<Line>) => lines.map(print).join('\n');

/** The line of `hymn` that tells its placements apart best, `of` its chords as the page shows them; none for a hymn with no chords. */
export const exampleOf = (
  hymn: HymnText,
  of: (placement: Placement) => Option.Option<HymnChords>,
): Option.Option<Example> => {
  const linesOf = (chords: HymnChords) =>
    pageOf(hymn, Option.some(chords), Option.some(chords)).flatMap((section) => section.lines);
  return Option.all({ beat: of('beat'), simpler: of('simpler'), file: of('file') }).pipe(
    Option.filter(({ beat }) => hasChords(beat)),
    Option.flatMap((chords) => {
      const pages = {
        beat: linesOf(chords.beat),
        simpler: linesOf(chords.simpler),
        file: linesOf(chords.file),
      };
      const drawn = {
        beat: printAll(pages.beat),
        simpler: printAll(pages.simpler),
        file: printAll(pages.file),
      };
      const candidates = Arr.zipWith(
        Arr.zip(pages.beat, pages.simpler),
        pages.file,
        ([beat, simpler], file) => ({
          lines: { beat, simpler, file },
          ways: new Set([print(beat), print(simpler), print(file)]).size,
          fewer: Number(changes(simpler) < changes(beat)),
          sung: Number(changes(beat) > 0),
        }),
      );
      const worth = (of: (typeof candidates)[number]) => of.ways * 4 + of.fewer * 2 + of.sung;
      const most = Math.max(...candidates.map(worth));
      return Option.map(
        Arr.findFirst(candidates, (candidate) => worth(candidate) === most),
        ({ lines, ways }) => ({
          key: chords.beat.key,
          lines,
          ways,
          alike: (placement: Placement) =>
            placements
              .map((choice) => choice.value)
              .filter((other) => other !== placement && drawn[other] === drawn[placement]),
        }),
      );
    }),
  );
};

/** A placement's long name, as its choice reads. */
export const nameOf = (placement: Placement): string =>
  Option.match(
    Arr.findFirst(placements, (choice) => choice.value === placement),
    { onNone: () => '', onSome: (choice) => choice.label },
  );

/** The line as VoiceOver reads its picture: its words, then each chord and the syllables it stands over. */
export const pictureOf = (line: Line, key: Chord.Key): string => {
  const words = line.map((word) => word.syllables.join('')).join(' ');
  const chords = boxesOf(line)
    .filter((box) => box.chords.length > 0)
    .map(
      (box) =>
        `${box.chords.map((chord) => Chord.format(chord, key)).join(' ')} on ${box.syllables.join('')}`,
    );
  return `Example: ${words} Chords: ${chords.join(', ')}`;
};

/**
 * The picture's text: the page's, grown with the system's text size (`scale`)
 * as far as the page's largest step and no further, so a long word keeps
 * inside the card. The system grows these points itself.
 */
export const pictureStyle = (reading: Reading, scale: number): ReadingStyle => {
  const style = readingStyle(reading, 1);
  const held = Math.min(1, Math.max(...SIZES) / (style.words.fontSize * scale));
  const hold = (text: ReadingStyle['words']) => ({
    fontSize: text.fontSize * held,
    lineHeight: text.lineHeight * held,
  });
  return { ...style, words: hold(style.words), chords: hold(style.chords) };
};

/** What to say where other placements lay this hymn's chords the same way: none where none does. */
export const alikeNote = (alike: ReadonlyArray<Placement>): Option.Option<string> =>
  Option.map(
    Option.liftPredicate(alike, (others) => others.length > 0),
    (others) => `Same in this hymn: ${others.map(nameOf).join(', ')}.`,
  );

/** What the hymn's placement stands on, told under `Use global`. */
export const standingOf = (following: boolean, own: Placement, global: Placement): string =>
  Option.match(
    Option.liftPredicate(following, (follows) => follows),
    {
      onNone: () => `This hymn: ${nameOf(own)}. All hymns: ${nameOf(global)}`,
      onSome: () => `All hymns: ${nameOf(global)}`,
    },
  );
