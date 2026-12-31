import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Option, Path, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { sourcesDir } from '../../../corpus.ts';
import { paragraphsOf } from '../../../sources.ts';
import { birth } from './birth.ts';
import {
  digestOf,
  GroundsFile,
  groundProblems,
  isWholeClause,
  leavesOut,
  listProblems,
  sentencesOf,
  unpassed,
} from './grounds.ts';
import { israel } from './israel.ts';
import { kingVerses } from './king-verses.ts';
import {
  boundProblems,
  kingsTold,
  kingVerseProblems,
  misquoted,
  passageProblems,
  tableProblems,
  untabled,
  type Texts,
} from './laws.ts';
import { namesakeVerses, otherMen } from './namesake-verses.ts';
import { passages, versesOf } from './passages.ts';
import { reigns } from './reigns.ts';
import { KingVerse, NamesakeVerse, OtherMan, Passage } from './schema.ts';
import { undated } from './undated.ts';

const decoded = Schema.decodeSync(GroundsFile);
const encoded = Schema.encodeSync(GroundsFile);
const strict = { onExcessProperty: 'error' } as const;
// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const [kjv, grounds] = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const held = yield* fs.readFileString(path.join(import.meta.dir, 'grounds.json'));
    return [
      yield* fs.readFileString(path.join(sourcesDir(path), 'kjv.txt')),
      yield* Schema.decodeEffect(GroundsFile, strict)(held),
    ] as const;
  }).pipe(Effect.provide(BunServices.layer)),
);
const texts: Texts = new Map(paragraphsOf(kjv).map((verse) => [verse.ref, verse.text]));
const told = kingsTold(namesakeVerses, kingVerses);
const reigning = [...reigns, ...israel];
const sentences = sentencesOf(undated, reigning, birth);

describe('the kings who share a name', () => {
  test('every record is what its schema says, with no key it does not declare', () => {
    expect(
      [
        Schema.decodeExit(Schema.Array(NamesakeVerse), strict)(namesakeVerses),
        Schema.decodeExit(Schema.Array(OtherMan), strict)(otherMen),
        Schema.decodeExit(Schema.Array(Passage), strict)(passages),
        Schema.decodeExit(Schema.Array(KingVerse), strict)(kingVerses),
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
    const settled = {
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
    expect(Object.fromEntries(Object.keys(settled).map((ref) => [ref, table.get(ref)]))).toEqual(
      settled,
    );
  });

  test('a person and a king who meet, or who shares his name, stand in one passage the tie quotes, that speaks of no namesake and does not only recall him', () => {
    expect(passageProblems(undated, passages, namesakeVerses)).toEqual([]);
  });

  test('a passage runs over no verse out of hand, and none that tells of another king alone', () => {
    expect(boundProblems(passages, told, texts)).toEqual([]);
  });

  test('each king of the line that a quoted verse names is set beside it, and no verse is quoted for a king it does not tell of', () => {
    const quoted = [
      ...undated.flatMap((person) => [
        ...person.scriptures,
        ...person.under.flatMap((tie) => tie.scriptures),
      ]),
      ...reigning.flatMap((reign) => reign.scriptures),
    ].map((scripture) => scripture.ref);
    expect([
      ...kingVerseProblems(
        kingVerses,
        told,
        otherMen,
        [...quoted, ...passages.flatMap(versesOf)],
        texts,
      ),
      ...misquoted(undated, reigning, told),
    ]).toEqual([]);
  });
});

describe('the grounds of the printed sentences', () => {
  test('words are whole clauses from a mark of the verse to a mark or its end', () => {
    const verse = '¶ He spake, and [they] heard; but Asa went (in haste) home.';
    expect(
      [
        'He spake',
        'and [they] heard',
        'He spake, and [they] heard',
        'but Asa went (in haste) home.',
      ].filter((words) => !isWholeClause(verse, words)),
    ).toEqual([]);
    expect(
      ['spake', '[they] heard', 'He spake,', 'Asa went (in haste) home.', 'in haste'].filter(
        (words) => isWholeClause(verse, words),
      ),
    ).toEqual([]);
  });

  test('every sentence of a person, a reign and the birth stands clause by clause on words of a verse its record quotes, with the act, the doer and the one it is done to the same', () => {
    expect(groundProblems(grounds, sentences, told, undated, texts)).toEqual([]);
  });

  test('every row of the word lists is named by a clause it was read for, and each clause names only rows that stand in it', () => {
    expect(listProblems(grounds)).toEqual([]);
  });

  test('a clause in which a person and a king he is tied to do something to each other has its passage', () => {
    expect(unpassed(grounds, undated, passages)).toEqual([]);
  });

  test('a denial is found however it is printed, and one read to leave an act standing only where it was read', () => {
    const denied = (ref: string, words: string) =>
      leavesOut(ref, words, 'Jeroboam recovers strength again');
    const verse = texts.get('2 Chronicles 13:20') ?? '';
    expect(denied('2 Chronicles 13:20', verse)).toBe(true);
    for (const word of [
      'cannot',
      'can not',
      'NEITHER',
      'nor',
      'None',
      'No',
      'never',
      'Nothing',
      'without',
    ])
      expect([word, denied('MWV1 39', `They ${word} be reconciled`)]).toEqual([word, true]);
    expect(denied('MWV1 39', 'They fail to agree')).toBe(false);
    expect(leavesOut('MWV1 39', 'They cannot agree', 'They fail to agree')).toBe(true);
    expect(denied('MWV1 244', 'No. I. Extract from Ferguson')).toBe(false);
    expect(denied('2 Chronicles 9:29', '[are] they not written')).toBe(false);
    expect(denied('2 Chronicles 9:30', '[are] they not written')).toBe(true);
  });

  test('a false act, turned roles, a verse of another king, an unread change and a missing ground are each found', () => {
    const problemsOf = (
      of: string,
      edit: (words: string) => string,
      read = true,
    ): ReadonlyArray<string> => {
      const ours = grounds.filter((each) => each.of === of);
      const edited = decoded(edit(encoded(ours)));
      const changed = edited.map((each) => ({
        ...each,
        digest: Option.getOrElse(
          Option.liftPredicate(digestOf(each), () => read),
          () => each.digest,
        ),
      }));
      return groundProblems(
        changed,
        sentences
          .filter((each) => each.of === of)
          .map((each) => ({ ...each, says: edit(each.says) })),
        told,
        undated,
        texts,
      );
    };
    const swap = (from: string, to: string) => (words: string) => words.replaceAll(from, to);
    const jonah = 'prophet-jonah who';
    const elisha = 'prophet-elisha who';
    expect(problemsOf(jonah, (words) => words)).toEqual([]);
    expect(problemsOf(jonah, swap('speaks', 'curses'))).toContainEqual(
      expect.stringContaining('"curses" is not what "spake" says'),
    );
    expect(problemsOf(jonah, swap('speaks', 'curses'), false)).toContainEqual(
      expect.stringContaining('changed since it was read'),
    );
    expect(problemsOf(elisha, swap('who comes down to him', 'he comes down to Joash'))).not.toEqual(
      [],
    );
    expect(problemsOf(jonah, swap('reign-jeroboam-ii', 'reign-jeroboam'))).not.toEqual([]);
    const amaziah = 'prophet-man-of-god-to-amaziah who';
    expect(problemsOf(amaziah, swap('the LORD is not with', 'the LORD is with'))).toContainEqual(
      expect.stringMatching(/leaves out a "not".*a denial in other words is refused: reword it/),
    );
    expect(
      problemsOf('reign-pekahiah-of-israel who', swap('"words":"he"', '"words":"Pekah"')),
    ).toContainEqual(expect.stringContaining('"he" is nearer to "killed" than "Pekah"'));
    expect(problemsOf(jonah, swap('He restored the coast', 'restored the coast'))).toContainEqual(
      expect.stringContaining('is not whole clauses of the verse'),
    );
    expect(problemsOf(jonah, swap('speaks = spake', 'speaks = said'))).toContainEqual(
      expect.stringContaining('"speaks" is not what "spake" says'),
    );
    expect(groundProblems([], sentences.slice(0, 1), told, undated, texts)).toEqual([
      expect.stringContaining('has no grounds'),
    ]);
  });
});
