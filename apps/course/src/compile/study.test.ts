import { describe, expect, test } from 'bun:test';

import { recordFile } from '../content/record.ts';
import { content, studyFaults, textOf } from './fixtures.ts';
import { chapters, lessons, refusalOf } from './garden-fixtures.ts';
import { targetsOf } from './links.ts';

const FIRST = recordFile.chapter('cis', 1);

describe('the study of a chapter', () => {
  const studied = (book: string, n: number) =>
    chapters.find((each) => each.book.id === book && each.n === n);
  const asksIn = (book: string, n: number) =>
    (studied(book, n)?.passages ?? []).flatMap(({ asks }) => asks);

  test('asks every question over a passage that holds the words of its answer, as it is stored', () => {
    expect(chapters.flatMap((each) => studyFaults(content, each))).toEqual([]);
    expect(asksIn('cis', 1).length).toBe(76);
    expect(asksIn('cis', 1).filter(({ words }) => words.length === 0)).toEqual([]);
  });

  test('asks Haskell’s own questions over the paragraphs they name, with no words marked where no key gives them', () => {
    expect(asksIn('sdp', 5).length).toBe(20);
    expect(asksIn('sdp', 5).flatMap(({ words }) => words)).toEqual([]);
    const both = studied('sdp', 3)?.passages.find(({ blocks }) => blocks.includes('sdp-40-6'));
    expect(both?.blocks).toEqual(['sdp-40-5', 'sdp-40-6']);
  });

  test('leaves out the questions on words our copy of the book lacks', () => {
    const left = Array.from({ length: 34 }, (_, at) => `h${String(at + 1)}`).filter(
      (id) => !asksIn('sdp', 3).some((ask) => ask.id === id),
    );
    expect(left).toEqual(['h23', 'h24', 'h25', 'h26', 'h27', 'h28']);
  });

  test('is offered by no chapter without questions, or whose questions have no passage in it', () => {
    expect(studied('pk', 37)?.passages).toEqual([]);
    expect(textOf('ssp-questions/questions.jsonl')).toContain('{"chapter":"XVI",');
    expect(studied('ssp', 16)?.text.length).toBeGreaterThan(0);
    expect(studied('ssp', 16)?.passages).toEqual([]);
  });

  test('says of a question that goes on with "it" what that is', () => {
    const asked = asksIn('cis', 1).find(({ id }) => id === 't3a');
    expect(asked?.question).toBe('What did John call it? Give the text.');
    expect(asked?.lead).toBe('What did Solomon call the heavenly sanctuary? Give the text.');
  });

  test('is refused when its text no longer holds an answer', () => {
    expect(
      refusalOf(FIRST, (text) =>
        text.replace('the Lord has given a compass', 'the Lord gave a compass'),
      ),
    ).toMatch(/cis-key\.jsonl:1: the answer to q1a is not in CIS 15\.1/);
  });
});

describe('Look back', () => {
  const items = lessons.flatMap(({ n, text }) =>
    text.flatMap((block) =>
      [block]
        .flatMap((each) => (each._tag === 'LookBack' && each.items) || [])
        .map((item) => ({ n, ...item })),
    ),
  );

  test('has an answer to every question of every written lesson, each with a place that opens', () => {
    const asked = [...content].flatMap(([name, text]) => {
      if (!/^lessons\/.+\/chapter\.md$/.test(name)) return [];
      return text.split('## Look back')[1]?.match(/^\d+\. /gm) ?? [];
    });
    expect(asked.length).toBe(6);
    expect(items.length).toBe(asked.length);
    const dead = items.filter(({ n, answer }) => {
      const verses = lessons.find((each) => each.n === n)?.opens.verses ?? {};
      const places = targetsOf(answer);
      return (
        places.length === 0 ||
        places.some(({ kind, id }) => kind === 'verse' && !Object.hasOwn(verses, id))
      );
    });
    expect(dead).toEqual([]);
  });

  test.each([
    {
      file: 'lessons/031/look-back.md',
      link: 'daniel-1-17',
      dead: 'daniel-1-99',
      words: 'He gave all four',
      term: 'Realm',
      retelling: 'Realm means kingdom, and He gave all four',
    },
    {
      file: 'lessons/033/look-back.md',
      link: 'luke-2-1',
      dead: 'luke-2-99',
      words: 'Rome conquered',
      term: 'Brass',
      retelling: 'brass is a hard metal, and Rome conquered',
    },
  ])(
    'in $file is refused with a question unanswered, an answer to none, one that names no place, or one that explains a word of the margin',
    ({ file, link, dead, words, term, retelling }) => {
      expect(refusalOf(file, (text) => text.replace(/^3\. .+\n/m, ''))).toBe(
        `content/${file}:1: Look back question 3 has no answer`,
      );
      expect(refusalOf(file, (text) => `${text}4. Rome.\n`)).toBe(
        `content/${file}:11: this answers no question of its place`,
      );
      expect(refusalOf(file, (text) => text.replace(/^1\. .+$/m, '1. God did.'))).toBe(
        `content/${file}:8: the answer names no place`,
      );
      expect(refusalOf(file, (text) => text.replace(`verse:${link}|`, `verse:${dead}|`))).toBe(
        `content/${file}:10: a link leads to verse "${dead}", and there is none`,
      );
      expect(refusalOf(file, (text) => text.replace(words, retelling))).toStartWith(
        `content/${file}:10: "${term}" is explained in the margin and again`,
      );
    },
  );
});
