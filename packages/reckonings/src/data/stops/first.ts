import { Option } from 'effect';

import {
  chapterTitle,
  count,
  label,
  line,
  paragraph,
  part,
  pull,
  reckoner,
  references,
  said,
  span,
  standing,
  titleOf,
  verse,
  type Stop,
} from './stop.ts';

const sevenTimes: Stop = {
  id: 'the-seven-times',
  title: said(
    'The seven times',
    verse('seven-times', 0, 'Leviticus 26:18'),
    count('times threatened', 7),
  ),
  chapter: 'seven-times',
  picture: { _tag: 'Wanted', shows: 'The people of God in bondage, or the captive king' },
  opening: Option.some({
    headline: said(
      'Seven times over',
      verse('seven-times', 0, 'Leviticus 26:18'),
      count('times threatened', 7),
    ),
    standfirst: [
      said(
        'A threat in Leviticus, read as a number, made 2520 years.',
        part('2520-miller', 'paragraph', 'Leviticus 26 threatens Israel with punishment'),
        part('2520-miller', 'line', 'Seven times of 360 years, 2520 years'),
      ),
      said(
        'Miller ended them in 1843, Snow in the autumn of 1844, and Edson, in 1856, in 1798.',
        part('2520-miller', 'line', 'reach 1843'),
        part('2520-snow', 'line', 'the seven times end in the autumn of 1844'),
        part('2520-edson', 'paragraph', 'In 1856 Hiram Edson argued'),
        part('2520-edson', 'line', 'and end in 1798'),
      ),
      said(
        'Then the Review let the number go.',
        part(
          '2520-miller',
          'standing',
          'the Review (1864) denied that Leviticus 26 holds a prophetic period at all',
        ),
      ),
    ],
    line: said(
      'One warning in Leviticus, three reckonings of it, and a denial.',
      count('warnings of the seven times', 1),
      count('reckonings of the seven times', 3),
      part('2520-miller', 'standing', 'denied that Leviticus 26 holds a prophetic period at all'),
    ),
  }),
  facts: [
    {
      name: label('Scripture'),
      value: references('2520-miller', 'Leviticus 26:18', 'Isaiah 7:8', '2 Chronicles 33:11'),
      opens: Option.none(),
    },
    {
      name: label('Length'),
      value: said(
        'Seven times of 360 years: 2520 years',
        part('2520-miller', 'line', 'Seven times of 360 years, 2520 years'),
        count('times threatened', 7),
      ),
      opens: Option.none(),
    },
    {
      name: reckoner('2520-miller'),
      value: span('2520-miller'),
      opens: Option.some('2520-miller'),
    },
    { name: reckoner('2520-snow'), value: span('2520-snow'), opens: Option.some('2520-snow') },
    { name: reckoner('2520-edson'), value: span('2520-edson'), opens: Option.some('2520-edson') },
    {
      name: label('On the chart'),
      value: said(
        'The sum at the head of the 1843 chart',
        part('seven-times', 'position', 'Top band, centre right (1843)'),
        part('seven-times', 'paragraph', 'The 1843 chart works it out'),
      ),
      opens: Option.some('seven-times'),
    },
  ],
  sections: [
    {
      id: 'the-warning',
      heading: label('The warning'),
      blocks: [
        line('seven-times', 0),
        verse('seven-times', 0, 'Leviticus 26:18'),
        line('seven-times', 1),
      ],
    },
    {
      id: 'miller',
      heading: said(
        'Miller begins with a captive king',
        part('2520-miller', 'paragraph', 'beginning when Judah lost its independence'),
        part('2520-miller', 'paragraph', 'at the captivity of Manasseh, 677 B.C.'),
      ),
      blocks: [paragraph('2520-miller', 4), line('seven-times', 3)],
    },
    {
      id: 'snow',
      heading: said(
        'Snow asks what season it was',
        part('2520-snow', 'paragraph', 'asked when in that year Manasseh was taken'),
      ),
      blocks: [paragraph('2520-snow', 6), pull('trmc-august-22-1844-page-2-1-from-that-time-2520')],
    },
    {
      id: 'edson',
      heading: said(
        'Edson begins again',
        part('2520-edson', 'paragraph', 'so the start must be earlier'),
      ),
      blocks: [paragraph('2520-edson', 3)],
    },
    {
      id: 'afterwards',
      heading: label('What became of it'),
      blocks: [standing('2520-miller'), pull('arsh-january-26-1864-page-68-12-so-then-there-is')],
    },
  ],
  covered: [
    { chapter: 'seven-times', line: 2, by: '2520-snow' },
    { chapter: 'seven-times', line: 4, by: '2520-edson' },
  ],
  see: ['2520-miller', '2520-snow', '2520-edson', 'seven-times'],
};

const greatJubilee: Stop = {
  id: 'the-great-jubilee',
  title: label('The great jubilee'),
  chapter: 'great-jubilee',
  picture: { _tag: 'Wanted', shows: 'A man come home to his own land' },
  opening: Option.none(),
  facts: [
    {
      name: label('Scripture'),
      value: references('jubilee-miller', 'Leviticus 25:8', 'Leviticus 25:9'),
      opens: Option.none(),
    },
    {
      name: reckoner('jubilee-miller'),
      value: span('jubilee-miller'),
      opens: Option.some('jubilee-miller'),
    },
    {
      name: reckoner('jubilee-1844'),
      value: span('jubilee-1844'),
      opens: Option.some('jubilee-1844'),
    },
  ],
  sections: [
    {
      id: 'the-fiftieth-year',
      heading: chapterTitle('great-jubilee'),
      blocks: [line('great-jubilee', 0), verse('great-jubilee', 0, 'Leviticus 25:10')],
    },
    {
      id: 'forty-nine-jubilees',
      heading: titleOf('jubilee-miller'),
      blocks: [paragraph('jubilee-miller', 2), line('great-jubilee', 2)],
    },
    {
      id: 'whole-years',
      heading: titleOf('jubilee-1844'),
      blocks: [paragraph('jubilee-1844', 4)],
    },
    {
      id: 'afterwards',
      heading: label('What became of it'),
      blocks: [standing('jubilee-1844')],
    },
  ],
  covered: [{ chapter: 'great-jubilee', line: 1, by: 'jubilee-miller' }],
  see: ['jubilee-miller', 'jubilee-1844'],
};

/** Stops 1 to 6. */
export const first: ReadonlyArray<Stop> = [sevenTimes, greatJubilee];
