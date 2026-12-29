import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { readContent } from '../src/compile/read-content.ts';
import { guideFile } from '../src/content/guide.ts';
import { guideFaults } from './guide-law.ts';

const content = readContent();
const guide = guideFile('sdp', 1, 'guide');
const key = guideFile('sdp', 1, 'key');

/** The first chapter's faults with one file's words changed, and the change seen to be made. */
const planted = (file: string, from: string, to: string) => {
  const text = content.get(file) ?? '';
  expect(text).toContain(from);
  return guideFaults(new Map([...content, [file, text.replace(from, () => to)]]), Option.some(1));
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
      fault(guide, 'has, not of Haskell, 1. When did'),
    ]);
    expect(planted(key, '**How long was it sealed?**', '**How long?**')).toEqual([
      fault(key, 'lacks or alters 2. '),
      fault(key, 'has, not of Haskell, 2. '),
    ]);
  });

  test('are refused where a part is misnamed', () => {
    expect(planted(guide, '## 6. The picture', '## 6. One picture')).toContainEqual(
      fault(guide, 'has the parts'),
    );
  });

  test("are refused where the learner's sheet holds an answer", () => {
    const answer =
      '"the divine permission to read and understand the prophecies of Daniel" (SDP 13.1)';
    expect(content.get(key)).toContain(answer);
    expect(planted(guide, '## 6. The picture', answer + '\n\n## 6. The picture')).toEqual([
      fault(guide, "gives the key's answer"),
    ]);
  });
});
