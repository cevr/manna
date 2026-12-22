import { numbersIn } from '../lives/figures.ts';
import { unsaid } from '../lives/said.ts';

/** Words that take a capital only because they open a sentence. */
const OPENERS = new Set(
  'A An The In By After At From On He His It They Its When Some Their Under She That About Later One Through These This As Her Between Among Other Others Another Much Many Of To With For Before Until During While But And Most Such Only Since Once Then There Those If Against Near Over Within Without Where'.split(
    ' ',
  ),
);

/** A name as our contexts write it, and the forms of the same name the pages print. */
const FORMS = new Map<string, ReadonlyArray<string>>([
  ['BC', ['BCE']],
  ['AD', ['CE']],
  ['Mohammed', ['Muhammad']],
  ['Mehemet', ['Muhammad', 'Mehmet']],
  ['Genseric', ['Gaiseric', 'Geiseric']],
  ['Chosroes', ['Khosrow']],
  ['Smerdis', ['Bardiya']],
  ['Tsar', ['Czar']],
  ['Britain', ['British']],
  ['British', ['Britain']],
  ['France', ['French']],
  ['French', ['France']],
  ['Spain', ['Spanish']],
  ['Spanish', ['Spain']],
  ['Greece', ['Greek']],
  ['Greek', ['Greece']],
  ['Greeks', ['Greece']],
  ['England', ['English']],
  ['Rome', ['Roman']],
  ['Judah', ['Judean', 'Judea', 'Judaea']],
  ['Jews', ['Jewish', 'Judean']],
  ['Ottoman', ['Turkish']],
  ['Turks', ['Turkish']],
  ['Sasanian', ['Sassanid', 'Sassanian']],
  ['Ptolemies', ['Ptolemaic', 'Ptolemy']],
  ['Poles', ['Polish']],
  ['Visigoths', ['Visigothic']],
  ['Ostrogoths', ['Ostrogothic']],
]);

const folded = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f’'ʿʾ‘]/g, '');

const unowned = (word: string) => word.replace(/['’]s?$/, '');

/** A name without the ending that makes it a people, an adjective or a plural: Persia, Persian and Persians are one. */
const stem = (word: string) =>
  folded(unowned(word)).replace(/(?:ians?|ans?|ish|ia|ns?|es|s|a|y|e)$/, '');

const FIRST = /\b(?:earliest|founder|founded|began|initial|inaugural|original|oldest|pioneer)/i;
const SECOND = /\b(?:again|2nd|II)\b/;
const TWO = /\b(?:both|twice|couple|pair)\b/i;

const told = (word: string, heard: string) => {
  const [number] = numbersIn(word);
  if (!number) return false;
  if (number.value === 1) return number.ordinal && FIRST.test(heard);
  if (number.value !== 2) return false;
  return (number.ordinal && SECOND.test(heard)) || (!number.ordinal && TWO.test(heard));
};

const JOINS = /[\p{L}\p{N}]/u;

/** Whether a name or a figure stands in a text as a word of its own, letter for letter. */
const stands = (text: string, word: string): boolean => {
  for (let at = text.indexOf(word); at >= 0; at = text.indexOf(word, at + 1))
    if (!JOINS.test(text.charAt(at - 1)) && !JOINS.test(text.charAt(at + word.length))) return true;
  return false;
};

const sameStem = (text: string, name: string) => {
  const root = stem(name);
  return (
    root.length >= 3 &&
    (text.match(/\p{Lu}[\p{L}’'ʿʾ‘]*/gu) ?? []).some(
      (word) => word[0] === name[0] && stem(word) === root,
    )
  );
};

/**
 * The years, numbers and proper names of a sentence that no span carries: what `unsaid` finds, less a word that only
 * opens the sentence, "one" and "once", another form of the same name, and a first or a second the page tells in other
 * words. The names the spans print are set in small letters first, so that `unsaid` is asked only where a name, a
 * number in words or a half is still in doubt.
 */
export const uncarried = (
  sentence: string,
  spans: ReadonlyArray<string>,
): ReadonlyArray<string> => {
  const heard = spans.join('\n');
  const named = (name: string) =>
    OPENERS.has(name) ||
    stands(heard, name) ||
    (FORMS.get(name) ?? []).some((form) => stands(heard, form)) ||
    stands(folded(heard), name) ||
    sameStem(heard, name);
  const inDoubt = sentence.replace(/\p{Lu}\p{L}*/gu, (word) => {
    if (named(word)) return word.toLowerCase();
    return word;
  });
  const settled =
    !/\p{Lu}|half/u.test(inDoubt) &&
    numbersIn(sentence).every(({ text }) => /^\d+$/.test(text) && stands(heard, text));
  if (settled) return [];
  return unsaid(inDoubt, heard).filter(
    (word) => !/^(?:one|once)$/i.test(word) && !told(word, heard),
  );
};

const plainWords = (text: string) =>
  folded(text)
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) ?? [];

/** The first `size` words in a row that a sentence shares with a span, or nothing. */
export const copied = (
  sentence: string,
  spans: ReadonlyArray<string>,
  size: number,
): ReadonlyArray<string> => {
  const words = plainWords(sentence);
  if (words.length < size) return [];
  const heard = spans.map((span) => ' ' + plainWords(span).join(' ') + ' ');
  return words
    .slice(0, words.length - size + 1)
    .map((_, at) => words.slice(at, at + size).join(' '))
    .filter((run) => heard.some((span) => span.includes(' ' + run + ' ')))
    .slice(0, 1);
};
