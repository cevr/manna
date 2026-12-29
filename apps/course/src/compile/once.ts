/**
 * A word is explained once: in the note beside its paragraph, and in no sentence of the page's own
 * text. A verse set apart is quoted as it stands and is not read here.
 */
import { Effect, Option } from 'effect';

import { glossOf, withoutMarks } from './links.ts';
import { type Line, refuse } from './source.ts';

/** The words a study guide explains under a verse, which stand on one line that opens so. */
const WORDS = '*Words.* ';

/** What ends a sentence, with the marks that close it. */
const STOP = /(?<=[.?!]["”’)*]*)\s+/;

/** The small words of a note, which say nothing of what its word means. */
const SMALL = new Set(
  'a an the of to and or for in at on by from with so that which who is are was were be been had has have it its one'.split(
    ' ',
  ),
);

/** What joins a word to its explanation: "X is", "X, which is", "X, an", "X (", "X means". */
const JOIN =
  '["”’*]*(?: here)?(?:,? (?:which |that |who )?(?:is|are|was|were|means?|meant)(?: (?:called|named|another word for))? |, (?=(?:an?|the|or|old) )| \\(|: )';

const notesIn = (line: Line) => {
  if (!line.text.startsWith(WORDS)) return Option.toArray(glossOf(line.text));
  return [...line.text.matchAll(/\*\*([^*]+):\*\* (.+?)(?= \*\*|$)/g)].map(
    ([, term = '', means = '']) => ({ term, means }),
  );
};

/** The words of `text` that carry its sense, one form for one and many; all of them where every one is small. */
const senseOf = (text: string): ReadonlySet<string> => {
  const words = (text.toLowerCase().match(/[\p{L}\d]+/gu) ?? []).map((word) => ({
    word,
    root: word.replace(/(?<=\p{L}{2})s$/u, ''),
  }));
  const telling = words.filter(({ word }) => !SMALL.has(word));
  return new Set([telling, words].find((each) => each.length > 0)?.map(({ root }) => root));
};

/** Matches `word` and what joins it to an explanation, whatever its number and with a "the" inside it. */
const joinedTo = (word: string) => {
  const own = word
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/s$/i, '')
    .replaceAll(' ', ' (?:the )?');
  return new RegExp(`(?<![\\p{L}\\d])${own}(?:e?s)?${JOIN}`, 'giu');
};

/** Whether `sentence` says of a word, which `joined` matches, what its note says: half of either's telling words are the other's. */
const retells = (sentence: string, joined: RegExp, means: string) =>
  [...sentence.matchAll(joined)].some(({ index, 0: opening }) => {
    if (/["”][*]*(?: here)? means? $/.test(opening)) return true;
    const [said = ''] = sentence.slice(index + opening.length).split(/[,;:.?!()]/);
    const [told, note] = [senseOf(said), senseOf(means)];
    const shared = [...told].filter((each) => note.has(each)).length;
    return shared > 0 && shared * 2 >= Math.min(told.size, note.size);
  });

/** Every sentence of a page that explains a word its margin explains, with the word. */
export const retold = (lines: ReadonlyArray<Line>) => {
  const notes = lines
    .flatMap(notesIn)
    .map(({ term, means }) => ({ term, means, words: term.split(', ').map(joinedTo) }));
  return lines
    .filter(({ text }) => !text.startsWith('> ') && !text.startsWith(WORDS))
    .flatMap((line) =>
      withoutMarks(line.text)
        .split(STOP)
        .flatMap((sentence) =>
          notes
            .filter(({ means, words }) => words.some((word) => retells(sentence, word, means)))
            .map(({ term }) => ({ line, term, sentence })),
        ),
    );
};

/** Refuses a page that explains a word in its margin and again in a sentence. */
export const explainedOnce = Effect.fn('once.explained')(function* (lines: ReadonlyArray<Line>) {
  yield* Effect.forEach(retold(lines), ({ line, term, sentence }) =>
    refuse(line, `"${term}" is explained in the margin and again in the sentence: ${sentence}`),
  );
});
