import type { Period } from '../schema.ts';
import { cite, EGW, herald, MILLER, review, SNOW, trmc } from './cite.ts';

const egwAutumn = cite(
  'gc88',
  'GC88 398.3',
  EGW,
  'Reckoning from the autumn of 457, the 2300 years terminate in the autumn of 1844.',
);
const egwImpeachment = cite(
  'gc88',
  'GC88 456.2',
  EGW,
  'The computation of the prophetic periods on which that message was based, placing the close of the 2300 days in the autumn of 1844, stands without impeachment.',
);
const egwSeventyWeeks = cite(
  'gc88',
  'GC88 328.2',
  EGW,
  'the beginning of the seventy weeks is fixed beyond question at B. C. 457, and their expiration in A. D. 34.',
);
const whiteEnded = cite(
  'review-1863-white',
  review('September 8,  1863', '116.6'),
  'James White',
  'The 2300 days ended in 1844.',
);

const daniel814 = {
  ref: 'Daniel 8:14',
  text: 'Unto two thousand and three hundred days; then shall the sanctuary be cleansed',
};
const daniel924 = { ref: 'Daniel 9:24', text: 'Seventy weeks are determined upon thy people' };
const daniel925 = {
  ref: 'Daniel 9:25',
  text: 'from the going forth of the commandment to restore and to build Jerusalem unto the Messiah the Prince [shall be] seven weeks, and threescore and two weeks',
};
const ezekiel46 = { ref: 'Ezekiel 4:6', text: 'I have appointed thee each day for a year' };

export const twentyThreeHundredMiller: Period = {
  id: '2300-miller',
  title: 'The 2300 days: Miller, 457 B.C. to 1843',
  scriptures: [daniel814, daniel925, ezekiel46],
  length: { stated: '2300 days', unit: 'days', count: 2300, years: 2300, days: 0 },
  reckoning: 'subtract',
  start: {
    year: 457,
    era: 'BC',
    event:
      'The decree to restore and to build Jerusalem, in the seventh year of Artaxerxes (Ezra 7)',
    why: 'The seventy weeks are a part of the 2300 days and begin with them, at the going forth of the decree (Daniel 9:24, 25).',
  },
  end: {
    year: 1843,
    era: 'AD',
    event: 'The sanctuary cleansed, which Miller read as the coming of Christ',
  },
  arithmetic: {
    shown: '2300 - 457 = 1843; or 2300 - 490 = 1810 after the cross, and 1810 + 33 = 1843',
    quote: cite('mwv2', 'MWV2 54.2', MILLER, 'take 457 form 2300, and it will leave A. D. 1843'),
  },
  reckonedBy: MILLER,
  firstPrinted: { by: MILLER, work: 'esh', ref: 'ESH 31.1', year: 1833 },
  quotes: [
    cite(
      'esh',
      'ESH 31.1',
      MILLER,
      "2300 years from 457 years before Christ, Daniel's vision will end.",
    ),
    cite(
      'mwv2',
      'MWV2 54.2',
      MILLER,
      "or take 70 weeks of years being 490 years, from 2300 years, and it will leave 1810 after Christ's death.",
    ),
    cite('wmad', 'WMAD 11.2', MILLER, 'they all would terminate together, about A. D. 1843.'),
  ],
  leansOn: ['70-weeks-miller'],
  standing: {
    verdict: 'revised',
    summary:
      'Counted as whole years from a decree that went into effect in the autumn of 457 B.C., the 2300 years end in the autumn of 1844 (Snow, 1844); Miller himself wrote in October 1844 that the days ended "last spring" and the vision tarried to the seventh month. Ellen White affirms the autumn reckoning.',
    quotes: [
      cite(
        'herald-1844-spring',
        herald('April 3,  1844', '68.8'),
        'The Advent Herald, editors',
        'There are none of the prophetic periods, as we understand them, extending beyond the [Jewish] year 1843.',
      ),
      cite(
        'herald-1844-autumn',
        herald('October 16,  1844', '88.7'),
        MILLER,
        'When did the 2300 days end? Last spring. Then the vision tarried.',
      ),
      egwAutumn,
    ],
  },
  depth: {
    line: 'Miller took 457 from 2300 and got 1843.',
    paragraph:
      'Daniel 8:14 gives the vision 2300 days, a day standing for a year. Gabriel\'s seventy weeks (Daniel 9) are part of the vision and begin with it, at the decree to restore and build Jerusalem in the seventh year of Artaxerxes, 457 B.C. Miller: "take 457 form 2300, and it will leave A. D. 1843"; or take the 490 years of the weeks from the 2300, which leaves 1810 after the cross, and add the 33 years of Christ\'s life: 1843 again.',
    argument: [
      'The vision of Daniel 8 runs through Persia, Greece and Rome to the end; its length is 2300 days, and a prophetic day is a year (Ezekiel 4:6).',
      'Gabriel came to explain the vision and gave the seventy weeks from the decree; so the weeks are the first part of the 2300 days, and both begin together (Miller, MWV2 54.2).',
      'The decree went forth in 457 B.C.; the weeks ended at the cross, A.D. 33; the 1810 years left after them reach 1843 (MWV2 54.2; ESH 31.1).',
      'Reckoning every period from the dates the chronologers gave, "they all would terminate together, about A. D. 1843" (Miller, WMAD 11.2).',
    ],
  },
};

export const twentyThreeHundredSnow: Period = {
  id: '2300-snow',
  title: 'The 2300 days: Snow, autumn 457 B.C. to the tenth day of the seventh month, 1844',
  scriptures: [
    daniel814,
    daniel925,
    {
      ref: 'Leviticus 23:27',
      text: 'on the tenth [day] of this seventh month [there shall be] a day of atonement',
    },
  ],
  length: { stated: '2300 days', unit: 'days', count: 2300, years: 2300, days: 0 },
  reckoning: 'full-years',
  start: {
    year: 457,
    era: 'BC',
    season: 'autumn',
    event:
      'The decree carried into effect at Jerusalem: the building of the street and wall begins',
    why: 'Ezra reached Jerusalem in the fifth month of the seventh year of Artaxerxes and restored the commonwealth; the seven weeks for building the street and wall then began, in the autumn (Ezra 7:8, 9; Daniel 9:25).',
  },
  end: {
    year: 1844,
    era: 'AD',
    season: 'autumn',
    date: '10-22',
    event:
      'The tenth day of the seventh month, the day of atonement, which by the reckoning of the Caraite Jews fell on October 22, 1844',
  },
  arithmetic: {
    shown:
      'Whole years from autumn 457 B.C.: 456 years and a part, then 1843 years and the same part, = 2300, ending autumn 1844; or 483 years to autumn A.D. 27, and 1817 more to autumn 1844',
    quote: cite(
      'trmc',
      trmc('2.2'),
      SNOW,
      'They therefore commenced when they begin to build, in the autumn of B. C. 457; from that point 2300 years reach to the autumn of A. D. 1844.',
    ),
  },
  reckonedBy: SNOW,
  firstPrinted: {
    by: SNOW,
    work: 'herald-1844-spring',
    ref: herald('April 3,  1844', '69.3'),
    year: 1844,
    note: 'Letter dated New York, Feb. 16, 1844, reprinted from the Midnight Cry. The tenth day of the seventh month as the day is in the True Midnight Cry of August 22, 1844; October 22 as its date is in the Advent Herald of October 16, 1844.',
  },
  quotes: [
    cite(
      'herald-1844-spring',
      herald('April 3,  1844', '69.3'),
      SNOW,
      'This seventh year, then, must have commenced in the autumn of B. C. 457.',
    ),
    cite(
      'herald-1844-spring',
      herald('April 3,  1844', '69.3'),
      SNOW,
      'Then add to that date, these 1817 years, and we see it brings us to the autumn of A. D. 1844.',
    ),
    cite(
      'trmc',
      trmc('4.3'),
      SNOW,
      'on the tenth day of the seventh month of the year of jubilee : and that is the present year, 1844.',
    ),
    cite(
      'herald-1844-autumn',
      herald('October 16,  1844', '88.1'),
      'The Advent Herald, editors',
      'about the 22nd of Oct.,—the tenth day of the seventh month of this present year, must witness the Advent of the Lord of glory.',
    ),
    cite(
      'mwm',
      'MWM 269.4',
      'Sylvester Bliss',
      'which, on that year, following the reckoning of the Caraite Jews, fell on the 22nd day of October.',
    ),
  ],
  leansOn: ['2300-miller', '69-weeks-snow', '70-weeks-snow', 'snow-moves'],
  standing: {
    verdict: 'held',
    summary:
      'Ellen White and James White kept the autumn 1844 ending after the disappointment, and placed there the cleansing of the sanctuary, not the second advent.',
    quotes: [
      egwAutumn,
      egwImpeachment,
      whiteEnded,
      cite(
        'review-1863-white',
        review('September 8,  1863', '116.6'),
        'James White',
        'That shows us at once that those periods were not designed to extend to the second advent.',
      ),
    ],
  },
  depth: {
    line: 'Counted as whole years from the autumn of 457 B.C., the 2300 years end in the autumn of 1844.',
    paragraph:
      'Snow argued that the decree was carried into effect, and the building of the street and wall begun, in the autumn of 457 B.C. A period of whole years that begins part way through 457 B.C. needs the same part of A.D. 1844 to be full: "from that point 2300 years reach to the autumn of A. D. 1844." The types of the law fixed the day: the tenth day of the seventh month, the day of atonement, which by the Caraite reckoning fell on October 22.',
    argument: [
      'The seventh year of Artaxerxes, in which Ezra went up, began in the autumn of 457 B.C., so the spring in which Ezra left Babylon was that of 456 (Snow, HST April 3, 1844, 69.3).',
      'Ezra reached Jerusalem in the fifth month and restored the commonwealth; the seven weeks were given for building the street and wall, which therefore began in the autumn of 457 B.C. (TRMC 2.2).',
      'It takes 457 and 1843 whole years to make 2300; any point inside 457 B.C. leaves a part of that year out, which must be made up in 1844 (Snow, HST April 3, 1844, 69.2-69.3).',
      'From autumn 457 B.C., 483 years reach the autumn of A.D. 27, and the remaining 1817 the autumn of 1844 (Snow, 69.3).',
      'The spring types were fulfilled on their days at the first advent; the autumn types, the trumpets, the day of atonement and the jubilee in the seventh month, remained, and the high priest came out to bless the people on the tenth day (TRMC 4.1-4.3).',
      'The Caraite Jews began the year with the new moon nearest the barley harvest, a month after the Rabbinical year, so their seventh month answered to October: the tenth day fell on October 22, 1844 (MWM 269.4; HST November 27, 1844, 124.3).',
    ],
  },
};

export const seventyWeeksMiller: Period = {
  id: '70-weeks-miller',
  title: 'The seventy weeks: Miller, 457 B.C. to the cross, A.D. 33',
  scriptures: [daniel924, ezekiel46],
  length: { stated: 'seventy weeks', unit: 'weeks', count: 70, years: 490, days: 0 },
  reckoning: 'subtract',
  start: {
    year: 457,
    era: 'BC',
    event: 'The commandment to Ezra to restore the law and the people to Jerusalem (Ezra 7)',
  },
  end: { year: 33, era: 'AD', event: 'The crucifixion' },
  arithmetic: {
    shown: '490 - 457 = 33',
    quote: cite(
      'mwv2',
      'MWV2 68.2',
      MILLER,
      'then the seventy weeks ended after Christ 33 years, making, in all, 490 years, which is 70 weeks of years.',
    ),
  },
  reckonedBy: MILLER,
  firstPrinted: { by: MILLER, work: 'esh', ref: 'ESH 31.1', year: 1833 },
  quotes: [
    cite(
      'mwv1',
      'MWV1 43.2',
      MILLER,
      'The seventy weeks were evidently fulfilled in the year A.D. 33, beginning 457 years B.C.',
    ),
    cite(
      'esh',
      'ESH 31.1',
      MILLER,
      '490 years from the same 457 B. C. Christ was crucified and the 70 weeks ended.',
    ),
  ],
  leansOn: [],
  standing: {
    verdict: 'revised',
    summary:
      'Snow ended the seventy weeks in the seventh month of A.D. 34, with the cross in the midst of the last week, in the spring of A.D. 31; Ellen White gives A.D. 34.',
    quotes: [
      cite(
        'trmc',
        trmc('3.1'),
        SNOW,
        'it follows that the week began in the 7th month of A. D. 27, and ended in the 7th month of A. D. 34.',
      ),
      egwSeventyWeeks,
    ],
  },
  depth: {
    line: 'Seventy weeks of years, 490 years, from 457 B.C. reach the cross in A.D. 33.',
    paragraph:
      'Gabriel\'s seventy weeks are 490 years. Miller dated them from the commandment to Ezra in 457 B.C. and ended them at the death of Christ: "then the seventy weeks ended after Christ 33 years, making, in all, 490 years." Their exact fulfilment was his proof that the 2300 days, of which they are the first part, are years too.',
    argument: [
      'Gabriel divided the seventy weeks into seven, sixty-two and one; so exact a division cannot mean indefinite time (Miller, MWV1 43.2).',
      'The weeks began at the commandment to Ezra, 457 B.C. (Ezra 7), and ended at the crucifixion, A.D. 33 (MWV1 43.2; MWV2 68.2).',
    ],
  },
};

export const seventyWeeksSnow: Period = {
  id: '70-weeks-snow',
  title: 'The seventy weeks: Snow, autumn 457 B.C. to autumn A.D. 34',
  scriptures: [
    daniel924,
    {
      ref: 'Daniel 9:27',
      text: 'in the midst of the week he shall cause the sacrifice and the oblation to cease',
    },
  ],
  length: { stated: 'seventy weeks', unit: 'weeks', count: 70, years: 490, days: 0 },
  reckoning: 'full-years',
  start: {
    year: 457,
    era: 'BC',
    season: 'autumn',
    event: 'The building of the street and wall begins at Jerusalem',
  },
  end: {
    year: 34,
    era: 'AD',
    season: 'autumn',
    event:
      'The seventh month of A.D. 34: Paul, the last witness, is called, and the covenant stands confirmed',
  },
  arithmetic: {
    shown:
      '483 years from autumn 457 B.C. reach autumn A.D. 27; the last week, 7 years, reaches autumn A.D. 34; 490 in all, and 1810 remain of the 2300',
    quote: cite(
      'trmc',
      trmc('3.1'),
      SNOW,
      'it follows that the week began in the 7th month of A. D. 27, and ended in the 7th month of A. D. 34.',
    ),
  },
  reckonedBy: SNOW,
  firstPrinted: { by: SNOW, work: 'trmc', ref: trmc('3.1'), year: 1844 },
  quotes: [
    cite(
      'trmc',
      trmc('2.3'),
      SNOW,
      'But according to the Caraite reckoning, the Passover occurred on that day in A. D. 31.',
    ),
    cite('trmc', trmc('3.1'), SNOW, 'Paul was converted in the autumn of A. D. 34.'),
    cite('trmc', trmc('3.1'), SNOW, 'This was the termination of the seventy weeks.'),
    cite(
      'trmc',
      trmc('3.1'),
      SNOW,
      'And from the 7th month of A. D. 34, 1810 years extend to the 7th month of A. D. 1844.',
    ),
  ],
  leansOn: ['69-weeks-snow'],
  standing: {
    verdict: 'held',
    summary:
      'Ellen White gives the same bounds, 457 B.C. to A.D. 34, and 1810 years from A.D. 34 to 1844.',
    quotes: [egwSeventyWeeks],
  },
  depth: {
    line: 'The last week runs from autumn A.D. 27 to autumn A.D. 34, with the cross in its midst in the spring of A.D. 31.',
    paragraph:
      'Snow put the cross in the midst of the seventieth week, on the Passover, the day before the sabbath, which by the Caraite reckoning fell so in A.D. 31. Half the week Christ confirmed the covenant, half his apostles, until Paul, the last witness, was called in the autumn of A.D. 34: "This was the termination of the seventy weeks", and 1810 years from there reach the seventh month of 1844.',
    argument: [
      'The sixty-nine weeks end when Jesus, after John was imprisoned, came into Galilee saying "The time is fulfilled", in the autumn of A.D. 27 (TRMC 2.3).',
      'The cross divides the last week (Daniel 9:27); Christ died on the Passover, the day before the sabbath, which the Caraite reckoning puts in A.D. 31; the Rabbinical reckoning would give A.D. 33 (TRMC 2.3).',
      'The covenant was confirmed half the week by Christ and half by the apostles, the last witness being Paul, converted in the autumn of A.D. 34 (TRMC 3.1).',
      'From the seventh month of A.D. 34, the 1810 years left of the 2300 reach the seventh month of 1844 (TRMC 3.1).',
    ],
  },
};

export const sixtyNineWeeksSnow: Period = {
  id: '69-weeks-snow',
  title: 'Sixty-nine weeks to the Messiah: autumn 457 B.C. to autumn A.D. 27',
  scriptures: [daniel925, { ref: 'Mark 1:15', text: 'The time is fulfilled' }],
  length: { stated: 'sixty-nine weeks', unit: 'weeks', count: 69, years: 483, days: 0 },
  reckoning: 'full-years',
  start: {
    year: 457,
    era: 'BC',
    season: 'autumn',
    event: 'The decree carried into effect',
  },
  end: {
    year: 27,
    era: 'AD',
    season: 'autumn',
    event: 'Jesus comes into Galilee after John\'s imprisonment: "The time is fulfilled"',
  },
  arithmetic: {
    shown:
      '457 + 26 = 483 whole years only from 1 January 457 B.C.; a start inside 457 B.C. carries the end into A.D. 27',
    quote: cite(
      'herald-1844-spring',
      herald('April 3,  1844', '69.3'),
      SNOW,
      'It requires 457 and 26 entire years to make 483.',
    ),
  },
  reckonedBy: SNOW,
  firstPrinted: {
    by: SNOW,
    work: 'herald-1844-spring',
    ref: herald('April 3,  1844', '69.3'),
    year: 1844,
  },
  quotes: [
    cite(
      'herald-1844-spring',
      herald('April 3,  1844', '69.3'),
      SNOW,
      'This must have been, I think, in the autumn of A. D. 27.',
    ),
    cite(
      'gc88',
      'GC88 327.1',
      EGW,
      'The decree of Artaxerxes went into effect in the autumn of B. C. 457. From this date, 483 years extend to the autumn of A. D. 27.',
    ),
  ],
  leansOn: [],
  standing: {
    verdict: 'held',
    summary:
      'Ellen White gives the same: the decree in effect in the autumn of 457 B.C., 483 years to the autumn of A.D. 27.',
    quotes: [
      cite(
        'gc88',
        'GC88 327.1',
        EGW,
        'In the autumn of A. D. 27, Christ was baptized by John, and received the anointing of the Spirit.',
      ),
    ],
  },
  depth: {
    line: '483 years from autumn 457 B.C. reach autumn A.D. 27.',
    paragraph:
      'Seven weeks and sixty-two weeks, 483 years, run from the decree to the Messiah the Prince. It takes 457 and 26 entire years to make 483; since the decree took effect part way through 457 B.C., the end falls part way through A.D. 27, in its autumn, when Jesus came into Galilee saying "The time is fulfilled."',
    argument: [
      'Many ended the 69 weeks in A.D. 26; Snow: "It requires 457 and 26 entire years to make 483", and a part of 457 B.C. is left out, so a part of A.D. 27 must be taken in (HST April 3, 1844, 69.3).',
      'The time was fulfilled after John was imprisoned and after the Passover of John 2:23, which Snow places in the autumn of A.D. 27 (69.3).',
    ],
  },
};
