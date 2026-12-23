/**
 * The acceptance check's five points over a built book and the scratch
 * database it was added to, each a list of lines and a pass mark, and the
 * seeded samples a reader holds against the scan.
 */

import type { Database } from 'bun:sqlite';

import { noBible, placeOf, readCitations, type LocalParagraph } from '@manna/core/local-book';
import { Option } from 'effect';

import type { BuiltBook } from './book.ts';
import {
  BREAK_LOOKS,
  CITATION_LOOKS,
  LINE_FIXES,
  MISMATCH_LOOKS,
  PAGE_READS,
  TEXT_FIXES,
  UNREAD_LOOKS,
} from './settled.ts';
import type { PageFindings } from './page-check.ts';
import type { Rule, Settlement } from './settle.ts';
import { outsideAlphabet, settleWords } from './alphabet.ts';
import { CONTENTS } from './contents.ts';
import type { LinkRows } from './link-rows.ts';
import { likeness } from './transcribe.ts';
import { SETTLED_WORDS, type SettledRow } from './settled-words.ts';
import { bodyOf, lettersLow, standsOff, type PlacedLine } from './turns.ts';

export type { PlacedLine } from './turns.ts';

/** `yes` when `holds`, else `no`: a line's word for a test. */
export const said = (holds: boolean, yes: string, no: string): string => {
  if (holds) return yes;
  return no;
};

/** One point of the check: its lines and whether it holds. */
export interface Point {
  readonly title: string;
  readonly lines: readonly string[];
  readonly ok: boolean;
}

/** A number generator from a seed (mulberry32), so a sample is the same on
 *  every run. */
export const seeded = (seed: number) => {
  let state = seed >>> 0;
  return (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4_294_967_296;
  };
};

/** `count` items of `items`, drawn without repeats by `seed`, in their order. */
export const sampleOf = <A>(items: readonly A[], count: number, seed: number): readonly A[] => {
  const next = seeded(seed);
  const order = items.map((item, index) => ({ item, index, key: next() }));
  return order
    .toSorted((left, right) => left.key - right.key)
    .slice(0, count)
    .toSorted((left, right) => left.index - right.index)
    .map((entry) => entry.item);
};

/** Point 1: the scan's checksum and the title page's year and copyright,
 *  as the OCR of copy A's first two pages and the transcription give them. */
export const sourcePoint = (input: {
  readonly sha256: string;
  readonly pinned: string;
  readonly titleOcr: string;
  readonly backOcr: string;
  readonly paragraphs: readonly LocalParagraph[];
}): Point => {
  const yearLine = input.titleOcr.split('\n').find((line) => /^\s*1889\.?\s*$/.test(line)) ?? '';
  const copyright =
    input.backOcr.split('\n').find((line) => /COPYRIGHTED\s+1888/i.test(line)) ?? '';
  const front = input.paragraphs
    .filter((paragraph) => paragraph.page === 1)
    .map((paragraph) => paragraph.text);
  const transcribed =
    front.includes('1889.') &&
    front.some((text) => text.startsWith('Copyrighted 1888, by Review and Herald'));
  return {
    title: 'source',
    ok: input.sha256 === input.pinned && yearLine.length > 0 && copyright.length > 0 && transcribed,
    lines: [
      `scan A sha256 ${input.sha256} (pinned ${said(input.sha256 === input.pinned, 'equal', `DIFFERENT: ${input.pinned}`)})`,
      `title page (A pdf 1): "${yearLine.trim()}"`,
      `its back (A pdf 2): "${copyright.trim()}"`,
      `transcription page 1: "1889." and "Copyrighted 1888, by Review and Herald." ${said(transcribed, 'present', 'MISSING')}`,
    ],
  };
};

/** A question OCR cut in two: its text stops short (no mark to end it, or
 *  an inline answer run on after its question mark stops mid-word) and the answer
 *  after it opens in lower case or cites nothing. */
export const cutQuestions = (paragraphs: readonly LocalParagraph[]) =>
  paragraphs.flatMap((paragraph, index) => {
    const next = paragraphs[index + 1];
    if (paragraph.kind !== 'question' || next?.kind !== 'answer') return [];
    const short =
      /\?\s*[—–-][^?]*[A-Za-z-]$/.test(paragraph.text) || !/[?.!:—]["”’)\]]?$/.test(paragraph.text);
    const rest =
      /^[^A-Za-z]*[a-z]/.test(next.text) ||
      readCitations(next.text, Option.none(), [], noBible).citations.length === 0;
    if (!short || !rest) return [];
    return [{ page: paragraph.page, question: paragraph.text, answer: next.text }];
  });

/** What a page prints that is not the book's text, left in a paragraph. */
export type LeftoverKind =
  | 'page number'
  | 'running head'
  | 'doubled question number'
  | 'lone book name'
  | 'headpiece'
  | 'headpiece joined'
  | 'break at a flush line'
  | 'run-on at a set-off line'
  | 'break off its line'
  | 'page turn not read'
  | 'citation alone'
  | 'chart garble'
  | 'stray mark'
  | 'misread word'
  | 'answer under the question before'
  | 'opens lower case'
  | 'ends unfinished'
  | 'answer that asks'
  | 'repeats the paragraph before'
  | 'answer opening lost'
  | 'break at the indent'
  | 'run-on at the indent'
  | 'ornament before the first answer'
  | 'repeats the question before'
  | 'question number repeats or goes back'
  | 'structure key unused'
  | 'a stanza gap inside a paragraph'
  | 'a paragraph break inside a stanza'
  | 'a hymn opening joined to prose'
  | 'a hymn opening on no word'
  | 'an author joined to a stanza'
  | 'an author missing from the book'
  | 'a signature the pages do not print';

/** One such leftover: its page, its kind and the text that shows it. */
export interface Leftover {
  readonly page: number;
  readonly kind: LeftoverKind;
  readonly text: string;
}

const lettersOnly = (text: string): string => text.toUpperCase().replace(/[^A-Z]/g, '');

/** How many letters added, dropped or changed turn one text into the other. */
const editDistance = (left: string, right: string): number => {
  let row = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= right.length; j += 1)
      next.push(
        Math.min(
          (row[j] ?? 0) + 1,
          (next[j - 1] ?? 0) + 1,
          (row[j - 1] ?? 0) + Number(left[i - 1] !== right[j - 1]),
        ),
      );
    row = next;
  }
  return row[right.length] ?? 0;
};

const TITLES = CONTENTS.map((entry) => lettersOnly(entry.title)).filter(
  (title) => title.length >= 6,
);
const CAPITALS = /[A-Z\\][A-Z’'\\]+(?:\s+[A-Z’'.]{2,}){1,7}/g;

/** Whether a run of capitals is a reading's title, as a running head prints it. */
const isRunningHead = (run: string): boolean => {
  const letters = lettersOnly(run);
  return (
    letters.length >= 6 &&
    TITLES.some((title) => editDistance(letters, title) <= Math.floor(title.length * 0.25))
  );
};

/** A reading's title as the contents give it. */
const READING_TITLES = new Set(CONTENTS.map((entry) => entry.title));

/** A citation standing alone ("Verse 3.", "Rev. 14:12."). */
const LONE_CITED =
  /^(?:(?:[1-3] )?[A-Z][a-z]+\.?\s?\d{1,3}\s?:\s?\d{1,3}(?:[-–,]\s?\d{1,3})*|[Vv]erses?\s\d{1,3}(?:[-–,]\s?\d{1,3})*)\.?$/;

/** Every paragraph's leftovers of the page's furniture: a page number
 *  (bracketed, or a paragraph that is only a number), a running head inside
 *  a paragraph (a reading's title, or the book's "BIBLE READINGS"), a
 *  question that prints its number twice (specks between), a paragraph
 *  that is only a book's name; a headpiece (a paragraph on a reading's
 *  first page standing before its title: the plate's lettering and verse),
 *  a citation standing alone after its quotation or after the same citation
 *  ending the paragraph before, and a
 *  chart's cells run into prose (five numbers in a row, or a lone "69
 *  years."). */
export const leftoversOf = (paragraphs: readonly StoredText[]): readonly Leftover[] =>
  paragraphs.flatMap((paragraph, index): Leftover[] => {
    if (paragraph.heading) return [];
    const text = paragraph.text.trim();
    return [
      ...furnitureIn(text, paragraph.page).filter(
        ([kind]) => kind !== 'stray mark' || paragraph.table !== true,
      ),
      ...artIn(paragraphs, index, text),
      ...answerAboveIn(paragraphs, index),
      ...structureIn(paragraphs, index),
    ].map(([kind, shown]) => ({
      page: paragraph.page,
      kind,
      text: shown,
    }));
  });

/** Whether a paragraph is a numbered question. */
const isQuestion = (paragraph: StoredText): boolean =>
  !paragraph.heading && /^\d{1,3}\.\s.*\?\s*$/.test(paragraph.text.trim());

/** A question with two paragraphs under it and the next question, on the
 *  same page, with none before a third question: a column read out of
 *  order, the next question's answer filed under this one (p.497). A
 *  reading's last question, which may print no answer, is not one. */
const answerAboveIn = (paragraphs: readonly StoredText[], index: number): readonly Found[] => {
  const run = paragraphs.slice(index, index + 4);
  const [question, first, second, next] = run;
  if (run.length < 4 || !question || !first || !second || !next) return [];
  const after = paragraphs.slice(index + 4, index + 5);
  const filed =
    isQuestion(question) &&
    [first, second].every((entry) => !entry.heading && !isQuestion(entry)) &&
    isQuestion(next) &&
    next.page === question.page &&
    after.some(isQuestion);
  if (!filed) return [];
  return [['answer under the question before', next.text.slice(0, 40)]];
};

/** An opening a misread quotation mark leaves before a capital ("“sThe",
 *  "ss And", "x oof “Then"): one or two pieces of three letters at most,
 *  none a word ("of the Lord" runs on). */
const MISREAD_QUOTE =
  /^[^A-Za-z0-9]*(?:(?!(?:a|an|and|as|at|be|but|by|do|for|he|his|i|if|in|is|it|me|my|no|not|of|on|or|our|so|the|to|up|us|was|we|who|ye)(?![a-z]))[a-z]{1,3}(?![a-z])[^A-Za-z]*){1,2}[A-Z]/;

/** Whether a paragraph opens lower case, any marks before it aside, and not
 *  behind a misread quotation mark: the rest of the paragraph before. */
const opensLower = (text: string): boolean =>
  /^[^A-Za-z0-9]*[a-z]/.test(text) && !MISREAD_QUOTE.test(text);

/** A paragraph the page prints as part of another: one that opens lower
 *  case; one that ends in a word's hyphen, or in a comma or a letter with
 *  the next opening lower case; an answer under a question that asks itself
 *  (it ends asking and quotes nothing) or opens lower case; and one that
 *  repeats the paragraph before less its first letters (a drop capital's
 *  line read twice). */
const structureIn = (paragraphs: readonly StoredText[], index: number): readonly Found[] => {
  const paragraph = paragraphs[index];
  if (!paragraph || paragraph.heading || paragraph.table === true) return [];
  const text = paragraph.text.trim();
  const before = paragraphs[index - 1];
  const after = paragraphs[index + 1];
  const asked = Boolean(before && isQuestion(before)) && !isQuestion(paragraph);
  const shown = text.slice(0, 40);
  const was = lettersOnly(
    [before]
      .filter((entry) => entry?.heading === false)
      .map((entry) => (entry?.text ?? '').replace(/^\d{1,3}\.\s*/, ''))
      .join(''),
  );
  const own = lettersOnly(text);
  return [
    ...[shown].filter(() => opensLower(text)).map((): Found => ['opens lower case', shown]),
    ...[text.slice(-40)]
      .filter(
        () =>
          /[A-Za-z]-$/.test(text) ||
          (/[,A-Za-z]$/.test(text) && after?.heading === false && opensLower(after.text.trim())),
      )
      .map((end): Found => ['ends unfinished', end]),
    ...[shown]
      .filter(() => asked && (opensLower(text) || (/\?\s*$/.test(text) && !/[“"‘']/.test(text))))
      .map((): Found => ['answer that asks', shown]),
    ...[shown]
      .filter(
        () =>
          was.length > 15 &&
          own.length > 15 &&
          [1, 2, 3].some((cut) => own.startsWith(was.slice(cut, cut + 25))),
      )
      .map((): Found => ['repeats the paragraph before', shown]),
  ];
};

/** A paragraph as stored: its page, its text, and whether it is a heading. */
interface StoredText {
  readonly page: number;
  readonly text: string;
  readonly heading: boolean;
  readonly table?: boolean;
}

type Found = readonly [LeftoverKind, string];

/** A paragraph's page numbers, running heads, doubled question number (its
 *  number again with any or no mark after it, "8. 8, How", or another number
 *  set as a question's, "12. 13:") and lone book name. */
const furnitureIn = (text: string, page: number): readonly Found[] => [
  ...[...text.matchAll(/(?:\[|[({£]|-\s)\s?(\d{1,3})\s?[\]}]/g)]
    .filter((match) => Math.abs(Number(match[1]) - page) <= 1)
    .map((match): Found => ['page number', match[0]]),
  ...[text]
    .filter((whole) => /^\[?\s?\d{1,3}\s?\]?[^A-Za-z0-9]{0,3}$/.test(whole))
    .map((whole): Found => ['page number', whole]),
  ...[
    ...text.matchAll(
      /\S+\s\|(?=\s+[^\d:\s]|\s*$)|\S+,\s\|(?=\s)|\S+\s?\?\s?[=~>]\s?[—–]|\S+\s>\s?[—–]/g,
    ),
  ]
    .filter(() => !/[\t\n]/.test(text))
    .map((match): Found => ['stray mark', match[0]]),
  ...[...text.matchAll(CAPITALS)]
    .filter((match) => isRunningHead(match[0]))
    .map((match): Found => ['running head', match[0]]),
  ...[text]
    .filter((whole) => /\bB[IA]BLE READINGS\b(?! FOR)/.test(whole))
    .map((): Found => ['running head', 'BIBLE READINGS']),
  ...Option.toArray(
    Option.filter(
      Option.fromNullishOr(
        /^(\d{1,3})\s?\.[;,]?\s+(?:\S{1,4}\s+)?(\d{1,3})(?!\d)\s?([.:;,]?)(?=\s)/.exec(text),
      ),
      (doubled) => doubled[1] === doubled[2] || /^[.:;]$/.test(doubled[3] ?? ''),
    ),
  ).map((): Found => ['doubled question number', text.slice(0, 16)]),
  ...[/^((?:[1-3] )?[A-Z][a-z]{1,12})\.?$/.exec(text)?.[1] ?? '']
    .filter((name) => name.length > 0 && Option.isSome(placeOf(`${name} 1`)))
    .map((): Found => ['lone book name', text]),
];

/** A paragraph that is a headpiece's, a citation set apart, or a chart's
 *  cells run into prose. */
const artIn = (
  paragraphs: readonly StoredText[],
  index: number,
  text: string,
): readonly Found[] => {
  const paragraph = paragraphs[index];
  const title = paragraphs
    .slice(index + 1)
    .find((next) => next.heading || next.page !== paragraph?.page);
  const before = paragraphs[index - 1]?.text.trim() ?? '';
  const checks: readonly [LeftoverKind, boolean, string][] = [
    [
      'headpiece',
      title?.heading === true && title.page === paragraph?.page && READING_TITLES.has(title.text),
      text.slice(0, 60),
    ],
    [
      'citation alone',
      LONE_CITED.test(text) &&
        (before.endsWith(text.replace(/\.?$/, '.')) || /[”’"]$/.test(before)),
      text,
    ],
    [
      'chart garble',
      !text.includes('\t') && /(?:\b\d{1,4}\.?\s+){4}\d{1,4}\b/.test(text),
      text.slice(0, 60),
    ],
    ['chart garble', /^\d{1,4} years\.?$/i.test(text), text],
  ];
  return checks.filter(([, holds]) => holds).map(([kind, , shown]): Found => [kind, shown]);
};

/** A title page's lines before its reading's title, as one reading prints
 *  them, each by its letters (12 or more), case kept: the headpiece's
 *  lettering and verse. */
const headpieceLines = (page: string, title: string): readonly string[] => {
  const lines = page.split('\n');
  const at = lines.findIndex((line) => likeness(line, title) > 0.6);
  return lines
    .slice(0, Math.max(at, 0))
    .map((line) => line.replace(/[^A-Za-z]/g, ''))
    .filter((letters) => letters.length >= 12);
};

/** Each reading's last paragraph before the next reading's title page
 *  that holds a line of that reading's
 *  headpiece: a line any reading of the title page prints before the title
 *  (head and tail pieces dropped whole, so none of it is the reading's
 *  text); one on the title page itself is a 'headpiece'. */
export const joinedHeadpiecesOf = (
  paragraphs: readonly StoredText[],
  readingsOf: (page: number) => readonly { readonly text: string }[],
): readonly Leftover[] =>
  paragraphs.flatMap((title, index): Leftover[] => {
    if (!title.heading || !READING_TITLES.has(title.text)) return [];
    const paragraph = paragraphs.slice(0, index).findLast((before) => before.page < title.page);
    if (!paragraph || paragraph.heading) return [];
    const letters = paragraph.text.replace(/[^A-Za-z]/g, '');
    return readingsOf(title.page)
      .flatMap((reading) => headpieceLines(reading.text, title.text))
      .filter((line) => letters.includes(line))
      .slice(0, 1)
      .map((line) => ({ page: paragraph.page, kind: 'headpiece joined', text: line.slice(0, 60) }));
  });

/** A reading's first answer, on its first page, that opens without a
 *  quotation mark where a reading prints words before it on its line:
 *  the words beside the drop capital the book lost ("that thou art
 *  mindful" where the page prints "“What is man, that thou art mindful"). */
export const answerOpeningsLostOf = (
  paragraphs: readonly StoredText[],
  readingsOf: (page: number) => readonly { readonly text: string }[],
): readonly Leftover[] =>
  paragraphs.flatMap((paragraph, index): Leftover[] => {
    const [question, answer] = paragraphs.slice(index + 1, index + 3);
    if (!paragraph.heading || !question || !answer || answer.heading) return [];
    if (!/^1\.\s/.test(question.text) || isQuestion(answer) || answer.page !== paragraph.page)
      return [];
    if (/^[“"‘'«]/u.test(answer.text)) return [];
    const key = lettersOnly(answer.text).slice(0, 16);
    if (key.length < 16) return [];
    const lost = readingsOf(answer.page)
      .flatMap((reading) => reading.text.split('\n'))
      .flatMap((line) => {
        const at = lettersOnly(line).indexOf(key);
        if (at < 2) return [];
        let seen = 0;
        const cut = [...line].findIndex((char) => /[A-Za-z]/.test(char) && seen++ === at);
        const before = line.slice(0, cut);
        return [before.trim()].filter(() => !/[?—]/.test(before));
      });
    return lost.slice(0, 1).map((words) => ({
      page: answer.page,
      kind: 'answer opening lost' as const,
      text: `${words} | ${answer.text.slice(0, 30)}`,
    }));
  });

/** The structure findings a key passes, and each key no finding matches:
 *  a key that no longer matches fails as unused. */
export const structureKeyed = (
  leftovers: readonly Leftover[],
  keys: readonly StructureKey[],
): readonly Leftover[] => [
  ...leftovers.filter(
    (leftover) =>
      !keys.some((key) => key.page === leftover.page && leftover.text.startsWith(key.opening)),
  ),
  ...keys
    .filter(
      (key) =>
        !leftovers.some(
          (leftover) => key.page === leftover.page && leftover.text.startsWith(key.opening),
        ),
    )
    .map((key) => ({
      page: key.page,
      kind: 'structure key unused' as const,
      text: `${key.opening} (${key.saw})`,
    })),
];

/** A paragraph opening the page prints otherwise than the book, keyed
 *  where the book is wrong by a misread letter left to the words pass
 *  ("“tell you" where the page prints "“I tell you"): its page, the book's
 *  opening as found, and what the look saw. */
export interface StructureKey {
  readonly page: number;
  readonly opening: string;
  readonly saw: string;
}

/** Each settlement settled-words.ts lists whose misread word its page
 *  prints again: a correction the book no longer carries. */
export const settledRowsLeft = (
  paragraphs: readonly StoredText[],
  rows: readonly SettledRow[],
): readonly Leftover[] =>
  rows
    .filter((row) =>
      paragraphs.some(
        (paragraph) =>
          paragraph.page === row.page &&
          new RegExp(
            String.raw`(?<![A-Za-z])${row.from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z])`,
          ).test(paragraph.text),
      ),
    )
    .map((row) => ({
      page: row.page,
      kind: 'misread word' as const,
      text: `${row.from} → ${row.to}, a listed settlement the page prints unsettled`,
    }));

/** The furniture point over a book folder: no leftover, and the readings
 *  read (the work folder's OCR pages and the TSV lines of its page turns),
 *  a check with nothing to read failing with what it lacks. */
export const furniturePoint = (
  leftovers: readonly Leftover[],
  read: {
    readonly cache: string;
    readonly pages: number;
    readonly turns: Omit<PageTurns, 'leftovers'>;
  },
): Point => {
  const lacking = [
    ...[read.pages]
      .filter((pages) => pages === 0)
      .map(() => `cannot read: no OCR text under ${read.cache} (tess/*.txt, vision/*.txt)`),
    ...[read.turns.turns]
      .filter((turns) => turns === 0)
      .map(() => `cannot read: no page's lines under ${read.cache} (png/*.png for tsv/*.tsv)`),
  ];
  return {
    title: "the page's furniture",
    ok: leftovers.length === 0 && lacking.length === 0,
    lines: [
      ...lacking,
      `pages read ${String(read.pages)}; page turns with two body lines on the page ${String(read.turns.turns)}: compared ${String(read.turns.compared)}, passed by class ${read.turns.passed.map((entry) => `${entry.name} ${String(entry.pages.length)}`).join(', ')}, not read ${String(read.turns.notRead)}`,
      ...read.turns.passed.map(
        (entry) =>
          `  passed, ${entry.name}: ${entry.pages.map((page) => `p.${String(page)}`).join(' ')}`,
      ),
      ...leftoverLines(leftovers),
    ],
  };
};

/** The page turns read from the page's lines, and what they find. */
export interface PageTurns {
  readonly turns: number;
  readonly compared: number;
  readonly passed: readonly { readonly name: TurnClass; readonly pages: readonly number[] }[];
  readonly notRead: number;
  readonly leftovers: readonly Leftover[];
}

/** A page turn the page prints otherwise than the book, which the page
 *  keys as its own exception: the page, the kind, and what the look saw. */
export interface TurnKey {
  readonly page: number;
  readonly kind:
    | 'break at a flush line'
    | 'run-on at a set-off line'
    | 'break off its line'
    | 'page turn not read';
  readonly saw: string;
}

/** The kinds a page turn the check cannot compare is passed by: a page
 *  opening on a reading's title, a table or a diagram, and a question
 *  whose number OCR read apart from its line (the number in a column of
 *  its own, so the line's edge is the text's). */
export type TurnClass = 'heading' | 'table' | 'diagram' | 'number apart';

const TURN_CLASSES: readonly TurnClass[] = ['heading', 'table', 'diagram', 'number apart'];

/** The class a page's opening paragraph passes its turn by: a reading's
 *  title, a diagram, a table; none for prose. */
const classOf = (opening: StoredText, page: number): TurnClass | 'none' => {
  if (opening.heading) return 'heading';
  if (opening.page !== page) return 'none';
  if (/^diagram of\b/i.test(opening.text)) return 'diagram';
  if (opening.table === true || /[\t\n]/.test(opening.text)) return 'table';
  return 'none';
};

/** Where a line's letters stand in a run of letters: the offset most of
 *  its ten-letter pieces agree on (two at least), so a word OCR misread at
 *  the line's start ("Nore." for "Note.", "to." for "10.") still places
 *  it, the one nearest `near` among equals; none when no two pieces
 *  agree. */
const placeIn = (stream: string, line: string, near = 0): number => {
  const votes = new Map<number, number>();
  for (let from = 0; from + 10 <= line.length; from += 2) {
    const piece = line.slice(from, from + 10);
    for (let at = stream.indexOf(piece); at >= 0; at = stream.indexOf(piece, at + 1))
      votes.set(at - from, (votes.get(at - from) ?? 0) + 1);
  }
  const best = [...votes.entries()]
    .filter(([, count]) => count >= 2)
    .toSorted(
      (left, right) => right[1] - left[1] || Math.abs(left[0] - near) - Math.abs(right[0] - near),
    )[0];
  return best?.[0] ?? -1;
};

/** How the book meets each page turn against the page: a paragraph the
 *  book breaks where the page's first body line stands flush with its
 *  second (the page runs on), runs on where the page sets the first line
 *  off (hanging out or indented: a new paragraph), or breaks inside the
 *  page's first line (a break off its place). The page's first line is
 *  placed in the paragraphs of its page and the three before by its
 *  letters; the book breaks there when a paragraph starts within three
 *  letters of it. A turn passed by a class (`TurnClass`) is counted by
 *  name; a turn whose line cannot be placed is a finding, "page turn not
 *  read". A keyed turn is the page's exception; a key that matches no
 *  finding is itself one. */
export const pageTurnsOf = (
  paragraphs: readonly StoredText[],
  linesOf: (page: number) => readonly PlacedLine[],
  keys: readonly TurnKey[] = [],
): PageTurns => {
  const numbers = paragraphs.map((paragraph) => paragraph.page);
  const pages = Array.from(
    { length: Math.max(0, Math.max(...numbers) - Math.min(...numbers) + 1) },
    (_, step) => Math.min(...numbers) + step,
  );
  const read = pages.flatMap(
    (
      page,
    ): { page: number; outcome: TurnClass | TurnKey['kind'] | 'as printed'; text: string }[] => {
      const [first, second] = bodyOf(linesOf(page));
      const at = paragraphs.findIndex((paragraph) => paragraph.page >= page);
      const opening = paragraphs[at];
      if (!first || !second || at < 1 || !opening) return [];
      const shown = first.text.trim().slice(0, 50);
      const passed = classOf(opening, page);
      if (passed !== 'none') return [{ page, outcome: passed, text: shown }];
      const from = Math.max(
        0,
        paragraphs.findIndex((paragraph) => paragraph.page >= page - 3),
      );
      const to = paragraphs.findLastIndex((paragraph) => paragraph.page <= page) + 1;
      const window = paragraphs.slice(from, to);
      const starts = window.map((_, index) =>
        window
          .slice(0, index)
          .reduce((sum, paragraph) => sum + lettersLow(paragraph.text).length, 0),
      );
      const stream = window.map((paragraph) => lettersLow(paragraph.text)).join('');
      const line = lettersLow(first.text);
      const place = placeIn(stream, line);
      if (place < 0) return [{ page, outcome: 'page turn not read', text: shown }];
      const near = starts.findIndex((start) => Math.abs(start - place) <= 3);
      const last = bodyOf(linesOf(page - 1)).at(-1);
      const before = placeIn(
        stream.slice(0, place),
        lettersLow(last?.text ?? ''),
        place - lettersLow(last?.text ?? '').length,
      );
      const inside = starts.findIndex(
        (start) =>
          (start - place > 3 && start - place < line.length - 3) ||
          (before >= 0 && start - before > 3 && place - start > 3),
      );
      const setOff = standsOff(first, second);
      const starting = window[near];
      if (
        starting &&
        /^\d{1,3}\s?\./.test(starting.text) &&
        !/^[\W_]*(?:\d{1,3}|[a-z\d]{1,3}[.,-])/.test(first.text)
      )
        return [{ page, outcome: 'number apart', text: shown }];
      if (inside >= 0) return [{ page, outcome: 'break off its line', text: shown }];
      if (starting && !setOff) return [{ page, outcome: 'break at a flush line', text: shown }];
      if (!starting && setOff) return [{ page, outcome: 'run-on at a set-off line', text: shown }];
      return [{ page, outcome: 'as printed', text: shown }];
    },
  );
  const isClass = (outcome: string): outcome is TurnClass =>
    TURN_CLASSES.some((name) => name === outcome);
  const found = read.flatMap((entry): { page: number; kind: TurnKey['kind']; text: string }[] => {
    const { outcome } = entry;
    if (outcome === 'as printed' || isClass(outcome)) return [];
    return [{ page: entry.page, kind: outcome, text: entry.text }];
  });
  const keyed = (entry: { page: number; kind: TurnKey['kind'] }) =>
    keys.some((key) => key.page === entry.page && key.kind === entry.kind);
  const unused = keys.filter(
    (key) => !found.some((entry) => entry.page === key.page && entry.kind === key.kind),
  );
  return {
    turns: read.length,
    compared: read.filter(
      (entry) => !isClass(entry.outcome) && entry.outcome !== 'page turn not read',
    ).length,
    passed: TURN_CLASSES.map((name) => ({
      name,
      pages: read.filter((entry) => entry.outcome === name).map((entry) => entry.page),
    })),
    notRead: found.filter((entry) => entry.kind === 'page turn not read').length,
    leftovers: [
      ...found.filter((entry) => !keyed(entry)),
      ...unused.map((key) => ({
        page: key.page,
        kind: key.kind,
        text: `a key no turn matches: ${key.saw}`,
      })),
    ],
  };
};

/** The words OCR misread that the page's other readings settle, left in
 *  the text: a word no English the book knows holds (on one page alone,
 *  none of the KJV's) that two or more and most of the readings print as a
 *  word the book knows (`settleWords`). */
export const misreadWordsOf = (
  paragraphs: readonly {
    readonly page: number;
    readonly text: string;
    readonly heading: boolean;
  }[],
  readingsOf: (page: number) => readonly { readonly text: string; readonly next: string }[],
  kjvWords: ReadonlySet<string>,
): readonly Leftover[] => {
  const pages = new Map<string, Set<number>>();
  for (const paragraph of paragraphs)
    for (const word of paragraph.text.toLowerCase().match(/[a-z]+/g) ?? [])
      pages.set(word, (pages.get(word) ?? new Set<number>()).add(paragraph.page));
  const kjv = (word: string) => kjvWords.has(word.toLowerCase());
  return paragraphs
    .filter((paragraph) => !paragraph.heading && !paragraph.text.includes('\t'))
    .flatMap((paragraph) =>
      settleWords(
        paragraph.text,
        readingsOf(paragraph.page).map((reading) => `${reading.text}\n${reading.next}`),
        (word) => !kjv(word) && pages.get(word.toLowerCase())?.size === 1,
        (word) => kjv(word) || pages.has(word.toLowerCase()),
      ).settled.map((word) => ({
        page: paragraph.page,
        kind: 'misread word' as const,
        text: `${word.from} → ${word.to}`,
      })),
    );
};

/** The leftovers' lines: a count of each kind and every one with its page. */
export const leftoverLines = (leftovers: readonly Leftover[]): readonly string[] => [
  `the page's furniture left in the text: ${String(leftovers.length)} (${(['page number', 'running head', 'doubled question number', 'lone book name', 'headpiece', 'headpiece joined', 'break at a flush line', 'run-on at a set-off line', 'break off its line', 'page turn not read', 'citation alone', 'chart garble', 'stray mark', 'misread word', 'answer under the question before', 'opens lower case', 'ends unfinished', 'answer that asks', 'repeats the paragraph before', 'answer opening lost', 'break at the indent', 'run-on at the indent', 'ornament before the first answer', 'repeats the question before', 'question number repeats or goes back', 'structure key unused'] as const).map((kind) => `${kind} ${String(leftovers.filter((found) => found.kind === kind).length)}`).join(', ')})`,
  ...leftovers.map((found) => `  p.${String(found.page)} ${found.kind}: ${found.text}`),
];

/** Point 2: the readings, each with its title and questions, and every break
 *  in a reading's numbers with what explains it. */
export const structurePoint = (
  book: BuiltBook,
  notReadings: ReadonlySet<string>,
  prose: ReadonlyMap<string, string>,
  keys: readonly StructureKey[] = [],
  page: PageFindings = { leftovers: [], lines: [] },
): Point => {
  const readings = book.readings.filter((reading) => !notReadings.has(reading.title));
  const headings = new Set(
    book.paragraphs
      .filter((paragraph) => paragraph.kind === 'heading')
      .map((paragraph) => paragraph.text),
  );
  const untitled = readings.filter((reading) => !headings.has(reading.title));
  const noQuestions = readings.filter(
    (reading) => reading.questions === 0 && !prose.has(reading.title),
  );
  const proseFound = readings.filter(
    (reading) => reading.questions === 0 && prose.has(reading.title),
  );
  const open = book.breaks.filter((found) => found.by === 'open');
  const unused = [
    ...book.unusedFixes.map((fix) => `  unused text fix p.${String(fix.page)}: ${fix.wrong}`),
    ...book.unusedLines.map((fix) => `  unused line fix p.${String(fix.page)}: ${fix.wrong}`),
    ...book.unusedLooks.map((look) => `  unused ${look}`),
  ];
  const by = (kind: string) => book.breaks.filter((found) => found.by === kind).length;
  const questions = readings.reduce((sum, reading) => sum + reading.questions, 0);
  const cut = cutQuestions(book.paragraphs);
  const odd = book.paragraphs.flatMap((paragraph) =>
    outsideAlphabet(paragraph.text).map((token) => ({
      page: paragraph.page,
      kind: paragraph.kind,
      token,
    })),
  );
  const oddInQuestions = odd.filter((found) => found.kind === 'question');
  const leftovers = structureKeyed(
    [
      ...leftoversOf(
        book.paragraphs.map((paragraph) => ({
          ...paragraph,
          heading: paragraph.kind === 'heading',
        })),
      ),
      ...page.leftovers,
    ],
    keys,
  );
  return {
    title: 'structure',
    ok:
      readings.length === 162 &&
      untitled.length === 0 &&
      noQuestions.length === 0 &&
      proseFound.length === prose.size &&
      open.length === 0 &&
      unused.length === 0 &&
      cut.length === 0 &&
      leftovers.length === 0,
    lines: [
      `${String(readings.length)} readings (the title page: "one hundred and sixty-two readings"), each headed by its title from the contents; ${String(untitled.length)} without one`,
      `${String(questions)} questions (the title page: "over twenty-eight hundred"); ${String(noQuestions.length)} readings without a question but the prose ones (${String(proseFound.length)} of ${String(prose.size)})`,
      ...proseFound.map(
        (reading) =>
          `  prose p.${String(reading.page)} ${reading.title}: ${prose.get(reading.title) ?? ''}`,
      ),
      `titles found on the page: ${String(readings.filter((reading) => reading.titleFound).length)}; placed by the contents' page: ${String(readings.filter((reading) => !reading.titleFound).length)}`,
      `question numbers corrected: ${String(book.fixes.length)} (${String(book.fixes.filter((fix) => fix.by === 'hint').length)} by another reading's number, ${String(book.fixes.filter((fix) => fix.by === 'sequence').length)} by the sequence)`,
      `breaks in the numbers: ${String(book.breaks.length)}; explained as not a question ${String(by('not-a-question'))}, by a look at the page ${String(by('look'))}; unexplained ${String(open.length)}`,
      ...book.breaks.map(
        (found) =>
          `  p.${String(found.page)} ${found.kind} "${found.printed}" (expected ${String(found.expected)}): ${found.by}: ${found.explanation || found.text}`,
      ),
      `paragraphs left out as lettering from the page's art and margins: ${String(book.dropped.length)} (${(['headpiece', 'running head', 'speckle'] as const).map((kind) => `${kind} ${String(book.dropped.filter((found) => found.kind === kind).length)}`).join(', ')})`,
      ...book.dropped.map(
        (found) => `  p.${String(found.page)} ${found.kind}: ${found.text.slice(0, 70)}`,
      ),
      `fixes and looks from the page images: ${String(TEXT_FIXES.length + LINE_FIXES.length + CITATION_LOOKS.length + BREAK_LOOKS.length + MISMATCH_LOOKS.length + PAGE_READS.length + UNREAD_LOOKS.length)}, unused ${String(unused.length)}`,
      ...unused,
      `questions cut in two (no mark to end them, or an inline answer stopped mid-word, before an answer in lower case or with no citation): ${String(cut.length)}`,
      ...cut.map(
        (found) =>
          `  p.${String(found.page)} ${found.question.slice(-60)} | ${found.answer.slice(0, 60)}`,
      ),
      `tokens outside the book's alphabet (letters, digits and its punctuation; a quotation mark inside a word): ${String(odd.length)}, ${String(oddInQuestions.length)} of them in questions, each left after the other readings settled the rest (all listed in alphabet.md)`,
      ...oddInQuestions.map((found) => `  p.${String(found.page)} ${found.token}`),
      ...page.lines,
      ...leftoverLines(leftovers),
    ],
  };
};

const RULES: readonly Rule[] = ['agreed', 'words', 'vote', 'look', 'open'];

/** Point 3: every citation a verse of the KJV, the rule that settled each,
 *  and the quotations whose words do not match their verse. */
export const referencesPoint = (input: {
  readonly book: BuiltBook;
  readonly links: readonly {
    readonly book: number;
    readonly chapter: number;
    readonly verse: number;
  }[];
  readonly verseExists: (book: number, chapter: number, verse: number) => boolean;
  readonly unread: readonly { readonly refCode: string; readonly printed: string }[];
}): Point => {
  const missing = input.links.filter(
    (link) => !input.verseExists(link.book, link.chapter, link.verse),
  );
  const counts = RULES.map(
    (rule) =>
      `${rule} ${String(input.book.settlements.filter((settled) => settled.rule === rule).length)}`,
  );
  const open = input.book.settlements.filter((settled) => settled.rule === 'open');
  const unexplained = input.book.mismatches.filter((mismatch) => mismatch.explanation.length === 0);
  const unreadPage = (refCode: string) => Number(refCode.split(' ')[1]?.split('.')[0]);
  const lookOf = (entry: { readonly refCode: string; readonly printed: string }) =>
    UNREAD_LOOKS.find(
      (look) => look.page === unreadPage(entry.refCode) && look.printed === entry.printed,
    );
  const unreadOpen = input.unread.filter((entry) => !lookOf(entry));
  const rowKey = (row: SettledRow) => `p.${String(row.page)} ${row.from} → ${row.to}`;
  const made = new Set(input.book.settledWords.map(rowKey));
  const listed = new Set(SETTLED_WORDS.map(rowKey));
  const unlisted = [...made].filter((key) => !listed.has(key));
  const unmade = [...listed].filter((key) => !made.has(key));
  const unreadUnused = UNREAD_LOOKS.filter(
    (look) => !input.unread.some((entry) => lookOf(entry) === look),
  );
  return {
    title: 'references',
    ok:
      missing.length === 0 &&
      open.length === 0 &&
      unexplained.length === 0 &&
      unreadOpen.length === 0 &&
      unreadUnused.length === 0 &&
      unlisted.length === 0 &&
      unmade.length === 0,
    lines: [
      `${String(input.links.length)} verse links; ${String(missing.length)} name no KJV verse in bible.db`,
      ...missing.map(
        (link) => `  missing ${String(link.book)} ${String(link.chapter)}:${String(link.verse)}`,
      ),
      `citations the parser could not read: ${String(input.unread.length)}, unexplained ${String(unreadOpen.length)}`,
      ...input.unread.map(
        (entry) =>
          `  unread ${entry.refCode}: ${entry.printed}: ${lookOf(entry)?.saw ?? 'UNEXPLAINED'}`,
      ),
      ...unreadUnused.map((look) => `  unused unread look p.${String(look.page)}: ${look.printed}`),
      `citations settled, by rule: ${counts.join(', ')} (agreed: every reading the same; words: the quoted words fit that verse; vote: three or more readings, two ahead; look: the page image)`,
      `settled by agreed alone, no quotation of four words or more before them to hold against the verse: ${String(input.book.settlements.filter((settled) => settled.rule === 'agreed' && !settled.quoted).length)}; tesseract lost and another reading put in (an edit over its garbled print, held by the citation check, point 6): ${String(input.book.settlements.filter((settled) => settled.read === '' && settled.chosen !== '').length)}`,
      ...open.map(
        (settled) =>
          `  open p.${String(settled.page)} "${settled.read}": ${settled.readings.join(' ; ')}`,
      ),
      `words of Scripture quotations OCR misread and set to the verse's word (no KJV word; the KJV word the cited verses print at its place, a letter or two from it, no shorter, that another reading prints, unless both readings print the token alike; in the page's case): ${String(input.book.quoteFixes.length)}`,
      `words no English the book knows holds (on one page of the book alone, none of the KJV's), set to the word two or more and most of the page's other readings print, a word the book knows: ${String(input.book.settledWords.length)}`,
      ...input.book.settledWords.map(
        (word) => `  p.${String(word.page)} ${word.from} → ${word.to}`,
      ),
      `settlements settled-words.ts, the furniture check's list, lacks: ${String(unlisted.length)}; lists and the build no longer makes: ${String(unmade.length)}`,
      ...[...unlisted, ...unmade].map((key) => `  ${key}`),
      `quotations whose words do not match the cited verse: ${String(input.book.mismatches.length)}, unexplained ${String(unexplained.length)}`,
      ...input.book.mismatches.map(
        (mismatch) =>
          `  p.${String(mismatch.page)} ${mismatch.cited} (${mismatch.score.toFixed(2)}): ${mismatch.explanation || 'UNEXPLAINED'}`,
      ),
    ],
  };
};

/** What two readings of a book's link rows disagree on, empty when each printed
 *  the count the other did and as many as it stored, and both stored the same
 *  rows in the same order, each as often. */
const linkRowsApart = (added: LinkRows, relinked: LinkRows): readonly string[] => {
  const only = (own: LinkRows, other: LinkRows, name: string) => {
    const left = Map.groupBy(other.rows, (row) => row);
    return own.rows
      .filter((row) => Option.isNone(Option.fromUndefinedOr(left.get(row)?.pop())))
      .map((row) => `${row} (${name} only)`);
  };
  const when = (apart: boolean, line: string) =>
    Option.toArray(Option.liftPredicate(line, () => apart));
  const surplus = [...only(added, relinked, 'the add'), ...only(relinked, added, 'the relink')];
  const reordered =
    surplus.length === 0 && added.rows.some((row, index) => row !== relinked.rows[index]);
  return [
    ...when(added.reported !== relinked.reported, 'the printed counts differ'),
    ...when(added.reported !== added.rows.length, `the add stored ${String(added.rows.length)}`),
    ...when(
      relinked.reported !== relinked.rows.length,
      `the relink stored ${String(relinked.rows.length)}`,
    ),
    ...surplus,
    ...when(reordered, 'the same rows in another order'),
  ];
};

/** Point 4: the rows in BRHC99's shape, and the link rows the add stored the
 *  same rows a relink stores. */
export const rowsPoint = (input: {
  readonly db: Database;
  readonly code: string;
  readonly added: LinkRows;
  readonly relinked: LinkRows;
  readonly paragraphs: number;
}): Point => {
  const book = input.db
    .query<
      {
        book_id: number;
        book_author: string;
        book_type: string;
        section: string;
        paragraph_count: number;
      },
      [string]
    >(
      'SELECT book_id, book_author, book_type, section, paragraph_count FROM books WHERE book_code = ?',
    )
    .get(input.code);
  const local = input.db
    .query<{ year: number }, [string]>('SELECT year FROM local_books WHERE book_code = ?')
    .get(input.code);
  if (!book || !local)
    return { title: 'shape', ok: false, lines: [`${input.code} is not in the scratch database`] };
  const rows = input.db
    .query<
      {
        ref_code: string;
        para_id: string;
        refcode_short: string;
        element_type: string;
        puborder: number;
        nodes_json: string;
      },
      [number]
    >(
      'SELECT ref_code, para_id, refcode_short, element_type, puborder, nodes_json FROM paragraphs WHERE book_id = ? ORDER BY puborder',
    )
    .all(book.book_id);
  const shortCode = new RegExp(`^${input.code} \\d+(\\.\\d+)?$`);
  const badRef = rows.filter(
    (row) =>
      row.ref_code !== row.para_id ||
      row.ref_code !== `${String(book.book_id)}.${String(row.puborder)}`,
  );
  const badShort = rows.filter((row) => !shortCode.test(row.refcode_short));
  const types = [...new Set(rows.map((row) => row.element_type))].toSorted();
  const scripture = rows.filter((row) => row.nodes_json.includes('"ScriptureRef"')).length;
  const platform = input.db
    .query<{ element_type: string }, [string]>(
      'SELECT DISTINCT element_type FROM paragraphs WHERE book_id = (SELECT book_id FROM books WHERE book_code = ?) ORDER BY 1',
    )
    .all('BRHC99')
    .map((row) => row.element_type);
  const apart = linkRowsApart(input.added, input.relinked);
  const ok =
    book.book_id >= 900_000_000 &&
    local.year === 1889 &&
    rows.length === input.paragraphs &&
    book.paragraph_count === rows.length &&
    badRef.length === 0 &&
    badShort.length === 0 &&
    types.every((type) => ['h1', 'h2', 'h3', 'p', 'table'].includes(type)) &&
    apart.length === 0;
  return {
    title: 'shape',
    ok,
    lines: [
      `book ${input.code} id ${String(book.book_id)} (local range from 900,000,000), author "${book.book_author}", year ${String(local.year)}, type ${book.book_type}, shelf ${book.section}, ${String(book.paragraph_count)} paragraphs`,
      `ref_code = para_id = <id>.<order>: ${String(rows.length - badRef.length)}/${String(rows.length)}; refcode_short "${input.code} <page>[.<n>]": ${String(rows.length - badShort.length)}/${String(rows.length)}`,
      `element types ${types.join(', ')} (BRHC99: ${platform.join(', ') || 'not in this database'}); ${String(scripture)} paragraphs carry Scripture as linked nodes`,
      `link rows: the add ${String(input.added.reported)}, manna egw relink ${String(input.relinked.reported)}: ${said(apart.length === 0, 'equal', `DIFFERENT, ${String(apart.length)}: ${apart.slice(0, 5).join('; ')}`)}`,
    ],
  };
};

/** The years the book may print and the OCR artefacts that read as later
 *  ones: "1998" is 1798 (the papacy's wound, Rev. 13), "1970" a library's
 *  stamp in copy B. */
export const KNOWN_YEAR_ARTEFACTS: ReadonlyMap<string, string> = new Map([
  ['1998', 'OCR of "1798"'],
  ['1970', "copy B's library stamp"],
]);

/** Point 5: no year after 1889 in the text but the named artefacts. */
export const pioneerPoint = (paragraphs: readonly LocalParagraph[]): Point => {
  const later = paragraphs.flatMap((paragraph) =>
    [...paragraph.text.matchAll(/(?<![\d,.$£:])(1[89]\d\d|20\d\d)(?![\d,])/g)]
      .map((match) => match[1] ?? '')
      .filter((year) => Number(year) > 1889)
      .map((year) => ({ page: paragraph.page, year, around: paragraph.text })),
  );
  const unknown = later.filter((entry) => !KNOWN_YEAR_ARTEFACTS.has(entry.year));
  return {
    title: 'pioneer line',
    ok: unknown.length === 0,
    lines: [
      `years after 1889 in the text: ${String(later.length)}, every one a named artefact: ${said(unknown.length === 0, 'yes', 'NO')}`,
      ...later.map(
        (entry) =>
          `  p.${String(entry.page)} ${entry.year}: ${KNOWN_YEAR_ARTEFACTS.get(entry.year) ?? 'UNNAMED'}`,
      ),
    ],
  };
};

/** The seeded sample of questions with the references their answers cite. */
export const questionSample = (
  paragraphs: readonly LocalParagraph[],
  shortCodes: readonly string[],
  count: number,
): string => {
  const questions = paragraphs
    .map((paragraph, index) => ({ paragraph, index }))
    .filter((entry) => entry.paragraph.kind === 'question')
    .map((entry) => entry.index);
  const rows = sampleOf(questions, count, 1889).map((index) => {
    const question = paragraphs[index];
    const answers: LocalParagraph[] = [];
    for (
      let at = index + 1;
      at < paragraphs.length &&
      paragraphs[at]?.kind !== 'question' &&
      paragraphs[at]?.kind !== 'heading';
      at += 1
    ) {
      const next = paragraphs[at];
      if (next?.kind === 'answer') answers.push(next);
    }
    const cited = answers.flatMap((answer) =>
      readCitations(
        answer.text,
        Option.flatMap(Option.fromUndefinedOr(answer.place), placeOf),
        [],
        noBible,
      ).citations.map((citation) => citation.printed),
    );
    return `| ${String(question?.page ?? 0)} | ${shortCodes[index] ?? ''} | ${(question?.text ?? '').replaceAll('|', '/')} | ${cited.join('; ')} |`;
  });
  return [
    '# BRHC89: a seeded sample of 60 questions',
    '',
    'Drawn with seed 1889 by `bun run br1889 --check`; hold each against the scan at its printed page.',
    '',
    '| page | ref | question | its answer cites |',
    '| --- | --- | --- | --- |',
    ...rows,
    '',
  ].join('\n');
};

/** The seeded sample of settled citations: `count` settled by vote and
 *  `count` by a look, each with the readings and its crop of the page. */
export const settledSample = (
  settlements: readonly Settlement[],
  cropOf: (settled: Settlement) => string,
  count: number,
): string => {
  const lines = (rule: Rule) =>
    sampleOf(
      settlements.filter((settled) => settled.rule === rule),
      count,
      1889,
    ).map(
      (settled) =>
        `| ${String(settled.page)} | ${settled.read || '(none)'} | ${settled.chosen || '(none)'} | ${settled.readings.join('; ').replaceAll('|', '/')} | ${settled.evidence.replaceAll('|', '/')} | ${cropOf(settled)} |`,
    );
  const head = [
    '| page | tesseract read | settled as | the readings | why | crop |',
    '| --- | --- | --- | --- | --- | --- |',
  ];
  return [
    '# BRHC89: a seeded sample of settled citations',
    '',
    'Drawn with seed 1889. Each crop is the band of the page image around the citation.',
    '',
    `## Settled by vote (${String(count)})`,
    '',
    ...head,
    ...lines('vote'),
    '',
    `## Settled by a look at the page (${String(count)})`,
    '',
    ...head,
    ...lines('look'),
    '',
  ].join('\n');
};
