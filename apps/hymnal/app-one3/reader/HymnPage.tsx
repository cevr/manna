/**
 * A hymn's page on One 3: its section and first passage as a quiet line,
 * its number and title, a notice while chords are on and the hymn has none,
 * then each stanza under its number and the refrain, marked and set in, each
 * time it is sung. Each sung line is its words, a muted hyphen between the
 * syllables of a word, and with chords on, each chord over the syllable it
 * changes on, spelled in the key the hymn's move reaches. A line that wraps
 * hangs under its first word. The words are set at the reader's size, font
 * and spacing (`src/reader/reading.ts`).
 */

import * as Chord from '@manna/hymnal/chord';
import { useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import bundled from 'virtual:hymnal-chords';
import { Fragment, useMemo } from 'react';

import { chordBook, hasChords, type HymnChords, playedKey } from '~/hymns/chords';
import type { HymnText } from '~/hymns/hymns';
import { referencesOf } from '~/hymns/indexes';
import { styled } from '~/hymns/simple';
import { headLine } from '~/reader/head-line';
import { readingStyle, type ReadingStyle } from '~/reader/reading';

import { settings } from '../state/store';
import { serifFamily } from '../ui/platform';
import { type Box, type LineWord, pageOf, type PageSection } from './lines';

const book = chordBook(bundled);

const hymnKeyAtRest: Chord.Key = { tonic: 'C', minor: false };

export function HymnPage({ hymn }: { readonly hymn: HymnText }) {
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
  return (
    <article
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 8,
        paddingBottom: 48,
      }}
    >
      <header style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>
          {headLine(hymn.topic, referencesOf(hymn.number))}
          <span style={{ whiteSpace: 'pre', color: 'var(--accent)' }}>{'  ›'}</span>
        </p>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'baseline',
            gap: 10,
            fontSize: 22,
          }}
        >
          <span
            style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: 'var(--accent)' }}
          >
            {hymn.number}
          </span>
          <h1
            style={{ flexShrink: 1, margin: 0, fontSize: 22, fontWeight: 700, color: 'var(--ink)' }}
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
      {page.map((section, k) => (
        <SectionView key={k} section={section} text={text} chordKey={key} />
      ))}
    </article>
  );
}

/** A section's indent and slant: a refrain set in and in italics, as v2's is. */
const sectionLook = (kind: PageSection['kind']) => {
  if (kind === 'refrain') return { paddingLeft: 16, fontStyle: 'italic' } as const;
  return { paddingLeft: 0, fontStyle: 'normal' } as const;
};

function SectionView({
  section,
  text,
  chordKey,
}: {
  readonly section: PageSection;
  readonly text: ReadingStyle;
  readonly chordKey: Chord.Key;
}) {
  return (
    <section aria-label={section.name} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <h2 style={{ margin: 0, fontSize: 13, fontWeight: 600, color: 'var(--muted)' }}>
        {section.label}
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', ...sectionLook(section.kind) }}>
        {section.lines.map((line, l) => (
          <Line key={l} words={line} text={text} chordKey={chordKey} />
        ))}
      </div>
    </section>
  );
}

const fontFamily = (font: ReadingStyle['font']) => {
  if (font === 'serif') return serifFamily;
  return 'system-ui, -apple-system, sans-serif';
};

/** A line's flow: words on a baseline, or with chords, boxes on their foot with room between. */
const lineLook = (boxed: boolean) => {
  if (boxed) return { alignItems: 'flex-end', columnGap: 5, rowGap: 6, marginBottom: 8 } as const;
  return { alignItems: 'baseline', columnGap: 0, rowGap: 0, marginBottom: 0 } as const;
};

/** The line's first word hangs out of the indent its wrapped rest sits at. */
const hangOf = (w: number, text: ReadingStyle) => {
  if (w === 0) return -text.indent;
  return 0;
};

/** The space a plain word keeps after it: none after the line's last. */
const spaceAfter = (w: number, words: ReadonlyArray<LineWord>) => {
  if (w < words.length - 1) return '\u00A0';
  return '';
};

function Line({
  words,
  text,
  chordKey,
}: {
  readonly words: ReadonlyArray<LineWord>;
  readonly text: ReadingStyle;
  readonly chordKey: Chord.Key;
}) {
  const boxed = words.some((word) => Option.isSome(word.boxes));
  return (
    <p
      style={{
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        ...lineLook(boxed),
        margin: 0,
        paddingLeft: text.indent,
        fontSize: text.words.fontSize,
        lineHeight: `${text.words.lineHeight}px`,
        fontFamily: fontFamily(text.font),
        color: 'var(--ink)',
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
            onNone: () => <Syllables syllables={word.syllables} after={spaceAfter(w, words)} />,
            onSome: (boxes) =>
              boxes.map((box, b) => (
                <ChordBox
                  key={b}
                  box={box}
                  more={b < boxes.length - 1}
                  text={text}
                  chordKey={chordKey}
                />
              )),
          })}
        </span>
      ))}
    </p>
  );
}

const hyphen = (
  <span aria-hidden style={{ color: 'var(--muted)' }}>
    -
  </span>
);

function Syllables({
  syllables,
  after,
}: {
  readonly syllables: ReadonlyArray<string>;
  readonly after: string;
}) {
  return (
    <span aria-label={syllables.join('')}>
      {syllables.map((syllable, s) => (
        <Fragment key={s}>
          {s > 0 && hyphen}
          {syllable}
        </Fragment>
      ))}
      {after}
    </span>
  );
}

function ChordBox({
  box,
  more,
  text,
  chordKey,
}: {
  readonly box: Box;
  readonly more: boolean;
  readonly text: ReadingStyle;
  readonly chordKey: Chord.Key;
}) {
  const names = box.chords.map((chord) => Chord.format(chord, chordKey)).join(' ');
  return (
    <span style={{ display: 'flex', flexDirection: 'column' }}>
      <span
        style={{
          minHeight: text.chords.lineHeight,
          paddingRight: 6,
          fontSize: text.chords.fontSize,
          lineHeight: `${text.chords.lineHeight}px`,
          fontWeight: 600,
          fontStyle: 'normal',
          color: 'var(--chord)',
        }}
      >
        {names}
      </span>
      <span style={{ display: 'flex', flexDirection: 'row' }}>
        <Syllables syllables={box.syllables} after="" />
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
