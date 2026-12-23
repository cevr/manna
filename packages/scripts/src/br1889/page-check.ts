/**
 * The checks a built book's paragraphs answer against the page's lines and
 * against each other: a break the page's indent runs on (the indent audit),
 * the drop capital's art left before a reading's first answer, a question
 * copied as the paragraph under it, and a question number that repeats or
 * goes back inside a reading.
 */

import { Option } from 'effect';
import {
  indentAudit,
  inkLinesOf,
  insideLines,
  type Held,
  type IndentKey,
  type InkLine,
} from './indent.ts';
import { HYMN_SIGNATURES, TEXT_FIXES } from './settled.ts';
import {
  firstWordOf,
  markVerse,
  verseBlocksOf,
  verseFindings,
  type VerseInk,
  type VerseWords,
} from './stanzas.ts';
import {
  type PageFindings,
  type FirstOutcome,
  firstOutcome,
  questionFindings,
  insideFindings,
} from './page-findings.ts';

/** How many times a word must stand in the book to count as one of its
 *  words, not a misread mark. */
const WORD_USES = 20;

/** The book's words: each word its paragraphs use often enough. */
const wordsOf = (held: readonly Held[]): ((word: string) => boolean) => {
  const counts = new Map<string, number>();
  for (const paragraph of held)
    for (const word of paragraph.text.toLowerCase().match(/[a-z]+/g) ?? [])
      counts.set(word, (counts.get(word) ?? 0) + 1);
  return (word) => (counts.get(word) ?? 0) >= WORD_USES;
};

/** The indent audit as findings: each pair it names a break at the
 *  indent, its counts and each pair it cannot place listed with why. */
const indentFindings = (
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

/** Each reading's first answer on its first page held against the line
 *  beside the drop capital: a lead before its text is the capital's art. */
const ornamentFindings = (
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

/** What the book's hymns are read against: its words used often, the
 *  first words a look at a page set, and the signatures the pages print. */
const verseWordsOf = (held: readonly Held[]): VerseWords => ({
  isWord: wordsOf(held),
  looked: (page, word) =>
    TEXT_FIXES.some((fix) => fix.page === page && firstWordOf(fix.right) === word),
  signatures: new Set(HYMN_SIGNATURES),
});

/** The book's blocks of verse read against the page: each fault named,
 *  and what the reading found and cannot see. */
const stanzaFindings = (
  held: readonly Held[],
  blocks: ReturnType<typeof verseBlocksOf>,
): PageFindings => {
  const read = verseFindings(held, blocks, verseWordsOf(held));
  const by = (fault: string) => read.findings.filter((finding) => finding.fault === fault).length;
  return {
    leftovers: read.findings.map((finding) => ({
      page: finding.page,
      kind: finding.fault,
      text: `${finding.line.slice(0, 40)} (${finding.ref})`,
    })),
    lines: [
      `blocks of verse on the page's lines ${String(blocks.length)}, stanzas ${String(blocks.reduce((sum, block) => sum + block.stanzas.length, 0))}, signed ${String(blocks.filter((block) => Option.isSome(block.author)).length)}; a stanza gap inside a paragraph ${String(by('a stanza gap inside a paragraph'))}, a paragraph break inside a stanza ${String(by('a paragraph break inside a stanza'))}, a hymn opening joined to prose ${String(by('a hymn opening joined to prose'))}, a hymn opening on no word ${String(by('a hymn opening on no word'))}, an author joined to a stanza ${String(by('an author joined to a stanza'))}, an author missing from the book ${String(by('an author missing from the book'))}, a signature the pages do not print ${String(by('a signature the pages do not print'))}; not read (a line the book does not hold) ${String(read.unread)}`,
    ],
  };
};

/** Every page check over a book's paragraphs, each line of a block of
 *  verse marked so the indent's rules pass it as verse. */
export const pageFindings = (
  held: readonly Held[],
  placedOf: (page: number) => readonly VerseInk[],
  keys: readonly IndentKey[],
): PageFindings => {
  const blocks = verseBlocksOf(held, placedOf);
  const marked = markVerse<InkLine>(blocks);
  const inkOf = (page: number) => marked(page, inkLinesOf(placedOf(page)));
  const parts = [
    indentFindings(held, inkOf),
    insideFindings(held, insideLines(held, inkOf), keys),
    ornamentFindings(held, inkOf, wordsOf(held)),
    questionFindings(held),
    stanzaFindings(held, blocks),
  ];
  return {
    leftovers: parts.flatMap((part) => part.leftovers),
    lines: parts.flatMap((part) => part.lines),
  };
};
