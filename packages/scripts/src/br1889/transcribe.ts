/**
 * The OCR of Bible Readings for the Home Circle (1889) made into a local book
 * (`@manna/core/local-book`): the readings the contents list, each a heading
 * and its questions, answers and notes, with the page each starts on.
 *
 * A reading opens on its contents page with a drawn heading the OCR cannot
 * read and a first question whose first letter is a drop capital ("Y what
 * means" for "BY what means"); the question is found as the first short block
 * that asks, and its letter restored from the book's own words. Its other
 * questions are numbered; a number OCR misread as letters ("1o.", "g.") is
 * read as the number the run expects. Every number that still breaks the run
 * is reported in `breaks` with the page, for a person to settle against the
 * scan (`settled.ts`).
 */

import type { LocalParagraph } from '@manna/core/local-book';
import { openingMarks, ornamentOf, seamOf, twiceOf, type At, type Seam } from './indent.ts';
import type { Turn } from './turns.ts';
import { Option } from 'effect';

import type { BookPage } from './layout.ts';

/** A reading of the contents: its title and first page. */
export interface Reading {
  readonly title: string;
  readonly page: number;
}

/** A question number that does not follow the one before it. */
export interface QuestionBreak {
  /** `skipped`: a number one past the expected, kept as a question;
   *  `stray`: a number that fits no question, kept as text (in a note, a
   *  numbered list). */
  readonly kind: 'skipped' | 'stray';
  readonly inNote: boolean;
  readonly reading: string;
  readonly page: number;
  readonly expected: number;
  readonly printed: string;
  readonly text: string;
}

interface Block {
  readonly page: number;
  readonly lines: readonly string[];
  /** How the block's page meets its turn, on a page's first block. */
  readonly turn: Turn;
  /** Why the page's indent runs it on the block above, on the same page. */
  readonly seam: Option.Option<Seam>;
}

const DIGITS: ReadonlyMap<string, string> = new Map(
  Object.entries({
    o: '0',
    O: '0',
    I: '1',
    l: '1',
    i: '1',
    r: '1',
    t: '1',
    z: '2',
    g: '9',
    S: '5',
    Z: '2',
  }),
);

/** A printed number with OCR's letter-for-digit misreads read back. */
export const readNumber = (printed: string): number => {
  const digits = [...printed].map((char) => DIGITS.get(char) ?? char).join('');
  if (!/^\d+$/.test(digits)) return Number.NaN;
  return Number(digits);
};

const QUESTION = /^[.,'‘’“”•*\s]{0,3}([0-9oOIlirtzgSZ]{1,3})\s*[.,-]\s+(?=[A-Z(]|[a-z]{2})/;

/** Question numbers another reading prints, by the first letters of the
 *  question they open: where tesseract misreads or loses a number ("rz.",
 *  "9g.", a "7" read as "4"), the other reading's line still names it. */
export type QuestionHints = ReadonlyMap<string, number>;

const HINT_LETTERS = 18;
const hintKey = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z]/g, '')
    .slice(0, HINT_LETTERS);

/** The question lines of other readings' text, keyed by their first letters;
 *  a key two numbers claim is dropped. */
export const questionHints = (texts: readonly string[]): QuestionHints => {
  const found = new Map<string, Set<number>>();
  for (const text of texts)
    for (const line of text.split('\n')) {
      const match = line.match(/^\s*(\d{1,2})\s*[.,]\s+(\S.*)$/);
      if (!match) continue;
      const key = hintKey(match[2] ?? '');
      if (key.length < HINT_LETTERS) continue;
      found.set(key, (found.get(key) ?? new Set()).add(Number(match[1])));
    }
  return new Map(
    [...found]
      .filter(([, numbers]) => numbers.size === 1)
      .map(([key, numbers]) => [key, [...numbers][0] ?? 0] as const),
  );
};

/** The number another reading gives the question a line opens, if any: the
 *  line read whole, or past a leading token OCR made of its number. */
const hintOf = (line: string, hints: QuestionHints): Option.Option<number> =>
  Option.firstSomeOf([
    Option.fromUndefinedOr(hints.get(hintKey(line))),
    Option.fromUndefinedOr(
      hints.get(hintKey(line.replace(/^[^A-Za-z0-9]*\S{0,3}?\s*[.,]\s*/, ''))),
    ),
    Option.fromUndefinedOr(
      hints.get(hintKey(line.replace(/^.{0,8}?[0-9oOIlirtzgSZ]{1,2}\s*[.,]\s+/, ''))),
    ),
  ]);

/** One OCR line with the printed page it stands on; an empty text is a
 *  blank line, and a page's first line follows a blank. */
export interface PageLine {
  readonly page: number;
  readonly text: string;
  /** On a page's first line: how the page meets its turn. */
  readonly turn?: Turn;
  /** Where the line sits on its page, as its TSV places it. */
  readonly at?: At;
  /** The page's continuation indent, where its TSV lines tell. */
  readonly continuation?: number;
}

/** Where a page's line sits and the page's continuation indent, where
 *  its TSV lines tell. */
const placeOfLine = (page: BookPage, index: number) => {
  const at = page.at?.get(index);
  if (!at) return {};
  return Option.match(Option.fromNullishOr(page.continuation), {
    onNone: () => ({ at }),
    onSome: (continuation) => ({ at, continuation }),
  });
};

/** A run of pages as lines, each page opened by a blank. */
export const linesOf = (pages: readonly BookPage[]): readonly PageLine[] =>
  pages.flatMap((page) => {
    const first = page.lines.findIndex((line) => line.replace(/[^A-Za-z]/g, '').length >= 8);
    return [
      { page: page.page, text: '' },
      ...page.lines.map((text, index) => ({
        page: page.page,
        text,
        turn: Option.match(
          Option.liftPredicate(index, (at) => at === first),
          { onNone: (): Turn => 'unread', onSome: (): Turn => page.turn ?? 'unread' },
        ),
        ...placeOfLine(page, index),
      })),
    ];
  });

/** The blocks of a run of lines: blank lines and question numbers start a
 *  block; a block keeps the page its first line stands on. */
const blocksOf = (lines: readonly PageLine[], hints: QuestionHints): readonly Block[] => {
  const blocks: { page: number; lines: string[]; turn: Turn; seam: Option.Option<Seam> }[] = [];
  const members: PageLine[][] = [];
  let open = false;
  for (const line of lines) {
    if (line.text.length === 0) {
      open = false;
      continue;
    }
    const last = blocks.at(-1);
    const asks = QUESTION.test(line.text) || Option.isSome(hintOf(line.text, hints));
    if (!open || !last || asks) {
      blocks.push({
        page: line.page,
        lines: [line.text],
        turn: line.turn ?? 'unread',
        seam: seamAbove(members.at(-1) ?? [], line),
      });
      members.push([line]);
      open = true;
      continue;
    }
    last.lines.push(line.text);
    members.at(-1)?.push(line);
  }
  return blocks;
};

/** Why the page's indent runs a block's first line on the block above it,
 *  on the same page, where the TSV places both. */
const seamAbove = (above: readonly PageLine[], line: PageLine): Option.Option<Seam> => {
  const last = above.at(-1);
  const opening = above[0];
  if (!last?.at || !line.at || !opening || last.page !== line.page) return Option.none();
  return seamOf({
    before: last.text,
    after: line.text,
    last: last.at,
    first: Option.filter(Option.fromNullishOr(opening.at), () => above.length > 1),
    next: line.at,
    continuation: Option.fromNullishOr(line.continuation),
  });
};

const bigrams = (text: string): readonly string[] => {
  const letters = text.toLowerCase().replace(/[^a-z]/g, '');
  return [...letters].slice(1).map((char, index) => `${letters[index] ?? ''}${char}`);
};

/** How alike two texts' letters are: Dice's coefficient over letter pairs. */
export const likeness = (left: string, right: string): number => {
  const a = bigrams(left);
  const b = [...bigrams(right)];
  if (a.length + b.length === 0) return 0;
  let shared = 0;
  for (const pair of a) {
    const at = b.indexOf(pair);
    if (at >= 0) {
      shared += 1;
      b.splice(at, 1);
    }
  }
  return (2 * shared) / (a.length + bigrams(right).length);
};

/** Where a reading's printed title stands among the lines of its first page:
 *  the line most like the title, if any is like it at all. */
export const titleLine = (lines: readonly PageLine[], reading: Reading): number => {
  let best = -1;
  let score = 0.45;
  lines.forEach((line, index) => {
    if (
      line.page !== reading.page ||
      line.text.length === 0 ||
      (lines[index - 1]?.text ?? '').length > 0
    )
      return;
    if (
      Math.abs(lettersOf(line.text).length - lettersOf(reading.title).length) >
      lettersOf(reading.title).length / 2 + 3
    )
      return;
    const like = likeness(line.text, reading.title);
    if (like > score) {
      best = index;
      score = like;
    }
  });
  return best;
};

const lettersOf = (text: string): string => text.toLowerCase().replace(/[^a-z]/g, '');

/** A reading's first question as a second reading of its first page prints
 *  it, for a page where tesseract lost it: the lines after the line most
 *  like the title, up to the one that asks. */
export const firstQuestionFrom = (reading: Reading, second: string): Option.Option<string> => {
  const theirs = second
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  const scored = theirs
    .slice(0, 10)
    .map((line, index) => ({ index, like: likeness(line, reading.title) }));
  const title =
    scored.filter((entry) => entry.like > 0.6).toSorted((left, right) => right.like - left.like)[0]
      ?.index ?? -1;
  if (title < 0) return Option.none();
  const after = theirs.slice(title + 1, title + 4);
  const ends = after.findIndex((line) => line.includes('?'));
  if (ends < 0) return Option.none();
  return Option.some(joinLines(after.slice(0, ends + 1)));
};

/** Where a reading's first question starts among the lines of its first
 *  page, found through a second reading of that page (`second`) when the
 *  title's drawn letters defeat tesseract: the second reading's line most
 *  like the title, then the line after it found in tesseract's lines by its
 *  letters past the drop capital. The index returned is the title's line
 *  (one before the question), or -1. */
export const titleLineFrom = (
  lines: readonly PageLine[],
  reading: Reading,
  second: string,
): number => {
  const own = lines
    .map((line, index) => ({ line, index }))
    .filter((entry) => entry.line.page === reading.page)
    .map((entry) => ({ index: entry.index, letters: lettersOf(entry.line.text) }));
  const theirs = second
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  const scored = theirs
    .slice(0, 10)
    .map((line, index) => ({ index, like: likeness(line, reading.title) }));
  const title =
    scored.filter((entry) => entry.like > 0.6).toSorted((left, right) => right.like - left.like)[0]
      ?.index ?? -1;
  if (title < 0) return -1;
  const key = lettersOf(theirs[title + 1] ?? '').slice(3, 17);
  if (key.length < 10) return -1;
  const found = own.find((line) => line.letters.includes(key));
  if (!found) return -1;
  return found.index - 1;
};

/** A line that ends what it says: a stop, a mark closing a quotation, or a
 *  colon with or without the dash the book prints after it before a
 *  quotation set as its own paragraph ("in that State : —"). */
const ENDS_SENTENCE = /(?:[.?!:”"’')\]]|:\s*[-—–~]+)\s*$/;

/** OCR lines joined into one text, a word broken at a line's end mended. */
export const joinLines = (lines: readonly string[]): string =>
  lines.reduce((text, line) => {
    if (text.length === 0) return line;
    if (/[a-z]-$/.test(text) && /^[a-z]/.test(line)) return text.slice(0, -1) + line;
    return `${text} ${line}`;
  }, '');

/** OCR's habits in this book, undone: quotes read as other marks, the italic
 *  J read as F, NOTE in small capitals, a space before a stop, a lone bar
 *  read from the page's edge or a rule (none before a number, where it may
 *  be a misread 1, unless it follows a list's comma, "men, | 181,000"), and
 *  a mark read between a question mark and its dash, or for the question
 *  mark ("?=—", "?>—", " >—"). */
export const cleanText = (text: string): string =>
  openingMarks(text)
    .replace(/(?:‘‘|““|«\*|\*\*|«‘|‘\*|«|¢)/gu, '“')
    .replace(/(?:’’|””|”’|’”|”\?(?=\s)|’\?(?=\s))/gu, '”')
    .replace(/\bFesus\b/g, 'Jesus')
    .replace(
      /^N[oO][a-zA-Z]{1,4}\s*[.,]?\s*[—–-]+\s*/u,
      (found) => `${noteWord(/[sS]\s*[.,]?\s*[—–-]/.test(found))}. — `,
    )
    .replace(/\s+([?;!:,.])(?=\s|$)/g, '$1')
    .replace(/(?<=[.?!”])(?:\s+\d{1,2}\.){3,}\s*$/, '')
    .replace(/\s\|(?=\s+[^\d:\s]|\s*$)/g, '')
    .replace(/(?<=,)\s\|(?=\s)/g, '')
    .replace(/\s*(?:\?\s?[=~>]|\s>)\s?(?=[—–])/g, '?')
    .replace(/\s{2,}/g, ' ')
    .trim();

/** The heading a note opens with, one note or more. */
const noteWord = (many: boolean): string => {
  if (many) return 'Notes';
  return 'Note';
};

const BOOK_NAME = String.raw`(?:[1-3I]{1,3}\s+)?[A-Z][a-z]{1,12}[.,]?`;
const NUMBER_TOKEN = '[0-9oOIlizgSTB§$&|]{1,3}';

/** A citation's number with the misreads OCR makes inside one undone: the
 *  question numbers' letters, and the section sign, dollar and ampersand
 *  this face's 5 and 8 come out as. */
const CITATION_DIGITS: ReadonlyMap<string, string> = new Map(
  Object.entries({ '§': '5', $: '5', '&': '8', T: '1', B: '8', '|': '1' }),
);
const citationNumber = (printed: string): number =>
  readNumber([...printed].map((char) => CITATION_DIGITS.get(char) ?? char).join(''));

/** A citation's numbers as printed, OCR's misreads in them undone:
 *  "Heb. 11 : 26" → "Heb. 11:26", "1 Cor. 10; 2-4" → "1 Cor. 10:2-4",
 *  "Verse ii" → "Verse 11". */
export const cleanCitations = (text: string): string =>
  text
    .replace(/(?<![A-Za-z\d])([1-3])(?=[A-Z][a-z]{2,6}\.?\s?\d{1,3}:\d)/g, '$1 ')
    .replace(/(?<![A-Za-z])([A-Z][a-z]{1,6})(\.?)(?=\d{1,3}:\d)/g, '$1$2 ')
    .replace(
      new RegExp(
        `(${BOOK_NAME})\\s+(${NUMBER_TOKEN})\\s*([:;+])\\s*(${NUMBER_TOKEN}|[rt][oO](?=\\s*[,.;:\\-–]))(?![A-Za-z])`,
        'g',
      ),
      (
        whole,
        book: string,
        chapter: string,
        mark: string,
        verse: string,
        at: number,
        all: string,
      ) => {
        if (mark === ';' && /^\s+[A-Z][a-z]/.test(all.slice(at + whole.length))) return whole;
        const c = citationNumber(chapter);
        const v = citationNumber(verse);
        if (Number.isNaN(c) || Number.isNaN(v)) return whole;
        return `${book.replace(/,$/, '.')} ${String(c)}:${String(v)}`;
      },
    )
    .replace(
      new RegExp(`\\b([Vv]erses?)[\\s"'“”‘’]+(${NUMBER_TOKEN})(?![A-Za-z])`, 'g'),
      (whole, word: string, verse: string) => {
        const v = citationNumber(verse);
        if (Number.isNaN(v)) return whole;
        return `${word} ${String(v)}`;
      },
    )
    .replace(
      /((?:\d{1,3}\s?:\s?|[Vv]erses?\s)\d{1,3}(?:\s?[,–-]\s?\d{1,3})*\s?[,–-]\s?)([\d]?[oOIlirtz][\doOIlirtz]?)(?=\s*[.;,)]|\s*$)/g,
      (whole, head: string, token: string) => {
        const n = citationNumber(token);
        if (Number.isNaN(n)) return whole;
        return `${head}${String(n)}`;
      },
    )
    .replace(/(\d)\s*:\s+(?=\d)/g, '$1:')
    .replace(/(\d)\s*~\s*(?=\d)/g, '$1-')
    .replace(/(^|[\s;(])z (?=(?:Sam|Kings|Chron|Cor|Thess|Tim|Peter|John)\.? \d)/g, '$12 ')
    .replace(
      /(^|[\s;(”"’])[lTJt|\]] (?=[1-3] (?:Sam|Kings|Chron|Cor|Thess|Tim|Peter|John)\.? ?\d{1,3}\s?:)/gu,
      '$1',
    )
    .replace(
      /(^|[\s;(”"’])[lTJt|\]] (?=(?:Sam|Kings|Chron|Cor|Thess|Tim|Peter|John)\.? ?\d{1,3}\s?:)/gu,
      '$11 ',
    )
    .replace(
      /(\d) [35] (?=(?!(?:Sam|Kings|Chron|Cor|Thess|Tim|Peter|John)\b)[A-Z][a-z]+\.? \d{1,3}\s*:)/g,
      '$1; ',
    )
    .replace(
      /(\d)(\s*)([-,])(\s*)(?=(\d+))/g,
      (whole, digit: string, before: string, mark: string, after: string, next: string) =>
        thousandsOr(
          mark === ',' && before.length === 0 && after.length === 0 && next.length === 3,
          whole,
          `${digit}${mark} `,
        ),
    )
    .replace(/(\d)- (\d)/g, '$1-$2');

/** `whole` kept as printed when it is a number's thousands comma
 *  ("1,600,000"), else `spaced`. */
const thousandsOr = (thousands: boolean, whole: string, spaced: string): string => {
  if (thousands) return whole;
  return spaced;
};

/** Words a question opens with, preferred when a drop capital is restored. */
const ASKING_WORDS: ReadonlySet<string> = new Set([
  'what',
  'who',
  'whom',
  'whose',
  'how',
  'why',
  'when',
  'where',
  'which',
  'is',
  'are',
  'was',
  'were',
  'do',
  'does',
  'did',
  'can',
  'will',
  'shall',
  'has',
  'have',
  'give',
  'name',
  'prove',
]);

/** The first letter a drop capital took from a question's first word: the
 *  letter that, put before the word OCR read, makes the word the book uses
 *  most. */
export const restoreDropCap = (
  question: string,
  vocabulary: ReadonlyMap<string, number>,
): string => {
  const match = question.match(/^[^A-Za-z]*([A-Za-z]+)(.*)$/su);
  if (!match) return question;
  const word = match[1] ?? '';
  const rest = match[2] ?? '';
  let best = '';
  let count = 0;
  for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    const candidate = `${letter}${word}`.toLowerCase();
    const seen = (vocabulary.get(candidate) ?? 0) * (1 + 9 * Number(ASKING_WORDS.has(candidate)));
    if (seen > count) {
      best = letter;
      count = seen;
    }
  }
  if (best.length === 0) return question;
  return `${best}${word.toLowerCase()}${rest}`;
};

/** How often the book uses each word, lower-cased. */
export const vocabularyOf = (pages: readonly BookPage[]): ReadonlyMap<string, number> => {
  const counts = new Map<string, number>();
  for (const page of pages)
    for (const line of page.lines)
      for (const word of line.toLowerCase().match(/[a-z]+/g) ?? [])
        counts.set(word, (counts.get(word) ?? 0) + 1);
  return counts;
};

/** A question block's lines cut into the question's and the answer's. */
interface QuestionSplit {
  readonly question: readonly string[];
  readonly answer: readonly string[];
}

/** A line that asks and answers at once, the answer run on after a dash
 *  ("law? — The Ro-"): the book prints both as one paragraph. */
const INLINE_ANSWER = /\?\s*(?:[—–~-]+\s*[A-Za-z]|[—–]\s*$)/;

/** The lines a question that answers itself inline runs on through: up to
 *  the first that opens a quotation. */
const inlineRun = (lines: readonly string[], from: number): number => {
  const quote = lines.findIndex((line, index) => index > from && /^[“"‘'«*©¢]/u.test(line));
  if (quote < 0) return lines.length;
  return quote;
};

/** A line that goes on asking the question above it: it opens "and", "or"
 *  or "but" and asks before any quotation ("and who daily officiated in the
 *  first apartment?"). */
const ASKS_ON = /^\s*(?:and|or|but)\s[^“"‘?]*\?/;

/** Splits a question block where its answer begins: after the first line
 *  that ends asking, or after the inline answer it runs on into, else before
 *  the first line that opens a quotation. */
const splitQuestion = (lines: readonly string[]): QuestionSplit => {
  const asks = lines.findIndex(
    (line) => /\?[\s|}\])~*—–,.;:-]*$/.test(line) || /\?\s*[—–~-]/.test(line),
  );
  if (asks >= 0 && INLINE_ANSWER.test(lines[asks] ?? '')) {
    const end = inlineRun(lines, asks);
    return { question: lines.slice(0, end), answer: lines.slice(end) };
  }
  if (asks >= 0) {
    let end = asks + 1;
    while (end < lines.length && ASKS_ON.test(lines[end] ?? '')) end += 1;
    return { question: lines.slice(0, end), answer: lines.slice(end) };
  }
  const quotes = lines.findIndex((line, index) => index > 0 && /^[“"‘'«*©¢]/u.test(line));
  if (quotes > 0) return { question: lines.slice(0, quotes), answer: lines.slice(quotes) };
  return { question: lines, answer: [] };
};

/** The first question's block cut after its first question mark: the
 *  answer may follow on the same line ("ten parts? — Between the years");
 *  a second question joined by "and" ("precept? and what may be said of
 *  them?") is the question's own. */
const splitFirstQuestion = (lines: readonly string[]): QuestionSplit => {
  const at = lines.findIndex((line) => line.includes('?') || /\sP\s*$/.test(line));
  if (at < 0) return { question: lines, answer: [] };
  const line = (lines[at] ?? '').replace(/\sP\s*$/, '?');
  const first = line.indexOf('?') + 1;
  const cut = first + (/^\s*(?:and|or|but)\s[^“"‘?]*\?/.exec(line.slice(first))?.[0].length ?? 0);
  const tail = line.slice(cut).replace(/^[\s|}\]).,]+/, '');
  const answer = [tail, ...lines.slice(at + 1)].filter(
    (entry, index) => index > 0 || entry.length > 2,
  );
  return { question: [...lines.slice(0, at), line.slice(0, cut)], answer };
};

const isNote = (text: string): boolean =>
  /^N[oO][a-zA-Z]{1,4}\s*[.,]?\s*[—–-]/u.test(text) || /^NOTES?\b/.test(text);

interface ReadingText {
  readonly paragraphs: readonly LocalParagraph[];
  readonly breaks: readonly QuestionBreak[];
  readonly questions: number;
  readonly fixes: readonly NumberFix[];
}

/** Where a note OCR joined to the text before it begins ("Verse 28. Nore. —"). */
const GLUED_NOTE = /(?<=\S\s)(?=N[oO][a-zA-Z]{1,4}\s*[.,]\s*[—–-])/u;

const paragraph = (
  page: number,
  kind: LocalParagraph['kind'],
  lines: readonly string[],
): readonly LocalParagraph[] =>
  cleanCitations(cleanText(joinLines(lines)))
    .split(GLUED_NOTE)
    .map((part, index) => ({ page, kind: noteAfter(kind, index), text: cleanText(part) }))
    .filter(
      (found) =>
        found.text.replace(/[^A-Za-z]/g, '').length >= 4 - 3 * Number(found.kind === 'question'),
    );

/** A paragraph's kind, or a note for the part after a glued note's header. */
const noteAfter = (kind: LocalParagraph['kind'], index: number): LocalParagraph['kind'] => {
  if (index > 0) return 'note';
  return kind;
};

/** A question number read from the sequence or the other reading where
 *  tesseract printed another. */
export interface NumberFix {
  readonly reading: string;
  readonly page: number;
  readonly printed: string;
  readonly number: number;
  readonly by: 'sequence' | 'hint';
}

/** The numbers a printed token may be: as read, and with a stray last
 *  character dropped ("9g." for "9."). */
const numbersOf = (printed: string): readonly number[] =>
  [readNumber(printed), readNumber(printed.slice(0, -1))].filter((number) => !Number.isNaN(number));

const ASKS = /\?\s*\S{0,2}\s*$/;

/** A paragraph begun and not yet written: its page, lines and kind. */
interface Pending {
  readonly page: number;
  readonly lines: string[];
  readonly kind: LocalParagraph['kind'];
}

/** A block's first line read for the number of the question it may open. */
interface Head {
  readonly head: string;
  readonly numbered: Option.Option<RegExpMatchArray>;
  readonly printed: string;
  readonly hint: Option.Option<number>;
  readonly candidates: readonly number[];
  readonly isNumbered: boolean;
}

/** A reading being written: what is out so far, the question number it
 *  expects next, the kind of text it is in and the paragraph still open. */
interface Writer {
  readonly reading: Reading;
  readonly vocabulary: ReadonlyMap<string, number>;
  readonly hints: QuestionHints;
  readonly heads: readonly Head[];
  readonly out: LocalParagraph[];
  readonly breaks: QuestionBreak[];
  readonly fixes: NumberFix[];
  questions: number;
  expected: number;
  kind: LocalParagraph['kind'];
  previous: Option.Option<Pending>;
}

/** The reading's blocks with its title cut from the head of its first two,
 *  up to the first that asks: a block of one line that is a piece of the
 *  title ("Millennium.") goes whole; an answer that opens with the title's
 *  words ("What is man, that thou…") keeps them. */
const withoutTitle = (blocks: readonly Block[], title: string): readonly Block[] => {
  const titleLetters = lettersOf(title);
  const asked = blocks.findIndex((block) => block.lines.some((line) => line.includes('?')));
  return blocks.flatMap((block, index): readonly Block[] => {
    const head = block.lines[0] ?? '';
    const own = lettersOf(head);
    if (
      index <= 3 &&
      block.lines.length === 1 &&
      !head.includes('?') &&
      own.length >= 4 &&
      titleLetters.includes(own)
    )
      return [];
    if (index > 1 || (asked >= 0 && index > asked)) return [block];
    if (!lettersOf(head).startsWith(titleLetters) || titleLetters.length < 4) return [block];
    let taken = 0;
    const cut = [...head].findIndex((char) => {
      if (/[A-Za-z]/.test(char)) taken += 1;
      return taken === titleLetters.length;
    });
    const rest = head.slice(cut + 1).replace(/^[\s.,:;]+/, '');
    const restLines = [rest, ...block.lines.slice(1)].filter(
      (line, at) => at > 0 || line.length > 0,
    );
    if (restLines.length === 0) return [];
    return [{ ...block, lines: restLines }];
  });
};

/** The block that holds question 1 printed without its number, among the
 *  blocks before the first numbered one; -1 when the reading opens in prose. */
const firstQuestionAt = (blocks: readonly Block[], hints: QuestionHints): number => {
  const numbered = blocks.findIndex((block) => QUESTION.test(block.lines[0] ?? ''));
  const before = Math.min(4, ...[numbered].filter((index) => index >= 0));
  return blocks.findIndex(
    (block, index) =>
      index < before &&
      !QUESTION.test(block.lines[0] ?? '') &&
      Option.isNone(hintOf(block.lines[0] ?? '', hints)) &&
      (block.lines.slice(0, 4).some((line) => line.includes('?') || /\sP\s*$/.test(line)) ||
        (block.lines.length <= 2 && /^[“"‘'«*¢©]/.test(blocks[index + 1]?.lines[0] ?? ''))),
  );
};

/** The blocks after question 1: all of them when the reading opens in
 *  prose. When question 1 comes from the page's second reading (`second`),
 *  the first block is tesseract's garbled question 1 or what is left of
 *  the title when it asks something, reads like the question or is short
 *  (under 30 letters); else it is question 1's answer, kept. */
const restAfter = (
  blocks: readonly Block[],
  first: number,
  opensWithProse: boolean,
  second: Option.Option<string>,
): readonly Block[] => {
  if (opensWithProse) return blocks;
  const [lead] = blocks;
  const asks = Option.match(second, {
    onNone: () => true,
    onSome: (question) =>
      !lead ||
      lead.lines.some((line) => line.includes('?')) ||
      lead.lines.join('').replace(/[^A-Za-z]/g, '').length < 30 ||
      likeness(joinLines(lead.lines).slice(0, question.length), question) >= 0.4,
  });
  return blocks.slice(Math.max(first, 0) + Number(asks));
};

/** The kind of text a reading opens with. */
const openingKind = (opensWithProse: boolean): LocalParagraph['kind'] => {
  if (opensWithProse) return 'paragraph';
  return 'answer';
};

const headOf = (block: Block, hints: QuestionHints): Head => {
  const head = block.lines[0] ?? '';
  const numbered = Option.fromNullOr(head.match(QUESTION));
  const printed = Option.match(numbered, { onNone: () => '', onSome: (match) => match[1] ?? '' });
  const hint = hintOf(head, hints);
  const candidates = [...Option.toArray(hint), ...numbersOf(printed)];
  return {
    head,
    numbered,
    printed,
    hint,
    candidates,
    isNumbered: Option.isSome(numbered) || Option.isSome(hint),
  };
};

/** A paragraph opened with `lines`, none when there are none. */
const pendingOf = (
  page: number,
  lines: readonly string[],
  kind: LocalParagraph['kind'],
): Option.Option<Pending> =>
  Option.filter(
    Option.some({ page, lines: [...lines], kind }),
    (pending) => pending.lines.length > 0,
  );

/** Where a note opens a line of a block that runs the open paragraph on
 *  from an earlier page: the note starts on the block's page, its own
 *  paragraph there; the block's length when none does. */
const noteOnTurn = (open: Pending, block: Block): number => {
  if (open.page === block.page) return block.lines.length;
  const at = block.lines.findIndex((line, index) => index > 0 && isNote(line.trim()));
  if (at < 0) return block.lines.length;
  return at;
};

const flush = (writer: Writer): void => {
  if (Option.isSome(writer.previous)) {
    const open = writer.previous.value;
    writer.out.push(...paragraph(open.page, open.kind, open.lines));
  }
  writer.previous = Option.none();
};

/** The next numbered blocks' numbers after `at`. */
const nextNumbers = (writer: Writer, at: number, count: number): readonly (readonly number[])[] =>
  writer.heads
    .slice(at + 1)
    .filter((entry) => entry.isNumbered)
    .slice(0, count)
    .map((entry) => entry.candidates);

/** Whether the next two numbered blocks after `at` follow `number`: a run
 *  that picks up past a gap. */
const runFrom = (writer: Writer, at: number, number: number): boolean => {
  const after = nextNumbers(writer, at, 2);
  return (
    after.length === 2 &&
    (after[0] ?? []).includes(number + 1) &&
    (after[1] ?? []).includes(number + 2)
  );
};

/** The question's words after its number, a hinted number's lead cut too. */
const bodyOf = (entry: Head, hints: QuestionHints): string =>
  Option.match(entry.numbered, {
    onSome: (match) => entry.head.slice(match[0].length),
    onNone: () =>
      entry.head.replace(/^\s*\S{1,3}?\s*[.,]\s+(?=\S)/, (lead) =>
        lead.slice(0, lead.length * Number(!hints.has(hintKey(entry.head.slice(lead.length))))),
      ),
  });

/** A question's lines with its last one closed by a question mark. */
const asked = (lines: readonly string[]): readonly string[] =>
  lines.map((line, index) => {
    if (index !== lines.length - 1) return line;
    return line.replace(/\s+P\s*$/, '?').replace(/\?[,.]\s*$/, '?');
  });

/** Whether `block` holds the verses of a citation the open paragraph's last
 *  line breaks after its chapter ("Eze. 18 :" over "30, 31."): its first
 *  line is numbers alone, which the sequence would take for a stray question
 *  number. */
const endsInBrokenCitation = (open: Pending, block: Block): boolean =>
  /[A-Za-z]\.?\s*[\doOIlirtz]{1,3}\s*[:;]\s*$/.test(open.lines.at(-1) ?? '') &&
  /^\s*[\doOIlirtzZS§]{1,3}(?:\s*[,–-]\s*[\doOIlirtzZS§]{1,3})*\s*[.;]?\s*$/.test(
    block.lines[0] ?? '',
  );

/** Writes a numbered block as the next question when its number fits the
 *  sequence; false when it does not, a stray number noted. */
const takeNumbered = (writer: Writer, at: number, block: Block, entry: Head): boolean => {
  const { expected, reading } = writer;
  const inNote = writer.kind === 'note';
  const asks = block.lines.slice(0, 3).some((line) => ASKS.test(line) || line.includes('?'));
  const inSequence = entry.candidates.includes(expected);
  const bySequence =
    !inSequence && !inNote && asks && (nextNumbers(writer, at, 1)[0] ?? []).includes(expected + 1);
  const ahead = Option.filter(
    Option.fromUndefinedOr(
      entry.candidates.find(
        (number) =>
          (number > expected && number <= expected + 3) ||
          (number > expected && runFrom(writer, at, number)),
      ),
    ),
    () => asks,
  );
  if (!inSequence && !bySequence && Option.isNone(ahead)) {
    if (Option.isSome(entry.numbered))
      writer.breaks.push({
        kind: 'stray',
        inNote,
        reading: reading.title,
        page: block.page,
        expected,
        printed: entry.printed,
        text: entry.head.slice(0, 80),
      });
    return false;
  }
  const number = Option.getOrElse(
    Option.filter(ahead, () => !inSequence && !bySequence),
    () => expected,
  );
  if (number !== expected)
    writer.breaks.push({
      kind: 'skipped',
      inNote,
      reading: reading.title,
      page: block.page,
      expected,
      printed: entry.printed,
      text: entry.head.slice(0, 80),
    });
  if (readNumber(entry.printed) !== number) {
    const by = Option.match(
      Option.filter(entry.hint, (hint) => hint === number),
      { onNone: () => 'sequence' as const, onSome: () => 'hint' as const },
    );
    writer.fixes.push({
      reading: reading.title,
      page: block.page,
      printed: entry.printed,
      number,
      by,
    });
  }
  flush(writer);
  const split = splitQuestion([
    bodyOf(entry, writer.hints).replace(
      new RegExp(String.raw`^[^A-Za-z0-9“"‘]*(?:${String(number)}(?!\d)\s?[.,:;]?[;,]?\s+){1,2}`),
      '',
    ),
    ...block.lines.slice(1),
  ]);
  writer.out.push(
    ...paragraph(block.page, 'question', [`${String(number)}.`, ...asked(split.question)]),
  );
  writer.questions += 1;
  writer.expected = number + 1;
  writer.kind = 'answer';
  writer.previous = pendingOf(block.page, split.answer, 'answer');
  return true;
};

/** Whether `block` is a citation's line alone that OCR set apart from the
 *  quotation or citation list it closes (a blank read between "…glad.”" and
 *  "John 8: 56."): the book prints it as the paragraph's last line. */
const closesOpenQuote = (open: Pending, block: Block): boolean =>
  block.lines.length === 1 &&
  /[”"’'»]\s*[.,]?\s*$|[;,]\s*$/u.test(open.lines.at(-1) ?? '') &&
  /^\s*(?:[^\sA-Za-z\d]{0,2}\s*)?(?:[1-3IlTJti|\]]\s?)?[A-Z][a-z]+\.?\s?[\doOIlirtz]{1,3}\s*[:;]\s*[\doOIlirtz]{1,3}[\doOIlirtz\s,;:–-]*[.;]?\s*(?:[[(]\d+[\])])?\s*$/.test(
    block.lines[0] ?? '',
  );

/** A line that opens lower case, after at most two marks OCR read from no
 *  ink ("‘gaged", "_ it", "- out", "& grams", "» bellished"). */
const STRAY_LEAD = /^(?:[a-z]|[‘'_&»*•.,-]{1,2}\s?[a-z][a-z])/u;

/** A run-on block's first line without the number the split printed
 *  twice ("7. .More" under "Verse 7."), its seam's marks read. */
const once = (open: Pending, block: Block, line: string, index: number): string => {
  if (index > 0 || Option.isNone(block.seam)) return line;
  const kept = Option.match(twiceOf(open.lines.at(-1) ?? '', line), {
    onNone: () => line,
    onSome: (twice) => line.slice(twice.length).replace(/^[\s.]+/, ''),
  });
  return seamless(kept, Option.contains(block.seam, 'beside the drop capital'));
};

/** The first line of a block the indent runs on, its seam's marks read:
 *  the drop capital's ornament beside it cut, a speck before its first
 *  word cut (`- And`, `; Soul`), an ellipsis whose dots the scan lost
 *  but one (`. Because`, `.. And`) printed whole, and the marks before a
 *  capital read as a paragraph's opening reads them (`openingMarks`); a
 *  mark before a lower-case word is a speck `unmarked` cuts. */
const seamless = (line: string, beside: boolean): string => {
  const bare = line
    .replace(/^\S{1,2}\s+/u, (token) => token.repeat(Number(!beside)))
    .replace(/^[-;_~|•»]{1,2}\s+(?=\S)/u, '');
  const read = bare
    .replace(/^\.[.\s]*(?=[A-Z“‘"])/u, '... ')
    .replace(/^(\d{1,3}\.)\s*\.\s*(?=[A-Z])/u, '$1 ');
  if (!/^[^A-Za-z]*[A-Z]/u.test(read)) return read;
  return openingMarks(read);
};

/** A run-on block's line with the stray marks before its first word cut,
 *  on its first line only. */
const unmarked = (line: string, index: number): string => {
  if (index > 0) return line;
  return line.replace(/^[‘'_&»*•.,-]{1,2}\s?(?=[a-z])/u, '');
};

/** Whether a block runs on the open paragraph: never a block that opens
 *  a note; a lower-case start (a stray mark or two before it), no letters,
 *  a line before it ending in a word's hyphen (a set-off first line at a
 *  page turn aside), or at a page turn the page's indent where its lines tell (a
 *  flush first line runs on, a set-off one breaks), else the words (a line
 *  that does not end what it says runs on). */
const runsOn = (open: Pending, block: Block, head: string, joined: string): boolean => {
  const end = open.lines.at(-1) ?? '';
  if (STRAY_LEAD.test(head) || joined.replace(/[^A-Za-z]/g, '').length === 0) return true;
  if (isNote(joined)) return false;
  if (Option.isSome(block.seam) && open.page === block.page) return true;
  if (open.page !== block.page && block.turn !== 'unread') return block.turn === 'flush';
  if (/[a-z]-$/.test(end.trimEnd()) && !QUESTION.test(head)) return true;
  return /[a-z]$/.test(end) || (open.page !== block.page && !ENDS_SENTENCE.test(end));
};

/** A block of a few marks OCR read from a speck: at most four tokens, each
 *  a letter or two or a mark, six letters at most and no digit ("ms",
 *  "po ee", "I ? y y"). */
const isSpeck = (block: Block): boolean => {
  const text = block.lines.join(' ').trim();
  return (
    /^(?:[A-Za-z]{1,2}|[?!.,'’‘*]+)(?:\s+(?:[A-Za-z]{1,2}|[?!.,'’‘*]+)){0,3}$/.test(text) &&
    text.replace(/[^A-Za-z]/g, '').length <= 6
  );
};

/** Whether a block goes on asking the question before it: a line that
 *  opens "and", "or" or "but" and ends asking ("…was it used?" over "and
 *  who daily officiated in the first apartment?"). */
const asksOn = (head: string, joined: string): boolean =>
  /^(?:and|or|but)\s/.test(head) && /^[^?“"]*\?\s*$/.test(joined);

/** Writes a block that opens no question: the rest of a question cut by a
 *  page, more of the open paragraph, or a paragraph of its own; a speck
 *  is dropped. */
const takeBlock = (writer: Writer, block: Block, head: string): void => {
  if (isSpeck(block)) return;
  const joined = cleanText(joinLines(block.lines));
  if (isNote(joined)) writer.kind = 'note';
  const last = writer.out.at(-1);
  if (
    Option.isNone(writer.previous) &&
    last?.kind === 'question' &&
    (asksOn(head, joined) ||
      (!last.text.trimEnd().endsWith('?') &&
        (/^[“"‘'«\-—–\s]*[a-z]/u.test(head) ||
          (/^[^?]*\?\s*$/.test(joined) && !/^[“"‘'«*]/u.test(head)))))
  ) {
    const split = splitFirstQuestion(
      block.lines.map((line, index) =>
        line.replace(/^[-—–]+(?=[a-z])/, () => ' '.repeat(Number(index > 0))),
      ),
    );
    writer.out[writer.out.length - 1] = {
      ...last,
      text: cleanCitations(cleanText(joinLines([last.text, ...split.question]))),
    };
    writer.previous = pendingOf(block.page, split.answer, 'answer');
    return;
  }
  if (Option.isSome(writer.previous) && closesOpenQuote(writer.previous.value, block)) {
    writer.previous.value.lines.push(
      ...block.lines.map((line) =>
        line.replace(/^\s*[^\sA-Za-z\d]{1,2}\s*/, '').replace(/,\s*$/, '.'),
      ),
    );
    return;
  }
  if (Option.isSome(writer.previous)) {
    const open = writer.previous.value;
    if (runsOn(open, block, head, joined)) {
      const note = noteOnTurn(open, block);
      open.lines.push(
        ...block.lines
          .slice(0, note)
          .map((line, index) => unmarked(once(open, block, line, index), index)),
      );
      if (note < block.lines.length) {
        flush(writer);
        writer.previous = pendingOf(block.page, block.lines.slice(note), 'note');
      }
      return;
    }
  }
  flush(writer);
  const [lead = '', ...more] = block.lines;
  const opening = writer.kind === 'paragraph' && writer.out.length === 1;
  const lines = Option.match(
    Option.liftPredicate(lead, () => opening),
    {
      onNone: () => [...block.lines],
      onSome: (first) => [restoreDropCap(first, writer.vocabulary), ...more],
    },
  );
  writer.previous = Option.some({ page: block.page, lines, kind: writer.kind });
};

/** Whether the page's indent runs a block on the paragraph open above it
 *  on its page, whatever it opens with: a number the split printed twice
 *  or read from a citation ("626, people's edition", "3, 10, says"), not
 *  the question the reading expects next. */
const runsOnByIndent = (writer: Writer, block: Block, entry: Head): boolean =>
  Option.isSome(block.seam) &&
  Option.exists(writer.previous, (open) => open.page === block.page) &&
  (Option.contains(block.seam, 'opens with the number the paragraph before ends with') ||
    Option.contains(block.seam, 'a citation broken over the line') ||
    (!QUESTION.test(entry.head) &&
      (!entry.isNumbered || !entry.candidates.includes(writer.expected))));

/** One reading's pages as paragraphs: its title, then each question with
 *  the answer and notes under it. */
export const transcribeReading = (
  reading: Reading,
  lines: readonly PageLine[],
  vocabulary: ReadonlyMap<string, number>,
  hints: QuestionHints = new Map(),
  firstFromSecond: Option.Option<string> = Option.none(),
): ReadingText => {
  const blocks = withoutTitle(blocksOf(lines, hints), reading.title);
  const first = Option.match(firstFromSecond, {
    onSome: () => -1,
    onNone: () => firstQuestionAt(blocks, hints),
  });
  const opensWithProse = first < 0 && Option.isNone(firstFromSecond);
  const rest = restAfter(blocks, first, opensWithProse, firstFromSecond);
  const writer: Writer = {
    reading,
    vocabulary,
    hints,
    heads: rest.map((block) => headOf(block, hints)),
    out: [{ page: reading.page, kind: 'heading', level: 2, text: reading.title }],
    breaks: [],
    fixes: [],
    questions: 0,
    expected: 2 - Number(opensWithProse),
    kind: openingKind(opensWithProse),
    previous: Option.none(),
  };
  if (Option.isSome(firstFromSecond)) {
    writer.out.push({
      page: reading.page,
      kind: 'question',
      text: `1. ${restoreDropCap(cleanText(firstFromSecond.value), vocabulary)}`,
    });
    writer.questions += 1;
  }
  const opener = blocks[first];
  if (first >= 0 && opener) {
    const split = splitFirstQuestion(opener.lines);
    writer.out.push({
      page: opener.page,
      kind: 'question',
      text: `1. ${restoreDropCap(cleanText(joinLines(split.question)), vocabulary)}`,
    });
    writer.questions += 1;
    writer.previous = pendingOf(opener.page, split.answer, 'answer');
  }
  for (const [at, block] of rest.entries()) {
    const entry = writer.heads[at] ?? headOf(block, hints);
    if (Option.isSome(writer.previous) && endsInBrokenCitation(writer.previous.value, block)) {
      writer.previous.value.lines.push(...block.lines);
      continue;
    }
    if (runsOnByIndent(writer, block, entry)) {
      takeBlock(writer, block, entry.head);
      continue;
    }
    if (entry.isNumbered && takeNumbered(writer, at, block, entry)) continue;
    takeBlock(writer, block, entry.head);
  }
  flush(writer);
  const opening = writer.out[2];
  if (opening?.kind === 'answer' && opening.page === reading.page)
    writer.out[2] = {
      ...opening,
      text: opening.text
        .trim()
        .slice(ornamentOf(opening.text, (word) => (writer.vocabulary.get(word) ?? 0) >= 20).length)
        .trim(),
    };
  return {
    paragraphs: writer.out,
    breaks: writer.breaks,
    questions: writer.questions,
    fixes: writer.fixes,
  };
};

const SMALL_HEADING = /^[A-Z][A-Z ,.:;'’-]{3,60}$/;

/** A run of prose pages as paragraphs under a heading: a part without
 *  questions (the chart's explanation, the Game of Life). A short line in
 *  capitals is a heading below it; a block that starts in lower case (a
 *  stray mark or two before it) or follows a word's hyphen goes on the
 *  paragraph before. */
export const transcribeProse = (
  title: string,
  page: number,
  lines: readonly PageLine[],
): readonly LocalParagraph[] => {
  const out: LocalParagraph[] = [{ page, kind: 'heading', level: 2, text: title }];
  let open: string[] = [];
  let openPage = page;
  const flush = () => {
    if (open.length > 0) out.push(...paragraph(openPage, 'paragraph', open));
    open = [];
  };
  for (const block of blocksOf(lines, new Map())) {
    const head = block.lines[0] ?? '';
    if (block.lines.length === 1 && SMALL_HEADING.test(head.trim())) {
      flush();
      out.push({
        page: block.page,
        kind: 'heading',
        level: 3,
        text: cleanText(head).replace(/\.$/, ''),
      });
      continue;
    }
    if (
      open.length > 0 &&
      (Option.exists(block.seam, () => openPage === block.page) ||
        STRAY_LEAD.test(head) ||
        /[a-z]-$/.test(open.at(-1)?.trimEnd() ?? ''))
    ) {
      open.push(...block.lines.map((line, index) => unmarked(line, index)));
      continue;
    }
    flush();
    open = [...block.lines];
    openPage = block.page;
  }
  flush();
  return out;
};
