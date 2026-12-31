/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
import { Effect } from 'effect';

import { fileName, lookBackFile } from '../content/names.ts';
import type { WrittenFile } from '../content/schema.ts';
import { NARROW_SCREEN } from '../content/screen.ts';
import type { Course } from './course.ts';
import { html, plain } from './markdown.ts';
import { explainedOnce } from './once.ts';
import type { Content } from './site.ts';
import { type Line, linesOf, refuse } from './source.ts';

/** Where the written lessons are kept, each in a folder of its number. */
const FOLDER = 'lessons';

/** The files a written lesson has, what each says it is, and whether the lesson is taught from it. */
const FORMS = {
  chapter: { file: 'chapter.md', form: 'chapter', taught: true },
  guide: { file: 'guide.md', form: 'guide', taught: true },
  key: { file: 'key.md', form: 'key', taught: true },
  outline: { file: 'outline-study.md', form: 'handbook', taught: true },
  sources: { file: 'sources.md', form: 'sources', taught: false },
  slides: { file: 'deck.md', form: 'deck', taught: false },
} as const;

const PICTURE = /\.(?:svg|png)$/;

/** A verse slide with its painting, which is a PNG; the diagrams are SVGs. */
const PAINTED = /\/slide-[\w-]+\.png$/;

/** The name of a drawing's tall form, which stands beside it and which no form names: `image-road-narrow.svg`. */
const narrowOf = (name: string) => name.replace(/(?=\.\w+$)/, '-narrow');

/** Where a drawing in a chapter is served, and its tall form where it has one. `serve` answers a file's address under a stem. */
export const addressesOf = (
  content: Content,
  file: string,
  serve: (stem: string, file: string) => string,
) => {
  const addressOf = (each: string) =>
    serve(each.replace(/^lessons\/(\d+)\/(.+)\.\w+$/, 'read-$1-$2'), each);
  const tall = narrowOf(file);
  return { address: addressOf(file), ...(content.has(tall) && { narrow: addressOf(tall) }) };
};

/** A picture set in the text, or a slide's picture given by its file's name. */
const NAMED = /!\[([^\]]*)\]\(([^)]+)\)|`([\w-]+\.(?:svg|png))`/g;

/** The slides or one of them named, in a form that has to stand without them. */
const SLIDES = /\bslides\b|\bslide[ -]\d|\bdeck\.md\b|\bslide deck\b/i;

/** The address each picture of a lesson is served at, by its file's name: the mark of its bytes is in it. */
type Served = ReadonlyMap<string, string>;

/** A form's HTML with the tall form of each drawing that has one given to a narrow screen, as the reader's page gives it. */
const withTall = (written: string, served: Served) => {
  const tall = new Map(
    [...served].map(([name, address]) => [address, served.get(narrowOf(name)) ?? ''] as const),
  );
  return written.replace(/<img src="\/course\/([^"]+)"[^>]*>/g, (image, address: string) => {
    const narrow = tall.get(address) ?? '';
    if (narrow === '') return image;
    return `<picture><source media="${NARROW_SCREEN}" srcset="/course/${narrow}">${image}</picture>`;
  });
};

const pictured = Effect.fn('course.pictured')(function* (
  line: Line,
  under: string,
  served: Served,
) {
  const missing = [...line.text.matchAll(NAMED)]
    .map((match) => match[2] ?? match[3] ?? '')
    .find((name) => !served.has(name));
  if (missing !== undefined) return yield* refuse(line, `there is no picture "${missing}"`);
  const after = [...line.text.matchAll(NAMED)]
    .flatMap((match) => match[3] ?? [])
    .map((name) => ` ![${under}](/course/${served.get(name) ?? ''})`);
  const inPlace = line.text.replace(NAMED, (whole, alt = '', linked = '') => {
    if (linked === '') return whole;
    return `![${alt}](/course/${served.get(linked) ?? ''})`;
  });
  return [inPlace, ...after].join('');
});

const formOf = Effect.fn('course.form')(function* (
  content: Content,
  folder: string,
  n: number,
  { file: name, form, taught }: (typeof FORMS)[keyof typeof FORMS],
  served: Served,
) {
  const file = `${folder}/${name}`;
  const text = content.get(file);
  if (text === undefined) return yield* refuse({ file, line: 1 }, 'the file is missing');
  const lines = linesOf(file, text);
  const end = lines.findIndex((line, at) => at > 0 && line.text === '---');
  const head = lines.slice(0, end).map((line) => line.text);
  const value = (key: string) =>
    (head.find((line) => line.startsWith(`${key}: `)) ?? '').slice(key.length + 2);
  const said = `lesson ${value('lesson')}, ${value('form')}`;
  const wanted = `lesson ${String(n)}, ${form}`;
  if (said !== wanted)
    return yield* refuse({ file, line: 1 }, `this is headed ${said}, not ${wanted}`);
  const [title, ...body] = lines
    .slice(end + 1)
    .filter((line, at, all) => all.slice(0, at + 1).some((each) => each.text.trim() !== ''));
  if (title === undefined || !title.text.startsWith('# '))
    return yield* refuse({ file, line: end + 2 }, 'the form should open with its "# Title"');
  const slides = body.find((line) => taught && SLIDES.test(line.text));
  if (slides !== undefined)
    return yield* refuse(
      slides,
      'the slides are supplementary: no form the lesson is taught from refers to them',
    );
  yield* explainedOnce(body);
  let under = plain(title.text.slice(2));
  const words = yield* Effect.forEach(body, (line) => {
    const heading = /^#+ (?:\d+\. )?(.+)$/.exec(line.text);
    under = plain(heading?.[1] ?? under);
    return pictured(line, under, served);
  });
  return { title: plain(title.text.slice(2)), html: withTall(html(words.join('\n')), served) };
});

const lessonOf = Effect.fn('course.writtenLesson')(function* (
  content: Content,
  course: Course,
  folder: string,
) {
  const number = /^lessons\/(\d{3})$/.exec(folder)?.[1];
  const lesson = course.lessons.find((each) => each.n === Number(number));
  if (lesson === undefined)
    return yield* refuse({ file: folder, line: 1 }, 'the course has no lesson of this number');
  const own = [...content.keys()].filter((file) => file.startsWith(`${folder}/`));
  const files = Object.values(FORMS).map((each) => `${folder}/${each.file}`);
  const stray = own.find(
    (file) => !PICTURE.test(file) && ![...files, lookBackFile(folder)].includes(file),
  );
  if (stray !== undefined)
    return yield* refuse({ file: stray, line: 1 }, "this is none of a written lesson's files");
  const pictures = own
    .filter((file) => PICTURE.test(file))
    .map((file) => {
      const name = file.slice(folder.length + 1);
      const [stem = '', kind = ''] = name.split('.');
      const served = `${fileName.written(lesson.n)}-${stem}-${content.get(file) ?? ''}.${kind}`;
      return { file, name, served };
    });
  const named = pictures.filter(({ name }) =>
    files.some((file) => content.get(file)?.includes(name)),
  );
  const tall = new Set(named.map(({ name }) => narrowOf(name)));
  const shown = pictures.filter((each) => named.includes(each) || tall.has(each.name));
  const unnamed = pictures.find((each) => !shown.includes(each));
  const served = new Map(shown.map((each) => [each.name, each.served]));
  const form = (which: keyof typeof FORMS) =>
    formOf(content, folder, lesson.n, FORMS[which], served);
  const written = {
    _tag: 'Written',
    n: lesson.n,
    chapter: yield* form('chapter'),
    guide: yield* form('guide'),
    key: yield* form('key'),
    outline: yield* form('outline'),
    sources: yield* form('sources'),
    slides: yield* form('slides'),
  } satisfies WrittenFile;
  if (unnamed !== undefined)
    return yield* refuse(
      { file: unnamed.file, line: 1 },
      'no file of the lesson names this picture',
    );
  return { written, pictures: shown };
});

/** The lessons that are written, each held to the files, the number and the pictures it must have. */
export const readWritten = Effect.fn('course.written')(function* (
  content: Content,
  course: Course,
) {
  const folders = new Set(
    [...content.keys()]
      .filter((file) => file.startsWith(`${FOLDER}/`))
      .map((file) => file.split('/').slice(0, 2).join('/')),
  );
  const lessons = yield* Effect.forEach([...folders].toSorted(), (folder) =>
    lessonOf(content, course, folder),
  );
  const pictures = lessons.flatMap((lesson) => lesson.pictures);
  return {
    lessons: lessons.map((lesson) => lesson.written),
    pictures: new Map(pictures.map(({ served, file }) => [served, file])),
    slides: pictures.filter(({ file }) => PAINTED.test(file)).length,
  };
});
