import type { Period } from '../schema.ts';
import { cite, herald, MILLER, review } from './cite.ts';

const leviticus258 = {
  ref: 'Leviticus 25:8',
  text: 'seven sabbaths of years unto thee, seven times seven years',
};
const leviticus259 = {
  ref: 'Leviticus 25:9',
  text: 'on the tenth [day] of the seventh month, in the day of atonement',
};
const shieldNoClue = cite(
  'review-1857-smith',
  review('August 27,  1857', '129.14'),
  'The Advent Shield (January 1845), reprinted in the Review',
  'But there was no clue to the time, in the respective years B. C., at which the several periods began',
);

export const jubileeMiller: Period = {
  id: 'jubilee-miller',
  title: 'The great jubilee, 2450 years: Miller, 607 B.C. to 1843',
  scriptures: [leviticus258, leviticus259],
  length: {
    stated: 'forty-nine times fifty years',
    unit: 'jubilees',
    count: 49,
    years: 2450,
    days: 0,
  },
  reckoning: 'subtract',
  start: {
    year: 607,
    era: 'BC',
    event:
      "The seventy years' captivity begins, and the jubilees can no longer be kept in their order",
  },
  end: {
    year: 1843,
    era: 'AD',
    event:
      'The last trumpet, the great jubilee: liberty to the captives and the inheritance to the saints',
  },
  arithmetic: {
    shown: '49 × 50 = 2450; 2450 - 607 = 1843',
    quote: cite(
      'ltsgj',
      'LTSGJ 30.1',
      MILLER,
      'which 607 years taken from 2450 years, will leave 1843 after the birth of Christ.',
    ),
  },
  reckonedBy: MILLER,
  firstPrinted: { by: MILLER, work: 'ltsgj', ref: 'LTSGJ 30.1', year: 1842 },
  quotes: [
    cite(
      'ltsgj',
      'LTSGJ 28.7',
      MILLER,
      'This will take no less than forty-nine times fifty years, which is 2450 years, to bring us to the great Jubilee',
    ),
    cite(
      'ltsgj',
      'LTSGJ 30.1',
      MILLER,
      'The land which is given to the saints by promise, would not be inherited until the 2450 years of captivity should be completed',
    ),
  ],
  leansOn: [],
  standing: {
    verdict: 'revised',
    summary:
      'In 1844 the jubilee was counted, like the 2300 and the 2520, as whole years into 1844, its trumpet due on the tenth day of the seventh month.',
    quotes: [
      cite(
        'herald-1844-autumn',
        herald('October 2,  1844', '69.14'),
        'C. S., Advent Herald',
        'And it is just the same with the other periods, 2520 and 2450.',
      ),
    ],
  },
  depth: {
    line: 'Forty-nine jubilees of fifty years, 2450 years, from the captivity of 607 B.C. reach 1843.',
    paragraph:
      'The law counted seven sabbaths of years, forty-nine years, and blew the jubilee trumpet on the day of atonement of the fiftieth (Leviticus 25:8, 9). Miller took the jubilee of jubilees to be "forty-nine times fifty years, which is 2450 years", counted from when the jubilees were broken off by the seventy years\' captivity in 607 B.C.: "607 years taken from 2450 years, will leave 1843."',
    argument: [
      'Every seventh day, seventh year and fiftieth year was a sabbath; the great jubilee is the antitype of them all, and takes forty-nine times fifty years (Miller, LTSGJ 28.7).',
      "The jubilees could no longer be kept in order once the people went into the seventy years' captivity, 607 B.C. (LTSGJ 30.1).",
      'The land promised to the saints is not inherited until the 2450 years are complete: 1843 (LTSGJ 30.1).',
    ],
  },
};

export const jubilee1844: Period = {
  id: 'jubilee-1844',
  title: 'The great jubilee as whole years, 607 B.C. to 1844',
  scriptures: [leviticus259],
  length: {
    stated: 'forty-nine times fifty years',
    unit: 'jubilees',
    count: 49,
    years: 2450,
    days: 0,
  },
  reckoning: 'full-years',
  start: {
    year: 607,
    era: 'BC',
    event: "The seventy years' captivity begins",
  },
  end: {
    year: 1844,
    era: 'AD',
    event:
      'The jubilee year: its trumpet due on the tenth day of the seventh month, the day of atonement',
  },
  arithmetic: {
    shown:
      'As for the 2300 from 457 B.C., the 2450 from 607 B.C. need the whole of 607 and of 1843, so reach into 1844',
    quote: cite(
      'herald-1844-autumn',
      herald('October 2,  1844', '69.14'),
      'C. S., Advent Herald',
      'And it is just the same with the other periods, 2520 and 2450.',
    ),
  },
  reckonedBy: 'C. S. (the Advent Herald names a letter from Sister C. Stowe of Hillsboro)',
  firstPrinted: {
    by: 'C. S.',
    work: 'herald-1844-autumn',
    ref: herald('October 2,  1844', '69.18'),
    year: 1844,
    note: 'Letter dated Sept. 16th, 1844, signed "C. S."; the editors\' note of the same issue names "a letter from Sister C. Stowe of Hillsboro\'".',
  },
  quotes: [
    cite(
      'herald-1844-autumn',
      herald('October 2,  1844', '69.18'),
      'C. S., Advent Herald',
      'the whole round of Jubilees, commencing at the beginning of the 70 years captivity, 607, and extending to the present year',
    ),
    cite(
      'herald-1844-autumn',
      herald('October 2,  1844', '68.3'),
      'The Advent Herald, editors',
      "and also a letter from Sister C. Stowe of Hillsboro', on the same subject.",
    ),
    cite(
      'herald-1844-autumn',
      herald('October 16,  1844', '88.16'),
      MILLER,
      'It was a memorial every 50th year; and began on the same day that the high priest made an-atonement',
    ),
    cite(
      'review-1857-smith',
      review('August 27,  1857', '129.14'),
      'The Advent Shield (January 1845), reprinted in the Review',
      'the great jubilee, or 2450 years, commencing in B. C. 607',
    ),
  ],
  leansOn: ['jubilee-miller', '2300-snow'],
  standing: {
    verdict: 'disputed',
    summary:
      'No later source in hand dates the jubilee again. The Advent Shield of January 1845 wrote that no one knew at what time in their B.C. years the periods began, so their time in 1844 could not be marked.',
    quotes: [shieldNoClue],
  },
  depth: {
    line: 'Counted as whole years, the 2450 years from 607 B.C. reach into 1844, and the jubilee trumpet sounded on the day of atonement.',
    paragraph:
      'In September 1844 a letter signed C. S. made the same correction to the jubilee as Snow made to the 2300 and the 2520: begun inside 607 B.C., the 2450 years must run into 1844, and the jubilee trumpet was blown on the tenth day of the seventh month (Leviticus 25:9), the same day as the atonement.',
    argument: [
      'None of the periods that began B.C. could end within 1843: it takes the whole of both 457 and 1843 to make 2300, "And it is just the same with the other periods, 2520 and 2450" (C. S., HST October 2, 1844, 69.14).',
      'The jubilee trumpet sounded on the day of atonement, and all in bondage went free (69.17); so the round of jubilees from 607 makes 1844 the jubilee year (69.18).',
      'Miller, October 1844: the jubilee "began on the same day that the high priest made an-atonement", and if the 2520 and 2300 were right it must come that fall (HST October 16, 1844, 88.16).',
    ],
  },
};
