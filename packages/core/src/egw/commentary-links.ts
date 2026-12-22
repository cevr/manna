/**
 * Which verses each paragraph comments on, read from the paragraphs
 * themselves: the one reading the stored link rows, the study and the
 * commentary pack share.
 *
 * Two readings, both from the paragraph's nodes:
 *
 * - a citation names every verse its printed text names, read with its
 *   `title` as context: "John 1:1-3, 14" titled "John 1:1" names verses 1, 2,
 *   3 and 14; "14" titled "John 1:14" names John 1:14; "2:9" moves to chapter
 *   2 of the title's book, "36 and 37" is a list as "36, 37" is, and "Jude
 *   11-13" is verses of its one chapter. The title alone names only the
 *   first verse;
 * - the Bible Commentary volumes are laid out as verse headings, a paragraph
 *   that opens with a bold citation ("1-3", "14"), and the paragraphs under a
 *   heading, up to the next heading or section title, comment on the verses
 *   it names. Section titles (`h1`-`h6`) of a volume are never notes.
 *
 * Every book is read for its citations; only a volume laid out by verse
 * headings (`readerFor`) is read for its headings too. Every verse named lies
 * in its chapter as the given `ChapterEnds` (the KJV's by default) count it.
 */

import { Array as Arr, Option } from 'effect';

import { type ChapterEnds, kjvChapterEnds } from '../bible/chapter-ends.js';
import { parseBibleQuery } from '../bible/parse.js';
import type { Paragraph } from './schemas.js';

type Node = Paragraph['nodes'][number];

/** A paragraph as the reading needs it, in publication order. */
type VolumeParagraph = Pick<Paragraph, 'nodes' | 'element_type'>;

/** A verse, or a whole chapter when `bibleVerse` is none. */
interface CitedVerse {
  readonly bibleBook: number;
  readonly bibleChapter: number;
  readonly bibleVerse: Option.Option<number>;
}

/** Each paragraph's verses, in the order given. */
export type VersesReader = (
  paragraphs: readonly VolumeParagraph[],
) => readonly (readonly CitedVerse[])[];

/** The Bible Commentary's volumes, the books laid out by verse headings. */
const VERSE_HEADING_BOOKS: readonly string[] = [
  '1BC',
  '2BC',
  '3BC',
  '4BC',
  '5BC',
  '6BC',
  '7BC',
  '7ABC',
];

/** Where a citation's reading stands: its book and chapter, and whether a
 *  bare number read there names chapters ("Revelation 21, 22") or verses
 *  ("John 1:1, 14"). */
interface Place {
  readonly book: number;
  readonly chapter: number;
  readonly chapters: boolean;
}

interface Read {
  readonly place: Place;
  readonly verses: readonly CitedVerse[];
}

const MAX_RANGE = 200;

const verse = (place: Place, number: number): CitedVerse => ({
  bibleBook: place.book,
  bibleChapter: place.chapter,
  bibleVerse: Option.some(number),
});

const wholeChapter = (place: Place): CitedVerse => ({
  bibleBook: place.book,
  bibleChapter: place.chapter,
  bibleVerse: Option.none(),
});

const span = (place: Place, from: number, to: number): readonly CitedVerse[] => {
  if (to < from || to - from > MAX_RANGE) return [];
  return Arr.makeBy(to - from + 1, (at) => verse(place, from + at));
};

/** The verse a range's end names in the chapter after the place's when its
 *  digits print that chapter's number and then one of its verses: "8:27-91"
 *  is 8:27-9:1 with its colon lost. */
const nextChapterEnd = (ends: ChapterEnds, place: Place, to: number): Option.Option<number> => {
  const next = String(place.chapter + 1);
  const digits = String(to);
  if (!digits.startsWith(next) || digits.length === next.length) return Option.none();
  const rest = digits.slice(next.length);
  if (rest.startsWith('0')) return Option.none();
  const named = Number.parseInt(rest, 10);
  return Option.map(
    Option.filter(ends(place.book, place.chapter + 1), (last) => named <= last),
    () => named,
  );
};

/** Verses `from` to `to` of the place's chapter, read against where it ends:
 *  a range that starts in the chapter and ends past its last verse stops
 *  there, or runs into the next chapter when its end prints that chapter and
 *  a verse of it (`nextChapterEnd`), leaving the place in that chapter. A
 *  verse that starts past the chapter's last is none. */
const range = (ends: ChapterEnds, place: Place, from: number, to: number): Read => {
  if (to < from || to - from > MAX_RANGE) return { place, verses: [] };
  return Option.match(ends(place.book, place.chapter), {
    onNone: () => ({ place, verses: [] }),
    onSome: (last): Read => {
      if (to <= last) return { place, verses: span(place, from, to) };
      if (from > last) return { place, verses: [] };
      return Option.match(nextChapterEnd(ends, place, to), {
        onNone: () => ({ place, verses: span(place, from, last) }),
        onSome: (named) => {
          const next = { book: place.book, chapter: place.chapter + 1, chapters: false };
          return { place: next, verses: [...span(place, from, last), ...span(next, 1, named)] };
        },
      });
    },
  });
};

/** Whole chapters `from` to `to` of the place's book, and the place at the
 *  last of them. */
const chapterSpan = (place: Place, from: number, to: number): Read => {
  if (to < from || to - from > MAX_RANGE) return { place, verses: [] };
  return {
    place: { book: place.book, chapter: to, chapters: true },
    verses: Arr.makeBy(to - from + 1, (at) =>
      wholeChapter({ book: place.book, chapter: from + at, chapters: true }),
    ),
  };
};

/** What a parsed reference names, and the place it leaves the reading at. */
const named = (
  ends: ChapterEnds,
  parsed: ReturnType<typeof parseBibleQuery>,
): Option.Option<Read> => {
  switch (parsed._tag) {
    case 'single': {
      const place = { book: parsed.ref.book, chapter: parsed.ref.chapter, chapters: false };
      return Option.some({ place, verses: [verse(place, parsed.ref.verse)] });
    }
    case 'verseRange': {
      const place = {
        book: parsed.ref.start.book,
        chapter: parsed.ref.start.chapter,
        chapters: false,
      };
      return Option.some(range(ends, place, parsed.ref.start.verse, parsed.ref.end.verse));
    }
    case 'chapter': {
      const place = { book: parsed.ref.book, chapter: parsed.ref.chapter, chapters: true };
      return Option.some({ place, verses: [wholeChapter(place)] });
    }
    case 'chapterRange':
    case 'fullBook':
    case 'search':
      return Option.none();
  }
};

const CHAPTER_VERSES = /^(?:ch(?:ap(?:ter)?s?)?\.?\s*)?(\d+):(\d+)(?:\s*[-–]\s*(\d+))?$/i;
const VERSES = /^(\d+)(?:\s*[-–]\s*(\d+))?$/;
const WHOLE_CHAPTER = /^(?:[1-3]?\s?[a-z][a-z.]*\s+)?ch(?:ap(?:ter)?s?)?\.?\s*(\d+)$/i;

/** The groups of `pattern` in `text`, when it matches whole. */
const groups = (pattern: RegExp, text: string): Option.Option<readonly Option.Option<number>[]> =>
  Option.map(Option.fromNullishOr(pattern.exec(text)), (match) =>
    match
      .slice(1)
      .map((group) =>
        Option.map(Option.fromUndefinedOr(group), (digits) => Number.parseInt(digits, 10)),
      ),
  );

const at = (found: readonly Option.Option<number>[], index: number, fallback: number): number =>
  Option.getOrElse(Option.flatten(Option.fromUndefinedOr(found[index])), () => fallback);

/** One printed segment of a citation ("1:1-3", "14", "Chapter 2", "Heb. 2:14")
 *  read at `place`: the verses it names and the place it leaves. */
const segmentAt = (ends: ChapterEnds, place: Place, segment: string): Option.Option<Read> =>
  Option.firstSomeOf([
    Option.map(groups(CHAPTER_VERSES, segment), (found) => {
      const moved = { book: place.book, chapter: at(found, 0, place.chapter), chapters: false };
      const from = at(found, 1, 1);
      return range(ends, moved, from, at(found, 2, from));
    }),
    Option.map(groups(VERSES, segment), (found): Read => {
      const from = at(found, 0, 1);
      if (place.chapters) return chapterSpan(place, from, at(found, 1, from));
      return range(ends, place, from, at(found, 1, from));
    }),
    Option.map(groups(WHOLE_CHAPTER, segment), (found) => {
      const moved = { book: place.book, chapter: at(found, 0, place.chapter), chapters: true };
      return { place: moved, verses: [wholeChapter(moved)] };
    }),
    named(ends, parseBibleQuery(segment)),
    oneChapterVerses(ends, Option.none(), segment, false),
  ]);

/** A number or range after a book's name ("Jude 11-13", "III John 5"); a verse's or a
 *  chapter's own word before it is no name. */
const NAMED_NUMBERS =
  /^(?!v|ch)((?:[1-3]\s*|I{1,3}\.?\s+)?[a-z][a-z .]*?)\s*(\d+)(?:\s*[-–]\s*(\d+))?$/i;

/** The verses `segment` names after a book of one chapter: the book it prints, else
 *  `titled`, its title's, when its name is an old form ("2 Jno. 9-11"). A lone "Jude 1" is the
 *  chapter, unless a verse is `listed` after it ("Jude 1, 2"). */
const oneChapterVerses = (
  ends: ChapterEnds,
  titled: Option.Option<number>,
  segment: string,
  listed: boolean,
): Option.Option<Read> =>
  Option.flatMap(Option.fromNullishOr(NAMED_NUMBERS.exec(segment)), (found) => {
    const from = Number(found[2]);
    const to = Option.map(Option.fromUndefinedOr(found[3]), Number);
    if (from === 1 && Option.isNone(to) && !listed) return Option.none();
    const printed = Option.map(
      named(ends, parseBibleQuery(`${found[1] ?? ''} 1:1`)),
      (read) => read.place.book,
    );
    return Option.map(
      Option.filter(
        Option.orElse(printed, () => titled),
        (book) => Option.isNone(ends(book, 2)),
      ),
      (book) =>
        range(
          ends,
          { book, chapter: 1, chapters: false },
          from,
          Option.getOrElse(to, () => from),
        ),
    );
  });

/** The chapters `segment` names when it is the first of a citation whose
 *  title is `head` and prints that title's chapter bare: the library links
 *  "chapter 9" as text "9", and chapters 55 to 58 as "55-58", titled
 *  "<Book> 9:1" and "<Book> 55:1". Chapter 1's "1" stays verse 1, since
 *  "<Book> 1:1" printed "1" is a verse heading as often as a chapter. */
const bareChapters = (head: Read, segment: string): Option.Option<Read> =>
  Option.flatMap(groups(VERSES, segment), (found) => {
    const from = at(found, 0, 0);
    const opensChapter =
      head.place.chapter > 1 &&
      from === head.place.chapter &&
      head.verses.length === 1 &&
      head.verses.every((cited) => Option.contains(cited.bibleVerse, 1));
    if (!opensChapter) return Option.none();
    return Option.some(chapterSpan(head.place, from, at(found, 1, from)));
  });

/** Whether `cited` lies in the Bible `ends` counts: a chapter its book has,
 *  and a verse no later than that chapter's last. */
const within =
  (ends: ChapterEnds) =>
  (cited: CitedVerse): boolean =>
    Option.exists(ends(cited.bibleBook, cited.bibleChapter), (last) =>
      Option.match(cited.bibleVerse, {
        onNone: () => true,
        onSome: (number) => number >= 1 && number <= last,
      }),
    );

/** An "and" before a number, which joins a verse to those before it ("36 and 37"). */
const AND_NUMBER = /\s+and\s+(?=\d)/i;

/** Whether "and" numbers after `first` are verses: it reads as verses, or it is the opening
 *  segment in words the reading cannot place ("vv. 3") and its number is the title's verse.
 *  Chapters so joined ("Daniel 2 and 7") are not read as a list. */
const joinsVerses = (
  read: Option.Option<Read>,
  head: Read,
  first: string,
  opening: boolean,
): boolean =>
  Option.match(read, {
    onNone: () =>
      opening &&
      head.verses.some((cited) =>
        Option.contains(cited.bibleVerse, Number(/\d+/.exec(first)?.[0])),
      ),
    onSome: (found) => !found.place.chapters,
  });

/** The verses one citation names: its printed `text` read in the context of
 *  its `title`. A first segment the reading cannot place, or places in
 *  another book than the title's (an abbreviation such as "Ez" read as the
 *  wrong book), names the title's own verses, so a citation never names less
 *  than its title. A chapter or verse past its book's or chapter's last is
 *  no verse. */
const citedVerses = (ends: ChapterEnds, title: string, text: string): readonly CitedVerse[] =>
  Option.match(named(ends, parseBibleQuery(title)), {
    onNone: () => [],
    onSome: (head) => {
      let place = head.place;
      const out: CitedVerse[] = [];
      const segments = text.split(/[;,]/).map((raw) =>
        raw
          .trim()
          .replace(/^and\s+/i, '')
          .replace(/[.:]$/, ''),
      );
      const numbers = segments.flatMap((segment) => segment.split(AND_NUMBER));
      const listed = VERSES.test(numbers[1] ?? '');
      const readAt = (segment: string, opening: boolean): Option.Option<Read> => {
        const read = segmentAt(ends, place, segment);
        if (!opening) return read;
        return Option.orElse(bareChapters(head, segment), () =>
          Option.filter(
            Option.orElse(
              oneChapterVerses(ends, Option.some(head.place.book), segment, listed),
              () => read,
            ),
            (first) => first.place.book === head.place.book,
          ),
        );
      };
      const take = (read: Option.Option<Read>, opening: boolean) => {
        if (Option.isSome(read)) {
          place = read.value.place;
          out.push(...read.value.verses);
        } else if (opening) out.push(...head.verses);
      };
      segments.forEach((segment, index) => {
        const opening = index === 0;
        const [first = '', ...joined] = segment.split(AND_NUMBER);
        const read = readAt(first, opening);
        if (joined.length === 0 || !joinsVerses(read, head, first, opening)) {
          take(readAt(segment, opening), opening);
          place = Option.match(read, { onNone: () => place, onSome: (found) => found.place });
          return;
        }
        take(read, opening);
        for (const next of joined)
          take(segmentAt(ends, place, next.replace(/\s+of\s.*$/i, '')), false);
      });
      return out.filter(within(ends));
    },
  });

const isBlank = (node: Node): boolean => node._tag === 'Text' && node.text.trim().length === 0;

const textOf = (nodes: readonly Node[]): string =>
  nodes
    .map((node) => {
      if (node._tag === 'Text') return node.text;
      if ('children' in node) return textOf(node.children);
      return '';
    })
    .join('');

const citationsIn = (ends: ChapterEnds, nodes: readonly Node[]): readonly CitedVerse[] =>
  nodes.flatMap((node) => {
    if (node._tag === 'ScriptureRef') return citedVerses(ends, node.title, textOf(node.children));
    if ('children' in node) return citationsIn(ends, node.children);
    return [];
  });

/** The citation a paragraph opens with, bold or bare: a verse heading. */
const headingOf = (
  ends: ChapterEnds,
  nodes: readonly Node[],
): Option.Option<readonly CitedVerse[]> =>
  Option.flatMap(
    Arr.findFirst(nodes, (node) => !isBlank(node)),
    (first): Option.Option<readonly CitedVerse[]> => {
      if (first._tag === 'ScriptureRef')
        return Option.some(citedVerses(ends, first.title, textOf(first.children)));
      if (first._tag === 'Unknown' && first.tag === 'strong')
        return headingOf(ends, first.children);
      return Option.none();
    },
  );

const isSectionTitle = (paragraph: VolumeParagraph): boolean =>
  Option.exists(Option.fromNullishOr(paragraph.element_type), (type) => /^h\d$/.test(type));

const keyOf = (cited: CitedVerse): string =>
  `${String(cited.bibleBook)}.${String(cited.bibleChapter)}.${String(Option.getOrElse(cited.bibleVerse, () => 0))}`;

const once = (verses: readonly CitedVerse[]): readonly CitedVerse[] =>
  Arr.dedupeWith(verses, (left, right) => keyOf(left) === keyOf(right));

/** Each paragraph's own citations, once each, read against `ends`. */
const citationReader =
  (ends: ChapterEnds): VersesReader =>
  (paragraphs) =>
    paragraphs.map((paragraph) => once(citationsIn(ends, paragraph.nodes)));

/** Each paragraph's own citations, once each. */
export const citationVerses: VersesReader = citationReader(kjvChapterEnds);

/** A reader of one volume given in parts, in publication order: the heading a
 *  part ends under carries into the next, so reading a volume chapter by
 *  chapter gives what reading it whole gives. Each paragraph's verses are its
 *  own citations and the verses of the heading it stands under. */
const volumeReader = (ends: ChapterEnds): VersesReader => {
  let section: readonly CitedVerse[] = [];
  return (paragraphs) =>
    paragraphs.map((paragraph) => {
      if (isSectionTitle(paragraph)) {
        section = [];
        return [];
      }
      section = Option.getOrElse(headingOf(ends, paragraph.nodes), () => section);
      return once([...section, ...citationsIn(ends, paragraph.nodes)]);
    });
};

/** A whole volume's paragraphs read at once (`volumeReader`). */
export const volumeVerses: VersesReader = (paragraphs) => volumeReader(kjvChapterEnds)(paragraphs);

/** The reader for the book `code` names: its headings and citations for a
 *  volume laid out by verse headings, its citations alone for any other,
 *  every verse within the chapters `ends` counts. */
export const readerFor = (code: string, ends: ChapterEnds = kjvChapterEnds): VersesReader => {
  if (VERSE_HEADING_BOOKS.includes(code)) return volumeReader(ends);
  return citationReader(ends);
};
