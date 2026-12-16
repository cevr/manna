/**
 * Where each relative citation of the book reads from, declared in the
 * book format (`placed`) so the tool's reader makes its link: the book
 * prints "Verse 31" under an answer whose reading cited the chapter before
 * it. The reader is asked as `manna egw add` asks it; each relative
 * verse it leaves unlinked is declared from the chapter the explicit
 * citation before it in its paragraph names, else from the chapter its
 * reading cited in the last three paragraphs, when the words it quotes, if
 * any, are that verse's; else from a chapter cited lately whose verse
 * those words are, else from a look at the page (`PLACE_LOOKS`). A relative chapter ("chap. 57") is declared only by a look: the
 * book prints it for other works (Gibbon's chapters) as often as for
 * Scripture. One no rule places stays unlinked and is reported.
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
export type PlaceRule = 'before' | 'carried' | 'words' | 'look';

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

/** The quotation that closes just before `at`, if one does. */
const quoteBefore = (text: string, at: number): string => {
  const before = text.slice(0, at);
  const close = /[”’"]['’”"?.!,;:\s]*$/.exec(before);
  if (!close) return '';
  const body = before.slice(0, close.index);
  return body.slice(Math.max(body.lastIndexOf('“'), body.lastIndexOf('"')) + 1);
};

const nameOf = (title: string): string => title.replace(/:\d+$/, '');

interface Recent {
  readonly chapter: string;
  readonly at: number;
}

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

/** A place held against the words quoted before the citation: kept when they
 *  are its verses, moved to a recent chapter whose verses they are much more,
 *  else none. */
const heldPlace = (
  place: Option.Option<string>,
  rule: PlaceRule,
  quote: string,
  recent: readonly Recent[],
  verseOf: (chapter: string) => string,
): Choice => {
  const scored = [...Option.toArray(place), ...recent.map((last) => last.chapter)]
    .map((chapter) => ({ chapter, score: heldBy(quote, verseOf(chapter)) }))
    .toSorted((left, right) => right.score - left.score);
  const best = scored[0];
  const mine = scored.find((entry) => Option.contains(place, entry.chapter))?.score ?? 0;
  if (best && best.score >= 0.6 && best.score - mine >= 0.25)
    return { _tag: 'Placed', place: best.chapter, rule: 'words' };
  if (mine < 0.5) return UNPLACED;
  return Option.match(place, {
    onNone: () => UNPLACED,
    onSome: (found) => ({ _tag: 'Placed', place: found, rule }),
  });
};

/** The place of one relative citation the reader leaves unlinked. */
const choose = (
  paragraph: LocalParagraph,
  entry: {
    readonly printed: string;
    readonly start: number;
    readonly candidate: Option.Option<string>;
  },
  index: number,
  recent: readonly Recent[],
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
  const before = Option.map(entry.candidate, nameOf);
  const carried = Option.map(
    Option.filter(Option.fromUndefinedOr(recent[0]), (last) => index - last.at <= 3),
    (last) => last.chapter,
  );
  const place = Option.firstSomeOf([before, carried]);
  let rule: PlaceRule = 'carried';
  if (Option.isSome(before)) rule = 'before';
  const quote = quoteBefore(paragraph.text, entry.start);
  const numbers = numbersIn(entry.printed);
  const verseOf = (chapter: string): string =>
    Option.match(placeOf(chapter), {
      onNone: () => '',
      onSome: (found: CitationPlace) =>
        numbers.map((number) => verseText(found.book, found.chapter, number)).join(' '),
    });
  if (wordsOf(quote).length >= 4) return heldPlace(place, rule, quote, recent, verseOf);
  return Option.match(place, {
    onNone: () => UNPLACED,
    onSome: (found) => ({ _tag: 'Placed', place: found, rule }),
  });
};

/** The book's paragraphs with their declared places, and what was declared
 *  and left unplaced. */
export interface Placing {
  readonly paragraphs: readonly LocalParagraph[];
  readonly declared: readonly Declared[];
  readonly unplaced: readonly Unplaced[];
}

/** The book's paragraphs with `placed` declared for every relative
 *  citation the reader would leave unlinked, and what was declared. */
export const declarePlaces = (
  paragraphs: readonly LocalParagraph[],
  bible: Bible,
  verseText: VerseText,
  looks: readonly PlaceLook[],
): Placing => {
  const declared: Declared[] = [];
  const unplaced: Unplaced[] = [];
  let recent: Recent[] = [];
  const out = paragraphs.map((paragraph, index): LocalParagraph => {
    if (paragraph.kind === 'heading') {
      if ((paragraph.level ?? 3) <= 2) recent = [];
      return paragraph;
    }
    if (paragraph.kind === 'table') return paragraph;
    const start = Option.flatMap(Option.fromUndefinedOr(paragraph.place), placeOf);
    const given = (entries: readonly { readonly printed: string; readonly place: string }[]) =>
      entries.flatMap((entry) =>
        Option.toArray(
          Option.map(placeOf(entry.place), (at) => ({ printed: entry.printed, place: at })),
        ),
      );
    const first = readCitations(paragraph.text, start, given(paragraph.placed ?? []), bible);
    const added: { printed: string; place: string }[] = [];
    for (const entry of first.unlinked) {
      const choice = choose(paragraph, entry, index, recent, looks, verseText);
      if (choice._tag === 'Unplaced') {
        unplaced.push({ page: paragraph.page, printed: entry.printed });
        continue;
      }
      added.push({ printed: entry.printed, place: choice.place });
      declared.push({
        page: paragraph.page,
        printed: entry.printed,
        place: choice.place,
        rule: choice.rule,
      });
    }
    const placed = [...(paragraph.placed ?? []), ...added];
    const reading = readCitations(paragraph.text, start, given(placed), bible);
    for (const citation of reading.citations)
      recent = [
        { chapter: nameOf(citation.title), at: index },
        ...recent.filter((last) => last.chapter !== nameOf(citation.title)),
      ].slice(0, 6);
    if (added.length === 0) return paragraph;
    return { ...paragraph, placed };
  });
  return { paragraphs: out, declared, unplaced };
};
