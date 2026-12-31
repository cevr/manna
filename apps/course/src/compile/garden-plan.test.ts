/** What the garden's compile says where the plan, its years or a lesson's sources are changed. Each case is a compile of its own, over one written lesson. */
import { describe, expect, test } from 'bun:test';

import { compiledWith, refusalOf } from './garden-change.ts';

describe('Go deeper', () => {
  test('takes in a source of the plan that has no words quoted', () => {
    const { files: changed } = compiledWith('course.md', (text) =>
      text.replace(
        '- **Sources:** SDP 28-38; DAR 32-60',
        '- **Sources:** SDP 28-38; GC 603-612; DAR 32-60',
      ),
    );
    const added = changed.flatMap((file) => {
      if (file._tag !== 'ReadLesson' || file.n !== 33) return [];
      return file.deeper.filter((source) => !('excerpt' in source));
    });
    expect(added).toEqual([
      {
        title: 'The Great Controversy',
        where: 'Ellen White, chapter 38, GC 603–612',
        to: { kind: 'chapter', id: 'gc-38' },
      },
    ]);
  });

  test.each([
    { record: 'garden/lessons/033.json', sdp: 'SDP 35.3', dar: 'DAR 56.3', again: 'SDP 36.1' },
  ])(
    'is refused in $record when a quote is of no chapter, or of one quoted already',
    ({ record, sdp, dar, again }) => {
      expect(refusalOf(record, (text) => text.replace(sdp, 'SDP 999.1'))).toBe(
        `content/${record}:1: SDP 999.1 is not in a chapter of "The Story of Daniel the Prophet"`,
      );
      expect(
        refusalOf(record, (text) =>
          text.replace('"book": "dar"', '"book": "sdp"').replace(dar, again),
        ),
      ).toBe(`content/${record}:1: ${again} quotes a chapter quoted before it`);
    },
  );
});

describe('the years drawn to scale', () => {
  const YEARS = 'garden/years.md';

  test('move with a date changed in its lesson alone', () => {
    const changed = compiledWith('course.md', (text) =>
      text.replace('[[year:babylon-falls|538 B.C.]]', '[[year:babylon-falls|539 B.C.]]'),
    ).years;
    expect(changed.map(({ groups }) => groups[0]?.periods.slice(0, 2))).toEqual([
      [
        { name: 'Babylon', dates: '606–539 B.C.', start: 0, length: 67, lesson: 35 },
        { name: 'Medo-Persia', dates: '539–331 B.C.', start: 67, length: 208, lesson: 39 },
      ],
    ]);
  });

  test('are refused where the course has no such date, no era for it, or an end before its beginning', () => {
    expect(
      refusalOf(YEARS, (text) => `${text}- The judgment: days-end to days-over, [[lesson:55]]\n`),
    ).toMatch(/^content\/garden\/years\.md:\d+: the course has no date for "days-over"$/);
    expect(
      refusalOf(YEARS, (text) => text.replace('greece-rises to rome-rises', '331 to 161')),
    ).toContain('the course has no date for "331"');
    expect(
      refusalOf(YEARS, (text) => text.replace('greece-rises to rome', 'days-end to rome')),
    ).toMatch(/: Greece ends before it begins$/);
    expect(refusalOf('course.md', (text) => text.replace('|538 B.C.]]', '|538]]'))).toMatch(
      /^content\/course\.md:\d+: "538" is not a year with its era/,
    );
  });
});
