import { Option } from 'effect';

import { present } from './check.ts';
import { numbersIn } from './figures.ts';

/** The words that may open a sentence without being a claim of the sources: articles, prepositions, conjunctions and pronouns. */
const PLAIN = new Set([
  'A',
  'An',
  'The',
  'In',
  'By',
  'After',
  'At',
  'From',
  'On',
  'He',
  'His',
  'It',
  'They',
]);

/** Another form of a name a pioneer uses for the same people or person. */
const ALIASES = new Map([
  ['Roman', 'Rome'],
  ['Romans', 'Rome'],
  ['Jesus', 'Christ'],
  ['Turks', 'Turk'],
  ['Turkish', 'Turk'],
]);

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const LETTER = /\p{L}/u;
const isLetterAt = (text: string, at: number) =>
  LETTER.test(String.fromCodePoint(text.codePointAt(at) ?? 0));
/** Where the character before a place begins: one place back, or two where it is a surrogate pair. */
const before = (text: string, at: number) => {
  if (at > 1 && (text.codePointAt(at - 2) ?? 0) > 0xffff) return at - 2;
  return at - 1;
};
/** Whether a text has a form as a whole word, with a plural or possessive ending or not, from a place on. */
export const hasWord = (text: string, form: string, start = 0): boolean => {
  const at = text.indexOf(form, start);
  if (at < 0) return false;
  const end = at + form.length;
  const isEnded =
    !isLetterAt(text, end) || (text.charAt(end) === 's' && !isLetterAt(text, end + 1));
  if (isEnded && (at === 0 || !isLetterAt(text, before(text, at)))) return true;
  return hasWord(text, form, at + 1);
};
const anyCase = (form: string) =>
  new RegExp(`(^|[^\\p{L}])${escape(form)}(s|['’]s|['’])?(?![\\p{L}])`, 'ui');

/**
 * Whether the heard words carry a name: the name itself, without its plural or possessive ending, or its alias, as
 * a whole word (a figure run against it, as in Miller's table, is no part of it) in its own case or in capitals, or
 * in any case where the word only opens a sentence, with a plural or possessive ending or not.
 */
const saidName = (word: string, heard: string, opens: boolean) => {
  const bare = word.replace(/['’]s?$/, '');
  return [bare, bare.replace(/s$/, ''), ...Option.toArray(present(ALIASES.get(word)))]
    .filter((form) => form.length > 0)
    .some(
      (form) =>
        hasWord(heard, form) ||
        hasWord(heard, form.toUpperCase()) ||
        (opens && anyCase(form).test(heard)),
    );
};

type Claim = { readonly word: string; readonly opens: boolean };

/**
 * The capitalised words of a text (in any script, and after a d', l' or o' prefix) and whether each opens one of its
 * sentences, but a plain function word that does.
 */
const namesOf = (text: string): ReadonlyArray<Claim> =>
  text.split(/[.!?]/).flatMap((part) =>
    [...part.matchAll(/[\p{L}\p{N}'’]+/gu)]
      .map((match, index) => ({
        word: match[0].replace(/^\p{Ll}['’](?=\p{Lu})/u, ''),
        opens: index === 0,
      }))
      .filter(({ word, opens }) => /^\p{Lu}/u.test(word) && !(opens && PLAIN.has(word))),
  );

const heardNumbers = new Map<string, ReturnType<typeof numbersIn>>();
/** The numbers of the heard words, read once for all the sentences said beside them. */
const numbersHeard = (heard: string) => {
  const made = heardNumbers.get(heard) ?? numbersIn(heard);
  heardNumbers.set(heard, made);
  return made;
};

const withoutNumbers = (sentence: string, numbers: ReturnType<typeof numbersIn>): string =>
  numbers.reduce(
    (text, figure) => text.replace(figure.text, ' '.repeat(figure.text.length)),
    sentence,
  );

const namesUnsaid = (rest: string, heard: string): ReadonlyArray<string> =>
  namesOf(rest)
    .filter(({ word, opens }) => !saidName(word, heard, opens))
    .map(({ word }) => word);

/** The names of a sentence that the heard words do not carry, without its numbers. */
export const unsaidNames = (sentence: string, heard: string): ReadonlyArray<string> =>
  namesUnsaid(withoutNumbers(sentence, numbersIn(sentence)), heard);

/**
 * The names and numbers of a sentence that the heard words do not carry: each number, whole, unless the heard words
 * print the same value counted the same way (seven and 7, eleventh and 11th); each word "half" unless heard whole;
 * each capitalised word unless heard whole or named in `by` (who says it), but for a plain function word opening a
 * sentence. A figure in `by` (a periodical's date) carries nothing.
 */
export const unsaid = (sentence: string, heard: string, by = ''): ReadonlyArray<string> => {
  const spoken = numbersHeard(heard);
  const numbers = numbersIn(sentence);
  const unsaidNumbers = numbers
    .filter(
      (figure) =>
        !spoken.some((each) => each.value === figure.value && each.ordinal === figure.ordinal),
    )
    .map((figure) => figure.text);
  const rest = withoutNumbers(sentence, numbers);
  const unsaidHalves = [...rest.matchAll(/(?<![A-Za-z])half(?![A-Za-z])/gi)]
    .map((match) => match[0])
    .filter(() => !/(^|[^A-Za-z])half(?![A-Za-z])/i.test(heard));
  return [...namesUnsaid(rest, `${heard} \n ${by}`), ...unsaidHalves, ...unsaidNumbers].sort(
    (a, b) => sentence.indexOf(a) - sentence.indexOf(b),
  );
};
