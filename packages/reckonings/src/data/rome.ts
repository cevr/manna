import type { Period } from '../schema.ts';
import { cite, MILLER } from './cite.ts';

export const romeSixSixSix: Period = {
  id: 'rome-666',
  title: 'The number 666 as years of pagan Rome: 158 B.C. to A.D. 508',
  scriptures: [
    { ref: 'Revelation 13:18', text: 'his number [is] Six hundred threescore [and] six' },
  ],
  length: {
    stated: 'six hundred threescore and six',
    unit: 'years',
    count: 666,
    years: 666,
    days: 0,
  },
  reckoning: 'subtract',
  start: {
    year: 158,
    era: 'BC',
    event: 'The league between the Romans and the Jews',
  },
  end: {
    year: 508,
    era: 'AD',
    event: 'The end of the pagan daily sacrifice abomination',
  },
  arithmetic: {
    shown: '666 - 158 = 508',
    quote: cite(
      'esh',
      'ESH 31.1',
      MILLER,
      'the first began 158 years B. C. and lasted 666 years to the end of the pagan daily sacrifice abomination, which was 508 A. D.',
    ),
  },
  reckonedBy: MILLER,
  firstPrinted: { by: MILLER, work: 'esh', ref: 'ESH 31.1', year: 1833 },
  quotes: [],
  leansOn: [],
  standing: {
    verdict: 'unrevisited',
    summary: 'No later source in hand takes this period up again.',
    quotes: [],
  },
  depth: {
    line: 'Miller read 666 as the years of pagan Rome over the people of God, from the league of 158 B.C. to 508.',
    paragraph:
      'Miller divided the fourth kingdom, Rome, into two parts: the first, pagan, began with the league with the Jews in 158 B.C. and lasted 666 years to 508, when the pagan daily sacrifice abomination ended; from 508 he counted the 1290 and 1335.',
    argument: [
      'The fourth and last earthly kingdom was divided into two parts; the first ran 666 years to 508 (ESH 31.1).',
      '666 added to 1335 gives 2001 years from 158 B.C., ending in 1843 (ESH 39.2).',
    ],
  },
};

export const hoseaTwoDays: Period = {
  id: 'hosea-two-days',
  title: "Hosea's two days: 158 B.C. to 1842, the third day from 1843",
  scriptures: [
    {
      ref: 'Hosea 6:2',
      text: 'After two days will he revive us: in the third day he will raise us up',
    },
    { ref: '2 Peter 3:8', text: 'one day [is] with the Lord as a thousand years' },
  ],
  length: { stated: 'two days', unit: 'thousand-year-days', count: 2, years: 2000, days: 0 },
  reckoning: 'subtract',
  start: {
    year: 158,
    era: 'BC',
    event: 'The fourth kingdom, Rome, joined by league with the Jews',
  },
  end: {
    year: 1842,
    era: 'AD',
    event:
      'The two thousand years of tribulation end; 1843 is the first year of the third thousand, the reign with Christ',
  },
  arithmetic: {
    shown: '2000 - 158 = 1842; the third day begins in 1843',
    quote: cite(
      'esh',
      'ESH 39.2',
      MILLER,
      'in the year B. C. 158, which added to 1842 after Christ makes the 2000 years, the year 1843 being the first in the third thousand',
    ),
  },
  reckonedBy: MILLER,
  firstPrinted: { by: MILLER, work: 'esh', ref: 'ESH 39.2', year: 1833 },
  quotes: [
    cite(
      'esh',
      'ESH 39.1',
      MILLER,
      'There remaineth, therefore, but one bible way to explain day, and that is a thousand years',
    ),
    cite(
      'esh',
      'ESH 39.2',
      MILLER,
      'and the 666 added to 1335 makes 2001 and ends in the year 1843',
    ),
  ],
  leansOn: ['rome-666'],
  standing: {
    verdict: 'unrevisited',
    summary: 'No later source in hand takes this period up again.',
    quotes: [],
  },
  depth: {
    line: 'Two days of a thousand years from 158 B.C.: the third day, the reign with Christ, begins in 1843.',
    paragraph:
      'Hosea 6:2 promises revival after two days and raising up in the third. Miller read the days as a thousand years each, as Peter does, and the third as the thousand years of Revelation 20. The two thousand years of the church\'s suffering under Rome began with the league of 158 B.C.: "which added to 1842 after Christ makes the 2000 years, the year 1843 being the first in the third thousand".',
    argument: [
      'Common days and common years cannot be meant, for more than three have passed; "There remaineth, therefore, but one bible way to explain day, and that is a thousand years" (ESH 39.1; 2 Peter 3:8).',
      'The third day is the thousand years in which the saints live and reign with Christ (Revelation 20), so the two before it are a thousand years each (ESH 39.2).',
      'They begin when Rome became joined with the people of God by league, 158 B.C., and end with 1842 (ESH 39.2).',
    ],
  },
};
