/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
import { Effect, Option, Predicate } from 'effect';

import type { Block, Run } from '../content/schema.ts';
import { glossOf, runsOf, set, setRuns, wordsOf } from './links.ts';
import { type Line, linesOf, refuse } from './source.ts';

/** A record's text cut in two: the fields it is headed with, and the lines under them. */
export const recordOf = Effect.fn('garden.record')(function* (file: string, text: string) {
  const lines = linesOf(file, text);
  const end = lines.findIndex((line, at) => at > 0 && line.text === '---');
  if (lines[0]?.text !== '---' || end < 0)
    return yield* refuse({ file, line: 1 }, 'the record should open with its fields between "---"');
  const head = lines.slice(1, end);
  /** A field the record may go without. */
  const maybe = (name: string) =>
    Option.map(
      Option.fromUndefinedOr(head.find((each) => each.text.startsWith(`${name}: `))),
      (line) => line.text.slice(name.length + 2).trim(),
    );
  const field = (name: string) =>
    Option.match(maybe(name), {
      onNone: () => refuse({ file, line: 1 }, `the record does not say its ${name}`),
      onSome: (said) => Effect.succeed(said),
    });
  return { field, maybe, body: lines.slice(end + 1) };
});

/** The lines between blank ones, together. */
const chunksOf = (lines: ReadonlyArray<Line>) =>
  lines.flatMap((line, at) => {
    if (line.text.trim() === '' || (lines[at - 1]?.text ?? '').trim() !== '') return [];
    const end = lines.findIndex((each, order) => order > at && each.text.trim() === '');
    return [
      lines.slice(
        at,
        [end, lines.length].find((each) => each >= 0),
      ),
    ];
  });

/** The name a heading or a printed reference goes by in an address. */
export const slugOf = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const REF = /\s*\{([^}]+)\}$/;

const cellsOf = (row: string) =>
  row
    .replace(/\[\[.*?\]\]/g, (link) => link.replaceAll('|', '\u0000'))
    .replace(/^\| | \|$/g, '')
    .split(' | ')
    .map((cell) => cell.replaceAll('\u0000', '|').trim());

/** How a record's words are read: as a book sets them, or exactly as they stand. */
type Reader = (text: string) => ReadonlyArray<Run>;

/** Words we typed ourselves, set as a book sets them. */
export const typed: Reader = (text) => setRuns(runsOf(text));

/** One chunk's block. */
const blockOf = (read: Reader, chunk: ReadonlyArray<Line>): Block => {
  const [first = '', ...rest] = chunk.map((line) => line.text);
  const whole = [first, ...rest].join(' ');
  const heading = /^## (.+)$/.exec(first)?.[1];
  if (heading !== undefined)
    return { _tag: 'Heading', id: slugOf(heading), text: wordsOf(read(heading)) };
  if (first.startsWith('> ')) {
    const lines = [first, ...rest].map((line) => line.replace(/^> ?/, ''));
    return {
      _tag: 'Quote',
      runs: read(lines.slice(0, -1).join(' ').replace(/^"|"$/g, '')),
      ref: set((lines.at(-1) ?? '').replace(/^\(|\)$/g, '')),
      gloss: [],
    };
  }
  if (first.startsWith('| '))
    return {
      _tag: 'Table',
      id: '',
      ref: '',
      head: cellsOf(first),
      rows: rest.slice(1).map((row) => cellsOf(row).map(read)),
    };
  if (/^\d+\. /.test(first))
    return {
      _tag: 'Numbered',
      items: [first, ...rest].map((line) => read(line.replace(/^\d+\. /, ''))),
    };
  if (first.startsWith('- '))
    return {
      _tag: 'Named',
      rows: [first, ...rest].map((line) => {
        const [name = '', ...said] = line.slice(2).split(': ');
        return { name, runs: read(said.join(': ')) };
      }),
    };
  const said = /^\*\*Say it back:\*\* (.+)$/.exec(whole)?.[1];
  if (said !== undefined) return { _tag: 'SayBack', runs: read(said) };
  const [, caption = '', address] = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(whole) ?? [];
  if (address !== undefined) return { _tag: 'Picture', address, caption: set(caption) };
  const ref = REF.exec(whole)?.[1] ?? '';
  return {
    _tag: 'Words',
    id: slugOf(ref),
    ref,
    runs: read(whole.replace(REF, '')),
    gloss: [],
  };
};

const isGlossed = Predicate.or(Predicate.isTagged('Words'), Predicate.isTagged('Quote'));

/** The lines of a record as the blocks a page is made of; words explained and a table's reference join the block before them. */
export const blocksOf = (
  lines: ReadonlyArray<Line>,
  read: Reader = typed,
): ReadonlyArray<Block> => {
  const blocks: Array<Block> = [];
  for (const chunk of chunksOf(lines)) {
    const last = blocks.at(-1);
    const gloss = chunk.flatMap((line) => Option.toArray(glossOf(line.text)));
    if (gloss.length > 0 && last !== undefined && isGlossed(last)) {
      blocks.splice(-1, 1, { ...last, gloss });
      continue;
    }
    const block = blockOf(read, chunk);
    if (last?._tag === 'Table' && block._tag === 'Words' && block.runs.length === 0)
      blocks.splice(-1, 1, { ...last, id: block.id, ref: block.ref });
    else blocks.push(block);
  }
  return blocks;
};

/** Every stretch of runs in a block, each a paragraph or a cell of its own. */
export const passagesOf = (block: Block): ReadonlyArray<ReadonlyArray<Run>> => {
  if (block._tag === 'Table') return block.rows.flat();
  if (block._tag === 'Numbered') return block.items;
  if (block._tag === 'LookBack') return block.items.flatMap(({ asks, answer }) => [asks, answer]);
  if (block._tag === 'Named') return block.rows.map((row) => row.runs);
  if (block._tag === 'GreatImage') return block.labels.map((label) => label.refs);
  if (block._tag === 'Heading') return [];
  if (block._tag === 'Picture') return [];
  if (block._tag === 'Slot') return [];
  if (block._tag === 'Types')
    return block.rows.flatMap((row) => [
      row.type,
      row.typeVerses,
      row.antitype,
      row.antitypeVerses,
      row.sources,
    ]);
  return [block.runs];
};
