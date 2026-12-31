import { describe, expect, test } from 'bun:test';

import { NUMBER_WORDS, numbersIn } from './figures.ts';
import { hasWord, unsaid } from './said.ts';

describe('the matcher of the said guard', () => {
  test('a name opening the sentence is a claim (H1)', () => {
    expect(unsaid('Napoleon, king of the Huns, dies.', 'Attila, king of the Huns, died')).toEqual([
      'Napoleon',
    ]);
  });

  test('a function word opening the sentence is no claim', () => {
    expect(unsaid('The king of the Huns dies.', 'the Huns')).toEqual([]);
  });

  test('a number is carried only by the whole number (H2)', () => {
    expect(unsaid('He dies at 45.', 'Attila died A. D. 453.')).toEqual(['45']);
    expect(unsaid('He dies at 453.', 'Attila died A. D. 453.')).toEqual([]);
    expect(unsaid('He dies at 53.', 'Attila died A. D. 453.')).toEqual(['53']);
  });

  test('a number word is carried only by the whole number word (H5)', () => {
    expect(unsaid('seven times over', 'after seventy years')).toEqual(['seven']);
    expect(unsaid('seventy years', 'after seven years')).toEqual(['seventy']);
    expect(
      unsaid('the four hundred and thirty years', 'four hundred and thirty-four years'),
    ).toEqual(['four hundred and thirty']);
  });

  test('no number word is plain (H3)', () => {
    expect(
      unsaid(
        'Three times Saul is made king before the LORD in Gilgal.',
        'And all the people went to Gilgal; and there they made Saul king before the LORD in Gilgal',
      ),
    ).toEqual(['Three']);
    expect(unsaid('Fifty years on.', 'forty years on')).toEqual(['Fifty']);
  });

  test('a number word and its figure carry each other by their value', () => {
    expect(unsaid('seven years', 'after 7 years')).toEqual([]);
    expect(unsaid('after 70 years', 'seventy years')).toEqual([]);
    expect(unsaid('at 75', 'seventy and five years old')).toEqual([]);
    expect(unsaid('1260 years', 'a thousand two hundred and threescore days')).toEqual([]);
    expect(unsaid('the eleventh year', 'in the 11th year')).toEqual([]);
    expect(unsaid('the eleventh year', 'eleven years')).toEqual(['eleventh']);
    expect(unsaid('2300 days', 'unto two thousand and three hundred days')).toEqual([]);
  });

  test('a name is carried only by the whole word, or its plural or possessive', () => {
    expect(unsaid('Rome rules.', 'Romero ruled.')).toEqual(['Rome']);
    expect(unsaid('Rome rules.', "Rome's power")).toEqual([]);
    expect(unsaid('The Jews return.', 'the Jew returned')).toEqual([]);
    expect(unsaid('Moses leads.', 'Moses led')).toEqual([]);
    expect(unsaid('Moses leads.', 'Mose led')).toEqual([]);
    expect(unsaid('Ham is cursed.', 'Hamath was taken')).toEqual(['Ham']);
    expect(unsaid('Roman armies come.', 'Rome came')).toEqual([]);
  });

  test('a name is carried in its own case, or in capitals, and in any case only where it opens a sentence', () => {
    expect(unsaid('The Hope comes.', 'the hope came')).toEqual(['Hope']);
    expect(unsaid('The Rome comes.', 'ROME came')).toEqual([]);
    expect(unsaid('The Rome comes.', 'xROME came')).toEqual(['Rome']);
    expect(unsaid('The Rome comes.', 'ROMEO came')).toEqual(['Rome']);
    expect(unsaid('Creation is finished.', 'after the creation')).toEqual([]);
    expect(unsaid('God rests. Creation is finished.', 'God rested after the creation')).toEqual([]);
  });

  test('who says it carries a name but no figure', () => {
    expect(unsaid('Smith gives it.', 'the famous league', 'Uriah Smith')).toEqual([]);
    expect(
      unsaid('It falls in 1863.', 'the famous league', 'Review and Herald, September 22, 1863'),
    ).toEqual(['1863']);
  });

  test("a name run against the figures of Miller's table is the whole name", () => {
    expect(unsaid('After Saul, David reigns.', '1.Kings-Saul4030911066 David')).toEqual([]);
    expect(unsaid('After Saul, David reigns.', '1.Kings-Sauls David')).toEqual([]);
    expect(unsaid('After Saul, David reigns.', '1.Kings-Saulus David')).toEqual(['Saul']);
  });

  test('the numbers of a text are its whole figures and whole number phrases', () => {
    expect(numbersIn('B. C. 586, in the eleventh year of Zedekiah')).toEqual([
      { value: 586, ordinal: false, text: '586' },
      { value: 11, ordinal: true, text: 'eleventh' },
    ]);
    expect(
      numbersIn('Eber lived four hundred and thirty-four years. A. M. 2192.').map((n) => n.value),
    ).toEqual([434, 2192]);
    expect(numbersIn('In the twenty-second year of Manasseh').map((n) => n.value)).toEqual([22]);
    expect(numbersIn('Ahaziah was two and twenty years old').map((n) => n.value)).toEqual([22]);
    expect(numbersIn('the four hundred and eightieth year').map((n) => n.value)).toEqual([480]);
    expect(numbersIn('an hundred and thirty years').map((n) => n.value)).toEqual([130]);
    expect(numbersIn('threescore and two weeks').map((n) => n.value)).toEqual([62]);
    expect(numbersIn('seven weeks, and threescore and two weeks').map((n) => n.value)).toEqual([
      7, 62,
    ]);
    expect(numbersIn('the 2,300 days and the 1843 year').map((n) => n.value)).toEqual([2300, 1843]);
    expect(numbersIn('The Flood116572500').map((n) => n.value)).toEqual([116572500]);
    expect(numbersIn('a man and a woman').map((n) => n.value)).toEqual([]);
    expect(numbersIn('A. D. 1798, 22d of the month').map((n) => n.value)).toEqual([1798, 22]);
  });

  test('a number word the old matcher did not read is a claim (N8a, N8c, N8d, N8e)', () => {
    const heard = 'Attila, king of the Huns, died in 453.';
    expect(unsaid('Attila dies sevenfold.', heard)).toEqual(['sevenfold']);
    expect(unsaid('Attila dies twice.', heard)).toEqual(['twice']);
    expect(unsaid('Attila, king of a dozen Huns, dies.', heard)).toEqual(['a dozen']);
    expect(unsaid('Attila, king of a million Huns, dies.', heard)).toEqual(['a million']);
  });

  test('the five sentences of the verifier, each with a number no source gives', () => {
    const heard = 'Attila, king of the Huns, died in 453.';
    expect(unsaid('Attila dies once.', heard)).toEqual(['once']);
    expect(unsaid('Attila dies thrice.', heard)).toEqual(['thrice']);
    expect(unsaid('A score of Huns die.', heard)).toEqual(['A score']);
    expect(unsaid('Attila is struck tenfold.', heard)).toEqual(['tenfold']);
    expect(unsaid('A pair of Huns die.', heard)).toEqual(['A pair']);
  });

  test('a multiple written as a word is a claim, and is read by value', () => {
    const heard = 'Attila, king of the Huns, died in 453.';
    expect(unsaid('Attila doubles the tribute.', heard)).toEqual(['doubles']);
    expect(unsaid('Attila pays double.', heard)).toEqual(['double']);
    expect(unsaid('Babylon receives double for her sins.', 'Babylon is fallen')).toEqual([
      'double',
    ]);
    expect(unsaid('Attila triples the tribute.', heard)).toEqual(['triples']);
    expect(unsaid('Attila pays a triple tribute.', heard)).toEqual(['triple']);
    expect(unsaid('Attila pays treble.', heard)).toEqual(['treble']);
    expect(unsaid('A couple of Huns die.', heard)).toEqual(['A couple']);
    expect(unsaid('It receives double.', 'double unto her double')).toEqual([]);
    expect(unsaid('The tribute is doubled.', 'two times the tribute')).toEqual([]);
  });

  test("the KJV's twain and twins are two", () => {
    expect(
      unsaid('The kingdom of Israel is rent in twain.', 'the kingdom of Israel was rent'),
    ).toEqual(['twain']);
    expect(unsaid('They twain are slain.', 'Attila, king of the Huns, died in 453.')).toEqual([
      'twain',
    ]);
    expect(
      unsaid('The veil of the temple is rent in two.', 'the veil of the temple was rent in twain'),
    ).toEqual([]);
    expect(unsaid('Rebekah bears twins.', 'Rebekah conceived')).toEqual(['twins']);
    expect(
      unsaid('Rebekah bears two sons.', 'Rebekah: there were twins in her womb, sons'),
    ).toEqual([]);
  });

  test('these number words are read by value', () => {
    expect(unsaid('He falls twice.', 'he fell two times')).toEqual([]);
    expect(unsaid('He is avenged sevenfold.', 'seven times')).toEqual([]);
    expect(unsaid('A dozen come.', 'the 12 came')).toEqual([]);
    expect(unsaid('A million perish.', '1,000,000 perished')).toEqual([]);
    expect(unsaid('It falls once.', 'one time')).toEqual([]);
    expect(numbersIn('sixscore and two years').map((n) => n.value)).toEqual([122]);
    expect(
      numbersIn('an hundredfold, some sixtyfold, some thirtyfold').map((n) => n.value),
    ).toEqual([100, 60, 30]);
    expect(numbersIn('two dozen and a score').map((n) => n.value)).toEqual([24, 20]);
    expect(numbersIn('three million and a half').map((n) => n.value)).toEqual([3000000]);
  });

  test("the KJV's score compounds are one number", () => {
    expect(unsaid('Ten years.', 'threescore and ten years')).toEqual(['Ten']);
    expect(unsaid('The seventy years.', 'threescore and ten years')).toEqual([]);
    expect(numbersIn('threescore and fifteen years').map((n) => n.value)).toEqual([75]);
    expect(numbersIn('fourscore and three years old').map((n) => n.value)).toEqual([83]);
    expect(numbersIn('threescore and five years').map((n) => n.value)).toEqual([65]);
    expect(numbersIn('an hundred and twenty years').map((n) => n.value)).toEqual([120]);
    expect(numbersIn('threescore and twelve').map((n) => n.value)).toEqual([72]);
  });

  test("every number word, and each one's -fold, in a sentence with no source is a claim", () => {
    const words = [
      ...NUMBER_WORDS.keys(),
      ...[...NUMBER_WORDS]
        .filter(([, word]) => !word.ordinal && word.kind !== 'alone')
        .map(([word]) => `${word}fold`),
      ...[
        'once',
        'twice',
        'thrice',
        'pair',
        'dozen',
        'score',
        'million',
        'billion',
        'sixscore',
        'tenfold',
      ],
    ];
    expect(
      words.filter((word) => unsaid(`It comes ${word} times.`, 'It came.').length === 0),
    ).toEqual([]);
  });

  test("a name with an accented capital or a prefix such as d' is a claim (N13, N14)", () => {
    const heard = 'Attila, king of the Huns, died in 453.';
    expect(unsaid('Attila dies in Éire.', heard)).toEqual(['Éire']);
    expect(unsaid("Attila dies at d'Orléans.", heard)).toEqual(['Orléans']);
    expect(unsaid("Attila dies at d'Orléans.", 'Attila died at Orléans.')).toEqual([]);
    expect(unsaid('Julius Cæsar dies.', 'Julius Cæsar died')).toEqual([]);
    expect(unsaid('Julius Cæsar dies.', 'Julius Caesar died')).toEqual(['Cæsar']);
  });

  test('a name is carried by its possessive or -s plural, not by an -es form', () => {
    expect(unsaid('The Greek empire falls.', 'the Greeks fell')).toEqual([]);
    expect(unsaid('The Greek empire falls.', 'the Greekes fell')).toEqual(['Greek']);
  });
});

describe('a form found as a whole word, beside the regular expression it stands for', () => {
  const byExpression = (text: string, form: string) =>
    new RegExp(`(^|[^\\p{L}])${form}(s|['’]s|['’])?(?![\\p{L}])`, 'u').test(text);

  test.each([
    ['Joash', 'Joash', true],
    ['Joash reigned', 'Joash', true],
    ['the son of Joash', 'Joash', true],
    ['(Joash), Joash;', 'Joash', true],
    ["Joash's house", 'Joash', true],
    ['Joash’s house', 'Joash', true],
    ['Joash’', 'Joash', true],
    ['Joash’sun', 'Joash', true],
    ['the Joashs', 'Joash', true],
    ['the Joashsa', 'Joash', false],
    ['Joash-nadab, Beth-Joash', 'Joash', true],
    ['Joash7 and 7Joash', 'Joash', true],
    ['Jehoash', 'oash', false],
    ['Jehoash', 'Jeho', false],
    ['Rehoboam', 'Jeroboam', false],
    ['Ahaziah', 'Ahaz', false],
    ['Jehoahaz', 'ahaz', false],
    ['Ahaziah, and Ahaz', 'Ahaz', true],
    ['XAhaz Ahaz', 'Ahaz', true],
    ['éAhaz', 'Ahaz', false],
    ['Ahazé', 'Ahaz', false],
    ['Ahazsé', 'Ahaz', false],
    ['𐐀Ahaz', 'Ahaz', false],
    ['Ahaz𐐀', 'Ahaz', false],
    ['Ahazs𐐀', 'Ahaz', false],
    ['😀Ahaz😀', 'Ahaz', true],
    ['', 'Ahaz', false],
  ] as const)('%s has %s: %s', (text, form, found) => {
    expect([hasWord(text, form), byExpression(text, form)]).toEqual([found, found]);
  });
});
