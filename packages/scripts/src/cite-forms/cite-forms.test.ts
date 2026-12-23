import { describe, expect, it } from 'bun:test';
import { noBible, readCitations } from '@manna/core/local-book';
import { Option } from 'effect';

import { blindTokens, oracleLinks } from './oracle.ts';
import { romanValue } from './roman.ts';
import { scoreParagraph } from './score.ts';
import { classesOf } from './classes.ts';
import { quotes } from './verse.ts';
import { sharedRun } from './shared-run.ts';
import { platformLinks } from './spans.ts';

describe('platformLinks', () => {
  it('reads each link span out of the nodes, a page break printing nothing', () => {
    const read = platformLinks(
      '[{"_tag":"Text","text":"See "},{"_tag":"PageBreak","page":6},{"_tag":"ScriptureRef","title":"Psalms 119:105","dataLink":"1965.1","children":[{"_tag":"Text","text":"Ps. 119:105"}]},{"_tag":"Text","text":"."}]',
    );
    expect(read.text).toBe('See Ps. 119:105.');
    expect(read.links.map((link) => [link.start, link.end, Option.getOrNull(link.verse)])).toEqual([
      [4, 15, { book: 19, chapter: 119, verse: 105 }],
    ]);
  });
});

describe('the Roman oracle', () => {
  it('reads a book, a Roman chapter and an Arabic verse, and classes what it cannot see', () => {
    expect([romanValue('viii'), romanValue('xiv'), romanValue('xlix'), romanValue('q')]).toEqual([
      8, 14, 49, 0,
    ]);
    const text = 'The sanctuary (Dan. viii. 13, 14; ix. 24) and Ant. xiii. 5.';
    expect(
      oracleLinks(text).map((link) => [link.printed, link.book, link.chapter, link.verse]),
    ).toEqual([['Dan. viii. 13', 27, 8, 13]]);
    expect(blindTokens(text).map((token) => [token.printed, token.class])).toEqual([
      ['ix. 24', 'list'],
      ['xiii. 5', 'not-a-book'],
    ]);
  });
});

describe('scoreParagraph', () => {
  it('counts right, wrong, missed and extra against the truth', () => {
    const text = 'Gen. 1:1. Ex. 20:8. then the third. And Lev. 1:1.';
    const truth = [
      {
        start: 0,
        end: 8,
        printed: 'Gen. 1:1',
        verse: Option.some({ book: 1, chapter: 1, verse: 1 }),
      },
      {
        start: 10,
        end: 18,
        printed: 'Ex. 20:8',
        verse: Option.some({ book: 2, chapter: 20, verse: 9 }),
      },
      {
        start: 25,
        end: 34,
        printed: 'the third',
        verse: Option.some({ book: 15, chapter: 8, verse: 35 }),
      },
    ];
    const { tally } = scoreParagraph(text, truth, readCitations(text, Option.none(), [], noBible));
    expect([tally.right, tally.wrong, tally.missed, tally.silent, tally.extra]).toEqual([
      1, 1, 1, 1, 1,
    ]);
  });
});

describe('the verse-text check', () => {
  it('counts the words a paragraph and a verse share in a row', () => {
    const verse = '9 And Enos lived ninety years, and begat Cainan:';
    expect(sharedRun('“And Enos lived ninety years, and begat Cainan.” v. 9.', verse)).toBe(8);
    expect(quotes('Enos lived long', verse)).toBe(false);
  });
});

describe('classesOf', () => {
  it('calls a citation explicit when it prints its book or continues a list that does', () => {
    const text = 'See Rom. 8:1, 4; 9:3 and verse 14, then chap. 5:2, 3:5, 2 Cor. 1:1 and Ps. 23.';
    let cursor = 0;
    const spans = [
      'Rom. 8:1',
      '4',
      '9:3',
      'verse 14',
      'chap. 5:2',
      '3:5',
      '2 Cor. 1:1',
      'Ps. 23',
    ].map((printed) => {
      const start = text.indexOf(printed, cursor);
      cursor = start + printed.length;
      return { start, end: cursor, printed };
    });
    expect(classesOf(text, spans)).toEqual([
      'explicit',
      'explicit',
      'explicit',
      'relative',
      'relative',
      'relative',
      'explicit',
      'explicit',
    ]);
  });
});
