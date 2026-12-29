/* oxlint-disable effect/noNullish -- a lookup answers undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
import { Effect, Option, Predicate, type Schema } from 'effect';

import { PrintedItem, questionsOf, WrittenItem } from '../content/questions.ts';
import type { Ask, Block, Passage, Run } from '../content/schema.ts';
import { type AskedBook, askedBook, isWritten } from './asked.ts';
import { passagesOf } from './blocks.ts';
import { roman } from './course.ts';
import type { Cited } from './library.ts';
import { joined, set } from './links.ts';
import { recordsIn } from './questions.ts';
import type { Content } from './site.ts';
import { type Line, refuse } from './source.ts';

/** A question as its book's record has it: the answer in our words, the places it asks about, and the words there that answer it, none where no key gives them. */
interface Asked {
  readonly at: Line;
  readonly id: string;
  readonly lead: string;
  readonly question: string;
  readonly reply: string;
  readonly verses: ReadonlyArray<string>;
  readonly refs: ReadonlyArray<string>;
  readonly answer: ReadonlyArray<string>;
}

/** The records of one chapter among a book's questions, the lines of the others passed over. */
const recordsOf = <A, I>(
  content: Content,
  files: ReadonlyArray<string>,
  schema: Schema.Codec<A, I>,
  isOwn: (chapter: string) => boolean,
) =>
  recordsIn(
    new Map(
      files.map((file) => [
        file,
        (content.get(file) ?? '')
          .split('\n')
          .map((line) =>
            [line].filter(() => isOwn(/^\{"chapter": ?"?(\w+)/.exec(line)?.[1] ?? '')).join(''),
          )
          .join('\n'),
      ]),
    ),
    files,
    schema,
  );

/**
 * The questions we wrote, one for each single answer. An exercise that speaks of "it" follows from
 * the one before it that says what "it" is.
 */
const ourAsks = Effect.fn('garden.ourAsks')(function* (
  content: Content,
  files: ReadonlyArray<string>,
  n: number,
) {
  const items = yield* recordsOf(content, files, WrittenItem, (chapter) => chapter === String(n));
  const onTable = items.filter(({ record }) => record.kind === 'table');
  const isOfIt = (question: string) => / it\b(?! to\b)/.test(question);
  return items.flatMap(({ at, record }) => {
    const { kind = 'question' } = record;
    const [first] = record.parts;
    const before = onTable
      .slice(
        0,
        Math.max(
          0,
          onTable.findIndex((each) => each.record === record),
        ),
      )
      .findLast((each) => !isOfIt(each.record.parts[0].question));
    const opening = [before?.record.parts[0].question ?? '']
      .filter(() => isOfIt(first.question))
      .join('');
    return record.parts.map(
      ({ question, reply = '', verses = [], refcode, answer }, order): Asked => ({
        at,
        id: `${kind.charAt(0)}${String(record.n)}${String.fromCharCode(97 + order)}`,
        lead: [opening, first.question][Number(order > 0)] ?? '',
        question,
        reply,
        verses,
        refs: refcode.split('; '),
        answer,
      }),
    );
  });
});

/** The author's own questions. An item on words our copy of the book lacks names no place, and is not asked. */
const printedAsks = Effect.fn('garden.printedAsks')(function* (
  content: Content,
  files: ReadonlyArray<string>,
  n: number,
) {
  const items = yield* recordsOf(content, files, PrintedItem, (chapter) => roman(chapter) === n);
  return items
    .filter(({ record }) => record.refcode !== null)
    .map(({ at, record }): Asked => ({
      at,
      id: `h${String(record.n)}`,
      lead: '',
      question: set(record.text.replaceAll('*', '')),
      reply: '',
      verses: [],
      refs: [record.refcode ?? [], record.also ?? []].flat(),
      answer: [],
    }));
});

const none: ReadonlyArray<Asked> = [];

/** Every question the records ask on a chapter, by the books that ask any. */
export const asksOf = Effect.fn('garden.asks')(function* (
  content: Content,
  books: ReadonlyArray<AskedBook>,
  { book, n }: Cited,
) {
  const asked = Option.getOrUndefined(askedBook(books, book));
  if (asked === undefined || !isWritten(asked, n)) return none;
  if (asked.asked === 'printed') return yield* printedAsks(content, asked.files, n);
  const own = questionsOf.chapter(book, n);
  const files = [asked.files, [own]][Number(asked.files.includes(own))] ?? [];
  return yield* ourAsks(content, files, n);
});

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
  const rowsBefore = startsOf(
    block.rows.map((row) => row.length),
    0,
  );
  return {
    ...block,
    rows: block.rows.map((row, r) =>
      row.map((runs, c) => joined(tied(runs, starts[(rowsBefore[r] ?? 0) + c] ?? 0, spans))),
    ),
  };
};

/** The number of a printed note that the scan set against its reference: `by faith, 22Revelation 11:19`. */
const NOTE_NUMBER = / \d{1,2}?(?=(?:[123] )?[A-Z][a-z]+ \d)/g;

/** The ways the key may have copied some words of `block`: with a page or a note's number the scan left in them, or lines the text turns. */
const readingsOf = (answer: string, block: Block) => {
  const pages = passagesOf(block).flatMap((runs) => runs.flatMap((run) => run.page ?? []));
  return [
    answer.replace(/\s+/g, ' '),
    answer
      .split('\n')
      .map((line) => line.trim())
      .join(''),
  ]
    .flatMap((words) => [words, ...pages.map((page) => words.replace(` ${String(page)} `, ' '))])
    .flatMap((words) => [words, words.replace(NOTE_NUMBER, ' ')]);
};

/** A question at the blocks it is asked over, from the first to the last. */
interface Placed {
  readonly from: number;
  readonly to: number;
  readonly ask: Ask;
  readonly spans: ReadonlyArray<Span & { readonly block: number }>;
}

/** The questions gathered into passages: those whose blocks overlap are asked over one passage. */
const gathered = (placed: ReadonlyArray<Placed>, blocks: ReadonlyArray<Block>) => {
  const passages: Array<{ readonly from: number; to: number; readonly asks: Array<Ask> }> = [];
  for (const { from, to, ask } of placed.toSorted((a, b) => a.from - b.from)) {
    const last = passages.at(-1);
    if (last === undefined || last.to < from) passages.push({ from, to, asks: [ask] });
    else {
      last.to = Math.max(last.to, to);
      last.asks.push(ask);
    }
  }
  return passages.map(({ from, to, asks }): Passage => ({
    blocks: blocks.slice(from, to + 1).flatMap((block) => ('id' in block && block.id) || []),
    asks,
  }));
};

/**
 * What is studied of a chapter: its passages, each with its questions, and its text with every
 * answer's words marked where they stand. A question is asked over the block its first place names,
 * and those right after it that its other places name; a place further on says the answer again, in a
 * summary. A chapter is studied only when all its questions have their places in it. An answer that
 * is not in the place its key names is refused.
 */
export const studyOf = Effect.fn('garden.study')(function* (
  asked: ReadonlyArray<Asked>,
  blocks: ReadonlyArray<Block>,
) {
  const placeOf = (ref: string) => blocks.findIndex((block) => isAsked(block) && block.ref === ref);
  for (const { at, id, refs, answer } of asked) {
    const lost = refs.find((ref) => answer.length > 0 && placeOf(ref) < 0);
    if (lost !== undefined)
      return yield* refuse(at, `question ${id} stands at ${lost}, which the text lacks`);
  }
  if (asked.some(({ refs }) => refs.some((ref) => placeOf(ref) < 0)))
    return { passages: [], text: blocks };
  const placed = yield* Effect.forEach(
    asked,
    Effect.fn('garden.ask')(function* ({ at, id, lead, question, reply, verses, refs, answer }) {
      const places = refs.map(placeOf);
      const from = places[0] ?? 0;
      const apart = places.findIndex((place, order) => place !== from + order);
      const own = places.slice(0, [apart, places.length][Number(apart < 0)]);
      const found = answer.map((each) => ({
        each,
        at: places.flatMap((place) => {
          const block = blocks[place];
          if (block === undefined) return [];
          const text = textOf(block);
          return readingsOf(each, block)
            .filter((words) => text.includes(words))
            .slice(0, 1)
            .map((words) => ({ place, words }));
        }),
      }));
      const missing = found.find((each) => each.at.length === 0);
      if (missing !== undefined)
        return yield* refuse(
          at,
          `the answer to ${id} is not in ${refs.join('; ')}: "${missing.each}"`,
        );
      const here = found.flatMap((each) => each.at.filter(({ place }) => own.includes(place)));
      if (here.length === 0 && answer.length > 0)
        return yield* refuse(at, `the answer to ${id} is not in ${refs[0] ?? ''}, its first place`);
      const spans = own.flatMap((place) => {
        const words = here.filter((each) => each.place === place).map((each) => each.words);
        const starts = placesOf(
          [blocks[place]]
            .flatMap((block) => block ?? [])
            .map(textOf)
            .join(''),
          words,
        );
        return words.map((each, order) => ({
          id,
          block: place,
          from: starts[order] ?? 0,
          to: (starts[order] ?? 0) + each.length,
        }));
      });
      const words = [...new Set(here.map((each) => each.words))];
      return {
        from,
        to: own.at(-1) ?? from,
        ask: { id, lead, question, reply, verses, words },
        spans,
      } satisfies Placed;
    }),
  );
  return {
    passages: gathered(placed, blocks),
    text: blocks.map((block, at) =>
      tieBlock(
        block,
        placed.flatMap(({ spans }) => spans.filter((span) => span.block === at)),
      ),
    ),
  };
});
