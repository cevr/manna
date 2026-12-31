import type { Period } from '../schema.ts';
import { cite, EGW, herald, LITCH } from './cite.ts';

const signs1840 = 'Signs of the Times, August 1, 1840 (unsigned in the copy in hand)';

export const fifthTrumpet: Period = {
  id: 'fifth-trumpet',
  title: 'The fifth trumpet, five months: July 27, 1299 to 1449',
  scriptures: [{ ref: 'Revelation 9:5', text: 'they should be tormented five months' }],
  length: { stated: 'five months', unit: 'months', count: 5, years: 150, days: 0 },
  reckoning: 'calendar',
  start: {
    year: 1299,
    era: 'AD',
    date: '07-27',
    event:
      'Othman first enters the territory of Nicomedia and attacks the Greeks, according to Gibbon',
  },
  end: {
    year: 1449,
    era: 'AD',
    date: '07-27',
    event: 'The five months end and the sixth trumpet begins',
  },
  arithmetic: {
    shown: '5 months × 30 days = 150 days, that is, years; 1299 + 150 = 1449',
    quote: cite(
      'signs-1840',
      herald('August 1,  1840', '70.6'),
      signs1840,
      'The time, 150years would bring us to 1449, when the fifth trumpet, would end, and the sixth begin to sound.',
    ),
  },
  reckonedBy: LITCH,
  firstPrinted: {
    by: LITCH,
    work: 'psc',
    ref: 'PSC 157.1',
    year: 1838,
    note: 'The 150 years from 1299 are older than Litch; the Signs of the Times of August 1, 1840 gives the starting day, July 27, 1299.',
  },
  quotes: [
    cite(
      'psc',
      'PSC 157.1',
      LITCH,
      'According to the calculations already made, that the five months ended 1449',
    ),
    cite(
      'signs-1840',
      herald('August 1,  1840', '70.6'),
      signs1840,
      'Ottoman first entered the territory of Nicomedia, and commenced his attack on the Greeks on July 27th, 1299.',
    ),
  ],
  leansOn: [],
  standing: {
    verdict: 'unrevisited',
    summary:
      "No later source in hand revisits the five months; Ellen White affirms the sixth trumpet's end in 1840, which is counted from it.",
    quotes: [],
  },
  depth: {
    line: 'Five prophetic months, 150 years of Turkish torment of the Greeks, from July 27, 1299 to 1449.',
    paragraph:
      'The locusts of the fifth trumpet torment men five months, 150 prophetic days. The Signs of the Times dated their start to the day Othman first attacked the Greeks at Nicomedia, July 27, 1299, by Gibbon; the 150 years run to 1449.',
    argument: [
      "The torment could not begin until the Turks had a king over them; Othman's attack on Nicomedia, July 27, 1299, began it (HST August 1, 1840, 70.6).",
      'From 1299 to 1449 the Turks tormented the Greeks without conquering them (HST August 1, 1840, 70.9).',
    ],
  },
};

export const sixthTrumpet: Period = {
  id: 'sixth-trumpet',
  title: 'The sixth trumpet, an hour, a day, a month and a year: 1449 to August 11, 1840',
  scriptures: [
    {
      ref: 'Revelation 9:15',
      text: 'which were prepared for an hour, and a day, and a month, and a year',
    },
  ],
  length: {
    stated: 'an hour, and a day, and a month, and a year',
    unit: 'hour-day-month-year',
    count: 1,
    years: 391,
    days: 15,
  },
  reckoning: 'calendar',
  start: {
    year: 1449,
    era: 'AD',
    date: '07-27',
    event:
      "The Greek emperor's brother takes the throne of Constantinople only by leave of the Turks",
  },
  end: {
    year: 1840,
    era: 'AD',
    date: '08-11',
    event: 'Ottoman supremacy passes into the hands of the Christian powers of Europe',
  },
  arithmetic: {
    shown:
      'an hour 15 days + a day 1 year + a month 30 years + a year 360 years = 391 years 15 days; July 27, 1449 + 391 years 15 days = August 11, 1840',
    quote: cite('apec', 'APEC 116.4', LITCH, 'the whole amounting to 391 years and 15 days.'),
  },
  reckonedBy: LITCH,
  firstPrinted: {
    by: LITCH,
    work: 'psc',
    ref: 'PSC 157.1',
    year: 1838,
    note: 'In 1838 the end is "some time in the month of August" 1840; the day, August 11, is printed in the Signs of the Times of August 1, 1840, before it came.',
  },
  quotes: [
    cite('psc', 'PSC 157.1', LITCH, 'will end in A. D. 1840, some time in the month of August.'),
    cite(
      'signs-1840',
      herald('August 1,  1840', '70.12'),
      signs1840,
      'it will end in the 11th of August, 1840, when the Ottoman power in Constantinople may be expected to be broken.',
    ),
    cite(
      'apec',
      'APEC 124.1',
      LITCH,
      'The 541 years 15 days, commencing July 27th 1299, would end on the 11th of August; just the day Rifat Bey arrived at Alexandria.',
    ),
  ],
  leansOn: ['fifth-trumpet'],
  standing: {
    verdict: 'held',
    summary: 'Ellen White tells the prediction and its fulfilment as the work of Litch.',
    quotes: [
      cite(
        'gc88',
        'GC88 334.4',
        EGW,
        'the Turkish government would surrender its independence on the eleventh day of August, 1840.',
      ),
    ],
  },
  depth: {
    line: '391 years and 15 days from 1449 end on August 11, 1840, predicted beforehand to the day.',
    paragraph:
      "The four angels of the sixth trumpet were prepared for an hour, a day, a month and a year: 15 days, 1 year, 30 years and 360 years, 391 years and 15 days. Litch printed in 1838 that they would end in August 1840; on August 1, 1840 the Signs printed the day, August 11, counting from July 27, 1449, the close of the fifth trumpet's 150 years.",
    argument: [
      'A prophetic day is a year: an hour is 15 days; a day 1 year; a month 30 years; a year 360 years (APEC 116.4).',
      "In 1449 the Greek emperor's brother dared not take the throne without the Turks' permission (HST August 1, 1840, 70.10).",
      "July 27, 1449 + 391 years 15 days = August 11, 1840, the day Rifat Bey arrived at Alexandria, when the question of war or peace was taken from the Sultan's hands (APEC 123.4, 124.1).",
    ],
  },
};
