/* oxlint-disable effect/noNullish -- a reader of text: a lookup answers undefined where nothing matches, and each is turned to a default on the spot. */
/**
 * The verses a link of the corpus names, and the King James words of them. What a citation names is
 * read by `@manna/core`'s own reader of the corpus's links, one link at a time in its paragraph.
 */
import { Option, Schema } from 'effect';

import type { CitedChapter } from '../src/content/record.ts';
import type { Cite, Node, Paragraph } from './book-text.ts';

/** A verse a citation names, or a whole chapter where it names no verse. */
interface Cited {
  readonly bibleBook: number;
  readonly bibleChapter: number;
  readonly bibleVerse: Option.Option<number>;
}

/** Reads the verses each paragraph's links name (`LinkReader` of `@manna/core/egw-db`). */
type Read = (
  paragraphs: ReadonlyArray<Pick<Paragraph, 'nodes' | 'element_type'>>,
) => ReadonlyArray<ReadonlyArray<Cited>>;

/** The King James Bible as `@manna/core/assets/kjv.json` holds it. */
export const Kjv = Schema.Struct({
  verses: Schema.Array(
    Schema.Struct({
      book_name: Schema.String,
      book: Schema.Int,
      chapter: Schema.Int,
      verse: Schema.Int,
      text: Schema.String,
    }),
  ),
});

/** `nodes` with every link to Scripture but `kept` turned to its words, so that they still stand beside it. */
const alone = (nodes: ReadonlyArray<Node>, kept: Node): ReadonlyArray<Node> =>
  nodes.map((node): Node => {
    if (node === kept || !('children' in node)) return node;
    const children = alone(node.children, kept);
    if (node._tag === 'ScriptureRef')
      return { _tag: 'Unknown', tag: 'span', className: '', children };
    return { ...node, children };
  });

/** Some verses as the name of a link's target: `john-2-19`, `luke-22-15-16_22-18`, `isaiah-55`. */
const idOf = (slug: string, cited: ReadonlyArray<Cited>) => {
  const spans: Array<{ readonly chapter: number; readonly from: number; readonly to: number }> = [];
  for (const { bibleChapter: chapter, bibleVerse } of cited) {
    const verse = Option.getOrElse(bibleVerse, () => 0);
    const last = spans.at(-1);
    if (verse > 0 && last?.chapter === chapter && last.to === verse - 1)
      spans.splice(-1, 1, { ...last, to: verse });
    else spans.push({ chapter, from: verse, to: verse });
  }
  const said = spans.map(({ chapter, from, to }) =>
    [chapter, ...[from, to].filter((verse, at) => verse > 0 && (at === 0 || to > from))].join('-'),
  );
  return `${slug}-${said.join('_')}`;
};

/** The names of the links' targets, and every verse they were found to name. */
export const versesOf = (bible: typeof Kjv.Type) => {
  const names = new Map(
    bible.verses.map((verse) => [verse.book, verse.book_name.replace('Psalms', 'Psalm')]),
  );
  const slugOf = (book: number) => (names.get(book) ?? '').toLowerCase().replaceAll(' ', '-');
  const named = new Map<string, Set<number>>();
  const unread: Array<string> = [];
  return {
    citeIn:
      (read: Read) =>
      (paragraph: Paragraph): Cite =>
      (link) => {
        const { element_type } = paragraph;
        const [cited = []] = read([{ nodes: alone(paragraph.nodes, link), element_type }]);
        const [first] = cited;
        if (first === undefined) {
          unread.push(`${Option.getOrElse(paragraph.refcode_short, () => '')}: ${link.title}`);
          return Option.none();
        }
        for (const { bibleBook, bibleChapter, bibleVerse } of cited) {
          const key = `${String(bibleBook)}.${String(bibleChapter)}`;
          const verses = named.get(key) ?? new Set();
          named.set(key, verses.add(Option.getOrElse(bibleVerse, () => 0)));
        }
        return Option.some(
          idOf(
            slugOf(first.bibleBook),
            cited.filter(({ bibleBook }) => bibleBook === first.bibleBook),
          ),
        );
      },
    /** The links that name no verse there is, by the paragraph each stands in. */
    unread: (): ReadonlyArray<string> => unread,
    /** The chapters of the Bible that were cited, in its order, each with the verses that were. */
    cited: (): ReadonlyArray<CitedChapter> => {
      const chapters = Map.groupBy(
        bible.verses,
        (verse) => `${String(verse.book)}.${String(verse.chapter)}`,
      );
      return [...chapters].flatMap(([key, verses]) => {
        const wanted = named.get(key);
        const [first] = verses;
        if (wanted === undefined || first === undefined) return [];
        const shipped = verses.filter(({ verse }) => wanted.has(0) || wanted.has(verse));
        return [
          {
            id: `${slugOf(first.book)}-${String(first.chapter)}`,
            name: `${names.get(first.book) ?? ''} ${String(first.chapter)}`,
            whole: shipped.length === verses.length,
            verses: shipped.map(({ verse, text }) => ({
              n: verse,
              text: text.replace(/[¶[\]‹›]/g, '').trim(),
            })),
          },
        ];
      });
    },
  };
};
