/**
 * What a chord placement does, shown on one line of a hymn: the first whose
 * chords the placements lay differently, cut as the hymn page cuts it
 * (`reader/lines.ts`), so the page's own `Line` draws it; the sample's
 * where the open hymn has none (`shownOf`). With it, each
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

/** The hymn whose line shows the placements where no open hymn's can: `Joy to the World`, by its `And heaven and nature sing`. */
export const SAMPLE = 125;

type Line = ReadonlyArray<LineWord>;

/** One line of a hymn under each placement. */
export interface Example {
  readonly key: Chord.Key;
  readonly lines: Record<Placement, Line>;
  /** How many ways the placements lay the line's chords over its syllables, 1 to 3. */
  readonly ways: number;
  /** The other placements that lay every chord of the hymn as `placement` does. */
  readonly alike: (placement: Placement) => ReadonlyArray<Placement>;
  /** The other placements that lay this line as `placement` does. */
  readonly same: (placement: Placement) => ReadonlyArray<Placement>;
}

const boxesOf = (line: Line) => line.flatMap((word) => Option.getOrElse(word.boxes, () => []));

/** Where a line's chords stand: per box that has any, its first syllable's place in the line and how many it has. */
export const spotsOf = (line: Line): ReadonlyArray<string> => {
  const boxes = boxesOf(line);
  return boxes
    .map(({ chords }, k) => ({
      at: boxes.slice(0, k).flatMap(({ syllables }) => syllables).length,
      many: chords.length,
    }))
    .filter(({ many }) => many > 0)
    .map(({ at, many }) => `${at}x${many}`);
};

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

/** For a placement, the others whose `drawing` is the same as its own. */
const others = (drawing: (placement: Placement) => string) => (placement: Placement) =>
  placements
    .map((choice) => choice.value)
    .filter((other) => other !== placement && drawing(other) === drawing(placement));

/** The first line of `hymn` its placements lay the most ways, one where each draws two chords or more before one where some draws fewer, `of` its chords as the page shows them; none for a hymn with no chords. */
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
        ([beat, simpler], file) => {
          const spots = [beat, simpler, file].map(spotsOf);
          return {
            lines: { beat, simpler, file },
            ways: new Set(spots.map((at) => at.join(' '))).size,
            least: Math.min(2, ...spots.map((at) => at.length)),
          };
        },
      );
      const worth = (of: (typeof candidates)[number]) => of.ways * 3 + of.least;
      const most = Math.max(...candidates.map(worth));
      return Option.map(
        Arr.findFirst(candidates, (candidate) => worth(candidate) === most),
        ({ lines, ways }) => ({
          key: chords.beat.key,
          lines,
          ways,
          alike: others((placement) => drawn[placement]),
          same: others((placement) => print(lines[placement])),
        }),
      );
    }),
  );
};

/** The example to draw: the open hymn's own where its placements lay a line differently, else the sample's. */
export const shownOf = <Of extends { readonly example: Example }>(
  own: Option.Option<Of>,
  sample: () => Option.Option<Of>,
): Option.Option<Of> =>
  Option.orElse(
    Option.filter(own, ({ example }) => example.ways > 1),
    sample,
  );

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

const alikeOn = (where: string, alike: ReadonlyArray<Placement>): Option.Option<string> =>
  Option.map(
    Option.liftPredicate(alike, (some) => some.length > 0),
    (some) => `Same ${where}: ${some.map(nameOf).join(', ')}.`,
  );

/** What to say where other placements draw as `placement` does: through all of the open hymn, else on the line shown if it is the hymn's own; none where none does. */
export const alikeNote = (own: Example, placement: Placement): Option.Option<string> =>
  Option.orElse(alikeOn('in this hymn', own.alike(placement)), () =>
    Option.flatMap(
      Option.liftPredicate(own, ({ ways }) => ways > 1),
      ({ same }) => alikeOn('on this line', same(placement)),
    ),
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
