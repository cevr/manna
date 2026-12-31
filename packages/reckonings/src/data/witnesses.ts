import type { Witness } from '../schema.ts';
import { cite, EDSON, EGW, herald, MILLER, review, SNOW, trmc } from './cite.ts';

const revelation106 = { ref: 'Revelation 10:6', text: 'that there should be time no longer' };

/** How the 1843 of Miller became the tenth day of the seventh month, 1844. */
export const snowMoves: Witness = {
  id: 'snow-moves',
  title: 'From 1843 to the seventh month of 1844',
  kind: 'turn',
  year: 1844,
  quotes: [
    cite(
      'signs-1843',
      herald('May 17,  1843', '85.20'),
      MILLER,
      "all the ceremonies of the typical law that were observed in the first month, or vernal equinox, had their fulfillment in Christ's first advent and sufferings",
    ),
    cite(
      'signs-1843',
      herald('May 17,  1843', '85.20'),
      MILLER,
      'but all the feasts and ceremonies in the seventh month or autumnal equinox can only have their fulfillment at his second advent.',
    ),
    cite(
      'herald-1844-autumn',
      herald('October 16,  1844', '88.1'),
      'The Advent Herald, editors',
      'the Advent of the Lord, when it does occur, must occur on the tenth day of the seventh month; but he was not positive as to the year.',
    ),
    cite(
      'herald-1844-autumn',
      herald('October 16,  1844', '88.1'),
      'The Advent Herald, editors',
      'He afterwards saw that the prophetic periods do not actually expire until the present 1844',
    ),
    cite(
      'herald-1844-spring',
      herald('April 3,  1844', '68.26'),
      SNOW,
      'But the Lord has shown me, I think, that we must wait and suffer a little longer.',
    ),
    cite(
      'herald-1844-spring',
      herald('April 3,  1844', '68.24'),
      'The Advent Herald, editors',
      'We can find no period for the termination of the prophetic times, but the Jewish year 1843',
    ),
    cite(
      'herald-1844-spring',
      herald('April 3,  1844', '68.25'),
      'The Advent Herald, editors',
      'While we therefore insert the article, we must dissent from our Bro. conclusions.',
    ),
    cite(
      'herald-1844-autumn',
      herald('October 16,  1844', '88.3'),
      'The Advent Herald, editors',
      'At the Exeter Campmeeting, in August, the two influences met, mingled into one, and spread rapidly through all the Advent bands in the land.',
    ),
    cite(
      'ajb',
      'AJB 299.1',
      'Joseph Bates',
      'On the 22nd of August, S.S.Snow issued a paper called the "Midnight Cry," setting forth all the points in the types',
    ),
    cite(
      'trmc',
      trmc('4.1'),
      SNOW,
      'Jesus died on the cross, on the same day, and at the same hour.',
    ),
    cite(
      'trmc',
      trmc('4.2'),
      SNOW,
      'Those types which were to be observed in the 7th month, have never yet had their fulfilment in the antitype.',
    ),
    cite(
      'trmc',
      trmc('4.3'),
      SNOW,
      'As this was on the tenth day of the 7th month, so on that day Jesus will certainly come, because not a single point of the law is to fail.',
    ),
    cite('trmc', trmc('2.3'), SNOW, 'The Caraites are therefore undoubtedly correct.'),
    cite(
      'herald-1844-autumn',
      herald('November 27,  1844', '124.3'),
      'The Advent Herald, editors',
      'so that their seventh month corresponded with our October. And as they comply with the terms of the law, we adopted their reckoning.',
    ),
    cite(
      'herald-1844-autumn',
      herald('October 16,  1844', '88.7'),
      MILLER,
      'I see a glory in the seventh month which I never saw before.',
    ),
    cite(
      'herald-1844-autumn',
      herald('October 16,  1844', '88.7'),
      MILLER,
      'Let Bro. Snow, Bro. Storrs and others, be blessed for their instrumentality in opening my eyes.',
    ),
    cite(
      'mwm',
      'MWM 269.4',
      'Sylvester Bliss',
      'On the 6th of October he was first led to favor the expectation which pointed to that month',
    ),
    cite(
      'review-1857-smith',
      review('August 27,  1857', '129.14'),
      'The Advent Shield (January 1845), reprinted in the Review',
      'It was then seen, that commencing all the prophetic periods in the years B. C., where we had always dated their commencement, they would not be respectively completed',
    ),
  ],
  scriptures: [
    {
      ref: 'Leviticus 23:5',
      text: "In the fourteenth [day] of the first month at even [is] the LORD'S passover",
    },
    {
      ref: 'Leviticus 23:27',
      text: 'on the tenth [day] of this seventh month [there shall be] a day of atonement',
    },
    {
      ref: 'Habakkuk 2:3',
      text: 'though it tarry, wait for it; because it will surely come, it will not tarry',
    },
  ],
  leansOn: ['2300-snow', '2520-snow', '6000-snow', 'jubilee-1844', '70-weeks-snow'],
  depth: {
    line: 'Miller pointed to the seventh month in 1843; Snow counted whole years into 1844 and fixed the tenth day of the seventh month, October 22.',
    paragraph:
      'In May 1843 Miller wrote that the spring feasts of the law had met their fulfilment at the first advent and the autumn feasts of the seventh month awaited the second. When the Jewish year 1843 ran out in the spring of 1844, Snow showed that periods begun inside a year B.C. need the same part of the year to be filled in 1844: the 2300 from the autumn of 457, the 2520 from the autumn of 677, the 6000 years from an autumn creation. The type of the day of atonement gave the day, the tenth of the seventh month, and the Caraite reckoning gave its date, October 22. At the Exeter camp meeting in August the message spread; Miller embraced it on October 6.',
    argument: [
      "May 1843: Miller to Himes, the first-month types were fulfilled in Christ's first advent and sufferings; the seventh-month types await the second (HST May 17, 1843, 85.20).",
      'After the autumn of 1843 passed, Snow held that by the types the advent must fall on the tenth day of the seventh month, and later saw that the periods do not expire until 1844 (HST October 16, 1844, 88.1).',
      "February 16, 1844: Snow's letter in the Midnight Cry, reprinted by the Advent Herald with the editors' dissent: the 6000 years, the 2520, the 2300 and the 1335 end in the autumn of 1844 (HST April 3, 1844, 68.24-69.6).",
      'August 1844: at the Exeter camp meeting the two movements met and spread (88.3); on August 22 Snow issued the True Midnight Cry (AJB 299.1).',
      'The types: the Passover lamb slain on its day and Christ dying on the same day and hour; the first fruits and the resurrection; Pentecost; the seventh-month types still unfulfilled (TRMC 4.1-4.3).',
      'The Caraite Jews kept the law of the barley harvest, so their year began a month after the Rabbinical one, and their seventh month fell in October; "we adopted their reckoning" (HST November 27, 1844, 124.3).',
      'October 6, 1844: Miller, "I see a glory in the seventh month which I never saw before" (HST October 16, 1844, 88.7; MWM 269.4).',
    ],
  },
};

export const chart1843: Witness = {
  id: 'chart-1843',
  title: 'The 1843 chart of Fitch and Hale',
  kind: 'chart',
  year: 1842,
  quotes: [
    cite(
      'bp2',
      'BP2 52.3',
      'Joseph Bates',
      'presented us the Visions of Daniel and John which they had painted on cloth, with the prophetic numbers and ending of the vision, which they called a chart.',
    ),
    cite(
      'bp2',
      'BP2 52.3',
      'Joseph Bates',
      'it was unanimously voted to have three hundred of these charts lithographed forthwith',
    ),
    cite(
      'present-truth',
      'PT November 1,  1850, par. 11',
      EGW,
      'The Lord showed me that the 1843 chart was directed by his hand, and that no part of it should be altered; that the figures were as he wanted them.',
    ),
    cite(
      'present-truth',
      'PT November 1,  1850, par. 11',
      EGW,
      'That his hand was over and hid a mistake in some of the figures, so that none could see it, until his hand was removed.',
    ),
    cite(
      'review-1856-vol7',
      review('January 10,  1856', '113.16'),
      EDSON,
      'There was no mistake in the figures given on the chart for the beginning of the 2300 days',
    ),
  ],
  scriptures: [
    {
      ref: 'Habakkuk 2:2',
      text: 'Write the vision, and make [it] plain upon tables, that he may run that readeth it',
    },
  ],
  leansOn: ['2300-miller', '2520-miller', '1260', '1290-miller', '1335-miller'],
  depth: {
    line: 'Charles Fitch and Apollos Hale painted the visions and their numbers on cloth in 1842; Ellen White wrote in 1850 that God directed the chart and hid a mistake in some figures.',
    paragraph:
      "At the Boston conference of May 1842, Fitch and Hale showed the visions of Daniel and John painted on cloth with the prophetic numbers, and the conference voted to lithograph three hundred (Bates, BP2 52.3). Bates saw in it the fulfilment of Habakkuk 2:2. In 1850 Ellen White wrote that the chart was directed by God's hand, that its figures were as he wanted them, and that his hand hid a mistake in some of them until it was removed (PT November 1, 1850). Which figure, she does not say; in 1856 Edson read it as the 677 B.C. of the seven times.",
    argument: [
      "The chart's figures are in hand: the Commons scan is committed and transcribed (sources/charts/1843.transcription.md), and each figure is a chart element.",
      'Every period it prints ends in 1843: 2520 less 677 (seven-times), 2300 less 457 (twenty-three-hundred), 508 + 1335 and 1798 + 45 (daniel-twelve); it prints no 1840 (woe-2).',
    ],
  },
};

export const chart1850: Witness = {
  id: 'chart-1850',
  title: 'The 1850 chart of Otis Nichols',
  kind: 'chart',
  year: 1850,
  quotes: [
    cite(
      'ltms-1',
      '1LtMs, Lt 26, 1850, par. 4',
      EGW,
      'God shewed me the necessity of getting out a chart. I saw it was needed and that the truth made plain upon tables would effect much',
    ),
    cite(
      'ltms-1',
      '1LtMs, Ms 1, 1853, par. 19',
      EGW,
      'I saw that God was in the publishment of the chart by Brother Nichols.',
    ),
  ],
  scriptures: [],
  leansOn: ['chart-1843'],
  depth: {
    line: 'In 1850 Ellen White wrote that a new chart was needed; in 1853, that God was in the chart Otis Nichols published.',
    paragraph:
      'In a letter of 1850 Ellen White wrote of a vision at Brother Nichols\' house in Dorchester showing "the necessity of getting out a chart", the truth made plain upon tables. In 1853 she wrote that God was in the chart Brother Nichols published.',
    argument: [
      "The chart's figures are in hand from the holder's protected view, fetched locally and transcribed (sources/charts/1850.transcription.md), and each figure is a chart element.",
      'It ends the 2300 days in 1844 as 965 + 30 + 1260 + 45, the 45 years from 1798-9 to 1844 (twenty-three-hundred, daniel-twelve), and prints August 11, 1840 (woe-2).',
      'It still prints the seven times as 677 + 1843 = 2520 (seven-times), and adds the three angels and the sanctuary (first-angel, most-holy).',
    ],
  },
};

/** What the writers who kept the 1844 reckoning said after it about setting further time. */
export const afterTime: Witness = {
  id: 'after-1844',
  title: 'After 1844: no more prophetic time',
  kind: 'testimony',
  year: 1851,
  quotes: [
    cite(
      'review-egw',
      'RH July 21,  1851, par. 1',
      EGW,
      'that it should not be hung on time; for time never will be a test again.',
    ),
    cite(
      'review-1856-vol7',
      review('January 10,  1856', '113.16'),
      EDSON,
      'as I understand the time which the angel of Revelation 10:5, 6, swore should be no longer, included all prophetic time',
    ),
    cite(
      'review-1856-vol7',
      review('January 10,  1856', '113.16'),
      EDSON,
      'hence I believe that all of the prophetic periods were then ended, and none of them can be extended beyond that point.',
    ),
    cite(
      'tar',
      'TAR 20.2',
      'J. N. Andrews',
      'This oath cannot mean duration as measured by days and years',
    ),
    cite('tar', 'TAR 20.2', 'J. N. Andrews', 'Nor can it mean probationary time'),
    cite(
      'jeo',
      'JEO 58.3',
      'J. N. Andrews',
      'in this, the angel having made solemn proclamation from the open book, lifts his hand to heaven and swears to the accomplishment of the time.',
    ),
    cite(
      'review-1863-white',
      review('September 8,  1863', '116.6'),
      'James White',
      'The wild and disastrous work that has been made by some during the past nineteen years, in setting so many erroneous times for the second advent of the Saviour',
    ),
    cite(
      'lifin',
      'LIFIN 210.2',
      'James White',
      'The oath of the angel, therefore, must refer to prophetic time.',
    ),
    cite(
      'gc88',
      'GC88 456.2',
      EGW,
      'The repeated efforts to find new dates for the beginning and close of the prophetic periods',
    ),
    cite(
      'gc88',
      'GC88 456.2',
      EGW,
      'Those who persist in this error will at last fix upon a date too far in the future for the coming of Christ.',
    ),
    cite(
      'ltms-15',
      '15LtMs, Ms 59, 1900, par. 24',
      EGW,
      "This time, which the Angel declares with a solemn oath, is not the end of this world's history, neither of probationary time, but of prophetic time",
    ),
    cite(
      'ltms-15',
      '15LtMs, Ms 59, 1900, par. 24',
      EGW,
      'After this period of time, reaching from 1842 to 1844, there can be no definite tracing of the prophetic time.',
    ),
    cite(
      'ltms-15',
      '15LtMs, Ms 59, 1900, par. 24',
      EGW,
      'The longest reckoning reaches to the autumn of 1844.',
    ),
  ],
  scriptures: [
    revelation106,
    { ref: 'Daniel 12:7', text: '[it shall be] for a time, times, and an half' },
  ],
  leansOn: ['2300-snow', '2520-edson', '2520-miller', '6000-snow'],
  depth: {
    line: '"The longest reckoning reaches to the autumn of 1844": after it, no message on definite time.',
    paragraph:
      'The angel of Revelation 10 swears "that there should be time no longer". Andrews and James White read the oath as the end of prophetic time, not of days and years, nor of probation, since John must prophesy again. In 1851 Ellen White wrote that the message must not hang on time, "for time never will be a test again"; in 1888, that new dates for the periods lead minds away from the truth; and in 1900, that after 1842-1844 "there can be no definite tracing of the prophetic time. The longest reckoning reaches to the autumn of 1844."',
    argument: [
      'The oath of Revelation 10:6 cannot mean the end of days and years, for a thousand years follow (Revelation 20); nor of probation, for John must prophesy again (Andrews, TAR 20.2; James White, LIFIN 210.2).',
      'It answers the oath of Daniel 12:7: there, prophetic time was sworn to as yet to be; here, its accomplishment (Andrews, JEO 58.3).',
      'Edson (1856): all the prophetic periods ended in 1844, and none can be carried past it; he therefore moved the 2520 to end in 1798 rather than after 1844 (RH January 10, 1856, 113.16-114.1).',
      'James White (1863): the time-setting of the nineteen years since 1844 came from thinking the periods must reach the second advent; the 2300 days reach only to the cleansing of the sanctuary, and ended in 1844 (RH September 8, 1863, 116.6).',
      'Ellen White (1851): the third angel\'s message must not be hung on time; (1888) repeated new dates throw contempt on prophecy; (1900) "The longest reckoning reaches to the autumn of 1844."',
    ],
  },
};
