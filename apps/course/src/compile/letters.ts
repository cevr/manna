/* oxlint-disable effect/noNullish -- a reader of text: a lookup answers undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
/**
 * The small letters that tie a word of a text to its note in the margin, as a study Bible sets them.
 * A word explained and a note the book prints share one run of letters, which begins again at `a`
 * under each heading.
 */
import { Effect, Option, Predicate } from 'effect';

import type { Block, Run } from '../content/schema.ts';
import { glossOf, set } from './links.ts';
import { explainedOnce } from './once.ts';
import { type Line, refuse } from './source.ts';

type Glossed = Extract<Block, { readonly _tag: 'Words' | 'Quote' }>;
type Gloss = Glossed['gloss'];
type Runs = ReadonlyArray<Run>;

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

/** The `at`th letter, from 0: `a` to `z`, then `aa`. */
export const letterOf = (at: number): string =>
  [
    ...[Math.floor(at / ALPHABET.length)].filter((more) => more > 0).map((n) => letterOf(n - 1)),
    ALPHABET[at % ALPHABET.length],
  ].join('');

export const isGlossed = Predicate.or(Predicate.isTagged('Words'), Predicate.isTagged('Quote'));

const printedOf = (run: Run) => `${run.before ?? ''}${run.text}${run.after ?? ''}`;

/** Where the first of the words `term` explains ends in `text`: any of them, as `Thou, thee, thine` names three. */
const endOf = (text: string, term: string): Option.Option<number> => {
  const places = set(term)
    .split(', ')
    .flatMap((word) => {
      const own = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const found = new RegExp(`(?<![\\p{L}\\d])${own}(?![\\p{L}\\d])`, 'iu').exec(text);
      return [found?.index ?? []].flat().map((from) => ({ from, end: from + word.length }));
    });
  return Option.map(
    Option.fromUndefinedOr(places.toSorted((a, b) => a.from - b.from)[0]),
    ({ end }) => end,
  );
};

/** `runs` with a mark set `end` letters in: inside plain words, and after a link that holds the place. */
const markedAt = (runs: Runs, end: number): Runs => {
  const ends = runs.map(
    (_, at) =>
      runs
        .slice(0, at + 1)
        .map(printedOf)
        .join('').length,
  );
  const at = ends.findIndex((each) => each >= end);
  const run = runs[at];
  const mark: Run = { text: '', letter: '' };
  if (run === undefined) return [...runs, mark];
  const cut = end - (ends[at] ?? 0) + run.text.length;
  if (run.link !== undefined || cut === run.text.length) return runs.toSpliced(at + 1, 0, mark);
  return runs.toSpliced(at, 1, { ...run, text: run.text.slice(0, cut) }, mark, {
    ...run,
    text: run.text.slice(cut),
  });
};

/** A block with a mark after each word its margin explains, its notes in the order of their words. */
const marked = Effect.fn('letters.marked')(function* (
  block: Block,
  lineOf: (term: string) => Line,
) {
  if (!isGlossed(block)) return block;
  const text = block.runs.map(printedOf).join('');
  const notes = yield* Effect.forEach(block.gloss, (note) =>
    Option.match(endOf(text, note.term), {
      onNone: () =>
        refuse(lineOf(note.term), `the note on "${note.term}" explains no word of its paragraph`),
      onSome: (end) => Effect.succeed({ note, end }),
    }),
  );
  const inOrder = notes.toSorted((a, b) => a.end - b.end);
  const twice = inOrder.find(({ end }, at) => inOrder[at - 1]?.end === end);
  if (twice !== undefined)
    return yield* refuse(
      lineOf(twice.note.term),
      `the note on "${twice.note.term}" explains a word that has a note already`,
    );
  const own: Block = {
    ...block,
    runs: inOrder.reduceRight((runs, { end }) => markedAt(runs, end), block.runs),
    gloss: inOrder.map(({ note }): Gloss[number] => note),
  };
  return own;
});

/** `runs` with each printed note's mark against the word before it, the space between them after it. */
const hugged = (runs: Runs): Runs =>
  runs.map((run, at) => {
    const before = runs[at - 1];
    if (run.text === '') return run;
    const isSpaced = before?.aside !== undefined && /\s$/.test(runs[at - 2]?.text ?? '');
    const space = [' '].filter(() => isSpaced && !/^\s/.test(run.text)).join('');
    const isMarkNext = runs[at + 1]?.aside !== undefined;
    const text = [run.text, run.text.trimEnd()][Number(isMarkNext)] ?? run.text;
    return { ...run, text: `${space}${text}` };
  });

/** The blocks of a page with a letter on every mark and on the note it leads to. */
export const lettered = (blocks: ReadonlyArray<Block>): ReadonlyArray<Block> => {
  let next = 0;
  const inRuns = (runs: Runs): Runs =>
    hugged(runs).map((run) => {
      if (run.aside === undefined && run.letter === undefined) return run;
      next += 1;
      return { ...run, letter: letterOf(next - 1) };
    });
  return blocks.map((block): Block => {
    if (block._tag === 'Heading') next = 0;
    if (block._tag === 'Table') return { ...block, rows: block.rows.map((row) => row.map(inRuns)) };
    if (!isGlossed(block)) return block;
    const runs = inRuns(block.runs);
    const letters = runs.flatMap((run) => (run.aside === undefined && run.letter) || []);
    return {
      ...block,
      runs,
      gloss: block.gloss.map((note, at) => ({ ...note, letter: letters[at] ?? '' })),
    };
  });
};

/**
 * The blocks read from `lines`, each word their margins explain marked with the letter of its note.
 * A note whose word its paragraph does not hold, or that stands under no paragraph, is refused, and
 * so is a sentence that explains a word the margin explains.
 */
export const annotated = Effect.fn('letters.annotated')(function* (
  lines: ReadonlyArray<Line>,
  blocks: ReadonlyArray<Block>,
) {
  const written = lines.flatMap((line) =>
    Option.toArray(glossOf(line.text)).map(({ term }) => ({ line, term })),
  );
  const held = blocks
    .filter((block) => isGlossed(block))
    .flatMap((block) => block.gloss.map(({ term }) => term));
  const stray = written.find(({ term }, at) => held[at] !== term);
  if (stray !== undefined)
    return yield* refuse(stray.line, `the note on "${stray.term}" stands under no paragraph`);
  yield* explainedOnce(lines);
  const [first = { file: '', line: 1, text: '' }] = lines;
  const lineOf = (term: string) => written.find((each) => each.term === term)?.line ?? first;
  return lettered(yield* Effect.forEach(blocks, (block) => marked(block, lineOf)));
});
