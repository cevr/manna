import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Path, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { sourcesDir } from '../../../corpus.ts';
import { paragraphsOf } from '../../../sources.ts';
import { undated } from '../index.ts';
import { passageProblems, tableProblems, untabled, type Texts } from './laws.ts';
import { namesakeVerses, otherMen } from './namesake-verses.ts';
import { passages } from './passages.ts';
import { NamesakeVerse, OtherMan, Passage } from './schema.ts';

const strict = { onExcessProperty: 'error' } as const;
// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const kjv = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    return yield* fs.readFileString(path.join(sourcesDir(path), 'kjv.txt'));
  }).pipe(Effect.provide(BunServices.layer)),
);
const texts: Texts = new Map(paragraphsOf(kjv).map((verse) => [verse.ref, verse.text]));

describe('the kings who share a name', () => {
  test('every record is what its schema says, with no key it does not declare', () => {
    expect(
      [
        ...namesakeVerses.map((each) => Schema.decodeExit(NamesakeVerse, strict)(each)),
        ...otherMen.map((each) => Schema.decodeExit(OtherMan, strict)(each)),
        ...passages.map((each) => Schema.decodeExit(Passage, strict)(each)),
      ].filter((exit) => exit._tag === 'Failure'),
    ).toEqual([]);
  });

  test('each verse of the table is in hand and names its kings, and the verse that decides for each says who he is by his father, his kingdom or his son', () => {
    expect(tableProblems(namesakeVerses, texts)).toEqual([]);
  });

  test('every verse in hand that prints a name two kings share is in the table, or is of another man', () => {
    expect(untabled(namesakeVerses, otherMen, texts)).toEqual([]);
  });

  test('the verses no father, kingdom or nearness could settle are of the king their narrative tells of', () => {
    const told = {
      '2 Kings 3:13': ['reign-jehoram-of-israel'],
      '2 Kings 8:21': ['reign-jehoram'],
      '2 Kings 8:28': ['reign-ahaziah', 'reign-jehoram-of-israel'],
      '2 Kings 9:14': ['reign-jehoram-of-israel'],
      '2 Kings 11:2': ['reign-jehoram', 'reign-ahaziah', 'reign-joash'],
      '2 Kings 13:11': ['reign-jehoash-of-israel', 'reign-jeroboam-of-israel'],
      '2 Kings 13:13': ['reign-jehoash-of-israel', 'reign-jeroboam-ii-of-israel'],
      '2 Kings 14:3': ['reign-joash'],
      '2 Kings 14:25': ['reign-jeroboam-ii-of-israel'],
      '2 Kings 14:27': ['reign-jeroboam-ii-of-israel', 'reign-jehoash-of-israel'],
      '2 Chronicles 20:37': ['reign-ahaziah-of-israel'],
      '2 Chronicles 21:12': ['reign-jehoram'],
      '2 Chronicles 22:5': ['reign-ahaziah', 'reign-jehoram-of-israel'],
      '2 Chronicles 22:11': ['reign-joash', 'reign-ahaziah', 'reign-jehoram'],
      '2 Chronicles 24:24': ['reign-joash'],
    };
    const table = new Map(
      namesakeVerses.map((verse) => [verse.ref, verse.kings.map((king) => king.reign)]),
    );
    expect(Object.fromEntries(Object.keys(told).map((ref) => [ref, table.get(ref)]))).toEqual(told);
  });

  test('a person and a king who meet, or who shares his name, stand in one passage the tie quotes, that speaks of no namesake and does not only recall him', () => {
    expect(passageProblems(undated, passages, namesakeVerses)).toEqual([]);
  });
});
