/**
 * A hymn's page on One 3: its section and first passage as a quiet line,
 * its number and title across the page's width (the `Favourite` button
 * stands in the title bar, `TitleFavourite`), a notice while chords are on
 * and the hymn has none, then each stanza under its number (`stanzaLook`)
 * and the refrain, marked and set in, each
 * time it is sung. Each sung line is its words, a muted hyphen between the
 * syllables of a word, and with chords on, each chord over the syllable it
 * changes on, spelled in the key the hymn's move reaches. A line that wraps
 * hangs under its first word. A line without chords is one paragraph of text
 * runs (its hang a negative text indent, a word with hyphens held whole), so a page costs few elements: One
 * 3 renders a route switch in a transition about a millisecond a frame, so
 * every element the page draws delays the push the tap asked for. The words are set at the reader's size, font
 * and spacing (`src/reader/reading.ts`).
 *
 * While the player plays this hymn, the page follows it (`follow/`): the
 * sung line is selected and its syllables muted with the sung one in the
 * accent (a line with no syllable times lit whole on a soft tint), and the
 * page scrolls each line in before it is sung. The sung words are the held
 * seek's area (`SeekArea`), the chosen line outlined in the accent and its
 * chosen word underlined.
 */

import type * as Chord from '@manna/hymnal/chord';
import { useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import bundled from 'virtual:hymnal-chords';
import { Fragment, type RefCallback, useMemo } from 'react';

import { chordBook, hasChords, type HymnChords, playedKey } from '~/hymns/chords';
import type { HymnText } from '~/hymns/hymns';
import { styled } from '~/hymns/simple';
import { readingStyle, type ReadingStyle } from '~/reader/reading';

import { currentOf, sungName } from '../follow/current';
import { PAGE_FOOT, PAGE_TOP, type Paint, useLineFollow } from '../follow/follow';
import { WithIntro } from '../follow/Intro';
import { useTextScale } from '../lists/scale';
import { settings } from '../state/store';
import { sansFamily, serifFamily } from '../ui/platform';
import { AboutLine } from './AboutLine';
import { ChordName } from './ChordName';
import { KeepAwake } from './KeepAwake';
import { type Box, type LineWord, pageOf, type PageSection } from './lines';
import { SeekArea } from './SeekArea';
import { useSeekTreatment, type WordSeek } from './seek';
import { firstLines } from '~/reader/sung-lines';

const book = chordBook(bundled);

const hymnKeyAtRest: Chord.Key = { tonic: 'C', minor: false };

export function HymnPage({
  hymn,
  seek,
  pad,
  page: pageRef,
}: {
  readonly hymn: HymnText;
  readonly seek: WordSeek;
  /** The held seek's padding over and under the words. */
  readonly pad: number;
  /** The article's ref: the follow measures its lines against it. */
  readonly page: RefCallback<Element>;
}) {
  const on = useAtomValue(settings.chords);
  const chordStyle = useAtomValue(settings.chordStyle);
  const placement = useAtomValue(settings.effectivePlacement(hymn.number));
  const move = useAtomValue(settings.move(hymn.number));
  const size = useAtomValue(settings.reading.size);
  const font = useAtomValue(settings.reading.font);
  const spacing = useAtomValue(settings.reading.spacing);
  const text = readingStyle({ size, font, spacing }, 1);
  const words = useMemo(() => book.of(hymn.number), [hymn.number]);
  const chords = useMemo(
    () =>
      book.of(hymn.number, placement).pipe(
        Option.filter(() => on),
        Option.filter(hasChords),
        Option.map((c) => styled(c, chordStyle)),
      ),
    [hymn.number, placement, on, chordStyle],
  );
  const key = Option.match(chords, {
    onNone: () => hymnKeyAtRest,
    onSome: (c: HymnChords) => playedKey(c.key, move),
  });
  const page = useMemo(() => pageOf(hymn, words, chords), [hymn, words, chords]);
  const firsts = useMemo(() => firstLines(hymn.sections), [hymn.sections]);
  return (
    <article
      ref={pageRef}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: PAGE_TOP + pad,
        paddingBottom: PAGE_FOOT + pad,
      }}
    >
      <KeepAwake />
      <header style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <AboutLine number={hymn.number} section={hymn.topic} />
        <div
          data-testid="hymn-name"
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'baseline',
            gap: 10,
            flexShrink: 1,
            fontSize: 22,
          }}
        >
          <span
            style={{
              fontWeight: 600,
              fontVariantNumeric: 'tabular-nums',
              color: 'var(--accent)',
            }}
          >
            {hymn.number}
          </span>
          <h1
            style={{
              flexShrink: 1,
              margin: 0,
              fontSize: 22,
              fontWeight: 700,
              color: 'var(--ink)',
            }}
          >
            {hymn.title}
          </h1>
        </div>
      </header>
      {on && Option.isNone(chords) && (
        <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>
          No chords for this hymn yet.
        </p>
      )}
      <SeekArea seek={seek}>
        {page.map((section, k) => (
          <SectionView
            key={k}
            section={section}
            first={firsts[k] ?? 0}
            text={text}
            chordKey={key}
          />
        ))}
      </SeekArea>
    </article>
  );
}

/** The label over a refrain: `Refrain`, small and muted, as v2's is. */
const refrainLabel = { margin: 0, fontSize: 13, fontWeight: 600, color: 'var(--muted)' } as const;

/**
 * The label over a stanza, its number: v2's 13-point semibold `1` read
 * as an `i` on the phone (owner, 14 Dec 2026), so the number is set
 * larger and bold in lining, tabular figures, still muted.
 */
const stanzaLook = {
  ...refrainLabel,
  fontSize: 17,
  fontWeight: 700,
  fontVariantNumeric: 'lining-nums tabular-nums',
} as const;

const labelLook = (kind: PageSection['kind']) => {
  if (kind === 'refrain') return refrainLabel;
  return stanzaLook;
};

/** A section's indent and slant: a refrain set in and in italics, as v2's is. */
const sectionLook = (kind: PageSection['kind']) => {
  if (kind === 'refrain') return { paddingLeft: 16, fontStyle: 'italic' } as const;
  return { paddingLeft: 0, fontStyle: 'normal' } as const;
};

function SectionView({
  section,
  first,
  text,
  chordKey,
}: {
  readonly section: PageSection;
  /** Its first line's place in the hymn as sung, from 0. */
  readonly first: number;
  readonly text: ReadingStyle;
  readonly chordKey: Chord.Key;
}) {
  return (
    <div
      role="group"
      aria-label={section.name}
      style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
    >
      <h2 aria-label={section.name} style={labelLook(section.kind)}>
        {section.label}
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', ...sectionLook(section.kind) }}>
        {section.lines.map((line, l) => (
          <Line key={l} index={first + l} words={line} text={text} chordKey={chordKey} />
        ))}
      </div>
    </div>
  );
}

const fontFamily = (font: ReadingStyle['font']) => {
  if (font === 'serif') return serifFamily;
  return sansFamily;
};

/** A line with chords: boxes on their foot with room between, the room grown with the system's text size as v2's `5 * fontScale`. */
const boxedLook = (scale: number) =>
  ({ alignItems: 'flex-end', columnGap: 5 * scale, rowGap: 6, marginBottom: 8 }) as const;

/** The line's first word hangs out of the indent its wrapped rest sits at. */
const hangOf = (w: number, text: ReadingStyle) => {
  if (w === 0) return -text.indent;
  return 0;
};

/** Each word's first syllable's place in the line, from 0. */
const startsOf = (words: ReadonlyArray<LineWord>): ReadonlyArray<number> => {
  const starts: number[] = [];
  let at = 0;
  for (const word of words) {
    starts.push(at);
    at += word.syllables.length;
  }
  return starts;
};

/** A syllable's look as the follow paints it: the accent, muted, or none (the line's own colour). */
const paintLook = (paint: Paint) => {
  if (paint === 'accent') return { color: 'var(--accent)' };
  if (paint === 'muted') return { color: 'var(--muted)' };
  return {};
};

/** The held seek's chosen word: the accent, underlined in it. */
const chosenLook = {
  color: 'var(--accent)',
  textDecorationLine: 'underline',
  textDecorationColor: 'var(--accent)',
} as const;

/**
 * The line's look in the follow and the held seek: lit whole (the accent on
 * a soft tint, the tint alone during a count-in) when sung with no syllable
 * times, and outlined in the accent while the held seek chooses it.
 */
const markedLook = (whole: boolean, counting: boolean, chosen: boolean) => ({
  ...(whole && { backgroundColor: 'var(--soft)' }),
  ...(whole && !counting && { color: 'var(--accent)' }),
  ...(chosen && {
    outlineWidth: 2,
    outlineStyle: 'solid' as const,
    outlineOffset: 2,
    outlineColor: 'var(--accent)',
    borderRadius: 4,
  }),
});

/** How a line's syllables are drawn: each one's paint by its place in the line, and whether word `w` is the held seek's choice. */
interface Marking {
  readonly paint: (syllable: number) => Paint;
  readonly chosen: (w: number) => boolean;
  /** Whether any syllable is painted or any word chosen: else the words are plain text runs. */
  readonly any: boolean;
}

export function Line({
  index,
  words,
  text,
  chordKey,
}: {
  /** The line's place in the hymn as sung, from 0: its mark in the follow and the held seek. */
  readonly index: number;
  readonly words: ReadonlyArray<LineWord>;
  readonly text: ReadingStyle;
  readonly chordKey: Chord.Key;
}) {
  const follow = useLineFollow(index);
  const seek = useSeekTreatment(index);
  const scale = useTextScale();
  const starts = startsOf(words);
  const marking: Marking = {
    paint: follow.paint,
    chosen: seek.word,
    any: (follow.marked && !follow.whole) || seek.line,
  };
  const look = {
    margin: 0,
    paddingLeft: text.indent,
    fontSize: text.words.fontSize,
    lineHeight: `${text.words.lineHeight}px`,
    fontFamily: fontFamily(text.font),
    color: 'var(--ink)',
    ...markedLook(follow.whole, follow.counting, seek.line),
  } as const;
  const state = currentOf(follow.marked);
  if (!words.some((word) => Option.isSome(word.boxes)))
    return (
      <WithIntro index={index}>
        <p
          ref={follow.ref}
          data-testid="line"
          {...state}
          aria-label={sungName(
            words.map((word) => word.syllables.join('')).join(' '),
            follow.marked,
          )}
          style={{ ...look, textIndent: -text.indent }}
        >
          {words.map((word, w) => (
            <Fragment key={w}>
              {w > 0 && ' '}
              <Word syllables={word.syllables} from={starts[w] ?? 0} w={w} marking={marking} />
            </Fragment>
          ))}
        </p>
      </WithIntro>
    );
  return (
    <WithIntro index={index}>
      <p
        ref={follow.ref}
        data-testid="line"
        {...state}
        style={{
          ...look,
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          ...boxedLook(scale),
        }}
      >
        {words.map((word, w) => (
          <span
            key={w}
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'flex-end',
              marginLeft: hangOf(w, text),
            }}
          >
            {Option.match(word.boxes, {
              onNone: () => (
                <Syllables
                  syllables={word.syllables}
                  from={starts[w] ?? 0}
                  w={w}
                  marking={marking}
                />
              ),
              onSome: (boxes) =>
                boxes.map((box, b) => (
                  <ChordBox
                    key={b}
                    box={box}
                    more={b < boxes.length - 1}
                    text={text}
                    chordKey={chordKey}
                    from={
                      (starts[w] ?? 0) +
                      boxes.slice(0, b).reduce((n, before) => n + before.syllables.length, 0)
                    }
                    w={w}
                    marking={marking}
                  />
                )),
            })}
          </span>
        ))}
      </p>
    </WithIntro>
  );
}

const hyphen = (
  <span aria-hidden style={{ color: 'var(--muted)' }}>
    -
  </span>
);

/** Where a run of syllables stands: its first syllable's place in the line, its word's, and the line's marking. */
interface Placed {
  readonly from: number;
  readonly w: number;
  readonly marking: Marking;
}

/** A word in a line of text: one that has hyphens held whole, so a line breaks only between words. */
function Word({
  syllables,
  from,
  w,
  marking,
}: { readonly syllables: ReadonlyArray<string> } & Placed) {
  if (syllables.length < 2 && !marking.any) return syllables.join('');
  return (
    <span style={{ whiteSpace: 'nowrap' }}>
      <Syllables syllables={syllables} from={from} w={w} marking={marking} />
    </span>
  );
}

/**
 * A word's syllables with a muted hyphen between, as plain text runs: one
 * element for each hyphen only. On the sung line, or the held seek's, each
 * syllable is a run of its own in its paint, the chosen word underlined.
 */
function Syllables({
  syllables,
  from,
  w,
  marking,
}: { readonly syllables: ReadonlyArray<string> } & Placed) {
  const chosen = marking.chosen(w);
  return syllables.map((syllable, s) => (
    <Fragment key={s}>
      {s > 0 && hyphen}
      {(marking.any && (
        <span style={{ ...paintLook(marking.paint(from + s)), ...(chosen && chosenLook) }}>
          {syllable}
        </span>
      )) ||
        syllable}
    </Fragment>
  ));
}

function ChordBox({
  box,
  more,
  text,
  chordKey,
  from,
  w,
  marking,
}: {
  readonly box: Box;
  readonly more: boolean;
  readonly text: ReadingStyle;
  readonly chordKey: Chord.Key;
} & Placed) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column' }}>
      <ChordName chords={box.chords} chordKey={chordKey} text={text} />
      <span style={{ display: 'flex', flexDirection: 'row' }}>
        <span aria-label={box.syllables.join('')}>
          <Syllables syllables={box.syllables} from={from} w={w} marking={marking} />
        </span>
        {more && hyphen}
      </span>
    </span>
  );
}

export function NoHymn({ number }: { readonly number: string }) {
  return (
    <p style={{ margin: 0, padding: 20, fontSize: 17, color: 'var(--ink)' }}>No hymn {number}.</p>
  );
}
