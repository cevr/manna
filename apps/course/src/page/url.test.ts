import { describe, expect, test } from 'bun:test';

import { type Route, routeOf, to } from './url.ts';

const home = {
  parts: [
    { n: 1, first: 1, last: 13 },
    { n: 2, first: 14, last: 30 },
  ],
  sheets: [{ book: 'cis' as const, chapters: 50, documents: ['notes'] }],
  research: ['01'],
  decisions: 21,
};
const read = (href: string) => routeOf(home, href);

describe('an address', () => {
  test.each<readonly [string, Route]>([
    [to.home(), { _tag: 'Home' }],
    [to.plan(3), { _tag: 'Plan', section: 3 }],
    [to.lessons(25), { _tag: 'Lessons', stage: 25 }],
    [to.lesson(14), { _tag: 'Lesson', lesson: 14, part: 2, form: 'chapter', teacher: false }],
    [
      to.lesson(14, 'guide', true),
      { _tag: 'Lesson', lesson: 14, part: 2, form: 'guide', teacher: true },
    ],
    [to.decision(4), { _tag: 'Question', decision: 4 }],
    [to.guides(), { _tag: 'Guides' }],
    [to.book('pp'), { _tag: 'Book', book: 'pp' }],
    [to.sheet('cis', 1, true), { _tag: 'Sheet', book: 'cis', chapter: 1, teacher: true }],
    [
      to.document('cis', 'notes', 2),
      { _tag: 'Document', book: 'cis', document: 'notes', section: 2 },
    ],
    [to.decisions('open'), { _tag: 'Decisions', show: 'open' }],
    [to.research(), { _tag: 'Research' }],
    [to.researchFile('01', 4), { _tag: 'ResearchFile', file: '01', section: 4 }],
    [to.visuals('paint', 2), { _tag: 'Visuals', kind: 'paint', part: 2 }],
  ])('%s leads where the link that wrote it says', (href, route) => {
    expect(read(href)).toEqual(route);
  });

  test('leaves what is at its default out', () => {
    expect([to.sheet('cis', 1), to.lesson(4), to.lessons(), to.decisions(), to.visuals()]).toEqual([
      '/guides/cis/1',
      '/lessons/4',
      '/lessons',
      '/decisions',
      '/visuals',
    ]);
  });

  test.each([
    '/lessons/31',
    '/lessons/0',
    '/lessons/four',
    '/decisions/22',
    '/guides/cis/51',
    '/guides/pp/1',
    '/guides/cis/about/none',
    '/guides/xx',
    '/research/15',
    '/elsewhere',
  ])('%s names nothing the course holds, and leads nowhere', (href) => {
    expect(read(href)).toEqual({ _tag: 'Nowhere' });
  });

  test('reads a broken filter as its default', () => {
    expect(read('/decisions?show=banana')).toEqual({ _tag: 'Decisions', show: 'all' });
  });
});
