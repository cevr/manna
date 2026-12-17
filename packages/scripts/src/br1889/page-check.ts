/**
 * The checks a built book's paragraphs answer against the page's lines and
 * against each other: a break the page's indent runs on (the indent audit),
 * the drop capital's art left before a reading's first answer, a question
 * copied as the paragraph under it, and a question number that repeats or
 * goes back inside a reading.
 */

import { Option } from 'effect';

import type { Leftover } from './check.ts';
import { indentAudit, ornamentOf, placeOf, type Held, type InkLine } from './indent.ts';

/** What the page checks find and what they read. */
export interface PageFindings {
  readonly leftovers: readonly Leftover[];
  readonly lines: readonly string[];
}

const lettersLow = (text: string): string => text.replace(/[^A-Za-z]/g, '').toLowerCase();

/** How many times a word must stand in the book to count as one of its
 *  words, not a misread mark. */
const WORD_USES = 20;

/** The book's words: each word its paragraphs use often enough. */
export const wordsOf = (held: readonly Held[]): ((word: string) => boolean) => {
  const counts = new Map<string, number>();
  for (const paragraph of held)
    for (const word of paragraph.text.toLowerCase().match(/[a-z]+/g) ?? [])
      counts.set(word, (counts.get(word) ?? 0) + 1);
  return (word) => (counts.get(word) ?? 0) >= WORD_USES;
};

/** The indent audit as findings: each pair it names a break at the
 *  indent, its counts and each pair it cannot place listed with why. */
export const indentFindings = (
  held: readonly Held[],
  placedOf: (page: number) => readonly InkLine[],
): PageFindings => {
  const audit = indentAudit(held, placedOf);
  const by = (why: string) => audit.passed.filter((pair) => pair.why.startsWith(why)).length;
  return {
    leftovers: audit.named.map((pair) => ({
      page: pair.page,
      kind: 'break at the indent',
      text: `${pair.after.slice(0, 40)} | after "${pair.before.slice(-30)}" (${pair.refs}): ${pair.why}`,
    })),
    lines: [
      `the page's indent: same-page pairs of answers, notes and prose placed on their page's lines ${String(audit.audited)}; one paragraph split in two ${String(audit.named.length)}; passed by an exception: a note ${String(by('a note'))}, a list row ${String(by('a list row'))}, the verse column or a centred line ${String(by('the verse column'))}; not placed ${String(audit.unplaced.length)}`,
      ...audit.unplaced.map(
        (pair) =>
          `  not placed ${pair.refs}: ${pair.why}: "${pair.before.slice(-24)}" | "${pair.after.slice(0, 24)}"`,
      ),
    ],
  };
};

/** How a reading's first answer opens against the line the page prints
 *  beside the drop capital. */
type FirstOutcome =
  | 'opens as the line, quoted'
  | 'opens as the line, unquoted'
  | 'carries a lead'
  | 'no line for the page'
  | 'line not found';

/** A reading's first answer on its first page, held against the TSV line
 *  beside the drop capital (the first line holding fourteen letters in a
 *  row of the answer's first twenty-six, else the line its opening letters
 *  place): the answer's text before the letters the
 *  line's own text opens with (past the art of the capital), quotation
 *  marks and an answer's dash aside, is a lead the capital left; a mark
 *  glued to the word ("“¥or") is a misread letter, the words' business. */
export const firstOutcome = (
  answer: string,
  lines: readonly InkLine[],
  isWord: (word: string) => boolean,
): readonly [FirstOutcome, string] => {
  if (lines.length === 0) return ['no line for the page', ''];
  const key = lettersLow(answer);
  const letters = lines.map((candidate) => lettersLow(candidate.text));
  const line = Option.orElse(
    Option.fromUndefinedOr(
      lines.find((_, at) =>
        Array.from({ length: 13 }, (__, skip) => skip).some((skip) =>
          (letters[at] ?? '').includes(key.slice(skip, skip + 14)),
        ),
      ),
    ),
    () =>
      Option.flatMap(
        placeOf(lines.length, 0, key.slice(0, 30), (at) => (letters[at] ?? '').slice(0, 40)),
        (at) => Option.fromUndefinedOr(lines[at]),
      ),
  );
  if (Option.isNone(line)) return ['line not found', ''];
  const text = line.value.text.trim();
  const opening = lettersLow(text.slice(ornamentOf(text, isWord).length)).slice(0, 8);
  const at = [...answer].findIndex(
    (char, index) => /[A-Za-z]/u.test(char) && lettersLow(answer.slice(index)).startsWith(opening),
  );
  const lead = answer.slice(0, Math.max(0, at)).replace(/[“‘"«»'*¢°’\s—–-]/gu, '');
  const glued = at > 0 && !/[\s“‘"«»'*¢°’—–-]/u.test(answer[at - 1] ?? '');
  if (lead.length > 0 && !glued) return ['carries a lead', answer.slice(0, at).trim()];
  if (/^[“‘"«*¢°']/u.test(answer)) return ['opens as the line, quoted', ''];
  return ['opens as the line, unquoted', ''];
};

/** Each reading's first answer on its first page held against the line
 *  beside the drop capital: a lead before its text is the capital's art. */
export const ornamentFindings = (
  held: readonly Held[],
  placedOf: (page: number) => readonly InkLine[],
  isWord: (word: string) => boolean,
): PageFindings => {
  const firsts = held.flatMap((heading, index) => {
    const question = held[index + 1];
    const answer = held[index + 2];
    if (heading.kind !== 'heading' || heading.level !== 2) return [];
    if (question?.kind !== 'question' || answer?.kind !== 'answer') return [];
    if (answer.page !== heading.page) return [];
    return [{ answer, outcome: firstOutcome(answer.text, placedOf(answer.page), isWord) }];
  });
  const count = (outcome: FirstOutcome) =>
    firsts.filter((first) => first.outcome[0] === outcome).length;
  const outcomes: readonly FirstOutcome[] = [
    'opens as the line, quoted',
    'opens as the line, unquoted',
    'carries a lead',
    'no line for the page',
    'line not found',
  ];
  return {
    leftovers: firsts
      .filter((first) => first.outcome[0] === 'carries a lead')
      .map((first) => ({
        page: first.answer.page,
        kind: 'ornament before the first answer',
        text: `${first.answer.text.slice(0, 40)} (lead "${first.outcome[1]}")`,
      })),
    lines: [
      `first answers on a reading's first page, held against the line beside the drop capital: ${String(firsts.length)}; ${outcomes.map((outcome) => `${outcome} ${String(count(outcome))}`).join(', ')}`,
      ...firsts
        .filter((first) => ['no line for the page', 'line not found'].includes(first.outcome[0]))
        .map(
          (first) =>
            `  ${first.outcome[0]} p.${String(first.answer.page)}: ${first.answer.text.slice(0, 30)}`,
        ),
    ],
  };
};

/** A paragraph's words after its question number and quotation marks. */
const asked = (text: string): string => lettersLow(text.replace(/^\s*\d{1,3}\s*[.,]\s*/u, ''));

/** A question's printed number, where it opens with one. */
const numberOf = (text: string): Option.Option<number> =>
  Option.map(Option.fromNullishOr(/^(\d{1,3})\s*[.,]/u.exec(text)?.[1]), Number);

/** A paragraph that repeats, after its number, the question before it (a
 *  question copied as its answer, with its number or its quotation marks),
 *  and a question number that repeats or goes back inside a reading. A
 *  reading's numbers restart at its title, a heading of level 2, and
 *  nowhere else. */
export const questionFindings = (held: readonly Held[]): PageFindings => {
  const copies = held.flatMap((paragraph, index) => {
    const before = held[index - 1];
    if (before?.kind !== 'question' || paragraph.kind === 'heading') return [];
    const words = asked(paragraph.text);
    if (words.length < 10 || words !== asked(before.text)) return [];
    return [
      {
        page: paragraph.page,
        kind: 'repeats the question before' as const,
        text: paragraph.text.slice(0, 60),
      },
    ];
  });
  let last = 0;
  const numbers: Leftover[] = [];
  for (const paragraph of held) {
    if (paragraph.kind === 'heading' && paragraph.level === 2) last = 0;
    if (paragraph.kind !== 'question') continue;
    const number = numberOf(paragraph.text);
    if (Option.isNone(number)) continue;
    if (number.value <= last)
      numbers.push({
        page: paragraph.page,
        kind: 'question number repeats or goes back',
        text: `${paragraph.text.slice(0, 50)} (after ${String(last)})`,
      });
    last = number.value;
  }
  return { leftovers: [...copies, ...numbers], lines: [] };
};

/** Every page check over a book's paragraphs. */
export const pageFindings = (
  held: readonly Held[],
  placedOf: (page: number) => readonly InkLine[],
): PageFindings => {
  const parts = [
    indentFindings(held, placedOf),
    ornamentFindings(held, placedOf, wordsOf(held)),
    questionFindings(held),
  ];
  return {
    leftovers: parts.flatMap((part) => part.leftovers),
    lines: parts.flatMap((part) => part.lines),
  };
};
