/**
 * What the chosen chord placement does, drawn under its choices: one line
 * of the open hymn with its chords where the placement lays them, the hymn
 * page's own `Line` in the reader's words, chord style, key and capo, then
 * one plain sentence. The line is the hymn's that tells the placements
 * apart best (`exampleOf`); with no hymn open it is `SAMPLE`'s, as it is
 * where `differing` asks for a line the placements lay differently and the
 * hymn has none. It is a picture: its chords take no press, and VoiceOver
 * reads it as one image, its words and chords. The sentence is told as it
 * changes, and one more says which other placements lay this hymn alike.
 */

import type { Placement } from '@manna/hymnal/placement';
import { useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { useMemo } from 'react';

import { playedKey } from '~/hymns/chords';
import { hymnAt } from '~/hymns/hymns';
import { type ChordStyle, styled } from '~/hymns/simple';

import { useTextScale } from '../lists/scale';
import { Line } from '../reader/HymnPage';
import { pick } from '../player/pick';
import { settings } from '../state/store';
import { onWeb } from '../ui/platform';
import {
  alikeNote,
  describes,
  type Example,
  exampleOf,
  pictureOf,
  pictureStyle,
  SAMPLE,
} from './example';
import { reader } from './reader';
import './dials.css';

const lineOf = (number: number, style: ChordStyle) =>
  hymnAt(String(number)).pipe(
    Option.flatMap((hymn) =>
      exampleOf(hymn, (placement) =>
        Option.map(reader.book.of(number, placement), (chords) => styled(chords, style)),
      ),
    ),
    Option.map((example) => ({ number, example })),
  );

export function PlacementExample({
  open,
  placement,
  differing = false,
}: {
  /** The open hymn, if one is. */
  readonly open: Option.Option<number>;
  readonly placement: Placement;
  readonly differing?: boolean;
}) {
  const style = useAtomValue(settings.chordStyle);
  const number = Option.getOrElse(open, () => SAMPLE);
  const shown = useMemo(
    () =>
      lineOf(number, style).pipe(
        Option.filter(({ example }) => !differing || example.ways > 1),
        Option.orElse(() => lineOf(SAMPLE, style)),
      ),
    [number, style, differing],
  );
  return (
    <div className="placement-example">
      {Option.match(shown, {
        onNone: () => <></>,
        onSome: (line) => <Picture {...line} placement={placement} />,
      })}
      <p className="placement-says" data-testid="placement-says" aria-live="polite">
        {describes[placement]}
      </p>
      {Option.match(
        Option.flatMap(shown, ({ example }) => alikeNote(example.alike(placement))),
        {
          onNone: () => <></>,
          onSome: (note) => <p className="placement-alike">{note}</p>,
        },
      )}
    </div>
  );
}

function Picture({
  number,
  example,
  placement,
}: {
  readonly number: number;
  readonly example: Example;
  readonly placement: Placement;
}) {
  const move = useAtomValue(settings.move(number));
  const size = useAtomValue(settings.reading.size);
  const font = useAtomValue(settings.reading.font);
  const spacing = useAtomValue(settings.reading.spacing);
  const scale = useTextScale();
  const key = playedKey(example.key, move);
  const line = example.lines[placement];
  return (
    <div role="img" aria-label={pictureOf(line, key)} data-testid="placement-line">
      <div
        aria-hidden
        {...pick<{ readonly inert?: boolean }>(onWeb, { inert: true }, {})}
        style={{ pointerEvents: 'none' }}
      >
        <Line
          index={0}
          words={line}
          text={pictureStyle({ size, font, spacing }, scale)}
          chordKey={key}
        />
      </div>
    </div>
  );
}
