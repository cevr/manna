/** What the garden's compile says of a changed record. Each case is a compile of its own, over one written lesson. */
import { describe, expect, test } from 'bun:test';

import { refusalOf as guideRefusal, textOf } from './fixtures.ts';
import { compiledWith, refusalOf } from './garden-change.ts';

describe('the links between records', () => {
  test('are refused by name when they lead nowhere', () => {
    expect(
      refusalOf('garden/notes/rome.md', (text) => `${text}\nSee [[note:tyre|Tyre]].\n`),
    ).toMatch(
      /^content\/garden\/notes\/rome\.md:\d+: a link leads to note "tyre", and there is none$/,
    );
    expect(
      refusalOf('course.md', (text) => text.replace('[[note:babylon|', '[[note:babylonia|')),
    ).toMatch(/^content\/course\.md:\d+: .*note "babylonia"/);
    expect(
      refusalOf('garden/index.md', (text) => text.replace('[[lesson:31]]', '[[lesson:192]]')),
    ).toContain('lesson "192"');
    expect(
      refusalOf('garden/notes/rome.md', (text) =>
        text.replace(/^verses: /m, 'verses: rome-99-1, '),
      ),
    ).toContain('verse "rome-99-1"');
    for (const n of ['031', '033'])
      expect(
        refusalOf(`lessons/${n}/chapter.md`, (text) => text.replace('[[verse:', '[[vers:')),
      ).toContain('"vers"');
  });

  test('name a chapter by the title it has, or are refused', () => {
    expect(
      refusalOf('garden/chapters.md', (text) => text.replace('In the Court', 'At the Court')),
    ).toBe('content/garden/chapters.md:4: the book has "In the Court of Babylon" here');
  });

  test('add one line to the page they lead to, with the sentence that says it', () => {
    const { files: changed } = compiledWith(
      'garden/notes/rome.md',
      (text) => `${text}\nIt came long after. It took what [[note:babylon|Babylon]] had held.\n`,
    );
    const listedIn = (files: typeof changed) =>
      files.flatMap((file) => {
        if (file._tag !== 'Note' || file.id !== 'babylon') return [];
        return file.linkedFrom;
      });
    const before = listedIn(compiledWith('garden/notes/rome.md', (text) => text).files);
    expect(before.length).toBeGreaterThan(0);
    expect(listedIn(changed)).toEqual([
      ...before,
      {
        to: { kind: 'note', id: 'rome' },
        title: 'Rome',
        why: 'A note. “It took what Babylon had held.”',
      },
    ]);
  });
});

describe('the margin’s marks', () => {
  test.each([{ file: 'lessons/033/chapter.md', term: 'Brass', heading: 'The head of gold' }])(
    'are refused in $file where a note explains no word of its paragraph, or stands under none, or twice on one word',
    ({ file, term, heading }) => {
      const said = (change: (text: string) => string) =>
        refusalOf(file, change).replace(/:\d+: /, ': ');
      expect(said((text) => text.replace(`^ ${term}:`, '^ Bronze:'))).toBe(
        `content/${file}: the note on "Bronze" explains no word of its paragraph`,
      );
      expect(said((text) => text.replace(`## ${heading}\n`, '$&\n^ Gold: a metal\n'))).toBe(
        `content/${file}: the note on "Gold" stands under no paragraph`,
      );
      expect(said((text) => text.replace(`^ ${term}:`, `^ ${term}: a word\n^ ${term}:`))).toBe(
        `content/${file}: the note on "${term}" explains a word that has a note already`,
      );
    },
  );
});

describe('a word the margin explains', () => {
  test.each([
    { lesson: '033', term: 'Brass', sentence: 'Brass is a hard yellow metal made from copper.' },
  ])(
    'is refused with its lesson $lesson, its line and the sentence, in the chapter and in the guide',
    ({ lesson, term, sentence }) => {
      const after = (file: string) => String(textOf(file).split('\n').length + 1);
      const added = (text: string) => `${text}\n${sentence}`;
      const said = `"${term}" is explained in the margin and again in the sentence: ${sentence}`;
      const chapter = `lessons/${lesson}/chapter.md`;
      const guide = `lessons/${lesson}/guide.md`;
      expect(refusalOf(chapter, added)).toBe(`content/${chapter}:${after(chapter)}: ${said}`);
      expect(guideRefusal(guide, added)).toBe(`content/${guide}:${after(guide)}: ${said}`);
    },
  );
});
