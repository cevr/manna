import { describe, expect, test } from 'bun:test';
import { Effect, Schema } from 'effect';

import { SiteFile } from '../content/schema.ts';
import { content, lineOf, refusalOf, textOf } from './fixtures.ts';
import { compileSite } from './site.ts';

const site = Effect.runSync(compileSite(content));
const lesson = Schema.decodeSync(Schema.fromJsonString(SiteFile))(
  site.files.get('lesson-33') ?? '',
);
const at = 'lessons/033';

/** What the compiler says of the content with files of it taken out or put in. */
const refusalWith = (change: (files: Map<string, string>) => void) => {
  const files = new Map(content);
  change(files);
  return Effect.runSync(
    compileSite(files).pipe(
      Effect.match({ onFailure: (problem) => problem.message, onSuccess: () => '' }),
    ),
  );
};

describe('a written lesson', () => {
  test('is lesson 33 alone, served whole: the four forms, the key and the slides', () => {
    expect(site.home.written).toEqual([33]);
    expect(lesson._tag).toBe('Written');
    if (lesson._tag !== 'Written') return;
    expect(lesson.chapter.html).toContain('The king of Babylon had lost a dream.');
    expect(lesson.guide.html).toContain('Three plain questions.');
    expect(lesson.key.html).toContain('By the head of gold.');
    expect(lesson.outline.title).toBe('The Four Kingdoms in Order');
    expect(lesson.sources.html).toContain('Haskell, SDP 34.1');
    expect(lesson.slides.title).toBe('Slides 33. Gold, Silver, Brass, Iron');
  });

  test('shows its five pictures, each served, and the slides’ own only with the slides', () => {
    if (lesson._tag !== 'Written') return;
    const shown = (words: string) =>
      [...words.matchAll(/<img src="\/course\/([^"]+)"/g)].map((match) => match[1] ?? '');
    const { chapter, guide, key, outline, slides } = lesson;
    const teaching = [chapter, guide, key, outline].flatMap((form) => shown(form.html));
    const all = [...teaching, ...shown(slides.html)];
    expect(all.toSorted().filter((name, n, names) => name !== names[n - 1])).toEqual(
      [...site.pictures.keys()].toSorted(),
    );
    expect(site.pictures.size).toBe(5);
    expect(teaching.filter((name) => name.includes('slide'))).toEqual([]);
  });

  test.each(['chapter.md', 'guide.md', 'key.md', 'outline-study.md', 'deck.md', 'sources.md'])(
    'is refused without its %s',
    (file) => {
      expect(refusalWith((files) => files.delete(`${at}/${file}`))).toBe(
        `content/${at}/${file}:1: the file is missing`,
      );
    },
  );

  test('is refused with a picture it names missing, or one no form names', () => {
    expect(refusalWith((files) => files.delete(`${at}/image-blank.svg`))).toBe(
      `content/${at}/guide.md:${String(lineOf(`${at}/guide.md`, 'image-blank.svg'))}: there is no picture "image-blank.svg"`,
    );
    expect(refusalWith((files) => files.set(`${at}/spare.svg`, '0'))).toBe(
      `content/${at}/spare.svg:1: no file of the lesson names this picture`,
    );
  });

  test('is refused under a number no lesson has, or another lesson’s', () => {
    const moved = (to: string) =>
      refusalWith((files) => {
        for (const [file, text] of content)
          if (file.startsWith(`${at}/`)) files.set(file.replace(at, to), text);
      });
    expect(moved('lessons/192')).toBe(
      'content/lessons/192:1: the course has no lesson of this number',
    );
    expect(moved('lessons/034')).toBe(
      'content/lessons/034/chapter.md:1: this is headed lesson 33, chapter, not lesson 34, chapter',
    );
  });

  test('is refused with a file that is none of a lesson’s, as its working notes are', () => {
    expect(refusalWith((files) => files.set(`${at}/README.md`, '# Notes'))).toBe(
      `content/${at}/README.md:1: this is none of a written lesson's files`,
    );
  });

  test('is refused where a form it is taught from refers to the slides', () => {
    const file = `${at}/guide.md`;
    const line = textOf(file).split('\n').length + 1;
    expect(refusalOf(file, (text) => `${text}\nLook at slide 4.`)).toBe(
      `content/${file}:${String(line)}: the slides are supplementary: no form the lesson is taught from refers to them`,
    );
  });
});
