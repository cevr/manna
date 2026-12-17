import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import type { LocalParagraph } from '@manna/core/local-book';
import { byStanzas, verseBlocksOf, verseFindings, type VerseInk } from './stanzas.ts';

const PROSE = [
  '1. What does the Lord ask of those who would follow him in his way?',
  'Ans.— That they come to him in faith, and walk with him all their days,',
  'forsaking the vain things of this world, and the pleasures that pass',
  'away with it, as the Scripture says of them. Heb. 4:15, 16.',
];
const VERSE = [
  'How vain are all things here below!',
  'How false, and yet how fair!',
  'Each pleasure hath its poison too,',
  'And every sweet a snare.',
  'The brightest things below the sky',
  'Give but a flattering light;',
  'We should suspect some danger nigh',
  'Where we possess delight.',
];
const AUTHOR = 'ISAAC WATTS.';

const line = (text: string, lead: number, top: number, right: number): VerseInk => ({
  text,
  left: lead,
  lead,
  top,
  bottom: top + 30,
  right,
});

/** A page as the scan reads it: four lines of prose to the margin, two
 *  stanzas of verse in the verse column 70 px apart at a pitch of 40, and
 *  the author signed to the right; the first verse line as `opening`. */
const page = (opening: string): readonly VerseInk[] => [
  ...PROSE.map((text, index) => line(text, 290 + 40 * Number(index === 0), 100 + 40 * index, 1400)),
  ...[opening, ...VERSE.slice(1)].map((text, index) =>
    line(text, 520, 280 + 40 * index + 30 * Number(index >= 4), 1000),
  ),
  line(AUTHOR, 800, 640, 1000),
];

/** The book's words: every word of the verse and prose above, and the
 *  one signature the pages print. */
const WORDS = {
  isWord: (word: string) =>
    [...PROSE, ...VERSE].some((text) =>
      text
        .toLowerCase()
        .split(/[^a-z]+/)
        .includes(word),
    ),
  looked: () => false,
  signatures: new Set([AUTHOR]),
};

/** The page's lines on page 7, none on any other. */
const onPage = (opening: string) => (at: number) => (at === 7 && page(opening)) || [];

const joined = (opening: string): readonly LocalParagraph[] => [
  {
    page: 7,
    kind: 'answer',
    text: [...PROSE.slice(1), opening, ...VERSE.slice(1), AUTHOR].join(' '),
  },
];

describe('a block of verse set as its page sets it', () => {
  test('the hymn is cut from the prose, each stanza a paragraph, the author his own', () => {
    const paragraphs = joined(VERSE[0] ?? '');
    const placed = onPage(VERSE[0] ?? '');
    const blocks = verseBlocksOf(paragraphs, placed);
    expect(
      blocks.map((block) => [block.lines.length, block.stanzas, Option.isSome(block.author)]),
    ).toEqual([[8, [0, 4], true]]);
    expect(
      verseFindings(paragraphs, blocks, WORDS).findings.map((finding) => finding.fault),
    ).toEqual([
      'a hymn opening joined to prose',
      'a stanza gap inside a paragraph',
      'an author joined to a stanza',
    ]);
    const versed = byStanzas(paragraphs, blocks);
    expect(versed.map((paragraph) => [paragraph.kind, paragraph.text])).toEqual([
      ['answer', PROSE.slice(1).join(' ')],
      ['answer', VERSE.slice(0, 4).join(' ')],
      ['answer', VERSE.slice(4).join(' ')],
      ['paragraph', AUTHOR],
    ]);
    expect(verseFindings(versed, verseBlocksOf(versed, placed), WORDS).findings).toEqual([]);
  });

  test('a drop capital read as more letters than the book holds leaves the citation with the prose', () => {
    const paragraphs = joined('HOW vain are all things here below!');
    const placed = onPage('on OW vain are all things here below!');
    const versed = byStanzas(paragraphs, verseBlocksOf(paragraphs, placed));
    expect(versed.map((paragraph) => paragraph.text.slice(0, 24))).toEqual([
      (PROSE[1] ?? '').slice(0, 24),
      'HOW vain are all things ',
      'The brightest things bel',
      AUTHOR,
    ]);
    expect(versed[0]?.text.endsWith('Heb. 4:15, 16.')).toBe(true);
  });

  test('an opening on no word, a missing author and a signature misread are named', () => {
    const misread = joined('OW vain are all things here below!').map((paragraph) => ({
      ...paragraph,
      text: paragraph.text.replace(AUTHOR, 'ISAAG WATTS.'),
    }));
    const placed = onPage('OW vain are all things here below!');
    const versed = byStanzas(misread, verseBlocksOf(misread, placed));
    expect(
      verseFindings(versed, verseBlocksOf(versed, placed), WORDS).findings.map((f) => f.fault),
    ).toEqual(['a hymn opening on no word', 'a signature the pages do not print']);
    const unsigned = versed.slice(0, -1);
    expect(
      verseFindings(unsigned, verseBlocksOf(unsigned, placed), WORDS).findings.map((f) => f.fault),
    ).toEqual(['a hymn opening on no word', 'an author missing from the book']);
  });

  test("the drop capital's word in capitals goes with the hymn, not the prose", () => {
    const paragraphs = joined('CHEWING vain are all things here below!');
    const placed = onPage('ie vain are all things here below!');
    const versed = byStanzas(paragraphs, verseBlocksOf(paragraphs, placed));
    expect(versed[0]?.text.endsWith('Heb. 4:15, 16.')).toBe(true);
    expect(versed[1]?.text.startsWith('CHEWING vain')).toBe(true);
  });

  test('blank verse on a page of nothing else is verse; one-line answers apart are not', () => {
    const lines = VERSE.map((text, index) => line(text, 384, 100 + 33 * index, 900 + 37 * index));
    const blank: readonly LocalParagraph[] = [
      { page: 9, kind: 'paragraph', text: VERSE.join(' ') },
    ];
    const blocks = verseBlocksOf(blank, (at) => (at === 9 && lines) || []);
    expect(blocks.map((block) => [block.page, block.lines.length, block.stanzas])).toEqual([
      [9, 8, [0]],
    ]);
    const prose = PROSE.map((text, index) => line(text, 384, 40 * index, 1400));
    const answers = VERSE.map((text, index) => line(text, 384, 200 + 60 * index, 900 + 37 * index));
    const apart = [
      ...prose,
      ...[700, 860, 1020].flatMap((down) => prose.map((at) => ({ ...at, top: at.top + down }))),
      ...answers,
    ];
    expect(verseBlocksOf(blank, (at) => (at === 9 && apart) || [])).toEqual([]);
  });
});
