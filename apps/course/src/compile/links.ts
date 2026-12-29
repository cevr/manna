/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is turned to a default on the spot. */
/**
 * The marks a record is written with beyond Markdown's own, read and taken away again.
 *
 * - `[[note:babylon|Babylon]]` links the words after the bar to a note, a verse or a lesson, and
 *   `[[lesson:29]]` shows the lesson's number for want of words. A `^` before a link to a verse sets
 *   it as a footnote.
 * - `[[year:babylon-falls|538 B.C.]]` names a date, so that `garden/years.md` can draw what runs
 *   from it or to it; the words stand as they are.
 * - `[[page:20]]` is where that page of the printed book begins; the space after it is the
 *   mark's, so the words on either side read on.
 * - A line `^ Brass: a hard yellow metal` after a paragraph explains a word of it, in the margin.
 */
import { Option, Schema } from 'effect';

import { LinkKind, type Run, type Target } from '../content/schema.ts';

const MARK =
  /(\^?)\[\[(\w+):([\w-]+)(?:\|([^\]]+))?\]\](?:(?<=page:\d+\]\]) )?|\*\*([^*]+)\*\*|\*([^*]+)\*/g;

const GLOSS = /^\^ ([^:]+): (.+)$/;

/** `text` as it reads to whoever follows the work, with no link and no word explained; no line moves. */
export const withoutMarks = (text: string) =>
  text
    .replace(/^\^ .+$/gm, '')
    .replace(/\^?\[\[\w+:([\w-]+)(?:\|([^\]]+))?\]\]/g, (_, id: string, words = '') => words || id);

/** The word a gloss line explains and what it means. */
export const glossOf = (line: string) =>
  Option.map(Option.fromNullishOr(GLOSS.exec(line)), ([, term = '', means = '']) => ({
    term,
    means,
    letter: '',
  }));

const isLinkKind = Schema.is(LinkKind);

const runOf = (match: RegExpMatchArray): Run => {
  const [whole, footnote = '', kind = '', id = '', words = id, strong = '', em = ''] = match;
  if (strong !== '') return { text: strong, stress: 'strong' };
  if (em !== '') return { text: em, stress: 'em' };
  if (kind === 'page') return { text: '', page: Number(id) };
  if (kind === 'year') return { text: words };
  if (!isLinkKind(kind)) return { text: whole };
  const link: Run = { text: words, link: { kind, id } };
  if (footnote === '') return link;
  return { ...link, footnote: true };
};

/** Whether a run is a mark that has no words: a page, a line's end, the letter of a note. */
const isMark = (run: Run) =>
  run.page !== undefined ||
  run.turn !== undefined ||
  run.aside !== undefined ||
  run.letter !== undefined;

const OPENING = /[(“‘]+$/;
const CLOSING = /^[.,;:?!)”’]+/;

/** Moves the stops that touch a link from the words on either side of it onto the link. */
export const joined = (runs: ReadonlyArray<Run>): ReadonlyArray<Run> => {
  const isPlain = (run: Run | undefined): run is Run =>
    run !== undefined && run.link === undefined && !isMark(run);
  const taken = (run: Run | undefined, stops: RegExp) => {
    if (!isPlain(run) || run.stress !== undefined) return '';
    return stops.exec(run.text)?.[0] ?? '';
  };
  return runs
    .map((run, at): Run => {
      if (run.link === undefined && !isMark(run)) {
        const head = [taken(run, CLOSING)].filter(() => runs[at - 1]?.link !== undefined).join('');
        const rest = run.text.slice(head.length);
        const tail = [OPENING.exec(rest)?.[0] ?? '']
          .filter(() => runs[at + 1]?.link !== undefined && run.stress === undefined)
          .join('');
        return { ...run, text: rest.slice(0, rest.length - tail.length) };
      }
      if (run.link === undefined) return run;
      const before = taken(runs[at - 1], OPENING);
      const after = taken(runs[at + 1], CLOSING);
      return {
        ...run,
        ...Object.fromEntries([['before', before] as const].filter(([, stops]) => stops !== '')),
        ...Object.fromEntries([['after', after] as const].filter(([, stops]) => stops !== '')),
      };
    })
    .filter((run) => run.text !== '' || isMark(run));
};

/** A line's text in runs, each stop still where it was typed. */
export const looseRunsOf = (text: string): ReadonlyArray<Run> => {
  const marks = [...text.matchAll(MARK)];
  const ends = [0, ...marks.map((mark) => mark.index + mark[0].length)];
  return [
    ...marks.flatMap((mark, at): ReadonlyArray<Run> => [
      { text: text.slice(ends[at], mark.index) },
      runOf(mark),
    ]),
    { text: text.slice(ends.at(-1)) },
  ].filter((run) => run.text !== '' || run.page !== undefined);
};

/** A line's text in runs, the stops that touch a link kept on it. */
export const runsOf = (text: string) => joined(looseRunsOf(text));

/** The words of some runs, whole. */
export const wordsOf = (runs: ReadonlyArray<Run>) =>
  runs.map((run) => `${run.before ?? ''}${run.text}${run.after ?? ''}`).join('');

/** Everything some runs link to, in order, the links of their printed notes among them. */
export const targetsOf = (runs: ReadonlyArray<Run>): ReadonlyArray<Target> =>
  runs.flatMap((run) => [
    ...[run.link ?? []].flat(),
    ...(run.aside?.runs ?? []).flatMap((each) => each.link ?? []),
  ]);

const typeset = (text: string, after: string) => {
  const from = after.length;
  return `${after}${text}`
    .replace(/(\d)-(?=\d)/g, '$1–')
    .replace(/(^|[\s(—‘])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s(—“])'/g, '$1‘')
    .replace(/'/g, '’')
    .slice(from);
};

/** Plain typing as a book sets it: curled quotation marks, and a dash between two numbers. */
export const set = (text: string) => typeset(text, '');

/** Some runs set as `set` does, each knowing the letter before it. */
export const setRuns = (runs: ReadonlyArray<Run>): ReadonlyArray<Run> =>
  runs.map((run, at) => ({
    ...run,
    text: typeset(
      run.text,
      `${runs[at - 1]?.text ?? ''}${runs[at - 1]?.after ?? ''}${run.before ?? ''}`.slice(-1),
    ),
  }));
