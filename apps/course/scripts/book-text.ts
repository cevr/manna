/* oxlint-disable effect/noNullish -- a reader of text: a lookup answers undefined where nothing matches, and each is turned to a default on the spot. */
/**
 * A paragraph of the corpus as a block of a chapter's record: its words as they are printed, the
 * misprints with them, its links to Scripture, and where its pages and its lines of verse end.
 */
import type { Schemas } from '@manna/core/egw';
import { Option } from 'effect';

import type { RecordBlock } from '../src/content/record.ts';
import type { Aside, Run } from '../src/content/schema.ts';

export type Paragraph = Pick<
  Schemas.Paragraph,
  'nodes' | 'element_type' | 'element_subtype' | 'refcode_short'
>;
export type Node = Paragraph['nodes'][number];
type Tagged<K extends Node['_tag']> = Extract<Node, { readonly _tag: K }>;

/** The name of the verses a link leads to, none for one that names no verse there is. */
export type Cite = (link: Tagged<'ScriptureRef'>) => Option.Option<string>;

/** A paragraph's place in the text: what its links lead to, and the printed page it begins on. */
interface Reading {
  readonly cite: Cite;
  readonly page: number;
}

const childrenOf = (node: Node): ReadonlyArray<Node> => {
  if ('children' in node) return node.children;
  return [];
};

/** The words of some nodes, whatever they are set as. */
export const wordsIn = (nodes: ReadonlyArray<Node>): string =>
  nodes
    .map((node) => {
      if (node._tag === 'Text') return node.text;
      if (node._tag === 'LineBreak') return ' ';
      return wordsIn(childrenOf(node));
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();

const isTag = (node: Node, tag: string): node is Tagged<'Unknown'> =>
  node._tag === 'Unknown' && node.tag === tag;

const found = (nodes: ReadonlyArray<Node>, tag: string): ReadonlyArray<Tagged<'Unknown'>> =>
  nodes.flatMap((node) => {
    if (isTag(node, tag)) return [node];
    return found(childrenOf(node), tag);
  });

/** The runs of `nodes` as they come, before the text is made one. */
const rawRuns = (
  nodes: ReadonlyArray<Node>,
  cite: Cite,
  own: Partial<Pick<Run, 'stress' | 'footnote'>>,
): ReadonlyArray<Run> =>
  nodes.flatMap((node): ReadonlyArray<Run> => {
    if (node._tag === 'Text') return [{ text: node.text.replace(/\s+/g, ' '), ...own }];
    if (node._tag === 'LineBreak') return [{ text: '', turn: true }];
    if (node._tag === 'PageBreak') return [{ text: '', page: node.page }];
    if (node._tag === 'ScriptureRef') {
      const { footnote } = own;
      const text = wordsIn(node.children);
      return Option.match(cite(node), {
        onNone: () => [{ text, ...own }],
        onSome: (id) => [
          { text, link: { kind: 'verse', id }, ...[{ footnote }].find((each) => each.footnote) },
        ],
      });
    }
    if (node._tag === 'Emphasis') return rawRuns(node.children, cite, { ...own, stress: 'em' });
    if (isTag(node, 'strong')) return rawRuns(node.children, cite, { ...own, stress: 'strong' });
    if (isTag(node, 'sup')) return noteRuns(node, cite);
    return rawRuns(childrenOf(node), cite, own);
  });

/**
 * A printed note. A numbered one that holds references and at most a word or two stands in the
 * line, small; any other keeps the mark it is printed with, and opens from it.
 */
const noteRuns = (note: Tagged<'Unknown'>, cite: Cite): ReadonlyArray<Run> => {
  const [anchor] = found(note.children, 'a');
  const [mark, ...body] = anchor?.children ?? [];
  const name = wordsIn([mark ?? []].flat());
  const words = wordsIn(body);
  if (/^\d+$/.test(name) && words.length < 90) return rawRuns(body, cite, { footnote: true });
  return [{ text: '', aside: { mark: name, runs: asidesOwn(tidy(rawRuns(body, cite, {}), 0)) } }];
};

/** A note's runs, which hold no note of their own. */
const asidesOwn = (runs: ReadonlyArray<Run>): Aside['runs'] =>
  runs.map(({ aside: _, ...run }) => run);

const isMark = (run: Run) =>
  run.page !== undefined || run.turn !== undefined || run.aside !== undefined;

const isPlain = (run: Run | undefined): run is Run =>
  run !== undefined && !isMark(run) && run.link === undefined;

/**
 * The runs made one text: a page is marked once, and where the corpus marks it again a new line
 * begins; no line begins or ends with a space, nor does a word after a page's mark.
 */
const tidy = (raw: ReadonlyArray<Run>, page: number): ReadonlyArray<Run> => {
  const runs: Array<Run> = [];
  let at = page;
  const push = (run: Run) => {
    const last = runs.at(-1);
    if (run.page !== undefined) {
      if (run.page === at) return push({ text: '', turn: true });
      at = run.page;
    }
    if (run.turn === true) {
      if (last === undefined || last.turn === true) return;
      if (isPlain(last)) runs.splice(-1, 1, { ...last, text: last.text.trimEnd() });
    }
    if (!isPlain(run)) return void runs.push(run);
    const before = runs.findLast((each) => each.page === undefined);
    const opens = last === undefined || last.turn === true;
    const follows = last?.page !== undefined && (before === undefined || /\s$/.test(before.text));
    const text = [run.text.trimStart(), run.text][Number(!opens && !follows)] ?? '';
    if (text === '') return;
    if (isPlain(last) && last.stress === run.stress && last.footnote === run.footnote)
      runs.splice(-1, 1, { ...last, text: `${last.text}${text}`.replace(/\s+/g, ' ') });
    else runs.push({ ...run, text });
  };
  for (const run of raw) push(run);
  while (runs.at(-1)?.turn === true) runs.pop();
  const last = runs.at(-1);
  if (isPlain(last)) runs.splice(-1, 1, { ...last, text: last.text.trimEnd() });
  return runs.filter((run) => run.text !== '' || isMark(run));
};

const SMALL = new Set('a an and as at but by for from in nor of on or the to with'.split(' '));

/** A heading printed all in capitals, or all without, set as the book's other titles are. */
export const titled = (heading: string) => {
  const [, words = heading, after = ''] = /^(.*?)(\s*\([^)]*\))?$/.exec(heading) ?? [];
  if (/[a-z]/.test(words) && /[A-Z]/.test(words)) return heading;
  const lower = words.toLowerCase().replace(/[^\s—-]+/g, (word, at: number) => {
    if (at > 0 && SMALL.has(word) && !/[.:]\s$/.test(words.slice(0, at))) return word;
    return word.replace(/[a-z]/, (letter) => letter.toUpperCase());
  });
  return `${lower}${after}`;
};

const POEMS = new Set(['poem-noindent', 'standard-noindent', 'poem-source']);

const refOf = (paragraph: Paragraph) => Option.getOrElse(paragraph.refcode_short, () => '');

/** The page a paragraph's reference names. */
const pageOf = (ref: string, page: number) => Number(/ (\d+)(?:\.\d+)?$/.exec(ref)?.[1] ?? page);

const isStrong = (cell: Tagged<'Unknown'>) => {
  const [strong] = found(cell.children, 'strong');
  return strong !== undefined && wordsIn(strong.children) === wordsIn(cell.children);
};

/** The level of a heading, `h3`; none for a paragraph that is not one. */
export const headingOf = ({ element_type: type }: Paragraph) =>
  [type ?? ''].find((each) => /^h\d$/.test(each));

/** The block a paragraph of the corpus is, and the page it ends on. */
export const blockOf = (paragraph: Paragraph, { cite, page }: Reading) => {
  const { nodes, element_type: type, element_subtype: subtype } = paragraph;
  const ref = refOf(paragraph);
  const from = Math.max(page, pageOf(ref, page));
  if (type === 'table') {
    const rows = found(nodes, 'tr').map((row) => found(row.children, 'td'));
    const [first = []] = rows;
    const headed = Number(first.length > 0 && first.every(isStrong));
    const block: RecordBlock = {
      _tag: 'Table',
      ref,
      head: rows.slice(0, headed).flatMap((row) => row.map((cell) => titled(wordsIn([cell])))),
      rows: rows
        .slice(headed)
        .map((row) => row.map((cell) => tidy(rawRuns(cell.children, cite, {}), from))),
    };
    return { page: from, block };
  }
  const runs = tidy(rawRuns(nodes, cite, {}), from);
  const isPoem =
    POEMS.has(subtype ?? '') || (subtype === 'center' && runs.some((run) => run.turn === true));
  const block: RecordBlock = {
    _tag: 'Words',
    ref,
    ...[{ poem: true as const }].find(() => isPoem),
    runs,
  };
  return { page: runs.reduce((at, run) => Math.max(at, run.page ?? at), from), block };
};
