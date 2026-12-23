import { Option } from 'effect';
import type { Leftover } from './check.ts';
import {
  inVerseColumn,
  LIST_ROW,
  ornamentOf,
  placeOf,
  runOnsOf,
  seamOf,
  type Held,
  type IndentKey,
  type InkLine,
  type InsideAudit,
} from './indent.ts';

/** What the page checks find and what they read. */
export interface PageFindings {
  readonly leftovers: readonly Leftover[];
  readonly lines: readonly string[];
}

const lettersLow = (text: string): string => text.replace(/[^A-Za-z]/g, '').toLowerCase();

/** How a reading's first answer opens against the line the page prints
 *  beside the drop capital. */
export type FirstOutcome =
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

/** The last token of a paragraph's text before a line inside it, where it
 *  is an opening quotation mark with another mark glued to it ("‘“", "'“")
 *  after a sentence's end: a seam's stray mark. */
const gluedMark = (before: string): Option.Option<string> =>
  Option.filter(
    Option.fromNullishOr(/(?<=[.?!”’]\s)(?:[‘'’`,.*«]+“|“[‘'’`]+)$/u.exec(before.trimEnd())?.[0]),
    (mark) => mark.length > 1,
  );

/** The lines inside paragraphs as findings: a line the page sets off as a
 *  paragraph's first (`setOff`, save a key), a note's opening inside a
 *  paragraph, and a stray mark glued to the opening quote at a line inside
 *  one; each key no line matches is unused. */
export const insideFindings = (
  held: readonly Held[],
  audit: InsideAudit,
  keys: readonly IndentKey[],
): PageFindings => {
  const runOns = runOnsOf(held, audit, keys);
  const keyed = (key: IndentKey) =>
    audit.lines.some((line) => key.page === line.page && line.from.startsWith(key.opening));
  const unexcused = audit.lines.filter(
    (line) => Option.isSome(line.meeting.continuation) && Option.isNone(seamOf(line.meeting)),
  );
  const listRows = unexcused.filter((line) => LIST_ROW.test(line.meeting.after.trim())).length;
  const verse = unexcused.filter(
    (line) => inVerseColumn(line.meeting.last) || inVerseColumn(line.meeting.next),
  ).length;
  const marks = audit.lines.flatMap((line) =>
    Option.match(gluedMark(line.meeting.before), {
      onNone: () => [],
      onSome: (mark) => [
        {
          page: line.page,
          kind: 'stray mark' as const,
          text: `${mark} ${line.from.slice(0, 24)} (${line.ref}): a mark glued to the opening quote at a line inside the paragraph`,
        },
      ],
    }),
  );
  return {
    leftovers: [
      ...runOns.map((runOn) => ({
        page: runOn.page,
        kind: 'run-on at the indent' as const,
        text: `${(held[runOn.index]?.text ?? '').slice(runOn.at, runOn.at + 40)} | after "${(held[runOn.index]?.text ?? '').slice(Math.max(0, runOn.at - 30), runOn.at).trim()}" (${runOn.ref}): ${runOn.why}`,
      })),
      ...marks,
      ...keys
        .filter((key) => !keyed(key))
        .map((key) => ({
          page: key.page,
          kind: 'structure key unused' as const,
          text: `${key.opening} (${key.saw})`,
        })),
    ],
    lines: [
      `the lines inside paragraphs: prose paragraphs placed on their page's lines ${String(audit.placed)}, lines inside them read ${String(audit.lines.length)}; run on where the page opens a paragraph ${String(runOns.length)} (set off at the indent ${String(runOns.filter((runOn) => runOn.why === 'set off at the indent').length)}, a note opens inside ${String(runOns.filter((runOn) => runOn.why === 'a note opens inside').length)}); kept by a key ${String(keys.length)}; passed by an exception: a list row ${String(listRows)}, the verse column or a centred line ${String(verse)}; not placed (paragraphs of more than 80 letters) ${String(audit.unplaced)}; not read: a reading's opening lines beside its drop capital`,
    ],
  };
};
