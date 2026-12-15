/** A verse as one number: book, chapter and verse packed so the order is canonical. */
export const verseKey = (book: number, chapter: number, verse: number): number =>
  book * 1_000_000 + chapter * 1000 + verse;

/** The book, chapter and verse a key packs. */
export const keyVerse = (key: number): readonly [book: number, chapter: number, verse: number] => [
  Math.floor(key / 1_000_000),
  Math.floor(key / 1000) % 1000,
  key % 1000,
];

/** How a paragraph's place in the word search weighs the verses it cites: each paragraph
 *  once (`count`), or by reciprocal rank (`rank`, `1 / (60 + rank)`). */
export type Weighing = 'count' | 'rank';

const weightOf = (weighing: Weighing, rank: number): number => {
  if (weighing === 'count') return 1;
  return 1 / (60 + rank);
};

/** The verses the first `depth` paragraphs cite, best first: each verse scored by the
 *  paragraphs citing it, ties broken in canonical order. */
export const citedVerses = (input: {
  readonly paragraphs: readonly string[];
  readonly refsOf: (paragraph: string) => readonly number[];
  readonly depth: number;
  readonly weighing: Weighing;
}): readonly number[] => {
  const scores = new Map<number, number>();
  input.paragraphs.slice(0, input.depth).forEach((paragraph, index) => {
    for (const verse of new Set(input.refsOf(paragraph))) {
      scores.set(verse, (scores.get(verse) ?? 0) + weightOf(input.weighing, index + 1));
    }
  });
  return [...scores].toSorted((a, b) => b[1] - a[1] || a[0] - b[0]).map(([verse]) => verse);
};

/** The verses cited beside `verse` in the paragraphs that cite it, most shared first, ties in
 *  canonical order; the verse itself left out. */
export const coCited = (
  verse: number,
  citing: readonly (readonly number[])[],
): readonly number[] => {
  const counts = new Map<number, number>();
  for (const refs of citing) {
    for (const other of new Set(refs)) {
      if (other !== verse) counts.set(other, (counts.get(other) ?? 0) + 1);
    }
  }
  return [...counts].toSorted((a, b) => b[1] - a[1] || a[0] - b[0]).map(([key]) => key);
};
