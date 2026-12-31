import { describe, expect, test } from 'bun:test';
import { Chart } from '@manna/chart1844/url';
import { Place } from '@manna/url-state';
import { Option } from 'effect';

import type { Front } from '../content/schema.ts';
import { routeOf as workshopRouteOf } from '../workshop/url.ts';
import { CHART_KEYS, hrefOf, movedTo, pageOf, routeOf, to, WORKSHOP } from './url.ts';

const front: Pick<Front, 'last' | 'books' | 'notes'> = {
  last: 191,
  books: [
    { id: 'cis', title: '', author: '', chapters: 50, studied: 50 },
    { id: 'dar', title: '', author: '', chapters: 34, studied: 0 },
  ],
  notes: ['babylon'],
};
const read = (href: string) => routeOf(front, href);

describe('the reader’s addresses', () => {
  test('are read back as the page they were written for', () => {
    expect(read(to.front())).toEqual({ _tag: 'Front', at: '' });
    expect(read(to.front('books'))).toEqual({ _tag: 'Front', at: 'books' });
    expect(read(to.lesson(33))).toEqual({ _tag: 'Lesson', lesson: 33 });
    expect(read(to.book('cis'))).toEqual({ _tag: 'Book', book: 'cis' });
    expect(read(to.chapter('cis', 50))).toEqual({
      _tag: 'Chapter',
      book: 'cis',
      chapter: 50,
      at: '',
    });
    expect(read(to.chapter('cis', 1))).toEqual({
      _tag: 'Chapter',
      book: 'cis',
      chapter: 1,
      at: '',
    });
    expect(read(to.chapter('dar', 2, 'dar-56-3'))).toEqual({
      _tag: 'Chapter',
      book: 'dar',
      chapter: 2,
      at: 'dar-56-3',
    });
    expect(read(to.study('cis', 1))).toEqual({ _tag: 'Study', book: 'cis', chapter: 1 });
    expect(read(to.note('babylon'))).toEqual({ _tag: 'Note', note: 'babylon' });
  });

  test('lead nowhere for a page there is none of, the workshop’s among them', () => {
    const none = [
      '/lessons/192',
      '/lessons/0',
      '/lessons',
      '/books/cis/51',
      '/books/cis/0',
      '/books/cis/51/study',
      '/books/cis/1/studies',
      '/books/xx',
      '/books/xx/1',
      '/notes/tyre',
      '/decisions',
      WORKSHOP,
      '/workshop/lessons',
    ];
    expect(none.map((href) => read(href)._tag)).toEqual(none.map(() => 'Nowhere'));
  });

  test('stand apart from the workshop’s, whose own opens at the one link to it', () => {
    const home = { parts: [], research: [], sheets: [], decisions: 21 };
    expect(workshopRouteOf(home, WORKSHOP)._tag).toBe('Home');
    expect(workshopRouteOf(home, '/')._tag).not.toBe('Home');
  });

  test('are what a link in a record leads to; a verse opens beside its line', () => {
    expect(hrefOf({ kind: 'note', id: 'babylon' })).toEqual(Option.some('/notes/babylon'));
    expect(hrefOf({ kind: 'lesson', id: '33' })).toEqual(Option.some('/lessons/33'));
    expect(hrefOf({ kind: 'chapter', id: 'cis-2' })).toEqual(Option.some('/books/cis/2'));
    expect(hrefOf({ kind: 'verse', id: 'daniel-2-38' })).toEqual(Option.none());
  });
});

describe('the chart’s addresses', () => {
  test('the chart is a page, one page whatever is open on it', () => {
    for (const href of ['/chart', to.chart(), '/chart?at=2300-snow&depth=paragraph']) {
      expect(read(href)).toEqual({ _tag: 'Chart' });
      expect(Option.isSome(Place.decode(Chart, href))).toBe(true);
      expect(pageOf(read(href))).toBe('/chart');
    }
  });

  test('the head opens the chart, and not the story its bare address tells', () => {
    expect(Option.map(Place.decode(Chart, to.chart()), ({ query }) => query.view)).toEqual(
      Option.some('scroll'),
    );
  });

  test('an old address with any key of the chart leads to the chart with the same query', () => {
    expect([...Chart.policies.query.keys()].toSorted()).toEqual([...CHART_KEYS].toSorted());
    for (const key of CHART_KEYS)
      expect(movedTo(`/?${key}=2300-snow&from=a-letter`)).toEqual(
        Option.some(`/chart?${key}=2300-snow&from=a-letter`),
      );
  });

  test('no other address is moved: the front page, its sections, or a key on another page', () => {
    for (const href of ['/', '/#books', '/?from=a-letter', '/lessons/33?at=1', '/chart?at=goat'])
      expect(movedTo(href)).toEqual(Option.none());
  });
});
