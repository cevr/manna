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
  type Deeper,
  type Front,
  LinkKind,
  type Opens,
  type Run,
  SiteFile,
  type Target,
  type Tie,
  Verse,
} from '../content/schema.ts';
import { askedBooks } from './asked.ts';
import { asksOf, studyOf } from './asks.ts';
import { blocksOf, passagesOf, recordOf, slugOf, typed } from './blocks.ts';
import { BOOKS } from './books.ts';
import { plainCopy } from './copy.ts';
import { readCourse } from './course.ts';
import {
  chapterOf,
  chaptersCited,
  type Cited,
  contentsOf,
  libraryOf,
  nameOf,
  refOf,
  targetOf,
  versesOf,
} from './library.ts';
import { annotated, lettered } from './letters.ts';
import { answered } from './look-back.ts';
import { joined, set, targetsOf, withoutMarks, wordsOf } from './links.ts';
import { readNotes } from './notes.ts';
import type { Content } from './site.ts';
import { decodeJson, type Line, linesOf, refuse, sectionsOf } from './source.ts';
import { readYears } from './years.ts';

const GARDEN = 'garden/';
const VERSES = `${GARDEN}verses.json`;
const CHAPTERS = `${GARDEN}chapters.md`;
const INDEX = `${GARDEN}index.md`;
const YEARS = `${GARDEN}years.md`;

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
          .filter(({ kind }) => !['page', 'year'].includes(kind)),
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
  blocks.flatMap((block) => [
    ...passagesOf(block).flatMap((runs) =>
      runs.flatMap((run, at) => {
        if (run.link === undefined) return [];
        const sentence = [sentenceAt(runs, at)]
          .filter(() => block._tag !== 'Named' && block._tag !== 'Types')
          .join('');
        return [{ to: run.link, why: say(sentence) }];
      }),
    ),
    ...[block].flatMap((each) => {
      if (each._tag !== 'Words' || each.cites === undefined) return [];
      return [{ to: each.cites, why: say(sentenceAt(each.runs, 0)) }];
    }),
  ]);

/** Answers for any page which of `sources` link to it, one line for each record. */
const tiesOf = (sources: ReadonlyArray<Source>) => {
  const keyOf = ({ kind, id }: Target) => `${kind}:${id}`;
  const ties = Map.groupBy(
    sources.flatMap(({ self, title, links }) => {
      const own = Option.map(self, keyOf);
      const first = new Map(links.toReversed().map(({ to, why }) => [keyOf(to), why]));
      return [...first]
        .filter(([key]) => !Option.contains(own, key))
        .map(([key, why]) => ({
          key,
          tie: Option.match(self, {
            onNone: (): Tie => ({ title, why }),
            onSome: (to): Tie => ({ to, title, why }),
          }),
        }));
    }),
    ({ key }) => key,
  );
  return (to: Target): ReadonlyArray<Tie> => (ties.get(keyOf(to)) ?? []).map(({ tie }) => tie);
};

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
const titleIn = (id: BookId) => authorOf(id)?.title ?? '';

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

/**
 * The whole of the reader's site: its front page, its files by name, and its pictures. `only` keeps
 * it to those chapters of the old books; without it every chapter is compiled.
 */
export const compileGarden = Effect.fn('garden.compile')(function* (
  content: Content,
  only?: ReadonlyArray<Cited>,
) {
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
  const asked = yield* askedBooks(content);
  const library = yield* libraryOf(content);
  const verseOf = versesOf(content);
  /** A paragraph of ours with the chapter its reference cites, if that is one of the nine books'. */
  const citing = (block: Block): Block => {
    if (block._tag !== 'Words') return block;
    const [cited] = chaptersCited(library, block.ref);
    if (cited === undefined) return block;
    return { ...block, cites: targetOf(cited) };
  };
  const plans = plansOf(planText);
  const kept = yield* decodeJson(VERSES, yield* read(VERSES), Schema.Record(Schema.String, Verse));
  const lessonOf = (n: number) => course.lessons[n - 1];
  const titleOf = (n: number) => set(lessonOf(n)?.title ?? '');
  const canOf = (n: number) => `After it you can ${readable(lessonOf(n)?.can ?? '')}`;

  const verse = (id: string) => {
    if (Object.hasOwn(kept, id)) return Effect.succeed(Option.fromUndefinedOr(kept[id]));
    return verseOf(id);
  };
  const notes = yield* readNotes(content, library, verse, citing);
  const noteIds = notes.map((note) => note.id);

  const links = linksWritten(content);
  const named = [
    ...links,
    ...notes.flatMap(({ text }) => text.flatMap(passagesOf).flatMap(targetsOf)),
  ].filter(({ kind }) => kind === 'verse');
  const opened = yield* Effect.forEach(named, ({ id }) =>
    Effect.map(verse(id), (found) => Option.toArray(found).map((each) => [id, each] as const)),
  );
  const verses = { ...kept, ...Object.fromEntries(opened.flat()) };

  const holds = {
    verse: (id: string) => Object.hasOwn(verses, id),
    note: (id: string) => noteIds.includes(id),
    lesson: (id: string) => /^[1-9]\d*$/.test(id) && lessonOf(Number(id)) !== undefined,
    chapter: (id: string) => {
      const [book, n] = id.split('-');
      return Schema.is(BookId)(book) && Option.isSome(library.chapter(book, Number(n)));
    },
  } satisfies Record<LinkKind, (id: string) => boolean>;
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

  /** The sources of a written lesson, each once: those its record quotes, then the others the plan names. */
  const deeperOf = Effect.fn('garden.deeper')(function* (
    file: string,
    n: number,
    quotes: (typeof LessonRecord.Type)['deeper'],
  ) {
    const quoted = yield* Effect.forEach(quotes, ({ book, where, text, ref }) => {
      const [cited] = chaptersCited(library, ref);
      if (cited?.book !== book)
        return refuse({ file, line: 1 }, `${ref} is not in a chapter of "${titleIn(book)}"`);
      return Effect.succeed({
        title: titleIn(book),
        where: `${authorOf(book)?.author ?? ''}. ${where}`,
        to: targetOf(cited),
        excerpt: { text, ref, at: slugOf(ref) },
      });
    });
    const named = quoted.map(({ to }) => to.id);
    const twice = quoted.find(({ to }, at) => named.indexOf(to.id) !== at);
    if (twice !== undefined)
      return yield* refuse(
        { file, line: 1 },
        `${twice.excerpt.ref} quotes a chapter quoted before it`,
      );
    const others = (lessonOf(n)?.sources ?? []).flatMap(
      ({ code, book, ref }): ReadonlyArray<Deeper> => {
        const chapters = chaptersCited(library, `${code} ${ref}`);
        if (chapters.length === 0)
          return [{ title: set(book || code), where: set(`${code} ${ref}`) }];
        return chapters.map((cited) => ({
          title: titleIn(cited.book),
          where: `${authorOf(cited.book)?.author ?? ''}, ${nameOf(library, cited)}, ${set(cited.ref)}`,
          to: targetOf(cited),
        }));
      },
    );
    const keyOf = ({ to, where }: Deeper) => to?.id ?? where;
    const keys = others.map(keyOf);
    return [
      ...quoted,
      ...others.filter(
        (each, at) => !named.includes(keyOf(each)) && keys.indexOf(keyOf(each)) === at,
      ),
    ];
  });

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
      const lines = record.body.filter((line) => !line.text.startsWith('# '));
      const [lead, ...text] = yield* annotated(lines, blocksOf(lines));
      if (lead === undefined || lead._tag !== 'Words')
        return yield* refuse(
          { file: chapter, line: 1 },
          'the lesson should open on what it is for',
        );
      const painted = `${GARDEN}${picture.file}`;
      if (!content.has(painted))
        return yield* refuse({ file, line: 1 }, `there is no picture "${picture.file}"`);
      const blocks = yield* Effect.forEach(
        yield* answered(content, `lessons/${number}`, text),
        (block) => {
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
        },
      ).pipe(Effect.map((all) => all.map(citing)));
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
        deeper: yield* deeperOf(file, n, deeper),
      };
    }),
  );

  /** What the plan takes each lesson from, by its number, with the chapters each source cites. */
  const taken = new Map(
    course.lessons.map(({ n, sources }) => [
      n,
      sources.map((source) => ({
        ...source,
        chapters: chaptersCited(library, `${source.code} ${source.ref}`),
      })),
    ]),
  );
  /** The books a lesson is taken from, each chapter of them that is here linked. */
  const sourcesOf = (n: number): ReadonlyArray<Run> =>
    (taken.get(n) ?? []).flatMap(({ code, book, ref, chapters }, at) => [
      { text: `${['', '; '][Number(at > 0)] ?? ''}${set(`${book || code} ${ref}`)}` },
      ...chapters.flatMap((cited, order): ReadonlyArray<Run> => [
        { text: [': ', ', '][Number(order > 0)] ?? '' },
        { text: nameOf(library, cited), link: targetOf(cited) },
      ]),
    ]);
  const booksOf = (n: number): Extract<Block, { readonly _tag: 'Named' }> => ({
    _tag: 'Named',
    rows: [{ name: 'Books', runs: joined(sourcesOf(n)) }].filter((row) => row.runs.length > 0),
  });
  const planOf = (n: number): Block => {
    const said = (name: string) =>
      (plans.get(n)?.fields ?? [])
        .filter((field) => field.name === name && field.said !== 'none')
        .map((field) => typed(field.said));
    return {
      _tag: 'Named',
      rows: [
        ...said('Scripture').map((runs) => ({ name: 'Scripture', runs })),
        ...booksOf(n).rows,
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
    const inBooks = (taken.get(n) ?? []).flatMap(({ chapters }) =>
      chapters.map((cited) => ({
        to: targetOf(cited),
        why: `Taken from ${set(cited.ref)}.`,
      })),
    );
    return {
      self: Option.some({ kind: 'lesson', id: String(n) }),
      title: `${String(n)}. ${titleOf(n)}`,
      links: [...inBooks, ...inText, ...inTitle, ...inPlan],
    };
  });
  const titles = yield* Effect.forEach(
    linesOf(CHAPTERS, yield* read(CHAPTERS)).filter((line) => line.text.startsWith('- ')),
    (line) =>
      Effect.gen(function* () {
        const [, code, n = '', said = ''] = /^- ([A-Z]+) (\d+): (.+)$/.exec(line.text) ?? [];
        const book = BOOKS.find((each) => each.code === code);
        if (book === undefined) return yield* refuse(line, 'this names no chapter of a book');
        const self = targetOf({ book: book.id, n: Number(n) });
        const chapter = Option.getOrUndefined(library.chapter(book.id, Number(n)));
        const runs = typed(said);
        if (chapter?.title !== wordsOf(runs))
          return yield* refuse(line, `the book has "${chapter?.title ?? 'no such chapter'}" here`);
        const title = `${book.title}, ${nameOf(library, { book: book.id, n: Number(n) })}`;
        return { self, runs, title };
      }),
  );
  const chapterSources = titles.map(({ self, runs, title }): Source => ({
    self: Option.some(self),
    title,
    links: targetsOf(runs).map((to) => ({ to, why: `“${wordsOf(runs)}”` })),
  }));
  const noteSources = notes.map(({ id, title, text, neighbours }): Source => ({
    self: Option.some({ kind: 'note', id }),
    title,
    links: linksOf([...text, ...neighbours], (sentence) =>
      ['A note.', ...[sentence].filter((said) => said !== '').map((said) => `“${said}”`)].join(' '),
    ),
  }));
  const linkedFrom = tiesOf([...lessonSources, ...chapterSources, ...noteSources]);

  const every = BOOKS.flatMap(({ id }) =>
    library.book(id).chapters.map(({ n }): Cited => ({ book: id, n })),
  );
  const chapters = yield* Effect.forEach(only ?? every, (cited) =>
    Effect.gen(function* () {
      const {
        indexed,
        text: printed,
        verses: cites,
      } = yield* chapterOf(content, library, verseOf, cited);
      const { book, n } = cited;
      const { passages, text: tied } = yield* studyOf(
        yield* asksOf(content, asked, cited),
        printed,
      );
      const text = lettered(tied);
      const self = targetOf(cited);
      const near = (at: number) => Option.map(library.chapter(book, at), refOf);
      return {
        _tag: 'ReadChapter',
        ...refOf(indexed),
        book: { id: book, title: titleIn(book), author: authorOf(book)?.author ?? '' },
        section: indexed.section ?? '',
        supplied: indexed.supplied === true,
        heading: titles.find((each) => isSame(each.self, self))?.runs ?? [{ text: indexed.title }],
        linkedFrom: linkedFrom(self),
        before: near(n - 1),
        after: near(n + 1),
        text,
        passages,
        opens: { verses: cites, notes: {} },
      } as const;
    }),
  );
  for (const { n, deeper } of written)
    for (const { to, excerpt } of deeper) {
      const read = chapters.find(({ book, n: at }) => to?.id === `${book.id}-${String(at)}`);
      if (read === undefined || excerpt === undefined) continue;
      if (!read.text.some((block) => 'id' in block && block.id === excerpt.at))
        return yield* refuse(
          { file: `${GARDEN}lessons/${String(n).padStart(3, '0')}.json`, line: 1 },
          `${excerpt.ref} is no paragraph of its chapter`,
        );
    }
  const contents = BOOKS.map(
    ({ id, title, author }) =>
      ({
        _tag: 'Book',
        id,
        title,
        author,
        edition: library.book(id).edition,
        sections: contentsOf(library, id),
      }) as const,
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
        .map((each) => ({ n: each.n, why: `It has the same picture: ${readable(visual.what)}.` })),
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
        ...unlocks.map((each) => tieTo(each, `Take it after this lesson. ${canOf(each)}`)),
        ...sharing
          .filter(({ n: at }, order) => sharing.findIndex((each) => each.n === at) === order)
          .map(({ n: at, why }) => tieTo(at, why)),
        ...linkedFrom({ kind: 'lesson', id: String(n) }),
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
        linkedFrom: linkedFrom({ kind: 'note', id: note.id }),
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
      chapters: library.book(book.id).chapters.length,
      studied: chapters.filter((each) => each.book.id === book.id && each.passages.length > 0)
        .length,
    })),
    years: yield* readYears(planText, YEARS, yield* read(YEARS)),
    index,
    notes: noteIds,
    last: course.lessons.length,
  };

  yield* plainCopy(content);
  const all: ReadonlyArray<readonly [string, SiteFile]> = [
    ...lessons.map((each) => [fileName.readLesson(each.n), each] as const),
    ...contents.map((each) => [fileName.book(each.id), each] as const),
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
