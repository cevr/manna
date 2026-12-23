export const REFCODE =
  /(?<![A-Za-z0-9])(\d{0,2}[A-Z][A-Za-z]{0,5}\d?) (\d{1,4})\.(\d{1,3})(?![\d.]*\d)/gu;

const VERSE_REF =
  /(?<![A-Za-z])(?:[1-3] ?)?[A-Z][a-z]+\.? \d{1,3}:\d{1,3}(?:\s?[-–]\s?\d{1,3})?(?:,\s?\d{1,3})*/gu;

const QUOTED = /["“][^"”]*["”]/gu;

/** The line's claim in his own words: the citation, quoted words, verse references and
 *  markdown taken out. */
export const claimOf = (line: string): string =>
  line
    .replace(QUOTED, ' ')
    .replace(REFCODE, ' ')
    .replace(VERSE_REF, ' ')
    .replace(/\[[A-Z][A-Za-z.' ]*(?:,\s*)?\]/gu, ' ')
    .replace(/[*_`>#|[\]()]/gu, ' ')
    .replace(/^\s*(?:[-+]|\d+[.)])\s+/u, ' ')
    .replace(/\s+[—–-]\s+/gu, ' ')
    .replace(/\s+/gu, ' ')
    .replace(/^[\s,.;:—–→-]+|[\s,;:—–→-]+$/gu, '')
    .replace(/^(?:\d+[.)]\s*)?(?:[A-Z][a-z]+:\s*)?/u, '')
    .trim();

const plain = (text: string): readonly string[] =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/u)
    .filter((word) => word !== '');

/** Whether five words in a row of the claim stand in the paragraph: a quote, not a claim. */
export const quotes = (claim: string, paragraph: string): boolean => {
  const words = plain(claim);
  const text = ` ${plain(paragraph).join(' ')} `;
  for (let at = 0; at + 5 <= words.length; at += 1) {
    if (text.includes(` ${words.slice(at, at + 5).join(' ')} `)) return true;
  }
  return false;
};
