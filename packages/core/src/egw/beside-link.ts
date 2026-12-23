/**
 * What the words beside a citation's link say of its place: whether they
 * put its verses in another chapter or book than its title does ("verses 4
 * and 5" and then "of chapter 12"). The library titles such a link with the
 * chapter it stands in, and only the text beside it tells.
 */

import { Array as Arr, Option } from 'effect';

import { parseBibleQuery } from '../bible/parse.js';
import type { Bible } from '../bible/quoted.js';
import { romanValue } from '../bible/roman.js';

/** A book and chapter of the canon. */
interface ChapterPlace {
  readonly book: number;
  readonly chapter: number;
}

const UNITS: readonly string[] =
  'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth'.split(
    ' ',
  );
const TENS: readonly string[] = 'twent thirt fort fift sixt sevent eight ninet'.split(' ');

/** The number an ordinal says: "8th", "seventh", "twenty-first", "fortieth". */
const ordinalValue = (word: string): Option.Option<number> => {
  const digits = /^(\d+)(?:st|nd|rd|th|d)?$/.exec(word);
  if (digits) return Option.some(Number(digits[1]));
  if (/^[ivxlc]+$/.test(word)) return Option.some(romanValue(word));
  const unit = UNITS.indexOf(word) + 1;
  if (unit > 0) return Option.some(unit);
  const tens = /^([a-z]+?)(?:ieth|y[- ]([a-z]+))$/.exec(word);
  const ten = TENS.indexOf(tens?.[1] ?? '') + 2;
  if (ten < 2) return Option.none();
  const rest = tens?.[2];
  if (!rest) return Option.some(ten * 10);
  return Option.map(
    Option.filter(Option.some(UNITS.indexOf(rest) + 1), (last) => last > 0 && last < 10),
    (last) => ten * 10 + last,
  );
};

/** "of chapter 12", "in chap. 3": the chapter by its number. */
const CHAPTER_NUMBER = /^[\s,(]*(?:of|in|from)\s+(?:the\s+)?ch(?:ap(?:ter)?)?\.?\s*(\d+)/i;
/** "of chapter xii.", "of chap. XII": the same in Roman numerals; a bare "I" is the pronoun
 *  ("in the chapter I quoted"). */
const CHAPTER_ROMAN =
  /^[\s,(]*(?:of|in|from)\s+(?:the\s+)?[Cc]h(?:ap(?:ter)?)?\.?\s+(?!I\b(?!\.))([ivxlc]+|[IVXLC]+)\b/;
/** "of the chapter before": another chapter, said by where it stands; not "the chapter before
 *  us", which is the text's own. */
const CHAPTER_BESIDE =
  /^[\s,(]*(?:of|in|from)\s+the\s+chapter\s+(?:before|preceding|following)\b(?!\s+(?:us|you|me|him|them)\b)/i;
/** "of the next chapter", "in the seventh chapter", "of the 90th Psalm": the words that say
 *  which chapter. */
const CHAPTER_WORDS =
  /^[\s,(]*(?:of|in|from)\s+(?:the\s+|an?\s+)?(?!the\s)((?:[a-z\d-]+\s+){1,3}?)(?:chap(?:ter)?\b\.?|psalm\b)/i;
/** "of the eighth of Romans": a chapter by its ordinal alone, before its book. */
const CHAPTER_OF = /^[\s,(]*(?:of|in|from)\s+the\s+([a-z\d-]+)(?=\s+of\s+(?:[1-3]\s*)?[A-Z])/i;
/** Words that say the chapter is the one the text stands in ("of this very chapter"). */
const SAME_CHAPTER = /\b(?:this|same|that|present)\b/i;
/** "of Genesis 4", "in 2 Corinthians 3": a book's name and any chapter after it. */
const BOOK_NAMED =
  /^[\s,(]*(?:of|in|from)\s+(?:the\s+)?((?:(?:[1-3]|I{1,3})\s*)?[A-Z][a-z]+)\.?(?:\s+(\d+))?/;

/** ", compared with Daniel 8:16": a verse set beside the link's, its own book and chapter
 *  printed. */
const COMPARED = /^,?\s*(?:as\s+)?compared with\s+((?:[1-3]\s*)?[A-Z][a-z]+\.?\s+\d+):\d/;

const bookElsewhere = (after: string, place: ChapterPlace): boolean => {
  const found = BOOK_NAMED.exec(after);
  if (!found) return false;
  const parsed = parseBibleQuery(`${found[1] ?? ''} ${found[2] ?? '1'}`);
  if (parsed._tag !== 'chapter') return false;
  return (
    parsed.ref.book !== place.book || (Boolean(found[2]) && parsed.ref.chapter !== place.chapter)
  );
};

const comparedWith = (after: string, place: ChapterPlace): boolean => {
  const parsed = parseBibleQuery(COMPARED.exec(after)?.[1] ?? '');
  return (
    parsed._tag === 'chapter' &&
    parsed.ref.book === place.book &&
    parsed.ref.chapter === place.chapter
  );
};

/** Whether the words opening `after` show the link's verses are of another chapter or book than
 *  `place`: they name a chapter by another number, one said only by where it stands ("the next
 *  chapter") or another book, or set the verses beside one of `place` with its book and chapter
 *  printed, as no text does within one chapter. */
export const namesAnotherPlace = (after: string, place: ChapterPlace): boolean => {
  if (CHAPTER_BESIDE.test(after)) return true;
  const numbered = CHAPTER_NUMBER.exec(after) ?? CHAPTER_ROMAN.exec(after);
  const worded = CHAPTER_WORDS.exec(after);
  const ofBook = CHAPTER_OF.exec(after);
  const ordinal = Option.filter(Option.fromNullOr(ofBook), (found) =>
    Option.isSome(ordinalValue((found[1] ?? '').toLowerCase())),
  );
  const said = numbered ?? worded ?? Option.getOrNull(ordinal);
  if (!said) return comparedWith(after, place) || bookElsewhere(after, place);
  const words = (said[1] ?? '').trim().toLowerCase();
  const number = ordinalValue(words);
  const another = Option.match(number, {
    onNone: () => said === worded && !SAME_CHAPTER.test(words),
    onSome: (chapter) => chapter !== place.chapter,
  });
  return another || bookElsewhere(after.slice(said[0].length), place);
};

const QUOTATION = /[“"]([^“”"]+)/g;
/** How far after a link a quotation may open and still be of what it cites. */
const QUOTATION_REACH = 250;

/** The quotations that follow a link closely, before any number that could cite them. */
const quotationsAfter = (after: string): readonly string[] =>
  [...(/^\D*/.exec(after)?.[0] ?? '').matchAll(QUOTATION)]
    .filter((found) => found.index <= QUOTATION_REACH)
    .map((found) => found[1] ?? '');

interface NumberedVerse extends ChapterPlace {
  readonly verse: number;
}

/** Whether the quotations that follow a link are of the same verses of another chapter: they
 *  quote none of `verses`, and one whose number is among theirs. A quotation the KJV's words
 *  do not hold says nothing. */
export const quotesAnotherPlace = (
  bible: Bible,
  after: string,
  verses: readonly NumberedVerse[],
): boolean => {
  const quoted = quotationsAfter(after).flatMap((text) => bible.quotedIn(text));
  const own = quoted.some((found) =>
    verses.some(
      (cited) =>
        cited.book === found.book && cited.chapter === found.chapter && cited.verse === found.verse,
    ),
  );
  return !own && quoted.some((found) => verses.some((cited) => cited.verse === found.verse));
};

/** A quotation and the verse cited for it by number alone (“What then? …” Verse 15). */
const QUOTATION_CITED = /[“"]([^“”"]+)[”"]\s*\(?(?:verses?|vv?\.)\s*(\d+)/gi;
/** A citation that prints its own chapter ("6:15"). */
const PRINTS_CHAPTER = /\d\s*:\s*\d/;

/** Whether the text before a link that prints only verses stands in another chapter than
 *  `place`: the last quotation cited there by its verse alone is of that verse of another
 *  chapter, and no citation after it prints a chapter. */
export const followsAnotherPlace = (bible: Bible, before: string, place: ChapterPlace): boolean =>
  Option.exists(Arr.last([...before.matchAll(QUOTATION_CITED)]), (cited) => {
    if (PRINTS_CHAPTER.test(before.slice(cited.index + cited[0].length))) return false;
    const quoted = bible
      .quotedIn(cited[1] ?? '')
      .filter((found) => found.verse === Number(cited[2]));
    return (
      quoted.length > 0 &&
      !quoted.some((found) => found.book === place.book && found.chapter === place.chapter)
    );
  });
