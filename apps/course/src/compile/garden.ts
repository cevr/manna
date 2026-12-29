/* oxlint-disable effect/noNullish -- a lookup answers undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
/**
 * The site a reader opens, compiled from the same course and the records of `content/garden/`: the
 * front page, every lesson, the chapters that are here and the notes. Links are written in the
 * records' own text; what links to a page is worked out from them and written nowhere.
 */
import { Effect, Option, Schema } from 'effect';

import { fileName } from '../content/names.ts';
import {
  type Block,
  BookId,
  type Front,
  LinkKind,
  type Opens,
  type Run,
  SiteFile,
  type Target,
  type Tie,
  Verse,
} from '../content/schema.ts';
import { asPrinted, tieAsks } from './asks.ts';
import { blocksOf, passagesOf, recordOf, typed } from './blocks.ts';
import { BOOKS } from './books.ts';
import { readCourse } from './course.ts';
import { set, targetsOf, withoutMarks, wordsOf } from './links.ts';
import type { Content } from './site.ts';
import { decodeJson, type Line, linesOf, refuse, sectionsOf, wholeNumber } from './source.ts';

const GARDEN = 'garden/';
const VERSES = `${GARDEN}verses.json`;
const CHAPTERS = `${GARDEN}chapters.md`;
const INDEX = `${GARDEN}index.md`;

const LessonRecord = Schema.Struct({
  picture: Schema.Struct({
    file: Schema.String,
    width: Schema.Int,
    height: Schema.Int,
    alt: Schema.String,
    caption: Schema.String,
  }),
  /** The diagrams of the lesson's text that the page draws itself, with their labels. */
  drawings: Schema.Array(
    Schema.Struct({
      file: Schema.String,
      drawing: Schema.Literal('great-image'),
      labels: Schema.Array(
        Schema.Struct({
          part: Schema.Literals(['gold', 'silver', 'brass', 'iron', 'feet']),
          at: Schema.Finite,
          text: Schema.String,
          name: Schema.optionalKey(Schema.String),
          refs: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
  deeper: Schema.Array(
    Schema.Struct({
      book: BookId,
      where: Schema.String,
      text: Schema.String,
      ref: Schema.String,
    }),
  ),
});

/** A link as it stands in a record: where, and what it leads to. */
interface Written {
  readonly at: Line;
  readonly kind: string;
  readonly id: string;
}

/** Every link written in `content`'s records, whatever it leads to. */
const linksWritten = (content: Content): ReadonlyArray<Written> =>
  [...content]
    .filter(([file]) => /^(?:garden\/|lessons\/.+\.md$|course\.md$)/.test(file))
    .flatMap(([file, text]) =>
      linesOf(file, text).flatMap((at) => [
        ...[...at.text.matchAll(/\[\[([^:\]|]*):?([^\]|]*)/g)]
          .map(([, kind = '', id = '']) => ({ at, kind, id }))
          .filter(({ kind }) => kind !== 'page'),
        ...(/^verses: (.+)$/.exec(at.text)?.[1]?.split(', ') ?? []).map((id) => ({
          at,
          kind: 'verse',
          id,
        })),
      ]),
    );

/** A record that links to others, each link with the words that tie the two. */
interface Source {
  readonly self: Option.Option<Target>;
  readonly title: string;
  readonly links: ReadonlyArray<{ readonly to: Target; readonly why: string }>;
}

const isSame = (a: Target, b: Target) => a.kind === b.kind && a.id === b.id;

/** The sentence of a passage that holds its `at`th run. */
const sentenceAt = (runs: ReadonlyArray<Run>, at: number) => {
  const start = wordsOf(runs.slice(0, at)).length + (runs[at]?.before ?? '').length;
  const text = wordsOf(runs);
  const sentences = text.match(/[^.?!]+(?:[.?!]+[”’)]*\s*|$)/g) ?? [text];
  const ends = sentences.map((_, order) => sentences.slice(0, order + 1).join('').length);
  return (sentences[ends.findIndex((end) => end > start)] ?? text).trim();
};

/** What a page's text links to, each with the sentence it is said in. */
const linksOf = (blocks: ReadonlyArray<Block>, say: (sentence: string) => string) =>
  blocks.flatMap((block) =>
    passagesOf(block).flatMap((runs) =>
      runs.flatMap((run, at) => {
        if (run.link === undefined) return [];
        const sentence = [sentenceAt(runs, at)].filter(() => block._tag !== 'Named').join('');
        return [{ to: run.link, why: say(sentence) }];
      }),
    ),
  );

/** The page a record has: where a link to `to` stands in `sources`, one line for each record. */
const linkedFrom = (sources: ReadonlyArray<Source>, to: Target): ReadonlyArray<Tie> =>
  sources
    .filter(({ self }) => Option.isNone(self) || !isSame(self.value, to))
    .flatMap(({ self, title, links }) =>
      links
        .filter((link) => isSame(link.to, to))
        .slice(0, 1)
        .map(({ why }) =>
          Option.match(self, {
            onNone: () => ({ title, why }),
            onSome: (own) => ({ to: own, title, why }),
          }),
        ),
    );

const readable = (html: string) =>
  set(
    html
      .replace(/<[^>]+>/g, '')
      .replaceAll('&quot;', '"')
      .replaceAll('&#39;', "'")
      .replaceAll('&lt;', '<')
      .replaceAll('&gt;', '>')
      .replaceAll('&amp;', '&'),
  );

const authorOf = (id: BookId) => BOOKS.find((book) => book.id === id);

/** The lines of each lesson in the plan, with their links, by the lesson's number. */
const plansOf = (text: string) => {
  const lines = linesOf('course.md', text);
  return new Map(
    sectionsOf(lines, [2, 3, 4]).sections.flatMap((section) => {
      const n = /^#### (\d+)\. /.exec(section.heading.text)?.[1];
      if (n === undefined) return [];
      const fields = section.lines.flatMap((line) => {
        const [, name, said] = /^- \*\*([^:]+):\*\* (.+)$/.exec(line.text) ?? [];
        if (name === undefined || said === undefined) return [];
        return [{ name, said }];
      });
      return [[Number(n), { title: section.title, fields }] as const];
    }),
  );
};

const encode = Schema.encodeSync(Schema.fromJsonString(SiteFile));
const isKind = Schema.is(LinkKind);

/** The whole of the reader's site: its front page, its files by name, and its pictures. */
export const compileGarden = Effect.fn('garden.compile')(function* (content: Content) {
  const read = (file: string) =>
    Effect.succeed(content.get(file)).pipe(
      Effect.filterOrElse(
        (text) => text !== undefined,
        () => refuse({ file, line: 1 }, 'the file is missing'),
      ),
    );
  const files = (folder: string) =>
    [...content.keys()].filter((file) => file.startsWith(`${GARDEN}${folder}/`)).toSorted();

  const planText = yield* read('course.md');
  const course = yield* readCourse(withoutMarks(planText));
  const plans = plansOf(planText);
  const verses = yield* decodeJson(
    VERSES,
    yield* read(VERSES),
    Schema.Record(Schema.String, Verse),
  );
  const lessonOf = (n: number) => course.lessons[n - 1];
  const titleOf = (n: number) => set(lessonOf(n)?.title ?? '');
  const canOf = (n: number) => `After it you can ${readable(lessonOf(n)?.can ?? '')}`;

  const notes = yield* Effect.forEach(files('notes'), (file) =>
    Effect.gen(function* () {
      const record = yield* recordOf(file, yield* read(file));
      const blocks = blocksOf(record.body);
      const at = blocks.findIndex((block) => block._tag === 'Heading' && block.id === 'neighbours');
      const cut = [at, blocks.length].find((each) => each >= 0) ?? blocks.length;
      return {
        id: file.slice(`${GARDEN}notes/`.length, -'.md'.length),
        title: yield* record.field('title'),
        kind: yield* record.field('kind'),
        verses: (yield* record.field('verses')).split(', '),
        text: blocks.slice(0, cut),
        neighbours: blocks.slice(cut + 1),
      };
    }),
  );
  const noteIds = notes.map((note) => note.id);

  const holds = {
    verse: (id: string) => Object.hasOwn(verses, id),
    note: (id: string) => noteIds.includes(id),
    lesson: (id: string) => /^[1-9]\d*$/.test(id) && lessonOf(Number(id)) !== undefined,
  } satisfies Record<LinkKind, (id: string) => boolean>;
  const links = linksWritten(content);
  for (const { at, kind, id } of links) {
    if (!isKind(kind)) return yield* refuse(at, `a link names "${kind}", a kind there is none of`);
    if (!holds[kind](id))
      return yield* refuse(at, `a link leads to ${kind} "${id}", and there is none`);
  }

  const leadOf = (blocks: ReadonlyArray<Block>) => {
    const [first] = blocks;
    if (first?._tag !== 'Words') return '';
    return wordsOf(first.runs);
  };
  const opensOf = (blocks: ReadonlyArray<Block>): Opens => {
    const targets = blocks.flatMap((block) => passagesOf(block).flatMap(targetsOf));
    const named = (kind: LinkKind) =>
      new Set(targets.filter((each) => each.kind === kind).map((each) => each.id));
    const opened = named('note');
    return {
      verses: Object.fromEntries(Object.entries(verses).filter(([id]) => named('verse').has(id))),
      notes: Object.fromEntries(
        notes
          .filter((note) => opened.has(note.id))
          .map(({ id, title, text }) => [id, { title, text: leadOf(text) }]),
      ),
    };
  };

  const pictures = new Map<string, string>();
  const served = (stem: string, file: string) => {
    const kind = file.slice(file.lastIndexOf('.') + 1);
    const name = `${stem}-${content.get(file) ?? ''}.${kind}`;
    pictures.set(name, file);
    return `/course/${name}`;
  };

  const written = yield* Effect.forEach(files('lessons'), (file) =>
    Effect.gen(function* () {
      const number = file.slice(`${GARDEN}lessons/`.length, -'.json'.length);
      const n = Number(number);
      const { picture, drawings, deeper } = yield* decodeJson(
        file,
        yield* read(file),
        LessonRecord,
      );
      const chapter = `lessons/${number}/chapter.md`;
      const record = yield* recordOf(chapter, yield* read(chapter));
      const [lead, ...text] = blocksOf(record.body.filter((line) => !line.text.startsWith('# ')));
      if (lead === undefined || lead._tag !== 'Words')
        return yield* refuse(
          { file: chapter, line: 1 },
          'the lesson should open on what it is for',
        );
      const painted = `${GARDEN}${picture.file}`;
      if (!content.has(painted))
        return yield* refuse({ file, line: 1 }, `there is no picture "${picture.file}"`);
      const blocks = yield* Effect.forEach(text, (block) => {
        if (block._tag !== 'Picture') return Effect.succeed(block);
        const drawn = drawings.find((each) => each.file === block.address);
        if (drawn !== undefined)
          return Effect.succeed<Block>({
            _tag: 'GreatImage',
            caption: block.caption,
            labels: drawn.labels.map(({ part, at, text: label, name = '', refs = '' }) => ({
              part,
              at,
              text: label,
              name,
              refs: typed(refs),
            })),
          });
        const own = `lessons/${number}/${block.address}`;
        if (!content.has(own))
          return refuse({ file: chapter, line: 1 }, `there is no picture "${block.address}"`);
        const stem = `read-${number}-${block.address.slice(0, block.address.lastIndexOf('.'))}`;
        return Effect.succeed<Block>({ ...block, address: served(stem, own) });
      });
      return {
        n,
        lead: wordsOf(lead.runs),
        painting: {
          address: served(`painting-${number}`, painted),
          width: picture.width,
          height: picture.height,
          alt: picture.alt,
          caption: picture.caption,
        },
        blocks,
        deeper: deeper.map(({ book, where, text: quoted, ref }) => ({
          title: authorOf(book)?.title ?? '',
          where: `${authorOf(book)?.author ?? ''}. ${where}`,
          text: quoted,
          ref,
        })),
      };
    }),
  );

  const planOf = (n: number): Block => {
    const said = (name: string) =>
      (plans.get(n)?.fields ?? [])
        .filter((field) => field.name === name && field.said !== 'none')
        .map((field) => typed(field.said));
    const sources = (lessonOf(n)?.sources ?? [])
      .map(({ code, book, ref }) => set(`${book || code} ${ref}`))
      .join('; ');
    return {
      _tag: 'Named',
      rows: [
        ...said('Scripture').map((runs) => ({ name: 'Scripture', runs })),
        ...[sources]
          .filter((text) => text !== '')
          .map((text) => ({ name: 'Books', runs: [{ text }] })),
        ...said('History').map((runs) => ({ name: 'History', runs })),
        ...said('Types').map((runs) => ({ name: 'Types', runs })),
      ],
    };
  };

  const lessonSources = course.lessons.map(({ n }): Source => {
    const plan = plans.get(n);
    const inTitle = targetsOf(typed(plan?.title ?? '')).map((to) => ({ to, why: canOf(n) }));
    const inPlan = (plan?.fields ?? []).flatMap(({ said }) =>
      said.split('; ').flatMap((item) => {
        const runs = typed(item);
        return targetsOf(runs).map((to) => ({ to, why: wordsOf(runs) }));
      }),
    );
    const inText = linksOf(
      written.find((each) => each.n === n)?.blocks ?? [],
      (sentence) => `“${sentence}”`,
    );
    return {
      self: Option.some({ kind: 'lesson', id: String(n) }),
      title: `${String(n)}. ${titleOf(n)}`,
      links: [...inText, ...inTitle, ...inPlan],
    };
  });
  const chapterSources = yield* Effect.forEach(
    linesOf(CHAPTERS, yield* read(CHAPTERS)).filter((line) => line.text.startsWith('- ')),
    (line) =>
      Effect.gen(function* () {
        const [, code, n = '', said = ''] = /^- ([A-Z]+) (\d+): (.+)$/.exec(line.text) ?? [];
        const book = BOOKS.find((each) => each.code === code);
        if (book === undefined) return yield* refuse(line, 'this names no chapter of a book');
        const runs = typed(said);
        const why = `Chapter ${n}, “${wordsOf(runs)}”`;
        return {
          self: Option.none(),
          title: book.title,
          links: targetsOf(runs).map((to) => ({ to, why })),
        } satisfies Source;
      }),
  );
  const noteSources = notes.map(({ id, title, text, neighbours }): Source => ({
    self: Option.some({ kind: 'note', id }),
    title,
    links: linksOf([...text, ...neighbours], (sentence) =>
      ['A note.', ...[sentence].filter((said) => said !== '').map((said) => `“${said}”`)].join(' '),
    ),
  }));
  const sources = [...lessonSources, ...chapterSources, ...noteSources];

  const chapters = yield* Effect.forEach(files('chapters'), (file) =>
    Effect.gen(function* () {
      const record = yield* recordOf(file, yield* read(file));
      const code = yield* record.field('book');
      const book = BOOKS.find((each) => each.id === code);
      if (book === undefined) return yield* refuse({ file, line: 1 }, `there is no book "${code}"`);
      const n = yield* wholeNumber(
        { file, line: 1, text: '' },
        yield* record.field('chapter'),
        'the chapter',
      );
      const key = yield* read('cis-questions/cis-key.jsonl');
      const { asks, text } = yield* tieAsks(key, n, blocksOf(record.body, asPrinted));
      return {
        _tag: 'ReadChapter',
        book: { id: book.id, title: book.title, author: book.author },
        n,
        title: yield* record.field('title'),
        text,
        asks,
        opens: opensOf(text),
      } as const;
    }),
  );

  const tieTo = (n: number, why: string): Tie => ({
    to: { kind: 'lesson', id: String(n) },
    title: `${String(n)}. ${titleOf(n)}`,
    why,
  });
  const partOf = (n: number) => course.parts.find((part) => part.first <= n && n <= part.last);
  const lessons = course.lessons.map((lesson) => {
    const { n } = lesson;
    const own = written.find((each) => each.n === n);
    const text = own?.blocks ?? [];
    const plan = planOf(n);
    const unlocks = lesson.unlocks.map((each) => each.n);
    const sharing = lesson.visuals.flatMap((visual) =>
      visual.lessons
        .filter((each) => each.n !== n && !unlocks.includes(each.n))
        .map((each) => ({ n: each.n, why: `Uses the same picture: ${readable(visual.what)}.` })),
    );
    const near = (at: number) =>
      Option.map(Option.fromUndefinedOr(lessonOf(at)), () => ({ n: at, title: titleOf(at) }));
    return {
      _tag: 'ReadLesson',
      n,
      title: titleOf(n),
      heading: typed((plans.get(n)?.title ?? '').replace(/^\d+\. /, '')),
      part: { n: partOf(n)?.n ?? 0, title: set(partOf(n)?.title ?? '') },
      lead: own?.lead ?? `After this lesson you can ${readable(lesson.can)}`,
      painting: Option.map(Option.fromUndefinedOr(own), ({ painting }) => painting),
      text,
      plan,
      deeper: own?.deeper ?? [],
      needs: lesson.needs.map((each) => tieTo(each.n, canOf(each.n))),
      linkedFrom: [
        ...unlocks.map((each) => tieTo(each, `Needs this lesson first. ${canOf(each)}`)),
        ...sharing
          .filter(({ n: at }, order) => sharing.findIndex((each) => each.n === at) === order)
          .map(({ n: at, why }) => tieTo(at, why)),
        ...linkedFrom(sources, { kind: 'lesson', id: String(n) }),
      ],
      before: near(n - 1),
      after: near(n + 1),
      opens: opensOf([...text, ...[plan].filter(() => own === undefined)]),
    } as const;
  });

  const noteFiles = notes.map(
    (note) =>
      ({
        _tag: 'Note',
        ...note,
        verses: note.verses.flatMap((id) => verses[id] ?? []),
        linkedFrom: linkedFrom(sources, { kind: 'note', id: note.id }),
        opens: opensOf([...note.text, ...note.neighbours]),
      }) as const,
  );

  const [featured] = written;
  if (featured === undefined)
    return yield* refuse({ file: `${GARDEN}lessons`, line: 1 }, 'no lesson is written');
  const opening = featured.blocks.find((block) => block._tag === 'Words');
  const index = sectionsOf(linesOf(INDEX, yield* read(INDEX)), [2]).sections.map((section) => ({
    title: section.title,
    entries: section.lines
      .filter((line) => line.text.startsWith('- '))
      .map((line) => {
        const cut = line.text.lastIndexOf(': ');
        const [name = '', ...more] = line.text.slice(2, cut).split(/(?=, )/);
        return { name: typed(name), more: set(more.join('')), at: typed(line.text.slice(cut + 2)) };
      }),
  }));
  const front: Front = {
    feature: {
      lesson: { n: featured.n, title: titleOf(featured.n) },
      painting: featured.painting,
      opening: (leadOf([opening].flatMap((block) => block ?? [])).match(/[^.?!]+[.?!]/g) ?? [])
        .slice(0, 2)
        .join('')
        .trim(),
    },
    stages: course.ladder
      .filter((stage) => stage.last > 0)
      .map((stage) => ({
        at: stage.at,
        can: readable(stage.can),
        parts: course.parts
          .filter((part) => part.first >= stage.first && part.last <= stage.last)
          .map((part) => ({
            title: set(part.title),
            lessons: course.lessons
              .slice(part.first - 1, part.last)
              .map(({ n }) => ({ n, title: titleOf(n) })),
          })),
      })),
    written: written.map((each) => each.n),
    books: course.guides.map((book) => ({
      id: book.id,
      title: book.title,
      author: book.author,
      chapters: book.chapters,
      here: chapters
        .filter((chapter) => chapter.book.id === book.id)
        .map(({ n, title }) => ({ n, title })),
    })),
    index,
    notes: noteIds,
    last: course.lessons.length,
  };

  const all: ReadonlyArray<readonly [string, SiteFile]> = [
    ...lessons.map((each) => [fileName.readLesson(each.n), each] as const),
    ...chapters.map((each) => [fileName.readChapter(each.book.id, each.n), each] as const),
    ...noteFiles.map((each) => [fileName.note(each.id), each] as const),
  ];
  return {
    front,
    files: new Map(all),
    /** Each file as it is served. */
    texts: () => new Map(all.map(([name, file]) => [name, encode(file)])),
    pictures,
  };
});
