import { describe, expect, test } from 'bun:test';
import { Effect, Option } from 'effect';

import { recordFile } from '../content/record.ts';
import { BOOKS } from './books.ts';
import { content, textOf } from './fixtures.ts';
import { chapterOf, chaptersCited, contentsOf, libraryOf, versesOf } from './library.ts';

const FIRST = recordFile.chapter('cis', 1);
const library = Effect.runSync(libraryOf(content));
const verseOf = versesOf(content);

/** The first chapter of The Cross and Its Shadow read out of the content with one file's words changed: what it refuses with. */
const refusalOf = (file: string, change: (text: string) => string) => {
  const changed = new Map([...content, [file, change(textOf(file))]]);
  return Effect.runSync(
    libraryOf(changed).pipe(
      Effect.flatMap((read) => chapterOf(changed, read, versesOf(changed), { book: 'cis', n: 1 })),
      Effect.match({ onFailure: (problem) => problem.message, onSuccess: () => '' }),
    ),
  );
};
const verse = (id: string) => Option.getOrUndefined(Effect.runSync(verseOf(id)));

describe('the index of the books', () => {
  test('has every chapter of the nine, numbered from 1 with no gap, each titled and in its place', () => {
    const books = BOOKS.map(({ id }) => library.book(id));
    expect(books.map(({ id, chapters }) => [id, chapters.length])).toEqual([
      ['sdp', 18],
      ['ssp', 24],
      ['cis', 50],
      ['pp', 73],
      ['pk', 60],
      ['da', 87],
      ['aa', 58],
      ['gc', 42],
      ['dar', 34],
    ]);
    for (const { chapters } of books) {
      expect(chapters.map(({ n }) => n)).toEqual(chapters.map((_, at) => at + 1));
      expect(chapters.filter(({ title }) => title.trim() === '')).toEqual([]);
    }
  });

  test('keeps the number a book prints where it begins again, under the part it stands in', () => {
    expect(
      contentsOf(library, 'dar').map(({ title, chapters }) => [title, chapters.length]),
    ).toEqual([
      ['Daniel', 12],
      ['The Revelation', 22],
    ]);
    const thirteenth = Option.getOrUndefined(library.chapter('dar', 13));
    expect(thirteenth?.printed).toBe(1);
  });

  test('finds the chapters a printed reference names', () => {
    const cited = (ref: string) =>
      chaptersCited(library, ref).map(({ book, n }) => `${book} ${String(n)}`);
    expect(cited('Stephen Haskell, SDP 37.2')).toEqual(['sdp 2']);
    expect(cited('PK 491–502')).toEqual(['pk 40']);
    expect(cited('DAR 117, 126–131')).toEqual(['dar 7']);
    expect(cited('GC 5')).toEqual([]);
    expect(cited('Daniel 2:38')).toEqual([]);
  });

  test('is refused when a chapter is missing from it or stands out of its place', () => {
    expect(refusalOf(recordFile.index, (text) => text.replace(/\{"n":7,[^}]*\},/, ''))).toBe(
      'content/books/index.jsonl:1: sdp has no chapter 7 where it should stand',
    );
    expect(
      refusalOf(recordFile.index, (text) => text.replace('"first":"28.1"', '"first":"12.1"')),
    ).toBe('content/books/index.jsonl:1: sdp has a chapter out of its place at 12.1');
  });
});

describe('a chapter’s record', () => {
  const secondOf = (text: string) => text.split('\n').slice(0, 9).at(-1) ?? '';

  test('is refused when it is missing, or is not the one the index names', () => {
    const none = new Map([...content].filter(([file]) => file !== FIRST));
    expect(
      Effect.runSync(
        chapterOf(none, library, verseOf, { book: 'cis', n: 1 }).pipe(
          Effect.flip,
          Effect.map((problem) => problem.message),
        ),
      ),
    ).toBe('content/books/cis/001.jsonl:1: the file is missing');
    expect(refusalOf(FIRST, (text) => text.replace('"n":1', '"n":2'))).toMatch(
      /^content\/books\/cis\/001\.jsonl:1: /,
    );
  });

  test('is refused when a reference is said twice or stands out of order', () => {
    expect(
      refusalOf(FIRST, (text) =>
        text.replace(secondOf(text), `${secondOf(text)}\n${secondOf(text)}`),
      ),
    ).toMatch(/^content\/books\/cis\/001\.jsonl:10: CIS [\d.]+ is said twice$/);
    expect(refusalOf(FIRST, (text) => text.replace('"CIS 14.2"', '"CIS 14.9"'))).toBe(
      'content/books/cis/001.jsonl:1: CIS 14.3 is out of its order',
    );
  });

  test('is refused when it has a block of a kind there is none of', () => {
    expect(
      refusalOf(FIRST, (text) =>
        text.replace('"_tag":"Words","ref":"CIS 15.1"', '"_tag":"Verse","ref":"CIS 15.1"'),
      ),
    ).toMatch(/^content\/books\/cis\/001\.jsonl:7: /);
  });

  test('is refused when it links to a verse that is not here, by its chapter and reference', () => {
    expect(refusalOf(FIRST, (text) => text.replace('"genesis-2-17"', '"genesis-2-99"'))).toMatch(
      /^content\/books\/cis\/001\.jsonl:\d+: CIS chapter 1 links to verse "genesis-2-99" at CIS [\d.]+, and it is not here$/,
    );
  });
});

describe('a verse a link names', () => {
  test('opens as one verse, a run of them, or several places in one chapter or two', () => {
    expect(verse('genesis-2-17')).toMatchObject({ ref: 'Genesis 2:17', verses: [{ n: 17 }] });
    expect(verse('john-2-19_2-21')).toMatchObject({
      ref: 'John 2:19, 21',
      verses: [{ n: 19 }, { n: 21 }],
    });
    expect(verse('daniel-2-31-33')?.ref).toBe('Daniel 2:31–33');
  });

  test('is none where the verse or the whole chapter is not here', () => {
    expect(verse('john-2-99')).toBeUndefined();
    expect(verse('john-2')).toBeUndefined();
    expect(verse('enoch-1-1')).toBeUndefined();
  });
});
