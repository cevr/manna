/* oxlint-disable effect/noNullish -- a lookup answers undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
import { Effect, Predicate, Schema } from 'effect';

import type { Ask, Block, Run } from '../content/schema.ts';
import { passagesOf } from './blocks.ts';
import { joined, looseRunsOf } from './links.ts';
import { decodeJsonl, type Line, refuse } from './source.ts';

/** The key to The Cross and Its Shadow: every question with the words of the book that answer it. */
const FILE = 'cis-questions/cis-key.jsonl';

const Entry = Schema.Struct({
  chapter: Schema.Int,
  n: Schema.Int,
  kind: Schema.String,
  parts: Schema.Array(
    Schema.Struct({
      question: Schema.String,
      refcode: Schema.String,
      answer: Schema.Array(Schema.String),
    }),
  ),
});

/** Reads a passage exactly as it stands: an old book's words are not ours to set. */
export const asPrinted = looseRunsOf;

const isAsked = Predicate.or(Predicate.isTagged('Words'), Predicate.isTagged('Table'));

const textOf = (block: Block) =>
  passagesOf(block)
    .map((runs) => runs.map((run) => run.text).join(''))
    .join('\n');

interface Span {
  readonly id: string;
  readonly from: number;
  readonly to: number;
}

/** Where each of an answer's words stand in `text`, each looked for after the one before it first. */
const placesOf = (text: string, words: ReadonlyArray<string>) => {
  const found: Array<number> = [];
  for (const each of words) {
    const after = text.indexOf(each, (found.at(-1) ?? -1) + 1);
    found.push([after, text.indexOf(each)][Number(after < 0)] ?? -1);
  }
  return found;
};

/** Where each of some lengths laid end to end begins, the first at `from`. */
const startsOf = (lengths: ReadonlyArray<number>, from: number) => {
  let at = from;
  return lengths.map((length) => {
    const start = at;
    at += length;
    return start;
  });
};

/** Cuts runs where an answer begins or ends and names the answers each piece is part of. */
const tied = (runs: ReadonlyArray<Run>, start: number, spans: ReadonlyArray<Span>) => {
  const starts = startsOf(
    runs.map((run) => run.text.length),
    start,
  );
  return runs.flatMap((run, order): ReadonlyArray<Run> => {
    const at = starts[order] ?? start;
    const end = at + run.text.length;
    const near = spans.filter((span) => span.from < end && span.to > at);
    const cuts = near
      .flatMap((span) => [span.from, span.to])
      .filter((cut) => cut > at && cut < end && run.link === undefined);
    const edges = [...new Set([at, ...cuts, end])].toSorted((a, b) => a - b);
    if (edges.length < 2) return [run];
    return edges.slice(1).map((to, piece) => {
      const from = edges[piece] ?? at;
      const text = run.text.slice(from - at, to - at);
      const answers = near.filter((span) => span.from < to && span.to > from).map(({ id }) => id);
      if (answers.length === 0) return { ...run, text };
      return { ...run, text, answers };
    });
  });
};

const tieBlock = (block: Block, spans: ReadonlyArray<Span>): Block => {
  if (block._tag === 'Words') return { ...block, runs: joined(tied(block.runs, 0, spans)) };
  if (block._tag !== 'Table') return block;
  const starts = startsOf(
    passagesOf(block).map((runs) => runs.reduce((sum, run) => sum + run.text.length, 0) + 1),
    0,
  );
  const width = block.head.length;
  return {
    ...block,
    rows: block.rows.map((row, r) =>
      row.map((runs, c) => joined(tied(runs, starts[r * width + c] ?? 0, spans))),
    ),
  };
};

/**
 * A chapter's questions, one for each single answer, and its text with every answer's words marked
 * where they stand. A question belongs beside the block its reference names. The key copies a page
 * number the scan left inside a sentence and the line breaks of a table; the words are held to the
 * text without them, and an answer that is not in its block is refused.
 */
export const tieAsks = Effect.fn('garden.asks')(function* (
  key: string,
  chapter: number,
  blocks: ReadonlyArray<Block>,
) {
  const entries = (yield* decodeJsonl(FILE, key, Entry)).filter(
    ({ record }) => record.chapter === chapter,
  );
  const askOf = Effect.fn('garden.ask')(function* (
    at: Line,
    id: string,
    lead: string,
    part: (typeof Entry.Type)['parts'][number],
  ) {
    const [block] = blocks.flatMap((each) => {
      if (!isAsked(each) || each.ref !== part.refcode) return [];
      return [each];
    });
    if (block === undefined)
      return yield* refuse(at, `question ${id} stands at ${part.refcode}, which the text lacks`);
    const text = textOf(block);
    const pages = passagesOf(block).flatMap((runs) => runs.flatMap((run) => run.page ?? []));
    const words = part.answer.map((answer) => {
      const flat = answer.replace(/\s+/g, ' ');
      return (
        [flat, ...pages.map((page) => flat.replace(` ${String(page)} `, ' '))].find((each) =>
          text.includes(each),
        ) ?? flat
      );
    });
    const places = placesOf(text, words);
    const missing = words.find((_, order) => (places[order] ?? -1) < 0);
    if (missing !== undefined)
      return yield* refuse(at, `the answer to ${id} is not in ${part.refcode}: "${missing}"`);
    const ask: Ask = { id, block: block.id, lead, question: part.question, words };
    const spans = words.map((each, order): Span => ({
      id,
      from: places[order] ?? 0,
      to: (places[order] ?? 0) + each.length,
    }));
    return { ask, spans };
  });
  /** The questions on a table follow from the first of them: "What did David call it?" */
  const onTable = entries.find(({ record }) => record.kind === 'table')?.record.parts[0]?.question;
  const leadOf = ({ kind, parts }: typeof Entry.Type, order: number) => {
    const first = parts[0]?.question ?? '';
    if (order > 0) return first;
    if (kind !== 'table' || first === onTable) return '';
    return onTable ?? '';
  };
  const found = yield* Effect.forEach(
    entries.flatMap(({ at, record }) =>
      record.parts.map((part, order) => ({
        at,
        part,
        id: `${record.kind.charAt(0)}${String(record.n)}${String.fromCharCode(97 + order)}`,
        lead: leadOf(record, order),
      })),
    ),
    ({ at, id, lead, part }) => askOf(at, id, lead, part),
  );
  return {
    asks: found.map((each) => each.ask),
    text: blocks.map((block) =>
      tieBlock(
        block,
        found.flatMap(({ ask, spans }) =>
          spans.filter(() => 'id' in block && ask.block === block.id),
        ),
      ),
    ),
  };
});
