/**
 * The chord sheet's route, as v2's (`src/reader/ChordSheet.tsx`): its
 * params name, each as JSON, `chords`, the chords a tapped place shows, and
 * `played`, the key they are played in, so a link to it is the same on
 * both apps. Not `key`: One's router keeps a param of that name out of the
 * URL, so a reload would lose it; a link that names the key `key` still
 * opens its chord.
 */

import * as Chord from '@manna/hymnal/chord';
import { Option, Schema } from 'effect';

const ChordsParam = Schema.fromJsonString(Schema.Array(Chord.Chord));
const KeyParam = Schema.fromJsonString(Chord.Key);
const encodeChords = Schema.encodeSync(ChordsParam);
const encodeKey = Schema.encodeSync(KeyParam);
const decodeChords = Schema.decodeUnknownOption(ChordsParam);
const decodeKey = Schema.decodeUnknownOption(KeyParam);

/** The sheet's route for `chords` played in `key`. */
export const chordHref = (chords: ReadonlyArray<Chord.Chord>, key: Chord.Key) =>
  `/chord?${String(new URLSearchParams({ chords: encodeChords(chords), played: encodeKey(key) }))}` as const;

/** The route's params as they come. */
export interface ChordParams {
  readonly chords?: string;
  readonly played?: string;
  readonly key?: string;
}

/** What the sheet shows. */
export interface Shown {
  readonly chords: ReadonlyArray<Chord.Chord>;
  readonly key: Chord.Key;
}

/** The chords and key the params name, or none when they name no chord. */
export const shownOf = (params: ChordParams): Option.Option<Shown> =>
  Option.all({
    chords: decodeChords(params.chords),
    key: decodeKey(params.played ?? params.key),
  }).pipe(Option.filter(({ chords }) => chords.length > 0));
