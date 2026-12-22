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

const LIGHT = new Set(
  'the a an and or but nor of in on at by from to for with under after before since during between through within without upon when while where as if that this these those it he they we his her its their our who which whom whose what how is are was were be been being did does do had has have having then there here so though not no never again until till also all other more most only against about over into out up down off back soon later than them him himself itself themselves one two both each any some many much very still even made make making said say called call became become came come went go took take gave give put set held hold left kept keep got get let first'.split(
    ' ',
  ),
);

const CLAUSES =
  /[;:]|,(?!\d{3})| (?=(?:and|but|which|who|when|where|while|because|until|after|before|though) )/;

const weighty = (text: string) =>
  [...folded(text).matchAll(/\p{L}{3,}|\d+/gu)]
    .map(([word]) => word.toLowerCase())
    .filter((word) => !LIGHT.has(word))
    .map((word) => word.replace(/(?<=\p{L}{3})(?:ings?|ed|ions?|es|e|s|y|ies)$/u, '').slice(0, 5));

/** The clauses of a sentence; a joining word that stands alone between two marks opens the clause after it ("in which", ", and when"). */
const clausesOf = (sentence: string): ReadonlyArray<string> => {
  const parts = sentence
    .split(CLAUSES)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
  const joins = (part: string, at: number) =>
    at < parts.length - 1 && LIGHT.has(part.toLowerCase());
  return parts.flatMap((part, at) => {
    if (joins(part, at)) return [];
    const opens = parts.slice(0, at).findLastIndex((before, place) => !joins(before, place)) + 1;
    return [parts.slice(opens, at + 1).join(' ')];
  });
};

/**
 * The clauses of a sentence that share no word of weight with any span, whether or not they hold a verb: a sentence
 * reworded or lengthened out of our own heads has one, though every name and year in it still stands. A clause of
 * light words alone is one too. Words are matched by their first letters without their endings, so ruled and ruling
 * are one.
 */
export const strayClauses = (
  sentence: string,
  spans: ReadonlyArray<string>,
): ReadonlyArray<string> => {
  const heard = new Set(spans.flatMap(weighty));
  return clausesOf(sentence).filter((clause) => !weighty(clause).some((word) => heard.has(word)));
};

const YEAR =
  /(?<![\d,.])(\d{3,4})(?=s?(?![\p{L}\d]|,\d{3}))|(?<![\d,.])(\d{1,2})(?=s? BC)|(?<=\bAD |\b[Ii]n |\b[Uu]ntil |\b[Ss]ince )(\d{2})(?!\d|,\d| \p{L})/gu;

/** The years a context gives, a decade by its first year: a figure of three or four digits, or a shorter one the text marks as a year. */
export const yearsIn = (text: string): ReadonlyArray<string> => [
  ...new Set([...text.matchAll(YEAR)].map(([year]) => year)),
];

/** Whether a year stands in a text, as itself or as the decade it opens. */
export const givesYear = (text: string, year: string): boolean =>
  stands(text, year) || stands(text, year + 's');
