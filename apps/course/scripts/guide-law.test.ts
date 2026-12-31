import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { readContent } from '../src/compile/read-content.ts';
import { guideFile } from '../src/content/guide.ts';
import { guideFaults } from './guide-law.ts';

const content = readContent(() => true, false);
const sheet = (n: number) => guideFile('sdp', n, 'guide');
const guide = sheet(1);
const key = guideFile('sdp', 1, 'key');

/** A chapter's faults with one file's words changed, and the change seen to be made. */
const planted = (file: string, from: string, to: string, chapter = 1) => {
  const text = content.get(file) ?? '';
  expect(text).toContain(from);
  return guideFaults(
    new Map([...content, [file, text.replace(from, () => to)]]),
    Option.some({ book: 'sdp', n: chapter }),
  );
};

const fault = (file: string, says: string) =>
  expect.stringMatching(new RegExp('^' + file + '.*' + RegExp.escape(says)));

describe('the study guides of The Story of Daniel the Prophet', () => {
  test('keep the Quotation law and the Shape law in all eighteen chapters', () => {
    expect(guideFaults(content)).toEqual([]);
  });

  test('are refused where two words of a verse are changed', () => {
    expect(planted(guide, 'Daniel purposed in his heart', 'Daniel settled in his mind')).toEqual([
      fault(guide, 'not at its reference: "But Daniel settled in his mind'),
      fault(guide, 'not the whole verse: Dan 1:8'),
    ]);
  });

  test('are refused where a verse is cut short', () => {
    expect(
      planted(guide, 'But Daniel purposed in his heart', 'Daniel purposed in his heart'),
    ).toEqual([fault(guide, 'not the whole verse: Dan 1:8')]);
  });

  test('are refused where two words of Haskell are changed', () => {
    expect(
      planted(key, 'permission to read and understand', 'permission to hear and believe'),
    ).toEqual([fault(key, 'not at its reference: "the divine permission to hear and believe')]);
  });

  test('are refused where two words of Ellen White are changed', () => {
    expect(planted(guide, 'did not choose to be singular', 'did not want to be strange')).toEqual([
      fault(guide, 'not at its reference: "They did not want to be strange'),
    ]);
  });

  test('are refused where an answer has no place, or one that does not exist', () => {
    expect(planted(key, '"it was once a sealed book" (SDP 13.2)', 'It was sealed.')).toEqual([
      fault(key, 'gives no place for an answer'),
    ]);
    expect(planted(key, '"it was once a sealed book" (SDP 13.2)', 'Sealed (SDP 13.99).')).toEqual([
      fault(key, 'no such place: SDP 13.99'),
      fault(key, 'gives no place for an answer'),
    ]);
  });

  test('are refused where a question is altered or left out', () => {
    expect(planted(guide, 'How long ago did Daniel live?', 'When did Daniel live?')).toEqual([
      fault(guide, 'lacks or alters 1. How long ago'),
      fault(guide, 'has, not of the book, 1. When did'),
    ]);
    expect(planted(key, '**How long was it sealed?**', '**How long?**')).toEqual([
      fault(key, 'lacks or alters 2. '),
      fault(key, 'has, not of the book, 2. '),
    ]);
  });

  test('are refused where a part is misnamed', () => {
    expect(planted(guide, '## 6. The picture', '## 6. One picture')).toContainEqual(
      fault(guide, 'has the parts'),
    );
  });

  const beneath = '(SDP 33.2)\n';
  test.each([
    '"the very teachers with whom he had studied three years" (SDP 33.2)',
    'Answer: his own teachers surrounded Daniel.',
    '- Answer: his own teachers surrounded Daniel.',
  ])('are refused where a line under a question answers it: %s', (answer) => {
    expect(planted(sheet(2), beneath, beneath + answer + '\n', 2)).toEqual([
      fault(sheet(2), 'has a line that is no part of a sheet: ' + answer),
    ]);
  });

  test.each([
    ['before the first part', '## 1. The chapter'],
    ['in the last part', '- Lesson '],
  ])('are refused where a line of another form stands %s', (_, at) => {
    const answer = 'Daniel always found time for prayer.';
    expect(planted(sheet(10), at, answer + '\n' + at, 10)).toEqual([
      fault(sheet(10), 'has a line that is no part of a sheet: ' + answer),
    ]);
  });

  test.each([
    [10, 'Answer to 2', 'Daniel always found time for prayer.'],
    [10, 'Nehemiah', "the king's cupbearer, who built the walls of Jerusalem."],
    [15, 'Augustus', 'the first emperor of Rome, the raiser of taxes.'],
    [15, 'Tiberius', 'the emperor when Jesus died, called a vile person.'],
    [8, 'Winds', 'in prophecy, war and strife.'],
    [8, 'Sea, waters', 'in prophecy, peoples and nations.'],
    [9, 'Shushan', 'the palace city in Elam where Daniel was staying.'],
  ])(
    'are refused where a word explained in chapter %i gives an answer: %s, %s',
    (n, word, said) => {
      expect(
        planted(sheet(n), '## 3. Verses', '- **' + word + ':** ' + said + '\n\n## 3. Verses', n),
      ).toContainEqual(fault(sheet(n), 'gives the answer to'));
    },
  );

  test('are refused where a sentence of the chapter gives an answer', () => {
    expect(
      planted(sheet(5), 'not many years later', 'in about twenty-five years', 5),
    ).toContainEqual(fault(sheet(5), 'gives the answer to "How much time between'));
  });

  test("are refused where the sheet has the key's long quotation", () => {
    const answer = 'the divine permission to read and understand the prophecies of Daniel';
    expect(content.get(key)).toContain(answer);
    expect(
      planted(guide, '## 3. Verses', '- **Leave:** ' + answer + '.\n\n## 3. Verses'),
    ).toContainEqual(fault(guide, "gives the key's answer"));
  });

  test.each([
    [2, '(SDP 28.2)', '(SDP 999.9)', 'no such place: SDP 999.9'],
    [10, '(SDP 118.2)', '(SDP 118.9)', 'no such place: SDP 118.9'],
    [3, '(Jeremiah 38:17)', '(Jeremiah 38:99)', 'no such place: Jeremiah 38:99'],
    [10, '1. Daniel 9:2:', '1. Daniel 9:92:', 'no such place: Daniel 9:92'],
    [10, 'SDP pages 118 to 133', 'SDP pages 118 to 999', 'has a line that is no part of a sheet'],
    [15, '**V44.**', '**V944.**', 'has a line that is no part of a sheet'],
    [10, '- Lesson ', '- Lesson 9', 'has a line that is no part of a sheet'],
  ])('are refused where sheet %i changes %s to %s', (n, from, to, says) => {
    expect(planted(sheet(n), from, to, n)).toContainEqual(fault(sheet(n), says));
  });

  test('are refused where a question loses its place and the sheet does not say so', () => {
    expect(planted(sheet(2), ' (SDP 28.2)', '', 2)).toEqual([
      fault(sheet(2), 'has a line that is no part of a sheet: These are Haskell'),
    ]);
  });
});
