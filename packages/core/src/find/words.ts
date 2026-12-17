/** Words too common to tell verses apart: an OR over them matches most of the corpus. */
const STOP = new Set(
  (
    'a an and are as at be but by for from had has have he her his i if in into is it its me my ' +
    'no not of on or our she so than that the their them then there these they this those to ' +
    'up us was we were what when which who whom why will with you your do does did one two ' +
    'just only also very can could would should may might must said says say'
  ).split(' '),
);

/** The query's content words: lower-cased letters and digits, stop words and one-letter words
 *  dropped, each once, in the order they first come. */
export const contentWords = (query: string): readonly string[] => [
  ...new Set(
    query
      .toLowerCase()
      .replace(/[’']s\b/gu, '')
      .split(/[^a-z0-9]+/u)
      .filter((word) => word.length > 1 && !STOP.has(word)),
  ),
];

/** An FTS5 query that matches any of the words, each quoted so no word reads as an operator;
 *  empty when the query has no content word. */
export const anyOf = (words: readonly string[]): string =>
  words.map((word) => `"${word}"`).join(' OR ');
