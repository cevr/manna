import type { Period } from '../schema.ts';
import { cite, herald, MILLER, review, SNOW, trmc } from './cite.ts';

const smithDoubt = cite(
  'review-1856-smith',
  review('May 1,  1856', '18.5'),
  'Uriah Smith',
  'Although there may still be reason to doubt the exact correctness of that chronology, yet it is clear that it cannot be far from correct.',
);
const smithNearly = cite(
  'review-1859-smith',
  review('June 9,  1859', '18.12'),
  'Uriah Smith',
  'this thousand years when Satan is bound, is at the end of six thousand years from creation, (which are now nearly expired',
);
const slager = cite(
  'review-1866',
  review('January 2,  1866', '40.11'),
  'Review and Herald, editorial note',
  'Chronology is not a subject which will allow us to begin anywhere and end nowhere.',
);

export const sixThousandMiller: Period = {
  id: '6000-miller',
  title: "Six thousand years: Miller's chronology",
  scriptures: [
    { ref: '2 Peter 3:8', text: 'one day [is] with the Lord as a thousand years' },
    { ref: 'Acts 13:20', text: 'judges about the space of four hundred and fifty years' },
  ],
  length: { stated: '6000 years', unit: 'years', count: 6000, years: 6000, days: 0 },
  reckoning: 'subtract',
  start: {
    year: 4157,
    era: 'BC',
    event: 'Creation',
    why: 'Miller gave the judges 448 years with the book of Judges and Paul, where the common chronology gave about 295, which puts the birth of Christ 4157 years after creation.',
  },
  end: {
    year: 1843,
    era: 'AD',
    event: 'The six thousand years end and the great sabbath, the seventh thousand, begins',
  },
  arithmetic: {
    shown: '6000 - 4157 = 1843, or 4157 + 1843 = 6000',
    quote: cite(
      'ltsgj',
      'LTSGJ 25.1',
      MILLER,
      'Then, by adding 1843, we have our 6000 years up to the commencing of the day of rest',
    ),
  },
  reckonedBy: MILLER,
  firstPrinted: {
    by: MILLER,
    work: 'ltsgj',
    ref: 'LTSGJ 25.1',
    year: 1842,
    note: 'Miller\'s table of patriarchs, judges and kings in Miller\'s Works, vol. 1 (MWV1 36-39) sets creation 4157 years before Christ and counts to the "present year, 1840"; the corpus copy gives no printing year for it.',
  },
  quotes: [
    cite(
      'ltsgj',
      'LTSGJ 25.1',
      MILLER,
      "makes the year of Christ's birth, according to our computation, 4157 years after the creation or fall of man",
    ),
    cite(
      'mwv1',
      'MWV1 39',
      MILLER,
      'If this Chronology is not correct, I shall despair of ever getting from the Bible and history, a true account of the age of the world.',
    ),
    cite('mwv1', 'MWV1 39', MILLER, 'I have therefore followed two witnesses instead of one.'),
  ],
  leansOn: [],
  standing: {
    verdict: 'revised',
    summary:
      'Snow kept the 4157 years and counted 6000 full years from an autumn creation to the autumn of 1844. After 1844 Uriah Smith allowed that the chronology might not be exact, and in 1859 wrote that the 6000 years were nearly expired; in 1866 the Review rebuked a tract that set their end in 1866.',
    quotes: [smithDoubt, smithNearly, slager],
  },
  depth: {
    line: 'Miller counted 4157 years from creation to the birth of Christ; 4157 + 1843 = 6000.',
    paragraph:
      'Miller held that the common chronology, 4004 years from creation to Christ, was short by more than 150 years, chiefly in the time of the judges: the book of Judges gives 448 years and Paul "about the space of four hundred and fifty" (Acts 13:20), where the chronologers gave about 295. That puts the birth of Christ 4157 years after creation, and "by adding 1843, we have our 6000 years", the close of the world\'s six days and the beginning of its sabbath.',
    argument: [
      'The six days of creation shadow six thousand years, and the seventh day the thousand years of rest that follow (Miller, LTSGJ 25.1; 2 Peter 3:8).',
      "Miller's table from Adam to Christ runs through the patriarchs, the sojourn, the judges and the kings to the seventh year of Artaxerxes, 457 B.C., and sets the birth of Christ at 4157 years from creation (MWV1 36-39).",
      'Where 1 Kings 6:1 cannot be reconciled with the judges and with Paul, he "followed two witnesses instead of one" (MWV1 39).',
      'He set the whole on the event: "If this Chronology is not correct, I shall despair of ever getting from the Bible and history, a true account of the age of the world" (MWV1 39).',
    ],
  },
};

export const sixThousandSnow: Period = {
  id: '6000-snow',
  title: 'Six thousand full years, autumn to autumn: Snow',
  scriptures: [
    { ref: 'Genesis 1:29', text: 'every herb bearing seed' },
    { ref: 'Exodus 12:2', text: 'This month [shall be] unto you the beginning of months' },
  ],
  length: { stated: '6000 years', unit: 'years', count: 6000, years: 6000, days: 0 },
  reckoning: 'full-years',
  start: {
    year: 4157,
    era: 'BC',
    season: 'autumn',
    event: 'Creation, the year beginning in autumn',
    why: 'Snow: chronologers, Jewish and Christian, begin the years of the world in autumn; man was first to live on ripe fruits and seeds; the reckoning of years from creation begins with Tisri, the autumn month.',
  },
  end: {
    year: 1844,
    era: 'AD',
    season: 'autumn',
    event: 'The six thousand years complete in the seventh month of 1844',
  },
  arithmetic: {
    shown:
      '4156 years and a fraction before the Christian era + 1843 years and a fraction = 6000 full years, ending within 1844',
    quote: cite(
      'trmc',
      trmc('1.3'),
      SNOW,
      'Deducting this from 6000 years, the remainder is 1843 and a fraction. Therefore the period will end within A. D. 1844.',
    ),
  },
  reckonedBy: SNOW,
  firstPrinted: {
    by: SNOW,
    work: 'herald-1844-spring',
    ref: herald('April 3,  1844', '69.1'),
    year: 1844,
    note: 'A letter dated New York, Feb. 16, 1844, which the Advent Herald reprinted "From the Midnight Cry"; that Midnight Cry issue is not in hand.',
  },
  quotes: [
    cite(
      'herald-1844-spring',
      herald('April 3,  1844', '69.1'),
      SNOW,
      'On the whole, therefore, I conclude that the 6000 years began in Autumn.',
    ),
    cite(
      'herald-1844-spring',
      herald('April 3,  1844', '69.1'),
      SNOW,
      'And from all that I have as yet been able to discover in the chronology of the world, these years will be complete in the autumn of 1844.',
    ),
    cite(
      'trmc',
      trmc('4.3'),
      SNOW,
      'On the first day of the 7th month, 6000 years being complete, from the first day of the week of creation, the great millennial Sabbath will be introduced',
    ),
    cite(
      'herald-1844-autumn',
      herald('October 2,  1844', '69.15'),
      'C. S., Advent Herald',
      '6000 years must therefore terminate in the 7th month',
    ),
  ],
  leansOn: ['6000-miller'],
  standing: {
    verdict: 'disputed',
    summary:
      'No Seventh-day Adventist source in hand dates the end of the 6000 years to 1844 after the disappointment: Uriah Smith (1856) allowed the chronology might not be exact and wrote in 1859 that the 6000 years were nearly expired, and the Review (1866) rebuked a tract that set their end in 1866.',
    quotes: [smithDoubt, smithNearly, slager],
  },
  depth: {
    line: 'Snow counted the same 6000 years as whole years from an autumn creation, so they end in the autumn of 1844, not in 1843.',
    paragraph:
      'Snow kept Miller\'s 4157 years before the Christian era but read them as 4156 years and a fraction, since creation fell in autumn. "Deducting this from 6000 years, the remainder is 1843 and a fraction. Therefore the period will end within A. D. 1844", on the first day of the seventh month, when "the great millennial Sabbath will be introduced".',
    argument: [
      'The great week of 6000 years must be filled out before the seventh thousand, the rest that remains to the people of God (Snow, HST April 3, 1844, 69.1).',
      'Creation fell in autumn: so the chronologers held; man was to live on fruits and seeds, ripe in autumn; and the year counted from creation still began with Tisri, while the year from the Exodus began with Abib in spring (Exodus 12:2).',
      "Usher's 4004 years lose 153 years in the judges; added back, the Christian era began in the year of the world 4157, that is, after 4156 years and a fraction (TRMC 1.3).",
      'Six thousand full years from an autumn creation are complete in the autumn of 1844: "6000 years must therefore terminate in the 7th month" (C. S., HST October 2, 1844, 69.15).',
    ],
  },
};
