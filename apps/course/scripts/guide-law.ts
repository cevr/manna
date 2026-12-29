/**
 * The two laws a study guide keeps, read against the course's own records.
 *
 * - Quotation: every quoted verse is the King James text, and every quoted sentence of a book stands
 *   word for word at a reference on its own line.
 * - Shape: the learner's sheet has its seven parts in order, five to ten verses at hand, Haskell's
 *   questions whole and unchanged, three plain questions and no answer; the key answers each of those
 *   questions, and every answer names a place that exists.
 */
import { Array as Arr, Option, Schema } from 'effect';

import type { Content } from '../src/compile/site.ts';
import { GUIDE_PARTS, GuideHead, guideFile, type GuideForm } from '../src/content/guide.ts';
import { CitedChapter, IndexedBook, RecordBlock, recordFile } from '../src/content/record.ts';
import type { BookId } from '../src/content/schema.ts';

const Question = Schema.Struct({ chapter: Schema.String, n: Schema.Int, text: Schema.String });

/** The numbers Haskell gives his chapters, in order. */
const ROMAN = 'I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII'.split(' ');

/** The two books of the Bible a sheet names by a short form, beside each verse in full. */
const SHORT = new Map([
  ['Dan', 'Daniel'],
  ['Rev', 'Revelation'],
]);

/** The titles a gloss gives a page of, with the letters the records know them by. */
const TITLES = new Map([
  ['Prophets and Kings', 'PK'],
  ['The Desire of Ages', 'DA'],
  ['The Acts of the Apostles', 'AA'],
  ['The Great Controversy', 'GC'],
  ['Patriarchs and Prophets', 'PP'],
]);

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
    if (file.endsWith('guide.md') && NUMBERED.test(line)) return [];
    const where = file + ':' + String(at + 1);
    const said = line.replace(LABEL, '');
    const places = placesIn(records, said);
    const stands = (test: (words: string) => boolean) =>
      places.some(({ words }) => Option.exists(words, test));
    return [
      ...faultIf(said.split('"').length % 2 === 0, where + ' leaves a quotation open'),
      ...places
        .filter(({ words }) => Option.isNone(words))
        .map(({ ref }) => where + ' no such place: ' + ref),
      ...quotesIn(said)
        .filter((quote) => !stands((words) => words.includes(flat(quote))))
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
  const [, head = '', body = ''] = text.split(/^---$/m);
  const said = [...head.matchAll(/^(\w+): (?:'(.*)'|(.*))$/gm)].map(
    ([, name = '', quoted, open = '']) => [name, (quoted ?? open).replaceAll("''", "'")] as const,
  );
  const parts = body
    .split(/^## /m)
    .slice(1)
    .map((part) => {
      const [heading = '', ...lines] = part.split('\n');
      return { heading, lines: lines.filter((line) => line !== '') };
    });
  return {
    head: Schema.decodeUnknownOption(GuideHead)(Object.fromEntries(said)),
    parts: parts.map(({ heading }) => heading),
    under: (name: string) =>
      parts.filter(({ heading }) => heading.endsWith(name)).flatMap(({ lines }) => lines),
  };
};

interface Chapter {
  readonly book: BookId;
  readonly n: number;
  readonly title: string;
  /** Haskell's own questions, each after its number. */
  readonly asked: ReadonlyArray<string>;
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
  ...found.filter((one) => !asked.includes(one)).map((one) => 'has, not of Haskell, ' + one),
  ...faultIf(found.length !== asked.length, 'has a question twice'),
];

const [THREE, WORDS, VERSES, HASKELL, PLAIN, PICTURE, LEADS] = GUIDE_PARTS;

const sheetFaults = (chapter: Chapter, text: string) => {
  const { head, parts, under } = cut(text);
  const count = (name: string, line: RegExp) => under(name).filter((one) => line.test(one)).length;
  const verses = count(VERSES, /^- _/);
  return [
    ...headFaults(chapter, 'guide', head),
    ...faultIf(
      parts.join() !== GUIDE_PARTS.map((name, at) => String(at + 1) + '. ' + name).join(),
      'has the parts ' + parts.join('; '),
    ),
    ...faultIf(count(THREE, NUMBERED) !== 3, 'does not tell the chapter in three sentences'),
    ...faultIf(count(WORDS, /^- \*\*.+:\*\* ./) < 5, 'explains too few words'),
    ...faultIf(verses < 5 || verses > 10, 'has ' + String(verses) + ' verses at hand'),
    ...faultIf(count(VERSES, NUMBERED) !== verses, 'has a map that is not of its verses'),
    ...questionFaults(
      chapter.asked,
      under(HASKELL)
        .filter((line) => NUMBERED.test(line))
        .map((line) => bare(line.replace(/ \(SDP [^)]*\)$/, ''))),
    ),
    ...faultIf(count(PLAIN, NUMBERED) !== 3, 'has not three plain questions'),
    ...faultIf(count(PICTURE, /^\*\*V\d+\.\*\* ./) !== 1, 'names no picture'),
    ...faultIf(count(LEADS, /^- Lesson \d+\. ./) === 0, 'leads to no lesson'),
  ];
};

const keyFaults = (records: Records, chapter: Chapter, text: string) => {
  const { head, under } = cut(text);
  const items = under(HASKELL)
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

/** The key's answers that stand on the learner's sheet, outside the verses it has in full. */
const answersGiven = (guide: string, key: string) => {
  const sheet = cut(guide);
  const shown = flat(
    GUIDE_PARTS.filter((name) => name !== HASKELL)
      .flatMap((name) => sheet.under(name))
      .filter((line) => !line.startsWith('- _'))
      .join(' '),
  );
  return cut(key)
    .under(HASKELL)
    .flatMap((line) => quotesIn(line.replace(LABEL, '')))
    .filter((quote) => quote.split(' ').length > 5 && shown.includes(flat(quote)))
    .map((quote) => 'gives the key\'s answer: "' + quote + '"');
};

/**
 * Everything the guides of The Story of Daniel the Prophet break of the two laws, each named by its
 * file: of every chapter, or of the one asked for.
 */
export const guideFaults = (content: Content, only: Option.Option<number> = Option.none()) => {
  const book = 'sdp';
  const records = recordsOf(content);
  const questions = rows(Question, content.get('sdp-questions/questions.jsonl') ?? '');
  return records
    .chaptersOf(book)
    .filter(({ n }) => Option.getOrElse(only, () => n) === n)
    .flatMap(({ n, title }) => {
      const chapter = {
        book,
        n,
        title,
        asked: questions
          .filter((question) => question.chapter === ROMAN[n - 1])
          .map((question) => bare(String(question.n) + '. ' + question.text)),
      } as const;
      const files = [guideFile(book, n, 'guide'), guideFile(book, n, 'key')] as const;
      const missing = files.filter((file) => !content.has(file));
      if (missing.length > 0) return missing.map((file) => file + ' is not written');
      const [guide, key] = [content.get(files[0]) ?? '', content.get(files[1]) ?? ''];
      return [
        ...quotationFaults(records, files[0], guide),
        ...quotationFaults(records, files[1], key),
        ...[...sheetFaults(chapter, guide), ...answersGiven(guide, key)].map(
          (fault) => files[0] + ' ' + fault,
        ),
        ...keyFaults(records, chapter, key).map((fault) => files[1] + ' ' + fault),
      ];
    });
};
