import { describe, expect, test } from 'bun:test';
import type * as Chord from '@manna/hymnal/chord';
import { Option } from 'effect';

import { chordHref, shownOf } from './href';

const db: Chord.Key = { tonic: 'Db', minor: false };
const tonic: Chord.Chord = { root: 0, quality: '' };
const slash: Chord.Chord = { root: 5, quality: '', bass: 9 };

const paramsOf = (href: string) => Object.fromEntries(new URL(href, 'http://x').searchParams);

describe('the chord route', () => {
  test("names its chords and key as v2's link does", () => {
    expect(chordHref([tonic], db)).toBe(
      '/chord?chords=%5B%7B%22root%22%3A0%2C%22quality%22%3A%22%22%7D%5D&played=%7B%22tonic%22%3A%22Db%22%2C%22minor%22%3Afalse%7D',
    );
  });

  test('its params read back as the chords and key it was given', () => {
    expect(shownOf(paramsOf(chordHref([tonic, slash], db)))).toEqual(
      Option.some({ chords: [tonic, slash], key: db }),
    );
  });

  test('a link naming the key `key` still opens its chord', () => {
    const { chords, played } = paramsOf(chordHref([tonic], db));
    expect(Option.isSome(shownOf({ chords, key: played }))).toBe(true);
  });

  test('no chords, no key or a broken param shows no chord', () => {
    const { chords, played } = paramsOf(chordHref([tonic], db));
    expect(shownOf({})).toEqual(Option.none());
    expect(shownOf({ chords })).toEqual(Option.none());
    expect(shownOf({ chords: '[]', played })).toEqual(Option.none());
    expect(shownOf({ chords: '[{', played })).toEqual(Option.none());
  });
});
