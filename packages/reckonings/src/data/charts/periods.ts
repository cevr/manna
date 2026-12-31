import type { ChartElement } from '../../schema.ts';
import { cite } from '../cite.ts';
import { ad, at, bc, box, sum } from './place.ts';

/** 158 B.C.: the league of the Jews and Romans */
export const league158: ChartElement = {
  id: 'league-158',
  charts: ['1843', '1850'],
  group: 'periods',
  title: '158 B.C.: the league of the Jews and Romans',
  scriptures: [
    { ref: 'Daniel 11:23', text: 'And after the league [made] with him he shall work deceitfully' },
  ],
  span: { start: bc(158), end: ad(508) },
  symbol: 'The date 158 with its note.',
  position: 'Second band, centre right (1843); the date column (1850).',
  quotes: [
    cite(
      'mwv2',
      'MWV2 83.3',
      'William Miller',
      'Take 158 from 666 and you will have 508. Then in the year A. D. 508 Paganism ceased.',
    ),
  ],
  depth: {
    line: 'Rome enters the prophecy at its league with the Jews, 158 B.C.; 666 years from it reach 508.',
    paragraph:
      'The 1843 chart prints 158 with 1 Maccabees and Josephus and Daniel 11:23. Miller counted the 666 of Revelation 13 from this league to A.D. 508, when paganism ceased; neither chart prints the 666.',
    argument: ['Daniel 11:23.', 'Miller: take 158 from 666 and you have 508 (MWV2 83.3).'],
  },
  placements: [
    at('1843', box(0.51, 0.88, 0.29, 0.31), 'c43-158'),
    at('1850', box(0.385, 0.46, 0.225, 0.27), 'c50-168'),
  ],
  sums: [],
  periods: ['rome-666'],
  notes: [],
};

/** The seven times, 2520 years: 677 B.C. to 1843 */
export const sevenTimes: ChartElement = {
  id: 'seven-times',
  charts: ['1843', '1850'],
  group: 'periods',
  title: 'The seven times, 2520 years: 677 B.C. to 1843',
  scriptures: [
    { ref: 'Leviticus 26:28', text: 'I, even I, will chastise you seven times for your sins.' },
    {
      ref: '2 Chronicles 33:11',
      text: 'which took Manasseh among the thorns, and bound him with fetters, and carried him to Babylon.',
    },
  ],
  span: { start: bc(677), end: ad(1843) },
  symbol:
    'The date 677, "Israel carried captive", and the sum 2520 less 677 is 1843; on the 1843 chart also the working 7 x 12 = 84 months x 30 = 2520.',
  position:
    'Top band, centre right (1843); the head of the date column and the Explanation of the Time, bottom right (1850).',
  quotes: [
    cite(
      'tsam',
      'TSAM 33.1',
      'Apollos Hale',
      'The first of the prophetic periods, which are considered as main pillars in the calculations of Mr. Miller, is found in Leviticus 26:18-28.',
    ),
    cite('tsam', 'TSAM 37.2', 'Apollos Hale', 'Manasseh was the pride and the ruin of the Jews.'),
    cite('mwv2', 'MWV2 262.2', 'William Miller', 'I answer, In the year 677 before Christ'),
  ],
  depth: {
    line: "Seven prophetic times, 2520 years, from Manasseh's captivity in 677 B.C.: 1843 on both charts.",
    paragraph:
      'The 1843 chart works it out: 7 times x 12 months x 30 days = 2520, and 2520 less 677 = 1843. The 1850 chart keeps 677 and still prints "1843 years after Christ added to 677, make 2520": the one sum on it not moved to 1844. Snow had moved the 2520 to the autumn of 1844 by counting whole years from the autumn of 677 (2520-snow); Edson later counted a second 2520 from 723 B.C. to 1798 (2520-edson), which neither chart draws.',
    argument: [
      'Leviticus 26:28; 2 Chronicles 33:11.',
      "Hale: the seven times are the first of Miller's main pillars (TSAM 33.1); begun at Manasseh's captivity, when the Jews' power was broken (TSAM 37.2).",
      'Miller: the captivity was in 677 before Christ (MWV2 262.2).',
      '1843 chart: 677 + 1843 = 2520, "Termination of 7 times" 1843.',
      '1850 chart: the same sum, 677 + 1843 = 2520, beside 2300 and 45 years reckoned to 1844.',
    ],
  },
  placements: [
    at('1843', box(0.505, 0.63, 0.025, 0.065), 'c43-677'),
    at('1843', box(0.66, 0.98, 0.025, 0.13), 'c43-2520-sum', 'c43-2520-calc'),
    at('1850', box(0.385, 0.46, 0.02, 0.08), 'c50-677'),
    at('1850', box(0.7, 0.99, 0.915, 0.94), 'c50-2520'),
  ],
  sums: [
    sum(
      '2520-1843',
      '1843',
      '2520 7 times / 677 / 1843. Termination of 7 times.',
      'subtract',
      bc(677),
      2520,
      ad(1843),
    ),
    sum(
      '2520-1850',
      '1850',
      'The treading down of Israel by the gentiles commenced before Christ 677; 1843 years after Christ added to 677, make 2520 yrs. 7 times.',
      'subtract',
      bc(677),
      2520,
      ad(1843),
    ),
  ],
  periods: ['2520-miller', '2520-snow', '2520-edson'],
  notes: [
    {
      kind: 'changed',
      text: 'The 1850 chart moves the 2300 and the 1335 to 1844 but prints the 2520 still as 677 + 1843 = 2520; it gives no 1844 for the seven times.',
    },
    {
      kind: 'differs',
      text: 'Snow (1844) ends the 2520 in the autumn of 1844 by whole years from the autumn of 677 B.C. (2520-snow); both charts print the subtraction that ends it in 1843.',
    },
    {
      kind: 'later',
      text: "Edson's 723 B.C. to 1798 seven times for the northern kingdom (1856) is on neither chart; both charts draw one 2520 only, from the captivity of Manasseh of Judah.",
    },
  ],
};

/** The 2300 days: 457 B.C. to 1843 (1843 chart), to 1844 (1850 chart) */
export const twentyThreeHundred: ChartElement = {
  id: 'twenty-three-hundred',
  charts: ['1843', '1850'],
  group: 'periods',
  title: 'The 2300 days: 457 B.C. to 1843 (1843 chart), to 1844 (1850 chart)',
  scriptures: [
    {
      ref: 'Daniel 8:14',
      text: 'Unto two thousand and three hundred days; then shall the sanctuary be cleansed.',
    },
    {
      ref: 'Daniel 9:25',
      text: 'from the going forth of the commandment to restore and to build Jerusalem',
    },
  ],
  span: { start: bc(457), end: ad(1844) },
  symbol:
    'The date 457, the decree to restore and build Jerusalem, and the sum to the end of the 2300 days: 2300 less 457 = 1843 (1843 chart); 1844 in the date column, and 965 + 30 + 1260 + 45 = 2300 in the Explanation of the Time (1850 chart).',
  position:
    'Top band, centre (1843); the date column and the Explanation of the Time, bottom right (1850).',
  quotes: [
    cite(
      'tsam',
      'TSAM 42.2',
      'Apollos Hale',
      'The second of the prophetic periods, which are considered main pillars in Mr. M’s calculations, is found Daniel 8:14.',
    ),
    cite(
      'review-1850',
      'ARSH December 1850, page 13.5',
      'James White, editor',
      'This was the date written upon the “chronological chart of the visions of Daniel and John, published by J. V. Himes, 14 Devonshire St.”',
    ),
    cite(
      'ew',
      'EW 74.1',
      'Ellen G. White',
      'I have seen that the 1843 chart was directed by the hand of the Lord, and that it should not be altered',
    ),
  ],
  depth: {
    line: "From the decree of 457 B.C., 2300 years: 1843 by the 1843 chart's subtraction, 1844 on the 1850 chart.",
    paragraph:
      'The 1843 chart subtracts: 2300 less 457 = 1843, "Termination of 2300 days, and end of Indignation". The 1850 chart puts 1844 at the end of the 2300 days and breaks them into four parts that add to 2300: 457 B.C. to 508-9, the daily, 965; to 538-9, 30; the papal abomination to 1798-9, 1260; and 1798-9 to 1844, 45. Its last part counts from 1799, so the parts reach 1844 as Snow\'s whole years from the autumn of 457 B.C. do.',
    argument: [
      'Daniel 8:14; 9:25.',
      'Hale: the 2300 days are the second main pillar (TSAM 42.2).',
      'The Review (1850): 457 B.C. was the date written on the chart Himes published (ARSH December 1850, 13.5).',
      '1843 chart: 2300 - 457 = 1843.',
      '1850 chart: 965 + 30 + 1260 + 45 = 2300, to 1844.',
      'Ellen White: the 1843 chart was directed by the hand of the Lord and should not be altered; His hand hid a mistake in some of the figures (EW 74.1; first printed PT November 1, 1850).',
    ],
  },
  placements: [
    at('1843', box(0.505, 0.68, 0.135, 0.18), 'c43-457'),
    at('1843', box(0.68, 0.98, 0.12, 0.18), 'c43-2300-sum'),
    at('1850', box(0.385, 0.46, 0.1, 0.15), 'c50-457'),
    at('1850', box(0.465, 0.7, 0.02, 0.1), 'c50-dan8-text'),
    at('1850', box(0.39, 0.46, 0.62, 0.69), 'c50-1844'),
    at('1850', box(0.7, 0.99, 0.94, 0.99), 'c50-2300-parts'),
  ],
  sums: [
    sum(
      '2300-1843',
      '1843',
      '2300 / 457 / 1843. Termination of 2300 days',
      'subtract',
      bc(457),
      2300,
      ad(1843),
    ),
    sum(
      '2300-1850',
      '1850',
      'The 2300 days ... TERMINATE. 1844. / 2300 yrs.',
      'full-years',
      bc(457),
      2300,
      ad(1844),
      { parts: ['daily-1850', '30-1850', '1260-dominion-1850', '45-1850'] },
    ),
    sum(
      'daily-1850',
      '1850',
      'The length of the daily, Dan. 8:13. from B.C. 457 to A.D. 508_9 = 965 yrs.',
      'subtract',
      bc(457),
      965,
      ad(508),
    ),
    sum(
      '30-1850',
      '1850',
      'From the daily taken away, to the papacy being set up, 538_9 = 30 yrs.',
      'add',
      ad(508),
      30,
      ad(538),
    ),
    sum(
      '1260-dominion-1850',
      '1850',
      'Time of the papal desolating abomination, to 1798_9 = 1260 yrs.',
      'add',
      ad(538),
      1260,
      ad(1798),
    ),
    sum('45-1850', '1850', 'From 1798_9 to 1844 = 45 yrs.', 'add', ad(1799), 45, ad(1844)),
  ],
  periods: ['2300-miller', '2300-snow'],
  notes: [
    {
      kind: 'changed',
      text: 'The 1843 chart ends the 2300 days in 1843; the 1850 chart in 1844, with the ministration of Christ in the holy place.',
    },
    {
      kind: 'differs',
      text: 'The 1850 chart\'s 45 years run "from 1798_9 to 1844": from 1799, not from 1798 where its 1260 ends, so its four parts reach 1844.',
    },
  ],
};

/** The seventy weeks: 457 B.C. to A.D. 34 */
export const seventyWeeks: ChartElement = {
  id: 'seventy-weeks',
  charts: ['1850'],
  group: 'periods',
  title: 'The seventy weeks: 457 B.C. to A.D. 34',
  scriptures: [
    {
      ref: 'Daniel 9:25',
      text: 'from the going forth of the commandment to restore and to build Jerusalem unto the Messiah the Prince',
    },
    {
      ref: 'Daniel 9:27',
      text: 'in the midst of the week he shall cause the sacrifice and the oblation to cease',
    },
  ],
  span: { start: bc(457), end: ad(34) },
  symbol:
    '"457 Commencement of the 2300 days and the 70 weeks"; a crucifix at A.D. 31; "Midst of the week. 70 weeks end. 34".',
  position: 'The date column of the 1850 chart.',
  quotes: [
    cite(
      'tsam',
      'TSAM 56.3',
      'Apollos Hale',
      'we have only to go back that number of years from the death of Christ and we are brought necessarily to the year 457 B. C.',
    ),
  ],
  depth: {
    line: 'The first 490 of the 2300 years: the cross in the midst of the last week, A.D. 31; the end, A.D. 34.',
    paragraph:
      'The 1843 chart draws the cross but prints no 70 weeks. The 1850 chart prints them: from 457 B.C., the crucifixion A.D. 31 in the midst of the week, and the end of the 70 weeks in A.D. 34, which ties the start of the 2300 to the cross.',
    argument: [
      'Daniel 9:24-27.',
      'Hale: going back 490 years from the death of Christ brings us to 457 B.C. (TSAM 56.3).',
    ],
  },
  placements: [
    at('1850', box(0.385, 0.46, 0.1, 0.15), 'c50-457'),
    at('1850', box(0.39, 0.46, 0.275, 0.345), 'c50-cross', 'c50-34'),
  ],
  sums: [
    sum(
      '70-weeks-1850',
      '1850',
      '457 Commencement of the 2300 days and the 70 weeks ... 70 weeks end. 34',
      'full-years',
      bc(457),
      490,
      ad(34),
    ),
  ],
  periods: ['70-weeks-miller', '70-weeks-snow'],
  notes: [
    {
      kind: 'changed',
      text: 'The 70 weeks, A.D. 31 and A.D. 34 are printed only on the 1850 chart.',
    },
  ],
};

/** The daily taken away, 508 */
export const theDaily: ChartElement = {
  id: 'the-daily',
  charts: ['1843', '1850'],
  group: 'periods',
  title: 'The daily taken away, 508',
  scriptures: [
    {
      ref: 'Daniel 11:31',
      text: 'and shall take away the daily [sacrifice], and they shall place the abomination that maketh desolate.',
    },
    { ref: 'Daniel 12:11', text: 'from the time [that] the daily [sacrifice] shall be taken away' },
  ],
  symbol:
    'The date 508: "Taking away of the daily sacrifice" (1843); "Pagan Dominion or The DAILY taken away. Dan. 11:31. 508" (1850).',
  position: 'Fourth band, centre (1843); the date column (1850).',
  quotes: [
    cite(
      'mwv2',
      'MWV2 96.1',
      'William Miller',
      'we must conclude there were 30 years from A. D. 508, when Paganism ceased, before the image beast, or Papal Rome, would begin her reign.',
    ),
    cite(
      'tsam',
      'TSAM 63.3',
      'Apollos Hale',
      'We may be assisted in settling its true application by determining the meaning of “the daily.”',
    ),
  ],
  depth: {
    line: '"The daily" is paganism; its taking away in 508 starts the 1290 and 1335 years.',
    paragraph:
      'Both charts put the taking away of the daily in 508, thirty years before the papacy was set up in 538. The 1843 chart calls it "the daily sacrifice"; the 1850 chart names it "Pagan Dominion or The DAILY" and counts "the length of the daily" from 457 B.C. to 508-9, 965 years, as the first part of the 2300.',
    argument: [
      'Daniel 11:31; 12:11.',
      'Miller: 30 years from A.D. 508, when paganism ceased, to the reign of Papal Rome (MWV2 96.1).',
      'Hale weighs the meaning of "the daily" (TSAM 63.3).',
    ],
  },
  placements: [
    at('1843', box(0.51, 0.63, 0.58, 0.61), 'c43-508'),
    at('1850', box(0.385, 0.46, 0.385, 0.425), 'c50-490'),
  ],
  sums: [],
  periods: ['rome-666', '1290-miller'],
  notes: [
    {
      kind: 'changed',
      text: 'The 1850 chart names the daily "Pagan Dominion" and makes its length, 457 B.C. to 508-9, 965 years, a part of the 2300; the 1843 chart has neither.',
    },
  ],
};

/** The 1290 and 1335 days: 508 to 1798 and to 1843 (1843 chart), 1844 (1850 chart) */
export const danielTwelve: ChartElement = {
  id: 'daniel-twelve',
  charts: ['1843', '1850'],
  group: 'periods',
  title: 'The 1290 and 1335 days: 508 to 1798 and to 1843 (1843 chart), 1844 (1850 chart)',
  scriptures: [
    { ref: 'Daniel 12:11', text: '[there shall be] a thousand two hundred and ninety days.' },
    {
      ref: 'Daniel 12:12',
      text: 'Blessed [is] he that waiteth, and cometh to the thousand three hundred and five and thirty days.',
    },
    {
      ref: 'Daniel 12:13',
      text: 'for thou shalt rest, and stand in thy lot at the end of the days.',
    },
  ],
  span: { start: ad(508), end: ad(1844) },
  symbol:
    'Two sums: 1798 + 45 = 1843 and 508 + 1335 = 1843 (1843 chart), with 1335 less 1290 = 45, "Time of the End"; "just 1290 years after paganism lost its civil power" and "From 1798_9 to 1844 = 45 yrs." (1850 chart).',
  position:
    'Fourth and bottom bands, centre (1843); the Papal Rome text and the Explanation of the Time (1850).',
  quotes: [
    cite(
      'mwv2',
      'MWV2 113.2',
      'William Miller',
      'the number 1335 days, beginning at the same time as the 1290 days, viz. A. D. 508, would end in 1843, at the resurrection',
    ),
    cite(
      'mwv2',
      'MWV2 104.1',
      'William Miller',
      'what we now shall read to you must all take place in 45 years, between the years 1798 and 1843.',
    ),
  ],
  depth: {
    line: '1290 years from the daily taken away (508) to the pope taken captive (1798); 45 more to the end of the 1335: 1843 on the 1843 chart, 1844 on the 1850.',
    paragraph:
      'The 1843 chart prints both sums to 1843 and the 45-year "time of the end" between them; Daniel stands in his lot at the resurrection, the end of the days. The 1850 chart keeps 508 and 1798 and the 1290, and runs the 45 years from 1798-9 to 1844.',
    argument: [
      'Daniel 12:11-13.',
      'Miller: the 1335 from 508 ends in 1843 at the resurrection (MWV2 113.2); 45 years between 1798 and 1843 (MWV2 104.1).',
      '1843 chart: 508 + 1290 = 1798; 1798 + 45 = 1843; 508 + 1335 = 1843.',
      '1850 chart: 508 + 1290 = 1798-9; 1798-9 to 1844, 45 years.',
    ],
  },
  placements: [
    at('1843', box(0.34, 0.45, 0.52, 0.57), 'c43-45-sum'),
    at('1843', box(0.51, 0.69, 0.84, 0.945), 'c43-1290-text', 'c43-1798-sum', 'c43-daniel-lot'),
    at('1843', box(0.66, 0.83, 0.885, 0.935), 'c43-1335-sum'),
    at('1850', box(0.2, 0.385, 0.61, 0.67), 'c50-dominion'),
  ],
  sums: [
    sum(
      '1290-1843',
      '1843',
      'The 1290 yrs. Dan. 12:11 commencing 508 at the taking away of the daily Sacrifice terminate 1798',
      'add',
      ad(508),
      1290,
      ad(1798),
    ),
    sum('45-1843', '1843', '1798 Pope taken captive / 45 / 1843.', 'add', ad(1798), 45, ad(1843)),
    sum(
      '1335-1843',
      '1843',
      '508 Taking away of daily / 1335 / 1843.',
      'add',
      ad(508),
      1335,
      ad(1843),
    ),
    sum(
      '1290-1850',
      '1850',
      'A.D. 1798-9, just 1290 years after paganism lost its CIVIL POWER',
      'add',
      ad(508),
      1290,
      ad(1798),
    ),
  ],
  periods: ['1290-miller', '1335-miller', '1290-snow', '1335-snow'],
  notes: [
    {
      kind: 'differs',
      text: 'The 1843 chart labels its 1335 "Dan. 12. 11." and its 1290 "Dan 12. 12." in the 45-year sum (fourth band); in the King James Version the 1290 is Daniel 12:11 and the 1335 Daniel 12:12, as the chart\'s own 1335 sum at the foot prints them.',
    },
    {
      kind: 'changed',
      text: 'The 1850 chart ends the 45 years, and so the 1335, in 1844; the 1843 chart in 1843.',
    },
  ],
};

/** How the charts count prophetic time */
export const explanationOfTime: ChartElement = {
  id: 'explanation-of-time',
  charts: ['1843', '1850'],
  group: 'periods',
  title: 'How the charts count prophetic time',
  scriptures: [
    { ref: 'Revelation 12:6', text: 'a thousand two hundred [and] threescore days.' },
    {
      ref: 'Revelation 13:5',
      text: 'and power was given unto him to continue forty [and] two months.',
    },
  ],
  symbol:
    'The 1260 worked three ways: 3 1/2 times x 12 = 42 months x 30 = 1260 (1843); the Explanation of the Time: a time 360 days, a month 30, a day a year, an hour 15 days (1850).',
  position: 'Fourth band, right (1843); bottom right corner (1850).',
  quotes: [
    cite(
      'tsam',
      'TSAM 82.1',
      'Apollos Hale',
      'The “time, times and a half,” or its equivalents, express the period',
    ),
  ],
  depth: {
    line: 'A prophetic day is a year; a month 30, a time 360; so 3 1/2 times = 42 months = 1260 years, and seven times 2520.',
    paragraph:
      "Both charts show the year-day arithmetic that every period rests on. The 1850 chart adds the hour, 15 days, the unit of Litch's 391 years and 15 days.",
    argument: [
      'Revelation 12:6, 13:5, Daniel 7:25 give the same period three ways.',
      'Hale: the time, times and a half and its equivalents express one period (TSAM 82.1).',
    ],
  },
  placements: [
    at('1843', box(0.87, 0.98, 0.545, 0.645), 'c43-1260-sum'),
    at('1850', box(0.7, 0.99, 0.885, 0.915), 'c50-time-units'),
  ],
  sums: [],
  periods: ['1260', 'sixth-trumpet'],
  notes: [],
};
