import { describe, expect, test } from 'bun:test';

import { type Route, routeOf, to } from './url.ts';

const home = {
  parts: [
    { n: 1, first: 1, last: 13 },
    { n: 2, first: 14, last: 30 },
  ],
  sheets: [
    {
      book: 'cis' as const,
      chapters: Array.from({ length: 50 }, (_, at) => at + 1),
      documents: ['notes'],
    },
  ],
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
    expect(href).toStartWith('/workshop');
    expect(read(href)).toEqual(route);
  });

  test('leaves what is at its default out', () => {
    expect([to.sheet('cis', 1), to.lesson(4), to.lessons(), to.decisions(), to.visuals()]).toEqual([
      '/workshop/guides/cis/1',
      '/workshop/lessons/4',
      '/workshop/lessons',
      '/workshop/decisions',
      '/workshop/visuals',
    ]);
  });

  test.each([
    '/workshop/lessons/31',
    '/workshop/lessons/0',
    '/workshop/lessons/four',
    '/workshop/decisions/22',
    '/workshop/guides/cis/51',
    '/workshop/guides/pp/1',
    '/workshop/guides/cis/about/none',
    '/workshop/guides/xx',
    '/workshop/research/15',
    '/workshop/elsewhere',
    '/decisions/4',
  ])('%s names nothing the course holds, and leads nowhere', (href) => {
    expect(read(href)).toEqual({ _tag: 'Nowhere' });
  });

  test('reads a broken filter as its default', () => {
    expect(read('/workshop/decisions?show=banana')).toEqual({ _tag: 'Decisions', show: 'all' });
  });
});
