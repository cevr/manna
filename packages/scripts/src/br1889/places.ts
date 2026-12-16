/**
 * Where each relative citation of the book reads from, declared in the
 * book format (`placed`) so the tool's reader makes its link. A place is
 * declared only on evidence the page prints: a look at the page
 * (`PLACE_LOOKS`: the reading is on one chapter, or the page says which);
 * inside a quotation, the explicit citation that closes it (a bracket
 * speaks of the quoted chapter, not the one before: "[Satan, see verse 9]"
 * in Rev. 12:13); else the nearest citation before it in its paragraph,
 * explicit or a relative one already placed, unless it stands in a list of
 * sources ("Num. 9; 2 Chron. 30; John 18:28"); else the nearest one before
 * it in its question and answer (the question, its answer and their
 * notes); else the words it quotes, when they are a verse of exactly one
 * chapter its reading cites (two or three words only when the verse holds
 * every one); else, in a question and answer that cite nothing before it,
 * the one chapter the question and answer before them cite, when three or
 * more of its paragraph's words are that verse's. Words it quotes that the
 * place's verse does not hold, or that another chapter holds better, are a
 * second source that disagrees, and nothing is declared. Nothing is
 * declared for one another work's name governs ("Gibbon's Rome, chap. 3"),
 * or for a relative chapter but by a look. One not placed stays unlinked
 * and is reported.
 */
import {
  placeOf,
  readCitations,
  type Bible,
  type CitationPlace,
  type LocalParagraph,
} from '@manna/core/local-book';
import { Option } from 'effect';

import type { VerseText } from './settle.ts';
import type { PlaceLook } from './settled.ts';

/** How a relative citation's place was chosen. */
export type PlaceRule = 'before' | 'question' | 'words' | 'look' | 'quoted' | 'carried';

/** One relative citation declared: its paragraph's page, what it prints,
 *  the chapter it reads from and the rule that chose it. */
export interface Declared {
  readonly page: number;
  readonly printed: string;
  readonly place: string;
  readonly rule: PlaceRule;
}

/** A relative citation no rule could place. */
export interface Unplaced {
  readonly page: number;
  readonly printed: string;
}

const wordsOf = (text: string): readonly string[] => text.toLowerCase().match(/[a-z]{4,}/g) ?? [];

/** The share of a quotation's last words that a verse holds. */
const heldBy = (quote: string, verse: string): number => {
  const words = wordsOf(quote).slice(-20);
  if (words.length < 4) return 0;
  const held = new Set(wordsOf(verse));
  return words.filter((word) => held.has(word)).length / words.length;
};

/** The words quoted just before `at`: from `from` (the citation before,
 *  or the paragraph's start) to a quotation mark that closes right before it. */
const quoteBefore = (text: string, from: number, at: number): string => {
  const before = text.slice(0, at);
  const close = /[”’"]['’”"?.!,;:\s-]*$/.exec(before);
  if (!close || close.index < from) return '';
  return before.slice(from, close.index);
};

const nameOf = (title: string): string => title.replace(/:\d+$/, '');

/** Where one unlinked relative citation is placed, and by which rule. */
type Choice =
  | { readonly _tag: 'Placed'; readonly place: string; readonly rule: PlaceRule }
  | { readonly _tag: 'Unplaced' };

const UNPLACED: Choice = { _tag: 'Unplaced' };

/** The verse numbers a relative citation prints ("verses 5, 6", "7-9"). */
const numbersIn = (printed: string): readonly number[] =>
  [...printed.matchAll(/(\d+)(?:\s?[-–]\s?(\d+))?/g)].flatMap((found) => {
    const from = Number(found[1]);
    const to = Math.min(from + 30, Number(found[2] ?? found[1]));
    return Array.from({ length: to - from + 1 }, (_, step) => from + step);
  });

/** Another work's name near a citation: its "chap." or "verse" is that work's. */
const OTHER_WORK =
  /\b(?:Gibbon|Josephus|Mosheim|Polydorus|Coleman|Neander|Eusebius|Antiquities|History|Histories|Creed|Confession|Catechism|Instructed|Encyclopedia|Encyclical|Decline and Fall)\b|\b(?:vol|par|sec|cent)\.\s?\d/;

/** Whether another work's name stands in the sentence around `start`. */
const otherWorkAt = (text: string, start: number, end: number): boolean =>
  OTHER_WORK.test(text.slice(Math.max(0, start - 120), end + 40));

/** Whether `at` lies inside a quotation opened after `from` (the citation
 *  before it, or the paragraph's start) and not yet closed. */
const insideQuote = (text: string, from: number, at: number): boolean => {
  const between = text.slice(from, at);
  const open = Math.max(between.lastIndexOf('“'), between.search(/(?<![A-Za-z])‘(?=[A-Za-z])/));
  if (open < 0) return false;
  return !/[”"]|’(?![A-Za-z])/.test(between.slice(open + 1));
};

/** The chapters a reading's citations name, in order: a citation that
 *  prints its book, or its chapter and verse ("19:30"), or a relative one
 *  already placed ("Verse 17" read from Daniel 7). */
const explicitChapters = (
  citations: readonly {
    readonly title: string;
    readonly printed: string;
    readonly relative: boolean;
    readonly end: number;
  }[],
  before: number,
): readonly string[] =>
  citations.filter((citation) => citation.end <= before).map((citation) => nameOf(citation.title));

/** Whether the explicit citation before `at` stands in a list of citations
 *  to several books ("Num. 9; 2 Chron. 30; John 18:28"): a list of sources,
 *  not the chapter a relative citation after it reads from. */
const listedBefore = (
  text: string,
  citations: readonly {
    readonly book: number;
    readonly printed: string;
    readonly relative: boolean;
    readonly start: number;
    readonly end: number;
  }[],
  at: number,
): boolean => {
  const explicit = citations.filter(
    (citation) => !citation.relative || citation.printed.includes(':'),
  );
  const index = explicit.findLastIndex((citation) => citation.end <= at);
  const pair = Option.all([
    Option.fromUndefinedOr(explicit[index - 1]),
    Option.fromUndefinedOr(explicit[index]),
  ]);
  return Option.match(pair, {
    onNone: () => false,
    onSome: ([left, right]) =>
      left.book !== right.book && /^[\s,]*;[\s,]*$/.test(text.slice(left.end, right.start)),
  });
};

/** What the paragraphs before a citation hold for it: the chapters cited in
 *  its question and answer, and those its reading cites. */
interface Around {
  readonly question: readonly string[];
  readonly reading: readonly string[];
  /** The chapters the question and answer before this one cite. */
  readonly previous: readonly string[];
}

/** Whether a short quotation (two or three words of four letters or more)
 *  is held word for word by a verse. */
const wholeIn = (quote: string, verse: string): boolean => {
  const words = wordsOf(quote);
  const held = new Set(wordsOf(verse));
  return words.length >= 2 && words.every((word) => held.has(word));
};

/** The one chapter the question and answer before cite, if one. */
const carriedOf = (previous: readonly string[]): Option.Option<string> => {
  const chapters = [...new Set(previous)];
  return Option.filter(Option.fromUndefinedOr(chapters[0]), () => chapters.length === 1);
};

/** A relative verse in a question and answer that cite nothing before it:
 *  the one chapter the question and answer before them cite, when three or
 *  more of the paragraph's words are that verse's ("How did the Lord prove
 *  the people (verse 4) whether …" after Ex. 16). */
const carriedFrom = (
  paragraph: LocalParagraph,
  entry: { readonly start: number },
  previous: readonly string[],
  verseOf: (chapter: string) => string,
): Option.Option<string> => {
  const chapters = [...new Set(previous)];
  const only = chapters[0];
  if (paragraph.kind === 'paragraph' || chapters.length !== 1 || !only) return Option.none();
  const held = new Set(wordsOf(verseOf(only)));
  const shared = new Set(wordsOf(paragraph.text).filter((word) => held.has(word)));
  return Option.liftPredicate(only, () => shared.size >= 3 && entry.start >= 0);
};

/** The chapter of the explicit citation that closes the quotation `at`
 *  stands in: a bracket inside a quotation speaks of the quoted chapter. */
const closingChapter = (
  text: string,
  citations: readonly {
    readonly title: string;
    readonly printed: string;
    readonly relative: boolean;
    readonly start: number;
  }[],
  at: number,
): Option.Option<string> => {
  const close = /[”"]|’(?![A-Za-z])/.exec(text.slice(at));
  if (!close) return Option.none();
  const end = at + close.index;
  return Option.map(
    Option.fromUndefinedOr(
      citations.find(
        (citation) =>
          citation.start >= end &&
          citation.start - end <= 8 &&
          (!citation.relative || citation.printed.includes(':')),
      ),
    ),
    (citation) => nameOf(citation.title),
  );
};

/** The place of one relative citation the reader leaves unlinked. */
const choose = (
  paragraph: LocalParagraph,
  entry: { readonly printed: string; readonly start: number; readonly end: number },
  cited: readonly string[],
  listed: boolean,
  from: number,
  around: Around,
  closing: Option.Option<string>,
  looks: readonly PlaceLook[],
  verseText: VerseText,
): Choice => {
  const look = looks.find(
    (found) =>
      found.page === paragraph.page &&
      (found.printed === entry.printed || (!found.printed && /^v/i.test(entry.printed))),
  );
  if (look) return { _tag: 'Placed', place: look.place, rule: 'look' };
  if (!/^v/i.test(entry.printed)) return UNPLACED;
  if (otherWorkAt(paragraph.text, entry.start, entry.end)) return UNPLACED;
  if (insideQuote(paragraph.text, from, entry.start) && Option.isSome(closing))
    return { _tag: 'Placed', place: closing.value, rule: 'quoted' };
  const numbers = numbersIn(entry.printed);
  const verseOf = (chapter: string): string =>
    Option.match(placeOf(chapter), {
      onNone: () => '',
      onSome: (found: CitationPlace) =>
        numbers.map((number) => verseText(found.book, found.chapter, number)).join(' '),
    });
  const before = Option.filter(Option.fromUndefinedOr(cited.at(-1)), () => !listed);
  const place = Option.orElse(before, () => Option.fromUndefinedOr(around.question.at(-1)));
  const rule: PlaceRule = Option.match(before, {
    onNone: () => 'question',
    onSome: () => 'before',
  });
  const quote = quoteBefore(paragraph.text, from, entry.start);
  const chapters = [...new Set([...cited, ...around.question, ...around.reading])];
  if (wordsOf(quote).length < 4) {
    const whole = chapters.filter((chapter) => wholeIn(quote, verseOf(chapter)));
    const carried = Option.filter(
      carriedFrom(paragraph, entry, around.previous, verseOf),
      () => cited.length === 0 && around.question.length === 0,
    );
    return Option.match(place, {
      onNone: (): Choice => {
        if (whole.length === 1 && whole[0])
          return { _tag: 'Placed', place: whole[0], rule: 'words' };
        if (Option.isSome(carried))
          return { _tag: 'Placed', place: carried.value, rule: 'carried' };
        return UNPLACED;
      },
      onSome: (found): Choice => ({ _tag: 'Placed', place: found, rule }),
    });
  }
  const scored = chapters.map((chapter) => ({ chapter, score: heldBy(quote, verseOf(chapter)) }));
  const holding = scored.filter((entry) => entry.score >= 0.6);
  return Option.match(place, {
    onNone: (): Choice => {
      const only = holding[0];
      if (holding.length === 1 && only)
        return { _tag: 'Placed', place: only.chapter, rule: 'words' };
      return Option.match(
        Option.filter(
          carriedOf(around.previous),
          (chapter) =>
            cited.length === 0 &&
            around.question.length === 0 &&
            heldBy(quote, verseOf(chapter)) >= 0.5 &&
            !scored.some(
              (entry) => entry.chapter !== chapter && entry.score > heldBy(quote, verseOf(chapter)),
            ),
        ),
        {
          onNone: () => UNPLACED,
          onSome: (chapter): Choice => ({ _tag: 'Placed', place: chapter, rule: 'carried' }),
        },
      );
    },
    onSome: (found): Choice => {
      const mine = heldBy(quote, verseOf(found));
      const better = holding.some((entry) => entry.chapter !== found && entry.score - mine >= 0.25);
      if (mine < 0.6 || better) return UNPLACED;
      return { _tag: 'Placed', place: found, rule };
    },
  });
};

/** The book's paragraphs with their declared places, and what was declared
 *  and left unplaced. */
export interface Placing {
  readonly paragraphs: readonly LocalParagraph[];
  readonly declared: readonly Declared[];
  readonly unplaced: readonly Unplaced[];
}

/** The book's paragraphs with `placed` declared for each relative citation
 *  the reader would leave unlinked that the page's evidence places. */
export const declarePlaces = (
  paragraphs: readonly LocalParagraph[],
  bible: Bible,
  verseText: VerseText,
  looks: readonly PlaceLook[],
): Placing => {
  const declared: Declared[] = [];
  const unplaced: Unplaced[] = [];
  let question: string[] = [];
  let previous: string[] = [];
  let reading: string[] = [];
  const given = (entries: readonly { readonly printed: string; readonly place: string }[]) =>
    entries.flatMap((entry) =>
      Option.toArray(
        Option.map(placeOf(entry.place), (at) => ({ printed: entry.printed, place: at })),
      ),
    );
  const out = paragraphs.map((paragraph): LocalParagraph => {
    if (paragraph.kind === 'heading') {
      question = [];
      previous = [];
      if ((paragraph.level ?? 3) <= 2) reading = [];
      return paragraph;
    }
    if (paragraph.kind === 'table') return paragraph;
    if (paragraph.kind === 'question' || paragraph.kind === 'paragraph') {
      previous = question.filter(() => paragraph.kind === 'question');
      question = [];
    }
    const start = Option.flatMap(Option.fromUndefinedOr(paragraph.place), placeOf);
    const placed = [...(paragraph.placed ?? [])];
    const tried = new Set<number>();
    const left = new Set<string>();
    let found = readCitations(paragraph.text, start, given(placed), bible);
    for (;;) {
      const entry = found.unlinked.find((unlinked) => !tried.has(unlinked.start));
      if (!entry) break;
      tried.add(entry.start);
      const choice = Option.match(
        Option.liftPredicate(entry, (unlinked) => !left.has(unlinked.printed)),
        {
          onNone: () => UNPLACED,
          onSome: (unlinked) =>
            choose(
              paragraph,
              unlinked,
              explicitChapters(found.citations, unlinked.start),
              listedBefore(paragraph.text, found.citations, unlinked.start),
              Math.max(
                0,
                ...found.citations
                  .filter((citation) => citation.end <= unlinked.start)
                  .map((citation) => citation.end),
              ),
              { question, reading, previous },
              closingChapter(paragraph.text, found.citations, unlinked.end),
              looks,
              verseText,
            ),
        },
      );
      if (choice._tag === 'Unplaced') {
        left.add(entry.printed);
        unplaced.push({ page: paragraph.page, printed: entry.printed });
        continue;
      }
      placed.push({ printed: entry.printed, place: choice.place });
      declared.push({
        page: paragraph.page,
        printed: entry.printed,
        place: choice.place,
        rule: choice.rule,
      });
      found = readCitations(paragraph.text, start, given(placed), bible);
    }
    const chapters = explicitChapters(found.citations, paragraph.text.length);
    question = [...question, ...chapters];
    reading = [...reading, ...chapters];
    if (placed.length === (paragraph.placed ?? []).length) return paragraph;
    return { ...paragraph, placed };
  });
  return { paragraphs: out, declared, unplaced };
};
