const wordsOf = (text: string): ReadonlyArray<string> =>
  text.replace(/[‘’]/g, "'").match(/[A-Za-z0-9']+/g) ?? [];

const syllablesOf = (word: string): number => {
  if (/\d/.test(word)) return word.replace(/\D/g, '').length;
  if (/^[A-Z]{2,}$/.test(word)) return word.length;
  const lower = word.toLowerCase().replace(/[^a-z]/g, '');
  if (lower.length <= 3) return 1;
  const stem = lower.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  return Math.max(1, (stem.match(/[aeiouy]{1,2}/g) ?? []).length);
};

/**
 * The US school grade a text reads at, by the Flesch-Kincaid formula as the story's own rule counts
 * it: a number is a syllable a digit, any other word its groups of vowels less a silent ending.
 */
export const gradeOf = (sentences: ReadonlyArray<string>): number => {
  const words = sentences.flatMap(wordsOf);
  const syllables = words.reduce((sum, word) => sum + syllablesOf(word), 0);
  return 0.39 * (words.length / sentences.length) + 11.8 * (syllables / words.length) - 15.59;
};
