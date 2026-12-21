import { describe, expect, test } from 'bun:test';

import { numbersIn } from './figures.ts';
import { unsaid } from './said.ts';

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
});
