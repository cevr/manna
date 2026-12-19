/**
 * The sheet a tap on a chord opens, as v2's (`src/reader/ChordSheet.tsx`):
 * how to play each chord the tapped place shows, as the page shows it (in
 * the played key), each as a chord box (`ChordBox.tsx`) under its name,
 * centred in the sheet. A chord played over its root instead of its bass
 * says so under its name (`Played as <chord>`); a chord with no fingering
 * says that; a route naming no chord says `No chord`.
 *
 * The sheet is the route `/chord` (`href.ts`), on a phone a form sheet
 * with its grabber of one family with the player sheet: a drag down closes
 * it, as does `Done`. It says no capo: a shape is the same at any fret, so
 * a played chord's sheet is the same at every capo. A card a link opens
 * while it is up takes its place (`useGivesWay`).
 */

import * as Chord from '@manna/hymnal/chord';
import { Option } from 'effect';
import { useParams, useRouter } from 'one';

import { describe, fingeringOf } from '~/hymns/shapes';

import { available } from '~/tuner/native';

import { useGivesWay } from '../player/givesWay';
import { ChordBox } from './ChordBox';
import { type ChordParams, type Shown, shownOf } from './href';
import './chords.css';

export function ChordScreen() {
  useGivesWay();
  return <ChordSheet shown={shownOf(useParams<ChordParams>())} />;
}

function ChordSheet({ shown }: { readonly shown: Option.Option<Shown> }) {
  const router = useRouter();
  return (
    <div data-testid="chord-sheet" className="chord-sheet">
      <div className="chord-head">
        {available && (
          <button
            type="button"
            aria-label="Tuner"
            className="chord-done"
            onClick={() => router.push('/tuner')}
          >
            Tuner
          </button>
        )}
        <button
          type="button"
          aria-label="Done"
          className="chord-done"
          onClick={() => router.back()}
        >
          Done
        </button>
      </div>
      <div data-testid="chord-boxes" className="chord-boxes">
        {Option.match(shown, {
          onNone: () => <span className="chord-note">No chord</span>,
          onSome: ({ chords, key }) =>
            chords.map((chord, k) => <Played key={k} chord={chord} playedKey={key} at={k} />),
        })}
      </div>
    </div>
  );
}

/** One chord's name over its box, or a word that it has none. */
function Played({
  chord,
  playedKey,
  at,
}: {
  readonly chord: Chord.Chord;
  readonly playedKey: Chord.Key;
  readonly at: number;
}) {
  const name = Chord.format(chord, playedKey);
  return Option.match(fingeringOf(chord, playedKey), {
    onNone: () => (
      <div className="chord-played">
        <span className="chord-name">{name}</span>
        <span className="chord-note">No fingering for this chord yet.</span>
      </div>
    ),
    onSome: (fingering) => {
      const playedAs = Option.map(fingering.playedAs, (as) => Chord.format(as, playedKey));
      return (
        <div className="chord-played">
          <span className="chord-name" aria-hidden>
            {name}
          </span>
          {Option.match(playedAs, {
            onNone: () => <></>,
            onSome: (as) => (
              <span className="chord-note" aria-hidden>
                {`Played as ${as}`}
              </span>
            ),
          })}
          <ChordBox
            fingering={fingering}
            label={describe(fingering, name, playedAs)}
            testID={`chord-box-${at}`}
          />
        </div>
      );
    },
  });
}
