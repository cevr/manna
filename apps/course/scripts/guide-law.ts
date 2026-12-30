/**
 * The two laws a study guide keeps, read against the course's own records.
 *
 * - Quotation: every quoted verse is the King James text, and every quoted sentence of a book stands
 *   word for word at a reference on its own line.
 * - Shape: the learner's sheet has its seven parts in order, five to ten verses at hand, the book's
 *   questions whole and unchanged, three plain questions, no line of another form and no answer; the
 *   key answers each of those questions, and every answer names a place that exists.
 */
import { Array as Arr, Effect, Option, Schema } from 'effect';

import { askedBooks } from '../src/compile/asked.ts';
import { BOOKS } from '../src/compile/books.ts';
import { askedLines } from '../src/compile/questions.ts';
import type { Content } from '../src/compile/site.ts';
import { guideParts, GuideHead, guideFile, type GuideForm } from '../src/content/guide.ts';
import { CitedChapter, IndexedBook, RecordBlock, recordFile } from '../src/content/record.ts';
import type { Declaration } from '../src/content/questions.ts';
import type { BookId } from '../src/content/schema.ts';
import { givenAway, type Told } from './guide-answer.ts';

/** The two books of the Bible a sheet names by a short form, beside each verse in full. */
const SHORT = new Map([
  ['Dan', 'Daniel'],
  ['Rev', 'Revelation'],
]);

/** The titles a gloss gives a page of, with the letters the records know them by. */
const TITLES = new Map(BOOKS.map(({ code, title }) => [title, code]));

/** Words with one kind of quotation mark and one space between them, all that a copy may change. */
const flat = (text: string) =>
  text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();

/** A question's words without the marks of emphasis, which its two copies write differently. */
const bare = (text: string) => flat(text.replace(/[*_]/g, ''));

const rows = <A>(schema: Schema.Decoder<A>, text: string): ReadonlyArray<A> => {
  const decode = Schema.decodeSync(Schema.fromJsonString(schema));
  return text
    .split('\n')
    .filter((line) => line !== '')
    .map((line) => decode(line));
};

/** The one fault, where it is one. */
const faultIf = (broken: boolean, fault: string) => [fault].filter(() => broken);

const wordsByPlace = (chapter: string): ReadonlyMap<string, string> => {
  const [, ...lines] = chapter.split('\n');
  const words = new Map<string, string>();
  for (const block of rows(RecordBlock, lines.join('\n')))
    if (block._tag === 'Words' && block.ref !== '')
      words.set(
        block.ref,
        flat([words.get(block.ref) ?? '', ' ', ...block.runs.map(({ text }) => text)].join('')),
      );
  return words;
};

/** The records a guide is held to: the words at a place, or none where nothing is there. */
const recordsOf = (content: Content) => {
  const books = rows(IndexedBook, content.get(recordFile.index) ?? '');
  const cited = rows(CitedChapter, content.get(recordFile.verses) ?? '');
  const bible = new Map(
    cited.flatMap(({ name, verses }) =>
      verses.map(({ n, text }) => [name + ':' + String(n), text] as const),
    ),
  );

  const read = new Map<string, ReadonlyMap<string, string>>();
  const chapterWords = (file: string) =>
    Option.getOrElse(Option.fromUndefinedOr(read.get(file)), () => {
      const words = wordsByPlace(content.get(file) ?? '');
      read.set(file, words);
      return words;
    });
  const chaptersWith = (code: string, page: number) =>
    books
      .filter(({ id }) => id.toUpperCase() === code)
      .flatMap(({ id, chapters }) =>
        chapters
          .filter(({ first }) => Math.trunc(Number(first)) <= page)
          .filter(({ last }) => Math.trunc(Number(last)) >= page)
          .map(({ n }) => chapterWords(recordFile.chapter(id, n))),
      );

  return {
    bookNames: [...new Set(cited.map(({ name }) => name.replace(/ \d+$/, ''))), ...SHORT.keys()],
    chaptersOf: (book: BookId) =>
      books.filter(({ id }) => id === book).flatMap(({ chapters }) => chapters),
    paragraph: (code: string, place: string) =>
      Arr.head(
        chaptersWith(code, Math.trunc(Number(place))).flatMap((words) =>
          Option.toArray(Option.fromUndefinedOr(words.get(code + ' ' + place))),
        ),
      ),
    hasPage: (code: string, page: number) =>
      chaptersWith(code, page).some((words) =>
        [...words.keys()].some((ref) => ref.startsWith(code + ' ' + String(page) + '.')),
      ),
    verses: (chapter: string, from: number, to: number) =>
      Option.map(
        Option.all(
          Array.from({ length: to - from + 1 }, (_, at) =>
            Option.fromUndefinedOr(bible.get(chapter + ':' + String(from + at))),
          ),
        ),
        (said) => flat(said.join(' ')),
      ),
  };
};
type Records = ReturnType<typeof recordsOf>;

interface PlaceNamed {
  readonly ref: string;
  readonly words: Option.Option<string>;
}

const placesInBooks = (records: Records, line: string): ReadonlyArray<PlaceNamed> =>
  [
    ...line.matchAll(
      /\b(SDP|SSP|CIS|PP|PK|DA|AA|GC|DAR) (\d+\.\d+(?:(?:, | and | to |; )\d+\.\d+)*)/g,
    ),
  ].flatMap(([, code = '', places = '']) =>
    [...places.matchAll(/\d+\.\d+/g)].map(([place]) => ({
      ref: code + ' ' + place,
      words: records.paragraph(code, place),
    })),
  );

const placesInBible = (records: Records, line: string): ReadonlyArray<PlaceNamed> => {
  const names = records.bookNames.toSorted((a, b) => b.length - a.length).join('|');
  const more = '(?:[,;] (?:\\d+:)?\\d+(?:-\\d+)?(?![.\\d]))*';
  const cited = new RegExp('(?<![A-Za-z])(' + names + ') (\\d+:\\d+(?:-\\d+)?' + more + ')', 'g');
  return [...line.matchAll(cited)].flatMap(([, name = '', places = '']) => {
    let chapter = '';
    return [...places.matchAll(/(?:(\d+):)?(\d+)(?:-(\d+))?/g)].map(
      ([, next, from = '', to = from]) => {
        chapter = next ?? chapter;
        const within = (SHORT.get(name) ?? name) + ' ' + chapter;
        return {
          ref: within + ':' + [...new Set([from, to])].join('-'),
          words: records.verses(within, Number(from), Number(to)),
        };
      },
    );
  });
};

/** Every place a line names, in the books and in the Bible, with the words that stand there. */
const placesIn = (records: Records, line: string) => [
  ...placesInBooks(records, line),
  ...placesInBible(records, line),
];

const quotesIn = (line: string) => [...line.matchAll(/"([^"]+)"/g)].map(([, said = '']) => said);

/** What opens a line in bold: a question, which the Shape law holds, or a note's name. */
const LABEL = /^(?:- |\d+\. )\*\*.+?\*\* /;
const NUMBERED = /^\d+\. ./;
const VERSE = /^- _([^_]+)\._ "([^"]+)" — /g;
const PAGE = new RegExp('\\((' + [...TITLES.keys()].join('|') + '), (\\d+)\\)', 'g');

/** Every quotation, place and page of one file that the records do not bear out. */
const quotationFaults = (records: Records, file: string, text: string) =>
  text.split('\n').flatMap((line, at) => {
    const asks = file.endsWith('guide.md') && NUMBERED.test(line);
    const where = file + ':' + String(at + 1);
    const said = line.replace(LABEL, '');
    const places = placesIn(records, said);
    const stands = (test: (words: string) => boolean) =>
      places.some(({ words }) => Option.exists(words, test));
    return [
      ...faultIf(!asks && said.split('"').length % 2 === 0, where + ' leaves a quotation open'),
      ...places
        .filter(({ words }) => Option.isNone(words))
        .map(({ ref }) => where + ' no such place: ' + ref),
      ...quotesIn(said)
        .filter((quote) => !asks && !stands((words) => words.includes(flat(quote))))
        .map((quote) => where + ' not at its reference: "' + quote + '"'),
      ...[...line.matchAll(VERSE)]
        .filter(([, , verse = '']) => !stands((words) => words === flat(verse)))
        .map(([, ref = '']) => where + ' not the whole verse: ' + ref),
      ...[...said.matchAll(PAGE)]
        .filter(([, title = '', n]) => !records.hasPage(TITLES.get(title) ?? '', Number(n)))
        .map(([page]) => where + ' no such page: ' + page),
    ];
  });

/** A file cut at its headings: the lines between the two rules, then each part with its own lines. */
const cut = (text: string) => {
  const [, head = '', ...rest] = text.split(/^---$/m);
  const body = rest.join('---');
  const said = [...head.matchAll(/^(\w+): (?:'(.*)'|(.*))$/gm)].map(
    ([, name = '', quoted, open = '']) => [name, (quoted ?? open).replaceAll("''", "'")] as const,
  );
  const [preface = '', ...sections] = body.split(/^## /m);
  const parts = sections.map((part) => {
    const [heading = '', ...lines] = part.split('\n');
    return { heading, lines: lines.filter((line) => line !== '') };
  });
  return {
    head: Schema.decodeUnknownOption(GuideHead)(Object.fromEntries(said)),
    preface: preface.split('\n').filter((line) => line !== ''),
    parts: parts.map(({ heading }) => heading),
    under: (name: string) =>
      parts.filter(({ heading }) => heading.endsWith(name)).flatMap(({ lines }) => lines),
  };
};

interface Chapter {
  readonly book: BookId;
  readonly n: number;
  readonly code: string;
  readonly title: string;
  /** What the book's sheets say in words of their own. */
  readonly says: NonNullable<Declaration['sheet']>;
  /** The book's questions, each after its number. */
  readonly asked: ReadonlyArray<string>;
  /** The first and the last page it has in its book. */
  readonly pages: readonly [first: number, last: number];
}

const headFaults = (chapter: Chapter, form: GuideForm, head: Option.Option<GuideHead>) =>
  faultIf(
    !Option.exists(
      head,
      (said) =>
        [said.book, said.chapter, said.form].join() === [chapter.book, chapter.n, form].join() &&
        said.title.startsWith(chapter.title),
    ),
    'does not say which chapter it is',
  );

const questionFaults = (asked: ReadonlyArray<string>, found: ReadonlyArray<string>) => [
  ...asked.filter((one) => !found.includes(one)).map((one) => 'lacks or alters ' + one),
  ...found.filter((one) => !asked.includes(one)).map((one) => 'has, not of the book, ' + one),
  ...faultIf(found.length !== asked.length, 'has a question twice'),
];

const [THREE, WORDS, VERSES, , PLAIN, PICTURE, LEADS] = guideParts('');

/** The places that end a question's line, which no other word may join. */
const SHOWN =
  /^(.+) \((?:(?:[A-Z]{2,3} \d+\.\d+|(?:[1-3] )?[A-Z][a-z]+ \d+:\d+(?:-\d+)?)(?:, |(?=\))))+\)$/;
const GLOSSED = /^- \*\*(.+?):\*\* (.+)$/;
const CITED = /^Ellen White, [A-Z]+ \d+\.\d+: "[^"]+"(?: \*\(([^"]+)\)\*)?$/;

/** What stands before the book's questions, and what it says of those that show no place. */
const questionsHead = (whose: string, lines: ReadonlyArray<string>) =>
  [
    whose,
    Arr.match(
      lines
        .filter((line) => NUMBERED.test(line) && !SHOWN.test(line))
        .map((line) => line.replace(/\..*$/, '')),
      {
        onEmpty: () => 'The number after each one shows where to look.',
        onNonEmpty: (bald) =>
          'The number after a question shows where to look. Where there is none (' +
          bald.join(', ') +
          '), our copy of the book lacks the words that were asked about; ask your teacher.',
      },
    ),
    'Take a few at a time.',
  ].join(' ');

/** A line that must be these words and no others. */
const exactly = (line: string) => new RegExp('^' + RegExp.escape(line) + '$');

/** Every line of a sheet that has none of the forms its own part allows. */
const strayLines = (chapter: Chapter, plan: string, text: string) => {
  const { preface, under } = cut(text);
  const lessons = new Map(
    [...plan.matchAll(/^#### (\d+)\. (.+)$/gm)].map(([, n = '', title = '']) => [
      n,
      bare(title.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1')).replaceAll('"', ''),
    ]),
  );
  const [first, last] = chapter.pages;
  const only = (lines: ReadonlyArray<string>, ...allowed: ReadonlyArray<RegExp>) =>
    lines.filter((line) => !allowed.some((form) => form.test(line)));
  return [
    ...only(
      preface,
      exactly('# Study guide ' + String(chapter.n) + '. ' + chapter.title),
      exactly(chapter.says.opening.replace('{chapter}', String(chapter.n))),
    ),
    ...only(
      under(THREE),
      NUMBERED,
      exactly('Read ' + chapter.code + ' pages ' + String(first) + ' to ' + String(last) + '.'),
    ),
    ...only(under(WORDS), GLOSSED),
    ...only(
      under(VERSES),
      exactly('Find each verse in your own Bible first.'),
      exactly('The same verses in full:'),
      /^\d+\. (?:[1-3] )?[A-Z][a-z]+ \d+:\d+(?:-\d+)?: ./,
      /^- _[^_]+\._ "[^"]+" — ./,
      CITED,
    ),
    ...only(
      under(chapter.says.questions),
      NUMBERED,
      exactly(questionsHead(chapter.says.whose, under(chapter.says.questions))),
    ),
    ...only(under(PLAIN), exactly('These three are new.'), /^\d+\. \*[^*]+\?\* .+\?$/),
    ...only(under(PICTURE), /^\*\*V\d+\.\*\* ./).concat(
      under(PICTURE).filter((line) => !plan.includes(/V\d+/.exec(line)?.[0] ?? line)),
    ),
    ...only(under(LEADS), exactly('This chapter is taught in:'), /^- Lesson \d+\. ./),
    ...under(LEADS).filter((line) => {
      const [, n = '', title = ''] = /^- Lesson (\d+)\. (.+)$/.exec(line) ?? [];
      return n !== '' && lessons.get(n) !== bare(title).replaceAll('"', '');
    }),
  ].map((line) => 'has a line that is no part of a sheet: ' + line);
};

const sheetFaults = (chapter: Chapter, text: string) => {
  const { head, parts, under } = cut(text);
  const count = (name: string, line: RegExp) => under(name).filter((one) => line.test(one)).length;
  const verses = count(VERSES, /^- _/);
  return [
    ...headFaults(chapter, 'guide', head),
    ...faultIf(
      parts.join() !==
        guideParts(chapter.says.questions)
          .map((name, at) => String(at + 1) + '. ' + name)
          .join(),
      'has the parts ' + parts.join('; '),
    ),
    ...faultIf(count(THREE, NUMBERED) !== 3, 'does not tell the chapter in three sentences'),
    ...faultIf(count(WORDS, /^- \*\*.+:\*\* ./) < 5, 'explains too few words'),
    ...faultIf(verses < 5 || verses > 10, 'has ' + String(verses) + ' verses at hand'),
    ...faultIf(count(VERSES, NUMBERED) !== verses, 'has a map that is not of its verses'),
    ...questionFaults(
      chapter.asked,
      under(chapter.says.questions)
        .filter((line) => NUMBERED.test(line))
        .map((line) => bare(line.replace(SHOWN, '$1'))),
    ),
    ...faultIf(count(PLAIN, NUMBERED) !== 3, 'has not three plain questions'),
    ...faultIf(count(PICTURE, /^\*\*V\d+\.\*\* ./) !== 1, 'names no picture'),
    ...faultIf(count(LEADS, /^- Lesson \d+\. ./) === 0, 'leads to no lesson'),
  ];
};

const keyFaults = (records: Records, chapter: Chapter, text: string) => {
  const { head, under } = cut(text);
  const items = under(chapter.says.questions)
    .join('\n')
    .split(/^### /m)
    .slice(1)
    .map((item) => item.split('\n').filter((line) => line !== ''));
  const answers = [...items.flatMap(([, ...lines]) => lines), ...under(PLAIN)];
  return [
    ...headFaults(chapter, 'key', head),
    ...questionFaults(
      chapter.asked,
      items.map(([n = '', ...lines]) =>
        bare(n + '. ' + lines.map((line) => LABEL.exec(line)?.[0].slice(2) ?? '').join(' ')),
      ),
    ),
    ...faultIf(under(PLAIN).length !== 3, 'does not answer the three plain questions'),
    ...answers
      .filter((line) => {
        const answer = line.replace(LABEL, '');
        return !placesIn(records, answer).some(({ words }) => Option.isSome(words));
      })
      .map((line) => 'gives no place for an answer: ' + line),
  ];
};

/** What a sheet says in its own words: all but its verses, Ellen White's words and the book's questions. */
const toldBy = (guide: string): ReadonlyArray<Told> => {
  const { under } = cut(guide);
  const plain = (lines: ReadonlyArray<string>) => lines.map((said) => ({ word: '', said }));
  return [
    ...under(WORDS).map((line) => {
      const [, word = '', said = line] = GLOSSED.exec(line) ?? [];
      return { word, said };
    }),
    ...plain(under(THREE)),
    ...plain(
      under(VERSES).flatMap((line) => [
        ...[...line.matchAll(/^- _.+?_ ".+?" — (.+?)(?: \*\([^)]+\)\*)*$/g)].map(
          ([, gloss = '']) => gloss,
        ),
        ...[CITED.exec(line)?.[1] ?? ''].filter((hint) => hint !== ''),
      ]),
    ),
    ...plain(under(PLAIN)),
    ...plain(under(PICTURE)),
  ];
};

/** The questions the sheet itself answers, and the key's long quotations that stand on it. */
const answersGiven = (questions: string, guide: string, key: string) => {
  const keyed = cut(key);
  const answers = [...keyed.under(questions), ...keyed.under(PLAIN)]
    .filter((line) => LABEL.test(line))
    .map((line) => ({
      question: bare(line.replace(/^(?:- |\d+\. )(\*\*.+?\*\*) .*$/, '$1')),
      answer: line.replace(LABEL, '').replace(/\([^)]*\d[^)]*\)/g, ' '),
    }));
  const told = toldBy(guide);
  const shown = flat(told.map(({ said }) => said).join(' '));
  return [
    ...givenAway(told, answers).map(
      ({ line, question }) => 'gives the answer to "' + question + '": ' + line,
    ),
    ...answers
      .flatMap(({ answer }) => quotesIn(answer))
      .filter((quote) => quote.split(' ').length > 5 && shown.includes(flat(quote)))
      .map((quote) => 'gives the key\'s answer: "' + quote + '"'),
  ];
};

/**
 * Everything the study guides break of the two laws, each named by its file: of every chapter of
 * every book that has sheets, or of the one asked for.
 */
export const guideFaults = (
  content: Content,
  only: Option.Option<{ readonly book: BookId; readonly n: number }> = Option.none(),
) => {
  const records = recordsOf(content);
  const plan = content.get('course.md') ?? '';
  const declared = Effect.runSync(askedBooks(content));
  return BOOKS.filter(({ id }) => Option.getOrElse(only, () => ({ book: id })).book === id)
    .filter(({ id }) => [...content.keys()].some((file) => file.startsWith(`guides/${id}/`)))
    .flatMap(({ code, id: book }) => {
      const [asked] = declared.filter((each) => each.book === book);
      const [says] = [asked?.sheet ?? []].flat();
      if (!asked || !says)
        return ['guides/' + book + ' has sheets, and nothing says what they open with'];
      const questions = Effect.runSync(askedLines(content, asked));
      return records
        .chaptersOf(book)
        .filter(({ n }) => Option.getOrElse(only, () => ({ n })).n === n)
        .flatMap(({ n, title, first, last }) => {
          const chapter: Chapter = {
            book,
            n,
            code,
            title,
            says,
            pages: [Math.trunc(Number(first)), Math.trunc(Number(last))],
            asked: questions
              .filter(({ chapter: of }) => of === n)
              .map((question) => bare(String(question.n) + '. ' + question.text)),
          };
          const files = [guideFile(book, n, 'guide'), guideFile(book, n, 'key')] as const;
          const missing = files.filter((file) => !content.has(file));
          if (missing.length > 0) return missing.map((file) => file + ' is not written');
          const [guide, key] = [content.get(files[0]) ?? '', content.get(files[1]) ?? ''];
          return [
            ...quotationFaults(records, files[0], guide),
            ...quotationFaults(records, files[1], key),
            ...[
              ...sheetFaults(chapter, guide),
              ...strayLines(chapter, plan, guide),
              ...answersGiven(says.questions, guide, key),
            ].map((fault) => files[0] + ' ' + fault),
            ...keyFaults(records, chapter, key).map((fault) => files[1] + ' ' + fault),
          ];
        });
    });
};
