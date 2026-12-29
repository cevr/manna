import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { blockOf, type Node, type Paragraph, titled } from './book-text.ts';

const text = (words: string): Node => ({ _tag: 'Text', text: words });
const turn: Node = { _tag: 'LineBreak' };
const span = (tag: string, ...children: ReadonlyArray<Node>): Node => ({
  _tag: 'Unknown',
  tag,
  className: '',
  children,
});
const note = (mark: string, ...body: ReadonlyArray<Node>) =>
  span('sup', span('a', text(mark), span('span', ...body)));
const paragraph = (nodes: ReadonlyArray<Node>, subtype = 'standard-indented'): Paragraph => ({
  nodes,
  element_type: 'p',
  element_subtype: subtype,
  refcode_short: Option.some('CIS 20.1'),
});
const read = (nodes: ReadonlyArray<Node>, subtype?: string) =>
  blockOf(paragraph(nodes, subtype), { cite: () => Option.none(), page: 0 });

describe('a paragraph of the corpus', () => {
  test('keeps its words as printed, and a page’s mark where the page begins', () => {
    const { block, page } = read([
      text('the frst  part \n of it '),
      { _tag: 'PageBreak', page: 21 },
      text(' and the rest '),
    ]);
    expect(block).toEqual({
      _tag: 'Words',
      ref: 'CIS 20.1',
      runs: [{ text: 'the frst part of it ' }, { text: '', page: 21 }, { text: 'and the rest' }],
    });
    expect(page).toBe(21);
  });

  test('that is a poem keeps its lines, and no page is marked twice', () => {
    const { block } = read(
      [
        text('One line, '),
        turn,
        text(' and the next. '),
        { _tag: 'PageBreak', page: 20 },
        text('-A. B.'),
      ],
      'poem-noindent',
    );
    expect(block).toMatchObject({
      poem: true,
      runs: [
        { text: 'One line,' },
        { turn: true },
        { text: 'and the next.' },
        { turn: true },
        { text: '-A. B.' },
      ],
    });
  });

  test('keeps the italics of a reference that stands within them', () => {
    const { block } = blockOf(
      paragraph([
        {
          _tag: 'Emphasis',
          children: [
            text('Notes on '),
            {
              _tag: 'ScriptureRef',
              title: 'Daniel 7',
              dataLink: '',
              children: [text('Daniel 7')],
            },
          ],
        },
      ]),
      { cite: () => Option.some('daniel-7'), page: 0 },
    );
    expect(block).toMatchObject({
      runs: [
        { text: 'Notes on ', stress: 'em' },
        { text: 'Daniel 7', stress: 'em', link: { kind: 'verse', id: 'daniel-7' } },
      ],
    });
  });

  test('keeps a numbered note in the line and opens any other from its mark', () => {
    const { block } = read([
      text('A word'),
      note('1', text('Genesis 1:1, margin')),
      text(' and more'),
      note('Margin', text('See the '), turn, text('chart')),
    ]);
    expect(block).toMatchObject({
      runs: [
        { text: 'A word' },
        { text: 'Genesis 1:1, margin', footnote: true },
        { text: ' and more' },
        {
          aside: { mark: 'Margin', runs: [{ text: 'See the' }, { turn: true }, { text: 'chart' }] },
        },
      ],
    });
  });
});

describe('a heading', () => {
  test('set all in capitals or in none is set as the other titles are; any other stays', () => {
    expect(titled('THE HANDWRITING ON THE WALL (Chapter 5)')).toBe(
      'The Handwriting on the Wall (Chapter 5)',
    );
    expect(titled('ephesus')).toBe('Ephesus');
    expect(titled('The mercy-Seat')).toBe('The mercy-Seat');
  });
});
