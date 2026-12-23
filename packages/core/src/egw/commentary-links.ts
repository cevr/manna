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
 *   first verse. The verses such a list adds are left out where the text
 *   beside the link shows them to be another place's ("verses 4 and 5" titled
 *   "Acts 26:4", then "of chapter 12");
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
import type { Bible } from '../bible/quoted.js';
import { followsAnotherPlace, namesAnotherPlace, quotesAnotherPlace } from './beside-link.js';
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

/** What a reading holds its citations to: where each chapter ends, the KJV's words (none when it
 *  is not at hand), and what hears of each citation read short for want of them. */
interface Canon {
  readonly ends: ChapterEnds;
  readonly bible: Option.Option<Bible>;
  readonly onWaiting: () => void;
}

/** The verses `text` names in the context of its title, `head`. A first segment the reading
 *  cannot place, or places in another book than the title's (an abbreviation such as "Ez" read
 *  as the wrong book), names the title's own verses, so a citation never names less than its
 *  title. Unless `joins`, the numbers an "and" joins and a one-chapter book's verses are left
 *  out: the reading to fall back on where they are another place's. */
const versesRead = (
  ends: ChapterEnds,
  head: Read,
  text: string,
  joins: boolean,
): readonly CitedVerse[] => {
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
  const oneChapter = (titled: Option.Option<number>, segment: string, more: boolean) =>
    Option.filter(oneChapterVerses(ends, titled, segment, more), () => joins);
  const readAt = (segment: string, opening: boolean): Option.Option<Read> => {
    const read = segmentAt(ends, place, segment);
    if (!opening) return Option.orElse(read, () => oneChapter(Option.none(), segment, false));
    return Option.orElse(bareChapters(head, segment), () =>
      Option.filter(
        Option.orElse(oneChapter(Option.some(head.place.book), segment, listed), () => read),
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
    if (!joins || joined.length === 0 || !joinsVerses(read, head, first, opening)) {
      take(readAt(segment, opening), opening);
      if (joins) place = Option.match(read, { onNone: () => place, onSome: (at) => at.place });
      return;
    }
    take(read, opening);
    for (const next of joined) take(segmentAt(ends, place, next.replace(PLACE_WORDS, '')), false);
  });
  return out.filter(within(ends));
};

/** What a citation prints that `versesRead` reads more in when it joins: an "and" before a
 *  number, or a number after a name with no chapter. */
const LISTS = /\sand\s+\d|[a-z.]\s*\d+(?!\d*\s*:)/i;

/** The words after a citation's last number that say where its verses are ("of chapter 10"). */
const PLACE_WORDS = /\s+(?:of|in)\s.*$/i;

/** A citation's link, the paragraph's text before and after it, and the text after each link of the
 *  paragraph that has its title and prints its words, itself among them. */
interface Placed {
  readonly link: Extract<Node, { readonly _tag: 'ScriptureRef' }>;
  readonly textBefore: () => string;
  readonly textAfter: () => string;
  readonly textsAfterSame: () => readonly string[];
}

/** A citation that prints no chapter of its own: "verses 4 and 5", "55 and 56". */
const PRINTS_ONLY_VERSES = /^\s*(?:v|\d+(?!\d|\s*:|\s*(?!and\b)[a-z]{2}))/i;

/** What the text beside a link says of `verses`, read by its title: `waiting` when only the
 *  KJV's words could tell and they are not at hand, `elsewhere` when they are not what it
 *  cites: the link ends inside a number ("1 Peter 1:7 and 1", then "3"), or the words after its
 *  numbers name another place, or, where it prints only verses, the quotation after it or after the same link said again
 *  is of another place's same verses, or the last quotation cited before it by a verse alone
 *  is another place's. */
const besideSays = (
  held: Option.Option<Bible>,
  head: Read,
  text: string,
  placed: Placed,
  verses: readonly CitedVerse[],
): 'here' | 'elsewhere' | 'waiting' => {
  const after = placed.textAfter();
  if (/\d$/.test(text) && /^\d/.test(after)) return 'elsewhere';
  if (namesAnotherPlace((PLACE_WORDS.exec(text)?.[0] ?? '') + after, head.place))
    return 'elsewhere';
  if (!PRINTS_ONLY_VERSES.test(text)) return 'here';
  if (Option.isNone(held)) return 'waiting';
  const bible = held.value;
  if (followsAnotherPlace(bible, placed.textBefore(), head.place)) return 'elsewhere';
  const numbered = verses.map((cited) => ({
    book: cited.bibleBook,
    chapter: cited.bibleChapter,
    verse: Option.getOrElse(cited.bibleVerse, () => 0),
  }));
  if (placed.textsAfterSame().some((same) => quotesAnotherPlace(bible, same, numbered)))
    return 'elsewhere';
  return 'here';
};

/** The verses one citation names: its printed text read in the context of its title, with
 *  every verse it lists, unless the text beside it shows those are another place's
 *  or cannot say without the KJV (`besideSays`): then only what it names without them. A
 *  chapter or verse past its book's or chapter's last is no verse. */
const citedVerses = ({ ends, bible, onWaiting }: Canon, placed: Placed): readonly CitedVerse[] =>
  Option.match(named(ends, parseBibleQuery(placed.link.title)), {
    onNone: () => [],
    onSome: (head) => {
      const text = textOf(placed.link.children);
      const single = versesRead(ends, head, text, false);
      if (!LISTS.test(text)) return single;
      const every = versesRead(ends, head, text, true);
      if (every.map(keyOf).join() === single.map(keyOf).join()) return every;
      const says = besideSays(bible, head, text, placed, every);
      if (says === 'here') return every;
      if (says === 'waiting') onWaiting();
      return single;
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

/** Each citation's link in `nodes`, in order, with the text after it. */
const placedIn = (nodes: readonly Node[]): readonly Placed[] => {
  const inOrder = (of: readonly Node[]): readonly Node[] =>
    of.flatMap((node) => {
      if (node._tag !== 'ScriptureRef' && 'children' in node) return inOrder(node.children);
      return [node];
    });
  const flat = inOrder(nodes);
  const links = flat.flatMap((node, index) => {
    if (node._tag !== 'ScriptureRef') return [];
    return [
      {
        link: node,
        textBefore: () => textOf(flat.slice(0, index)),
        textAfter: () => textOf(flat.slice(index + 1)),
      },
    ];
  });
  return links.map((at) => ({
    ...at,
    textsAfterSame: () =>
      links
        .filter(
          ({ link }) =>
            link.title === at.link.title && textOf(link.children) === textOf(at.link.children),
        )
        .map(({ textAfter }) => textAfter()),
  }));
};

/** Whether a paragraph opens with its first citation, bold or bare: a verse heading. */
const opensCited = (nodes: readonly Node[]): boolean =>
  Option.exists(
    Arr.findFirst(nodes, (node) => !isBlank(node)),
    (first) => {
      if (first._tag === 'Unknown' && first.tag === 'strong') return opensCited(first.children);
      return first._tag === 'ScriptureRef';
    },
  );

const isSectionTitle = (paragraph: VolumeParagraph): boolean =>
  Option.exists(Option.fromNullishOr(paragraph.element_type), (type) => /^h\d$/.test(type));

const keyOf = (cited: CitedVerse): string =>
  `${String(cited.bibleBook)}.${String(cited.bibleChapter)}.${String(Option.getOrElse(cited.bibleVerse, () => 0))}`;

const once = (verses: readonly CitedVerse[]): readonly CitedVerse[] =>
  Arr.dedupeWith(verses, (left, right) => keyOf(left) === keyOf(right));

/** Each paragraph's own citations, once each, read against `canon`. */
const citationReader =
  (canon: Canon): VersesReader =>
  (paragraphs) =>
    paragraphs.map((paragraph) =>
      once(placedIn(paragraph.nodes).flatMap((placed) => citedVerses(canon, placed))),
    );

/** A reader of one volume given in parts, in publication order: the heading a
 *  part ends under carries into the next, so reading a volume chapter by
 *  chapter gives what reading it whole gives. Each paragraph's verses are its
 *  own citations and the verses of the heading it stands under. */
const volumeReader = (canon: Canon): VersesReader => {
  let section: readonly CitedVerse[] = [];
  return (paragraphs) =>
    paragraphs.map((paragraph) => {
      if (isSectionTitle(paragraph)) {
        section = [];
        return [];
      }
      const cited = placedIn(paragraph.nodes).map((placed) => citedVerses(canon, placed));
      if (opensCited(paragraph.nodes)) section = cited[0] ?? [];
      return once([...section, ...cited.flat()]);
    });
};

/** A book's links as its paragraphs are read, and how many citations read so far were left
 *  without the verses they add because no KJV was at hand: a reading made with one adds them. */
export interface LinkReader {
  readonly read: VersesReader;
  readonly waiting: () => number;
}

/** The reader for the book `code` names: its headings and citations for a
 *  volume laid out by verse headings, its citations alone for any other,
 *  every verse within the chapters `ends` counts, and a citation that prints
 *  only verses held to `bible`'s words. Whoever has the paragraph database
 *  asks it for the reader (`EGWParagraphDatabase.linkReader`), which passes
 *  the KJV it holds. */
export const readerFor = (
  code: string,
  bible: Option.Option<Bible>,
  ends: ChapterEnds = kjvChapterEnds,
): LinkReader => {
  let waiting = 0;
  const canon: Canon = {
    ends,
    bible,
    onWaiting: () => {
      waiting += 1;
    },
  };
  let read = citationReader(canon);
  if (VERSE_HEADING_BOOKS.includes(code)) read = volumeReader(canon);
  return { read, waiting: () => waiting };
};
