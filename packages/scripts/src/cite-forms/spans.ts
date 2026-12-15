import { BIBLE_BOOKS } from '@manna/core/bible';
import { Option, Schema } from 'effect';

/** A verse as the measurement compares it: the canon's book number, chapter and verse. */
export interface Verse {
  readonly book: number;
  readonly chapter: number;
  readonly verse: number;
}

/** One platform Scripture link: its span in the paragraph's text, the text it covers, and
 *  the verse its title names, none when the title does not read as a verse. */
export interface PlatformLink {
  readonly start: number;
  readonly end: number;
  readonly printed: string;
  readonly title: string;
  readonly verse: Option.Option<Verse>;
}

interface RawNode {
  readonly _tag?: string;
  readonly text?: string;
  readonly title?: string;
  readonly tag?: string;
  readonly className?: string;
  readonly children?: readonly RawNode[];
}

const RawNode: Schema.Codec<RawNode> = Schema.Struct({
  _tag: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  tag: Schema.optionalKey(Schema.String),
  className: Schema.optionalKey(Schema.String),
  children: Schema.optionalKey(Schema.Array(Schema.suspend((): Schema.Codec<RawNode> => RawNode))),
});
const decodeNodes = Schema.decodeUnknownSync(Schema.fromJsonString(Schema.Array(RawNode)));

/** A paragraph read back from its nodes: its plain text and its Scripture links. */
export interface PlatformParagraph {
  readonly text: string;
  readonly links: readonly PlatformLink[];
}

const BOOK_NUMBERS: ReadonlyMap<string, number> = new Map([
  ...BIBLE_BOOKS.map(
    (book) => [book.name.toLowerCase().replaceAll(' ', ''), Number(book.number)] as const,
  ),
  ['psalm', 19],
]);

/** The verse a platform title names ("Psalms 119:105", "Song of Solomon 2:4"). */
export const verseOfTitle = (title: string): Option.Option<Verse> => {
  const match = /^(.+?)\s+(\d+):(\d+)$/u.exec(title.trim());
  return Option.flatMap(Option.fromNullOr(match), (found) =>
    Option.map(
      Option.fromUndefinedOr(BOOK_NUMBERS.get((found[1] ?? '').toLowerCase().replaceAll(' ', ''))),
      (book) => ({ book, chapter: Number(found[2]), verse: Number(found[3]) }),
    ),
  );
};

const textOf = (node: RawNode): string =>
  Option.getOrElse(Option.fromUndefinedOr(node.text), () =>
    (node.children ?? []).map(textOf).join(''),
  );

/** A paragraph's nodes read back into its plain text and the spans of its Scripture links,
 *  each span the characters its link's children print. A line break prints a new line and a
 *  table row starts a line and a table cell after another in its row a tab, as a local book's table row prints them; a
 *  footnote's or margin note's body stands on its own lines, as a local book's note does. */
export const platformLinks = (nodesJson: string): PlatformParagraph => {
  const nodes = decodeNodes(nodesJson);
  const links: PlatformLink[] = [];
  let text = '';
  const walk = (node: RawNode): void => {
    if (node._tag === 'ScriptureRef') {
      const printed = textOf(node);
      const title = node.title ?? '';
      links.push({
        start: text.length,
        end: text.length + printed.length,
        printed,
        title,
        verse: verseOfTitle(title),
      });
      text += printed;
      return;
    }
    if (Option.isSome(Option.fromUndefinedOr(node.text))) {
      text += textOf(node);
      return;
    }
    if (node._tag === 'LineBreak') {
      text += '\n';
      return;
    }
    if ((node.tag === 'td' || node.tag === 'th') && text.length > 0 && !text.endsWith('\n'))
      text += '\t';
    if (node.tag === 'tr' && text.length > 0 && !text.endsWith('\n')) text += '\n';
    const note = node.tag === 'span' && node.className === 'footnote';
    if (note && text.length > 0 && !text.endsWith('\n')) text += '\n';
    for (const child of node.children ?? []) walk(child);
    if (note && !text.endsWith('\n')) text += '\n';
  };
  for (const node of nodes) walk(node);
  return { text, links };
};
