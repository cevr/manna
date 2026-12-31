import { describe, expect, test } from 'bun:test';
import { Effect, Schema } from 'effect';

import { SiteFile } from '../content/schema.ts';
import { NARROW_SCREEN } from '../content/screen.ts';
import { readCourse } from './course.ts';
import { content, lineOf, refusalOf, textOf } from './fixtures.ts';
import { withoutMarks } from './links.ts';
import { compileSite } from './site.ts';
import { readWritten } from './written.ts';

const site = Effect.runSync(compileSite(content));
const decode = Schema.decodeSync(Schema.fromJsonString(SiteFile));

/** Each written lesson, with words only its own forms hold and the number of pictures it shows. */
const WRITTEN = [
  {
    n: 31,
    chapter: 'Daniel was about eighteen years old.',
    key: 'To be given plain food and water for ten days.',
    outline: 'Daniel Purposed in His Heart',
    source: 'Haskell, SDP 24.1',
    slides: 'Slides 31. Four Captives Who Said No',
    pictures: 16,
  },
  {
    n: 33,
    chapter: 'The king of Babylon had lost a dream.',
    key: 'By the head of gold.',
    outline: 'The Four Kingdoms in Order',
    source: 'Haskell, SDP 34.1',
    slides: 'Slides 33. Gold, Silver, Brass, Iron',
    pictures: 14,
  },
] as const;

const folderOf = (n: number) => `lessons/${String(n).padStart(3, '0')}`;
const FORMS = ['chapter.md', 'guide.md', 'key.md', 'outline-study.md', 'deck.md', 'sources.md'];

test('the written lessons are these, and no other', () => {
  expect(site.home.written).toEqual(WRITTEN.map(({ n }) => n));
});

describe.each(WRITTEN)('written lesson $n', (own) => {
  const lesson = decode(site.files.get(`lesson-${String(own.n)}`) ?? '');

  test('is served whole: the four forms, the key and the slides', () => {
    expect(lesson._tag).toBe('Written');
    if (lesson._tag !== 'Written') return;
    expect(lesson.chapter.html).toContain(own.chapter);
    expect(lesson.guide.html).toContain('Three plain questions.');
    expect(lesson.key.html).toContain(own.key);
    expect(lesson.outline.title).toBe(own.outline);
    expect(lesson.sources.html).toContain(own.source);
    expect(lesson.slides.title).toBe(own.slides);
  });

  test('shows its own pictures, each served, and the slides’ own only with the slides', () => {
    if (lesson._tag !== 'Written') return;
    const shown = (words: string) =>
      [...words.matchAll(/<(?:img src|source [^>]*srcset)="\/course\/([^"]+)"/g)].map(
        (match) => match[1] ?? '',
      );
    const { chapter, guide, key, outline, slides } = lesson;
    const teaching = [chapter, guide, key, outline].flatMap((form) => shown(form.html));
    const served = [...site.pictures.keys()].filter((name) =>
      name.startsWith(`lesson-${String(own.n)}-`),
    );
    const all = [...teaching, ...shown(slides.html)];
    expect(all.toSorted().filter((name, n, names) => name !== names[n - 1])).toEqual(
      served.toSorted(),
    );
    expect(served.filter((name) => !name.includes('-narrow-')).length).toBe(own.pictures);
    expect(teaching.filter((name) => name.includes('slide'))).toEqual([]);
  });

  test('gives a narrow screen the tall form of each drawing that has one, in every form', () => {
    if (lesson._tag !== 'Written') return;
    const { chapter, guide, key, outline, slides } = lesson;
    const tallOf = (address: string) =>
      [...site.pictures.keys()]
        .filter((name) => name.startsWith(`${address.replace(/-\w+\.svg$/, '')}-narrow-`))
        .map((name) => `<source media="${NARROW_SCREEN}" srcset="/course/${name}">`)
        .join('');
    const words = [chapter, guide, key, outline, slides].map((form) => form.html).join('\n');
    const drawn = [...words.matchAll(/(<source [^>]+>)?<img src="\/course\/([^"]+\.svg)"/g)];
    const wanted = drawn.map(([, , address = '']) => tallOf(address));
    expect(drawn.map(([, source = '']) => source)).toEqual(wanted);
    expect(wanted.filter((source) => source !== '').length).toBeGreaterThan(0);
  });
});

/** The compiler's refusals are of no one lesson, so one lesson, alone, proves them for all. */
describe('a written lesson', () => {
  const [own] = WRITTEN;
  const at = folderOf(own.n);
  const course = Effect.runSync(readCourse(withoutMarks(textOf('course.md')), () => false));
  const alone = [...content]
    .filter(([file]) => file.startsWith(`${at}/`))
    .map(([file, text]) => [file, withoutMarks(text)] as const);

  /** What the compiler says of the lesson with files of it taken out or put in. */
  const refusalWith = (change: (files: Map<string, string>) => void) => {
    const files = new Map(alone);
    change(files);
    return Effect.runSync(
      readWritten(files, course).pipe(
        Effect.match({ onFailure: (problem) => problem.message, onSuccess: () => '' }),
      ),
    );
  };

  test.each(FORMS)('is refused without its %s', (file) => {
    expect(refusalWith((files) => files.delete(`${at}/${file}`))).toBe(
      `content/${at}/${file}:1: the file is missing`,
    );
  });

  test('is refused with a picture it names missing, or one no form names', () => {
    expect(refusalWith((files) => files.delete(`${at}/image-blank.svg`))).toBe(
      `content/${at}/guide.md:${String(lineOf(`${at}/guide.md`, 'image-blank.svg'))}: there is no picture "image-blank.svg"`,
    );
    expect(refusalWith((files) => files.set(`${at}/spare.svg`, '0'))).toBe(
      `content/${at}/spare.svg:1: no file of the lesson names this picture`,
    );
  });

  test('is refused with the tall form of a drawing no form names', () => {
    expect(refusalWith((files) => files.set(`${at}/spare-narrow.svg`, '0'))).toBe(
      `content/${at}/spare-narrow.svg:1: no file of the lesson names this picture`,
    );
  });

  test('is refused under a number no lesson has, or another lesson’s', () => {
    const moved = (to: string) =>
      refusalWith((files) => {
        files.clear();
        for (const [file, text] of alone) files.set(file.replace(at, to), text);
      });
    expect(moved('lessons/192')).toBe(
      'content/lessons/192:1: the course has no lesson of this number',
    );
    expect(moved('lessons/034')).toBe(
      `content/lessons/034/chapter.md:1: this is headed lesson ${String(own.n)}, chapter, not lesson 34, chapter`,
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
