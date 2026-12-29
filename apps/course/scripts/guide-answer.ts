/** One question of the key, and its answer without the places it names. */
export interface Answered {
  readonly question: string;
  readonly answer: string;
}

/** A line in the sheet's own words: a word and what it means, or a line that explains no word. */
export interface Told {
  readonly word: string;
  readonly said: string;
}

/** Words that answer nothing alone, so that two lines which share them share nothing. */
const COMMON = new Set(
  (
    'a an the of to in on at by for from with and or but not no is was are were be been being it its ' +
    'this that these those he his him she her they their them who whom whose what which when where why ' +
    'how as so into out up over all one two did do does had has have there then than also only own some ' +
    'any each every i you we your our us me my if about after before upon unto through while more most ' +
    'very can could will would shall should may might made make said say says called call name named give ' +
    'given gave during between under against'
  ).split(' '),
);

/** A word without the ending that its number, tense or owner gives it. */
const stem = (word: string) =>
  word.replace(/'s?$/, '').replace(/(?<=.{3})(?:ing|ied|ies|ed|es|s|e|y)$/, '');

const contentWords = (text: string): ReadonlySet<string> =>
  new Set(
    [
      ...text
        .toLowerCase()
        .replace(/’/g, "'")
        .replace(/\d+:\d+(?:-\d+)?/g, ' ')
        .matchAll(/[\p{L}\d][\p{L}\d']*/gu),
    ]
      .map(([word]) => word)
      .filter((word) => !COMMON.has(word))
      .map(stem),
  );

/** An answer's parts: each of its quotations, and what it says in our own words. */
const partsOf = (answer: string) => [
  ...[...answer.matchAll(/"([^"]+)"/g)].map(([, said = '']) => said),
  answer.replace(/"[^"]*"/g, ' '),
];

/** Every question whose answer one of the lines gives, each line with the questions it answers. */
export const givenAway = (told: ReadonlyArray<Told>, key: ReadonlyArray<Answered>) => {
  const asked = key.map(({ question, answer }) => {
    const words = contentWords(question);
    return {
      question,
      words,
      parts: partsOf(answer)
        .map((part) => [...contentWords(part)].filter((word) => !words.has(word)))
        .filter((part) => part.length > 0),
    };
  });
  return told.flatMap(({ word, said }) => {
    const name = contentWords(word);
    const meaning = contentWords(said);
    const has = (one: string) => name.has(one) || meaning.has(one);
    return asked
      .filter(({ words, parts }) => {
        const shared = [...words].filter(has).length;
        const near = shared * 2 >= words.size && shared > 0;
        const retold = shared * 4 >= words.size * 3 && shared > 2;
        const asksOfIt = [...name].some((one) => words.has(one));
        return parts.some((part) => {
          const found = part.filter(has).length;
          const whole = found === part.length;
          const told = part.some((one) => meaning.has(one));
          if (word === '') return whole && (found > 2 || (found === 2 && near));
          return (
            (told && asksOfIt && (whole || (found > 1 && found * 2 >= part.length))) ||
            (near && found * 3 >= part.length * 2) ||
            (retold && found * 2 >= part.length) ||
            (told && whole && found > 2)
          );
        });
      })
      .map(({ question }) => ({
        line: [word, said].filter((one) => one !== '').join(': '),
        question,
      }));
  });
};
