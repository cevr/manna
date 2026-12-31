import type { Period } from '../schema.ts';
import { cite, EGW, herald, MILLER, SNOW } from './cite.ts';

const daniel1211 = { ref: 'Daniel 12:11', text: 'a thousand two hundred and ninety days' };
const daniel1212 = {
  ref: 'Daniel 12:12',
  text: 'cometh to the thousand three hundred and five and thirty days',
};
const esh = (text: string) => cite('esh', 'ESH 31.1', MILLER, text);
const snowLetter = (text: string) =>
  cite('herald-1844-spring', herald('April 3,  1844', '69.4'), SNOW, text);
const heraldDissent = cite(
  'herald-1844-spring',
  herald('April 3,  1844', '68.25'),
  'The Advent Herald, editors',
  'Also, the 1335 days have not been shown to commence later than A. D. 508.',
);

export const twelveSixty: Period = {
  id: '1260',
  title: 'Time, times and a half, 1260 years: 538 to 1798',
  scriptures: [
    { ref: 'Daniel 7:25', text: 'until a time and times and the dividing of time' },
    { ref: 'Revelation 12:6', text: 'a thousand two hundred [and] threescore days' },
    { ref: 'Revelation 13:5', text: 'forty [and] two months' },
  ],
  length: {
    stated: 'a thousand two hundred and threescore days',
    unit: 'days',
    count: 1260,
    years: 1260,
    days: 0,
  },
  reckoning: 'add',
  start: {
    year: 538,
    era: 'AD',
    event: 'Justinian constitutes the bishop of Rome head over all the churches',
  },
  end: {
    year: 1798,
    era: 'AD',
    event: 'A French army enters Rome and makes the pope a prisoner',
  },
  arithmetic: {
    shown: '538 + 1260 = 1798',
    quote: cite(
      'mwv2',
      'MWV2 199.1',
      MILLER,
      'If, then, the Scriptures were first clothed in sackcloth in A. D. 538, and were to prophesy 1260 years in this situation, their prophecy would end in 1798.',
    ),
  },
  reckonedBy: MILLER,
  firstPrinted: { by: MILLER, work: 'esh', ref: 'ESH 31.1', year: 1833 },
  quotes: [esh('1260 years beginning in A. D. 538 and ending A. D. 1798')],
  leansOn: [],
  standing: {
    verdict: 'held',
    summary: 'Ellen White gives the same dates and the same event.',
    quotes: [
      cite(
        'gc88',
        'GC88 266.2',
        EGW,
        'The 1260 years of papal supremacy began with the establishment of the papacy in A. D. 538, and would therefore terminate in 1798.',
      ),
      cite(
        'gc88',
        'GC88 266.2',
        EGW,
        'At that time a French army entered Rome, and made the pope a prisoner, and he died in exile.',
      ),
    ],
  },
  depth: {
    line: 'Time, times and half a time, 42 months, 1260 days: 1260 years of papal rule, 538 to 1798.',
    paragraph:
      'Daniel 7:25 and Revelation 12 and 13 give the same span three ways: a time, times and the dividing of time; forty-two months; 1260 days. Miller dated the 1260 years from A.D. 538, when Justinian made the bishop of Rome head of all the churches, to 1798.',
    argument: [
      'Three and a half times of 360 are 1260; forty-two months of 30 are 1260 (Revelation 12:6, 14; 13:5).',
      'About A.D. 538 Justinian constituted the bishop of Rome head over all others; 1260 years from then end in 1798 (Miller, MWV2 199.1).',
    ],
  },
};

export const twelveNinetyMiller: Period = {
  id: '1290-miller',
  title: 'The 1290 days: Miller, 508 to 1798',
  scriptures: [daniel1211],
  length: {
    stated: 'a thousand two hundred and ninety days',
    unit: 'days',
    count: 1290,
    years: 1290,
    days: 0,
  },
  reckoning: 'add',
  start: {
    year: 508,
    era: 'AD',
    event: 'The daily, the pagan sacrifice abomination, taken away',
  },
  end: { year: 1798, era: 'AD', event: 'The end of papal supremacy' },
  arithmetic: {
    shown: '508 + 1290 = 1798',
    quote: esh('also the 1290 beginning A. D. 508, and ending A. D. 1798.'),
  },
  reckonedBy: MILLER,
  firstPrinted: { by: MILLER, work: 'esh', ref: 'ESH 31.1', year: 1833 },
  quotes: [
    cite(
      'wmad',
      'WMAD 11.2',
      MILLER,
      'according to the best historians I could consult, should be dated from about A. D. 508',
    ),
  ],
  leansOn: ['rome-666'],
  standing: {
    verdict: 'revised',
    summary:
      "Snow (February 1844) began the 1290 and 1335 in A.D. 509; the Advent Herald's editors dissented.",
    quotes: [
      snowLetter('The periods must have begun in A D. 509—the 1290 days terminating in 1799'),
      heraldDissent,
    ],
  },
  depth: {
    line: '1290 years from the taking away of the daily in 508 reach 1798.',
    paragraph:
      'Miller read "the daily" of Daniel 12:11 as pagan Rome\'s sacrifice abomination, taken away about A.D. 508; 1290 years from then end in 1798 with the 1260.',
    argument: [
      'The pagan Roman power lasted 666 years from the league of 158 B.C. to 508, when its sacrifice abomination ended (ESH 31.1).',
      'From 508 the 1290 run to 1798, the same end as the 1260 from 538 (ESH 31.1).',
    ],
  },
};

export const thirteenThirtyFiveMiller: Period = {
  id: '1335-miller',
  title: 'The 1335 days: Miller, 508 to 1843',
  scriptures: [
    daniel1212,
    { ref: 'Daniel 12:13', text: 'rest, and stand in thy lot at the end of the days' },
  ],
  length: {
    stated: 'a thousand three hundred and five and thirty days',
    unit: 'days',
    count: 1335,
    years: 1335,
    days: 0,
  },
  reckoning: 'add',
  start: { year: 508, era: 'AD', event: 'The daily taken away' },
  end: {
    year: 1843,
    era: 'AD',
    event: 'Daniel stands in his lot: the resurrection',
  },
  arithmetic: {
    shown: '508 + 1335 = 1843; 1290 + 45 = 1335',
    quote: cite(
      'mwv1',
      'MWV1 51.1',
      MILLER,
      'I answer, 1335 years from taking away the first abomination of the Roman kingdom, A.D. 508, to which add 1335 and it makes A.D. 1843',
    ),
  },
  reckonedBy: MILLER,
  firstPrinted: { by: MILLER, work: 'esh', ref: 'ESH 31.1', year: 1833 },
  quotes: [
    esh(
      'The last number given in Daniel (viz.) 1335 carries us down to the resurrection and will end A. D. 1843.',
    ),
  ],
  leansOn: ['1290-miller'],
  standing: {
    verdict: 'revised',
    summary:
      'Snow (February 1844) ended the 1335 in the autumn of 1844, from A.D. 509; the Advent Herald held to 508.',
    quotes: [snowLetter('1335 days, ending in the autumn of 1844.'), heraldDissent],
  },
  depth: {
    line: '1335 years from 508 reach 1843, 45 years past the 1290.',
    paragraph:
      'The 1335 days begin with the 1290 and run 45 years further: "Blessed [is] he that waiteth, and cometh to the thousand three hundred and five and thirty days." Miller ended them at the resurrection, when Daniel stands in his lot: 508 + 1335 = 1843.',
    argument: [
      'The remaining 45 years after 1798 are for the spread of the gospel and the troublous times before the advent (ESH 31.1).',
      'Daniel was told he would "rest, and stand in thy lot at the end of the days" (Daniel 12:13).',
    ],
  },
};

export const twelveNinetySnow: Period = {
  id: '1290-snow',
  title: 'The 1290 days: Snow, 509 to 1799',
  scriptures: [daniel1211],
  length: {
    stated: 'a thousand two hundred and ninety days',
    unit: 'days',
    count: 1290,
    years: 1290,
    days: 0,
  },
  reckoning: 'add',
  start: { year: 509, era: 'AD', event: 'The daily taken away' },
  end: { year: 1799, era: 'AD', event: "The commencement of Napoleon's career (Daniel 11:40)" },
  arithmetic: {
    shown: '509 + 1290 = 1799',
    quote: snowLetter('The periods must have begun in A D. 509—the 1290 days terminating in 1799'),
  },
  reckonedBy: SNOW,
  firstPrinted: {
    by: SNOW,
    work: 'herald-1844-spring',
    ref: herald('April 3,  1844', '69.4'),
    year: 1844,
  },
  quotes: [
    snowLetter(
      'the 1290 days could not have ended in Feb. 1798, as forty-six have passed since that time.',
    ),
  ],
  leansOn: ['1290-miller', '1335-snow'],
  standing: {
    verdict: 'disputed',
    summary:
      'The Advent Herald printed the letter and dissented: the 1335 had not been shown to begin later than 508.',
    quotes: [heraldDissent],
  },
  depth: {
    line: 'Snow moved the 1290 a year, to 509-1799, so that the 1335 would end with the 2300 in the autumn of 1844.',
    paragraph:
      'If the 1335 end with the 2300 in the autumn of 1844, and the 1290 and the 1335 begin together, the 1290 cannot have ended in February 1798, 46 years earlier; Snow began both in 509 and ended the 1290 in 1799.',
    argument: [
      'The 1290 and the 1335 begin together and differ by 45 years (Snow, HST April 3, 1844, 69.4).',
    ],
  },
};

export const thirteenThirtyFiveSnow: Period = {
  id: '1335-snow',
  title: 'The 1335 days: Snow, 509 to the autumn of 1844',
  scriptures: [daniel1212],
  length: {
    stated: 'a thousand three hundred and five and thirty days',
    unit: 'days',
    count: 1335,
    years: 1335,
    days: 0,
  },
  reckoning: 'add',
  start: { year: 509, era: 'AD', event: 'The daily taken away' },
  end: {
    year: 1844,
    era: 'AD',
    event: 'The end of the days, with the 2300, in the autumn of 1844',
  },
  arithmetic: {
    shown: '509 + 1335 = 1844',
    quote: snowLetter('1335 days, ending in the autumn of 1844.'),
  },
  reckonedBy: SNOW,
  firstPrinted: {
    by: SNOW,
    work: 'herald-1844-spring',
    ref: herald('April 3,  1844', '69.4'),
    year: 1844,
  },
  quotes: [
    snowLetter(
      'As it respects the 1290 and 1335 days of Daniel 12. they must of course begin together—the latter ending with the 2300 in 1844.',
    ),
  ],
  leansOn: ['1335-miller', '2300-snow'],
  standing: {
    verdict: 'disputed',
    summary: "The Advent Herald's editors held to 508.",
    quotes: [heraldDissent],
  },
  depth: {
    line: 'Snow ended the 1335 with the 2300, in the autumn of 1844, by beginning it in 509.',
    paragraph:
      "Snow made the 1335 end with the 2300 in 1844, and so began it in A.D. 509, a year after Miller's 508; the Advent Herald answered that the 1335 had not been shown to begin later than 508.",
    argument: [
      'The 1290 and 1335 must begin together, "the latter ending with the 2300 in 1844" (Snow, 69.4).',
    ],
  },
};
