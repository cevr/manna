import { placeOf, readCitations, type LocalBookPlan } from '@manna/core/local-book';
import { Option } from 'effect';
import { nodesToText } from '@manna/core/egw';

/** A paragraph as the importer writes it: its page, its visible text, and its
 *  nodes, each ScriptureRef a link. */
export type VisibleRow = Pick<
  LocalBookPlan['rows'][number],
  'page_number' | 'content_text' | 'nodes'
>;

type Node = VisibleRow['nodes'][number];

/** A link and where its printed text stands in the paragraph's visible text. */
interface Span {
  readonly start: number;
  readonly end: number;
  readonly title: string;
  readonly printed: string;
}

/** A mark in a paragraph's visible text that looks like a reference, or
 *  crowds one, but is not one the paragraph links. */
export interface VisibleFault {
  readonly page: number;
  readonly kind: 'relinked' | 'near-miss' | 'trailing number' | 'repeated' | 'stray mark';
  readonly token: string;
  readonly context: string;
}

/** The links of a row and where their printed text stands. */
const spansOf = (nodes: readonly Node[]): readonly Span[] => {
  let at = 0;
  const spans: Span[] = [];
  for (const node of nodes) {
    const length = nodesToText([node]).length;
    if (node._tag === 'ScriptureRef')
      spans.push({
        start: at,
        end: at + length,
        title: node.title,
        printed: nodesToText(node.children),
      });
    at += length;
  }
  return spans;
};

/** The words the book prints for its books and its relative citations,
 *  lower-cased. */
export const printedNames = (rows: readonly VisibleRow[]): ReadonlySet<string> =>
  new Set([
    'verse',
    'verses',
    'chap',
    ...rows
      .flatMap((row) =>
        spansOf(row.nodes).flatMap(
          (span) => span.printed.match(/[A-Za-z]{2,}/g)?.slice(0, 1) ?? [],
        ),
      )
      .map((word) => word.toLowerCase()),
  ]);

const HIDDEN = '\u0000';

/** Whether one letter added, dropped or changed turns `left` into `right`. */
const oneEdit = (left: string, right: string): boolean => {
  if (Math.abs(left.length - right.length) > 1) return false;
  const head = [...left].findIndex((char, index) => char !== right[index]);
  if (head < 0) return true;
  return [
    left.slice(head + 1) === right.slice(head + 1),
    left.slice(head + 1) === right.slice(head),
    left.slice(head) === right.slice(head + 1),
  ].some(Boolean);
};

const NEAR = /(?<![A-Za-z])([A-Za-z1][A-Za-z]{1,8})\.?\s*(\d{1,3})(?:\s*[:.]\s*(\d{1,3}))?/g;
const TRAILING =
  /^\s*[,;]?\s*(?:(?!1[5-9]\d\d)\d{1,4}|I{1,3}|[Il1|]{2,4})(?![\d:A-Za-z])(?!\s+(?:[1-3]\s)?[A-Z])/;
const STRAY = /(?:^|\s)([^\s]{1,4})\s*$/;
const WORDLIKE =
  /^(?:[“"‘'([—–-]*[A-Za-z][a-z]*[.,;:!?”"’')\]]*|[“"‘'([—–-]*\d+[.,;:)\]]*|[“"‘'([—–-]+|[.,;:!?”"’')\]—–-]+)$/;

/** Every fault in one paragraph's visible citation text; a citation the
 *  importer read but found no such verse for (\`unread\`, as printed) is the
 *  book's own and no fault. */
export const faultsOf = (
  row: VisibleRow,
  names: ReadonlySet<string>,
  unread: readonly string[] = [],
): readonly VisibleFault[] => {
  const citations = spansOf(row.nodes);
  const text = row.content_text;
  const masked = citations.reduce(
    (out, citation) =>
      `${out.slice(0, citation.start)}${HIDDEN.repeat(citation.end - citation.start)}${out.slice(citation.end)}`,
    text,
  );
  const around = (at: number) => text.slice(Math.max(0, at - 30), at + 40);
  const fault = (kind: VisibleFault['kind'], token: string, at: number): VisibleFault => ({
    page: row.page_number,
    kind,
    token,
    context: around(at),
  });
  const near = [...masked.matchAll(NEAR)].flatMap((found) => {
    const word = (found[1] ?? '').toLowerCase().replace(/^1/, 'i');
    const reference = Boolean(found[3]) || word.startsWith('ver') || word.startsWith('ner');
    const like = [...names].some(
      (name) => name === word || (word.length >= 3 && oneEdit(word, name)),
    );
    if (!reference || !like || unread.some((printed) => printed.includes(found[0].trim())))
      return [];
    return [fault('near-miss', found[0], found.index)];
  });
  const trailing = citations.flatMap((citation) => {
    const after = TRAILING.exec(masked.slice(citation.end))?.[0];
    if (!after) return [];
    return [fault('trailing number', after.replace(/^[\s,;]+/, ''), citation.end)];
  });
  const repeated = citations.slice(1).flatMap((citation, index) => {
    const before = citations[index];
    if (!before || before.title !== citation.title || citation.start - before.end > 40) return [];
    return [fault('repeated', citation.printed, citation.start)];
  });
  const stray = citations.flatMap((citation) => {
    const token = STRAY.exec(masked.slice(0, citation.start))?.[1] ?? '';
    const mark = /\?{2,}|^[b-z]$/.test(token) || !WORDLIKE.test(token);
    if (token.length === 0 || token.includes(HIDDEN) || !mark) return [];
    return [fault('stray mark', token, citation.start)];
  });
  const relinked = citations.flatMap((citation) => {
    const chapter = Option.flatMap(
      Option.fromUndefinedOr(/^(.+ \d+):/.exec(citation.title)?.[1]),
      placeOf,
    );
    const word =
      [
        { test: /^\d{1,3}:\d/, word: 'Chap. ' },
        { test: /^\d[\d\s,;–-]*$/, word: 'Verse ' },
      ].find((relative) => relative.test.test(citation.printed))?.word ?? '';
    const printed = `${word}${citation.printed}`;
    const alone = readCitations(printed, chapter).citations;
    if (alone.length === 1 && alone[0]?.title === citation.title) return [];
    return [
      fault(
        'relinked',
        `${citation.printed} → ${citation.title} / ${alone.map((one) => one.title).join(', ')}`,
        citation.start,
      ),
    ];
  });
  return [...relinked, ...near, ...trailing, ...repeated, ...stray];
};
