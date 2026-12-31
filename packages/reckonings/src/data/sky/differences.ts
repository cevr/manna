import { EGW, herald, LITCH, MILLER, review, SNOW } from '../cite.ts';
import { BLISS } from '../lives/works.ts';
import { almagest, ezraSeven, lunarCanon, phaseTable, solarCanon } from './references.ts';
import type { Difference, Voice } from './schema.ts';
import {
  CAMBELL,
  CLARK,
  cite,
  CROSS_AND_JOURNAL,
  DOWLING,
  FERGUSON,
  FERGUSON_IN_LITCH,
  FITCH,
  HALES,
  HASKELL,
  HAWLEY,
  HERALD_1850,
  JONES,
  LITCH_ON_DOWLING,
  LOUGHBOROUGH,
  PREACHER,
  PRIDEAUX,
  S,
  SHIELD,
  SMITH,
  STORRS,
  WHITING,
} from './voices.ts';

const DECEMBER_5 = 'Signs of the Times, December 5, 1843';
const december5 = (page: string, by: string | Voice, text: string) =>
  cite('signs-1843-winter', herald('December 5,  1843', page), by, text);

const signs1843 = (page: string, text: string) =>
  cite('signs-1843', herald('July 12,  1843', page), 'Signs of the Times, July 12, 1843', text);
const march20 = (page: string, text: string) =>
  cite(
    'herald-1844-spring',
    herald('March 20,  1844', page),
    'The Advent Herald, March 20, 1844',
    text,
  );
const review1857 = (page: string, text: string) =>
  cite('review-1857-smith', review('September 3,  1857', page), SHIELD, text);
const jubilee = (page: string, text: string) =>
  cite('jubilee-standard', `JUBST May 29,  1845, page ${page}`, S, text);

const WITHIN_A_DAY = december5(
  '134.15',
  DECEMBER_5,
  'yet that might be one day earlier or one day later than the 14th from the day of its appearance.',
);
const A_DAY_OR_TWO = december5(
  '136.8',
  HALES.signs,
  'there is sometimes a variation of a day or two in their computations of the days of the week',
);
const NOT_EXACTLY = december5(
  '135.6',
  PRIDEAUX.calendar,
  'we cannot, when we find the day of any Jewish month mentioned either in the Scriptures or in Josephus reduce it exactly to its time in the Julian year',
);

const ON_THE_27TH = december5(
  '136.8',
  HALES.signs,
  'the Paschal full moon, that year fell on the 27th of March, which in the calculations of Newton, Ferguson, and Lamy, and the computation of Bacon is reckoned on Tuesday;',
);

/** Every place a claim and the computed tables do not meet, both kept and neither corrected. */
export const differences: ReadonlyArray<Difference> = [
  {
    id: 'canon-year-seven-and-457',
    question: 'In which year B.C. does the canon of Ptolemy put the seventh year of Artaxerxes?',
    about: ['seventh year of Artaxerxes', '7th of Artaxerxes'],
    figures: ['year B.C.'],
    sides: { claimed: ['457'], computed: ['459'], neither: ['458'] },
    of: [
      {
        claim: 'andrews-canon-457',
        ask: 0,
        says: 'the seventh year of Artaxerxes in the year B.C. 457;',
      },
      {
        claim: 'smith-canon-457',
        ask: 0,
        says: 'the seventh year of Artaxerxes in the year B. C. 457;',
      },
      { claim: 'institute-canon-457', ask: 0, says: 'is placed in B.C.457 by Ptolemy’s canon' },
      {
        claim: 'loughborough-canon-457',
        ask: 0,
        says: '457 without first demonstrating the inaccuracy of Ptolemy’s Canon.',
      },
      {
        claim: 'haskell-eclipses-457',
        ask: 0,
        says: 'the date 457 B. C. as the seventh of Artaxerxes',
      },
      { claim: 'ferguson-seventh-year', ask: 0, says: 'is pinned down to the 4256th year' },
    ],
    computed:
      "By the canon's own Egyptian year, 290 of Nabonassar, the seventh year of Artaxerxes runs from December to December, 459 to 458 B.C.",
    answers: [
      cite(
        'herald-1844-spring',
        'HST April 10,  1844, page 77.17',
        'The Advent Herald, April 10, 1844',
        'The 7th of Artaxerxes should begin Dec. 16th, B.C. 458',
      ),
    ],
    references: [
      ezraSeven(
        "The canon counts by the Egyptian year from the Thoth 1 before a king's first Persian year; Artaxerxes' seventh is year 290 of Nabonassar, December 459 to December 458 B.C. By the Jewish year from autumn to autumn the seventh year runs from the autumn of 458 to the autumn of 457 B.C., and Ezra's journey falls in 457 B.C.",
      ),
    ],
  },
  {
    id: 'canon-year-seven-on-december-16',
    question: 'On what day does the seventh year of Artaxerxes begin by the canon?',
    about: ['seventh year of Artaxerxes', '7th of Artaxerxes'],
    figures: ['year B.C.', 'day of a month'],
    sides: { claimed: ['457 B. C.'], computed: ['459'], neither: ['458'] },
    of: [
      {
        claim: 'herald-seventh-of-the-canon',
        ask: 0,
        says: 'the 7th of Artaxerxes, began “Dec. 16,” of the Julian year, 457 B. C.',
      },
    ],
    computed:
      'The first of Thoth of year 290 of Nabonassar is 16 December 459 B.C.: the same day of the month, in an earlier year.',
    answers: [
      cite(
        'herald-1844-spring',
        'HST April 10,  1844, page 77.17',
        'The Advent Herald, April 10, 1844',
        'The 7th of Artaxerxes should begin Dec. 16th, B.C. 458',
      ),
    ],
    references: [
      ezraSeven(
        "Xerxes' fifteenth year is year 277 of Nabonassar, so Artaxerxes' seventh is year 290. The first of Thoth fell in December in that century.",
      ),
    ],
  },
  {
    id: 'seventh-year-autumn-457-or-458',
    question: 'In which year B.C. did the seventh year of Artaxerxes begin, by the Jewish year?',
    about: [
      'seventh year',
      '7th year of Artaxerxes',
      'begins this year',
      'seventh of Artaxerxes',
      '7th of Artaxerxes',
    ],
    figures: ['year B.C.'],
    sides: {
      claimed: ['autumn of B. C. 457'],
      computed: ['458', '457-8'],
      neither: [
        '453',
        '459',
        'was 457 B. C.',
        'that king, 457 B. C.',
        'the year 457 B. C.',
        'Artaxerxes, B. C. 457',
        'Artaxerxes (B.C.457)',
        '457 for the year B. C.',
        'placed B. C. 457',
        'given, B. C. 457',
        'B. C. 457, is assigned',
        'B. C. 457 is assigned',
      ],
    },
    king: { name: 'Artaxerxes', from: 465, to: 424 },
    reckoned: [
      'begins',
      'began',
      'would commence',
      'year commenced',
      '457-8',
      '458-7',
      '7th month of the Jewish year',
      'deduct',
      'carry back',
    ],
    of: [
      {
        claim: 'snow-autumn-457',
        ask: 0,
        says: 'must have commenced in the autumn of B. C. 457.',
      },
    ],
    computed:
      'By the Jewish year with an accession year the seventh year is 458 to 457 B.C.: it ends in the autumn in which Snow begins it.',
    answers: [
      cite(
        'herald-1844-spring',
        herald('April 3,  1844', '69.3'),
        'The Advent Herald, April 3, 1844',
        'Dr.Hales begins this year B.C.458.',
      ),
      cite(
        'jubilee-standard',
        'JUBST May 29,  1845, page 92.2',
        WHITING,
        'His seventh year would commence in B. C. 458, (not earlier than Ab, the fifth month,) and end B. C. 457.',
      ),
      cite(
        'jubilee-standard',
        'JUBST May 29,  1845, page 92.5',
        S,
        'that his seventh year commenced in the year B. C. 458, and embraced a part of the following year.',
      ),
      cite(
        's23d',
        'S23D 30.5',
        HERALD_1850.andrewsOnObjector,
        'that the seventh of Artaxerxes was in B.C. 457-8, that the birth of Christ was B.C. 4-5',
      ),
      cite(
        's23d',
        'S23D 22.1',
        HERALD_1850.andrewsOnHerod,
        'his seventh year must have been B.C. 458-7;',
      ),
      cite(
        'signs-1843',
        'HST July 12,  1843, page 148.14',
        'Signs of the Times, July 12, 1843',
        'the date of the decree to the 7th month of the Jewish year, B. C. 458, in which year Prideaux gives it;',
      ),
      cite(
        'gsam',
        'GSAM 502.2',
        LOUGHBOROUGH,
        'He placed the decree of Artaxerxes in B.C. 453, as the seventh year of Artaxerxes Longimanus.',
      ),
      cite(
        'herald-1844-autumn',
        'HST January 15,  1845, page 178.10',
        'F. G. Brown',
        'Browne in his “Ordo Saculorum” takes the ground that the seventh of Artaxerxes, fell in the year B. C. 459:',
      ),
      cite('sdp', 'SDP 170.3', HASKELL, 'whose seventh year was 457 B. C.'),
      cite(
        'dar',
        'DAR 53.1',
        SMITH,
        'seventh year of the reign of Artaxerxes, B. C. 457, and marked, as will hereafter be shown, the commencement of the 2300 days of Daniel 8,',
      ),
      cite(
        'dar',
        'DAR 206.1',
        SMITH,
        'reckoning the seventy weeks from the decree given to Ezra in the seventh of Artaxerxes, B. C. 457,',
      ),
      cite(
        'dar',
        'DAR 206.2',
        SMITH,
        'the decree to Ezra in the seventh of Artaxerxes, B. C. 457, is the point from which to date the seventy weeks.',
      ),
      cite(
        'sdp',
        'SDP 126.1',
        HASKELL,
        'In the seventh year of the reign of that king, 457 B. C., was issued the third decree concerning the rebuilding of Jerusalem.',
      ),
      cite('sdp', 'SDP 176.3', HASKELL, 'This is the decree of the year 457 B. C.,'),
      cite(
        'review-1854-spring',
        'ARSH April 25,  1854, page 108.2',
        'U. S., in the Review and Herald, April 25, 1854',
        'dating the seventy weeks of Daniel 9, from the 7th of Artaxerxes, B. C. 457,',
      ),
      cite(
        'review-1854-winter',
        'ARSH January 10,  1854, page 201.16',
        'E. Everts',
        'that the 70 weeks and 2300 days are connected, and commenced in the seventh year of the reign of Artaxerxes, B. C. 457, and ended A. D. 1844;',
      ),
      cite(
        'tsam',
        'TSAM 56.3',
        'Apollos Hale',
        'From 490 deduct 33 and we have 457 for the year B. C. when the 70 week must have begun. That year is the remarkable seventh year of Artaxerxes,',
      ),
      cite(
        'signs-1843-winter',
        'HST January 10,  1844, page 174.4',
        'Signs of the Times, January 10, 1844',
        'in most Polyglott Bibles, the 7th of Artaxerxes Longimanus is placed B. C. 457;',
      ),
      cite(
        'herald-1844-spring',
        'HST April 24,  1844, page 92.20',
        'The Advent Herald, April 24, 1844',
        'the decree to rebuild Jerusalem in the seventh of Artaxerxes, the commencement of the 70 weeks and 2300 days, of Dan. 8th and 9th, was given, B. C. 457;',
      ),
      cite(
        'herald-1844-autumn',
        'HST January 1,  1845, page 165.2',
        'The Advent Herald, January 1, 1845',
        'in the seventh year of the reign of Artaxerxes Longimanus. B. C. 457, is assigned as the date of this decree, by Blair, Prideaux, Ferguson, Horne, Watson, Ptolemy,',
      ),
      cite(
        'review-1857-smith',
        'ARSH September 10,  1857, page 146.10',
        SHIELD,
        'B. C. 457 is assigned as the date of this decree, by Blair, Prideaux, Ferguson, Horne, Watson, Ptolemy, and the great majority of commentators.',
      ),
      cite(
        'luj',
        'LUJ 196.1',
        SMITH,
        'Ezra did not arrive at Jerusalem till the fifth month of the seventh year of Artaxerxes (B.C.457).',
      ),
      cite(
        'trmc',
        'TRMC August 22,  1844, page 2.2',
        SNOW,
        'arrived at Jerusalem on the first day of the fifth month, in the 7th year of Artaxerxes, B. C. 457.',
      ),

      cite(
        'herald-1844-spring',
        'HST April 3,  1844, page 68.24',
        'The Advent Herald, April 3, 1844',
        'The 7th year of Artaxerxes from which we date the 2300 days, began, according to Dr. Hales, B. C. 458, and ended B. C 457,',
      ),
    ],
    references: [
      ezraSeven(
        'By the Jewish reckoning, with an accession year from December 465 B.C., the seventh year ran from the autumn of 458 to the autumn of 457 B.C.',
      ),
    ],
  },
  {
    id: 'eclipse-of-xerxes-463-or-464',
    question:
      'In which year B.C. was the eclipse of the sun of April 30, set at the death of Xerxes?',
    about: ['April 30'],
    figures: ['year B.C.'],
    sides: { claimed: ['464'], computed: ['463'], neither: [] },
    of: [
      {
        claim: 'jubilee-eclipse-of-xerxes',
        ask: 0,
        says: 'Eclipse of the sun, April 30, B. C. 464',
      },
      {
        claim: 'gross-eclipse-of-xerxes',
        ask: 0,
        says: 'who died in B. C. 464, as is established by an eclipse',
      },
    ],
    computed:
      'The eclipse of the sun of that date is that of 30 April 463 B.C. The eclipse of May 464 B.C. fell in the night at Susa and could not be seen there.',
    answers: [
      cite(
        'asc',
        'ASC 40',
        HALES.list,
        '463.S.April 30. Aft. 3; dig. 11; Egyptians revolt from the Persians.',
      ),
    ],
    references: [
      solarCanon('-0499--0400')(
        'A total eclipse of the sun on 30 April 463 B.C. and a partial one in May 464 B.C., greatest at 22:40 Universal Time, which is night at Susa.',
      ),
      ezraSeven(
        'Xerxes was dead by January 464 B.C., when a papyrus of Elephantine is dated in the accession of Artaxerxes.',
      ),
    ],
  },
  {
    id: 'passover-of-herods-death',
    question: 'On what day of April did the fourteenth of the passover month fall in 4 B.C.?',
    about: ['fourteenth', '14th', 'day of any Jewish month'],
    figures: ['day of a month'],
    sides: {
      claimed: ['12th of April'],
      computed: ['11 April'],
      neither: ['one day earlier or one day later', 'we cannot'],
    },
    of: [
      { claim: 'hales-herod-passover', ask: 1, says: 'which fell that year on the 12th of April;' },
    ],
    computed:
      'The fourteenth counted from the crescent is Wednesday 11 April; the passover meal of that evening begins the fifteenth, the 12th of April.',
    answers: [WITHIN_A_DAY, NOT_EXACTLY],
    references: [],
  },
  {
    id: 'friday-passover-of-31',
    question: 'On what day of the week was the fourteenth, the Passover, in A. D. 31?',
    about: [
      'fourteenth',
      '14th',
      'Paschal full moon',
      'days of the week',
      'day of any Jewish month',
    ],
    figures: ['weekday'],
    sides: {
      claimed: ['the Passover occurred on that day in A. D. 31'],
      computed: ['Tuesday'],
      neither: ['a variation of a day or two', 'one day earlier or one day later', 'we cannot'],
    },
    of: [
      { claim: 'smith-four-passovers', ask: 0, says: 'his fourth and last, A. D. 31.' },
      {
        claim: 'smith-four-passovers',
        ask: 1,
        says: 'At the last-mentioned Passover he was crucified.',
      },
      { claim: 'snow-passover-31', ask: 0, says: 'the Passover occurred on that day in A. D. 31.' },
    ],
    computed:
      'In A. D. 31 the fourteenth is Tuesday 27 March, or a moon later, by the Caraite reckoning, Wednesday 25 April. In both the day before the Sabbath is two days or more away.',
    answers: [A_DAY_OR_TWO, ON_THE_27TH, WITHIN_A_DAY, NOT_EXACTLY],
    references: [phaseTable('0001')('Full moons of A. D. 31: 27 March, 25 April and 25 May.')],
  },
  {
    id: 'full-moon-of-31-tuesday-or-thursday',
    question: 'On what day of the week was the paschal full moon of A. D. 31?',
    about: ['full moon'],
    figures: ['weekday'],
    sides: { claimed: ['Thursday'], computed: ['Tuesday'], neither: ['uncertainty'] },
    of: [
      { claim: 'hales-full-moon-31', ask: 2, says: 'so that it might have happened on Thursday.' },
      {
        claim: 'smith-paschal-moon-thursday',
        ask: 1,
        says: 'the true paschal full moon should come not on the day of the crucifixion, but the day before',
      },
    ],
    computed:
      'The full moon of A. D. 31 fell on Tuesday 27 March, as Newton, Ferguson and Lamy reckoned it.',
    answers: [
      december5(
        '136.8',
        HALES.signs,
        'This shows the uncertainty of the precise day of full moon.',
      ),
      ON_THE_27TH,
    ],
    references: [phaseTable('0001')('Full moon on 27 March A. D. 31 at 10:55 Universal Time.')],
  },
  {
    id: 'passion-on-25-march',
    question:
      'On what day of March was the fourteenth, or the full moon, of the passion in A. D. 31?',
    about: [
      'fourteenth',
      'full moon',
      'calends of April',
      'variety of days',
      'day of any Jewish month',
    ],
    figures: ['day of a month'],
    sides: {
      claimed: ['twenty-fifth March'],
      computed: ['27 March', '27th of March'],
      neither: [
        '26th March',
        'twenty-sixth or twenty-seventh of March',
        '23rd of March',
        'the 10th of the calends of April, others the 13th',
        'we cannot',
      ],
    },
    of: [
      {
        claim: 'bliss-passion-25-march',
        ask: 0,
        says: 'suffered on the eighth of the Calends of April, (twenty-fifth March,)',
      },
    ],
    computed: 'The fourteenth and the full moon of A. D. 31 are Tuesday 27 March.',
    answers: [
      cite(
        'dar',
        'DAR 204.2',
        HALES.smithOnPassion,
        'some reckoning it the 10th of the calends of April, others the 13th.',
      ),
      ON_THE_27TH,
      december5(
        '136.8',
        HALES.signs,
        'Scaliger, Dodwell, and Mann, reckon that Pascal full moon a day earlier, 26th March, and Petavius 23rd of March',
      ),
      NOT_EXACTLY,
      cite(
        'asc',
        'ASC 173.2',
        HALES.passion,
        'Amidst this variety of days, we may look on the twenty-sixth or twenty-seventh of March as the most probable.',
      ),
    ],
    references: [],
  },
  {
    id: 'full-moon-of-33-friday-or-thursday',
    question: 'On what day of the week was the paschal full moon of A. D. 33?',
    about: ['full moon'],
    figures: ['weekday'],
    sides: {
      claimed: ['Thursday'],
      computed: ['Friday'],
      neither: ['reckoning Saturday, the latter Tuesday'],
    },
    of: [
      {
        claim: 'bacon-friday-33',
        ask: 1,
        says: 'the true Paschal moon was the day before, Thursday',
      },
    ],
    computed: 'The full moon of A. D. 33 fell on Friday 3 April.',
    answers: [
      cite(
        'review-1854',
        'ARSH October 10,  1854, page 67.28',
        PREACHER,
        'Yes, there was a passover full moon on Friday in that year, the same as in A. D. 33.',
      ),
      cite(
        'signs-1843-winter',
        herald('December 5,  1843', '133.19'),
        'Signs of the Times, December 5, 1843',
        'the first full moon after the vernal equinox, came on Friday in A. D. 33, and did not thus fall for about 20 years before, or after.',
      ),
      cite(
        'asc',
        'ASC 177.3',
        HALES.thursday,
        'Roger Bacon found, 178 by computation, that the Paschal full moon, A. D. 33, fell on Friday;',
      ),
      cite(
        'mwv1',
        'MWV1 247.2',
        FERGUSON,
        'the only passover full moon that fell on a Friday, for several years before or after the disputed year of the crucifixion, was on the 3rd day of April',
      ),
      cite(
        'prex1',
        'PREX1 139.2',
        FERGUSON_IN_LITCH,
        'the only passover full moon that fell on a Friday, for several years before or after the disputed year of the crucifixion, was on the 3rd day of April',
      ),
      cite(
        'signs-1842',
        herald('August 17,  1842', '154.10'),
        LITCH_ON_DOWLING,
        'There are, however, but three or four years’ dispute about the time of Christ’s death, within which time there was but one paschal full moon on Friday.',
      ),
      signs1843(
        '149.1',
        'in A. D. 33, the first full moon after the vernal equinox came on Friday',
      ),
      march20(
        '53.1',
        'In that year the first full moon after the vernal equinox fell on Friday on which day of the week our Lord was crucified;',
      ),
      cite(
        'luj',
        'LUJ 192.2',
        SMITH,
        'Roger Bacon, in the thirteenth century, who, finding by computation that the paschal full moon fell on Friday in the year 33, was led by that circumstance to suppose',
      ),
      jubilee(
        '93.3',
        'the Passover full moon occurred on Friday, in the year 33, and not for several years before or after.',
      ),
      december5(
        '136.1',
        HALES.signsOnBacon,
        'Dodwell and Ferguson give different results in their calculations, the former reckoning Saturday, the latter Tuesday, to be the day of the Paschal full moon, A. D. 33.',
      ),
    ],
    references: [
      lunarCanon('0001-0100')(
        'The moon was full, and partly eclipsed, on Friday 3 April A. D. 33 at 14:48 Universal Time, in the afternoon at Jerusalem.',
      ),
    ],
  },
  {
    id: 'only-friday-by-the-crescent',
    question:
      'In which of the years about A. D. 33 did the passover, counted from the crescent, come on Friday?',
    about: ['passover'],
    figures: ['weekday'],
    sides: {
      claimed: ['not for several years before', 'on Thursday'],
      computed: ['30, 33'],
      neither: [],
    },
    of: [
      { claim: 'snow-rabbinical-33', ask: 1, says: 'and not for several years before and after.' },
    ],
    computed:
      'Of the years 26 to 36 the fourteenth after the equinox falls on Friday in these: 30, 33. In 30 the full moon came after sunset on Thursday 6 April, and by the day counted from sunset that is Friday. Ferguson’s Rabbinical passover is the day of the full moon itself, by his table, and no crescent is counted from in it.',
    answers: [
      signs1843(
        '149.5',
        'Ferguson shows us that in A. D. 30, the Rabinical passover came on Thursday:',
      ),
    ],
    references: [
      phaseTable('0001')('Full moon on 6 April A. D. 30, a Thursday, at 19:42 Universal Time.'),
    ],
  },
  {
    id: 'full-moon-of-37-on-friday',
    question: 'Was the paschal full moon of A. D. 37 on Friday?',
    about: ['full moon'],
    figures: ['weekday'],
    sides: {
      claimed: ['on Friday in that year, the same'],
      computed: ['Thursday 18 April', 'no Paschal full moon occurred on Friday'],
      neither: [],
    },
    of: [
      {
        claim: 'preacher-friday-37',
        ask: 0,
        says: 'Yes, there was a passover full moon on Friday in that year, the same as in A. D. 33.',
      },
    ],
    computed: 'The full moon of A. D. 37 fell on Thursday 18 April.',
    answers: [
      cite(
        'review-1854',
        'ARSH October 10,  1854, page 67.31',
        HERALD_1850.review,
        'for no Paschal full moon occurred on Friday in that year, as any one can see who is able to calculate the time of its full.',
      ),
    ],
    references: [],
  },
  {
    id: 'only-friday-by-the-full-moon',
    question:
      'In which of the years about A. D. 33 did the full moon of the passover come on Friday?',
    about: ['full moon'],
    figures: ['weekday'],
    sides: {
      claimed: [
        'for about 20 years before',
        'nearly twenty years before and after',
        'not for several years before or after',
        'for several years before or after',
        'but one paschal full moon on Friday',
      ],
      computed: ['counted from sunset'],
      neither: ['in many other years'],
    },
    of: [
      {
        claim: 'signs-ferguson-twenty-years',
        ask: 1,
        says: 'did not thus fall for about 20 years before, or after.',
      },
      {
        claim: 'litch-passover-rule',
        ask: 1,
        says: 'the only passover full moon that fell on a Friday, for several years before or after',
      },
      {
        claim: 'ferguson-passover-33',
        ask: 1,
        says: 'the only passover full moon that fell on a Friday, for several years before or after',
      },
      { claim: 'signs-ferguson-33', ask: 1, says: 'for nearly twenty years before and after' },
      {
        claim: 'jubilee-rabbinical-33',
        ask: 1,
        says: 'and not for several years before or after.',
      },
    ],
    computed:
      'Of the years 26 to 36 the full moon after the equinox falls on Friday, its day counted from sunset at Jerusalem, in these: 30, 33, 36. In 30 it came after sunset on Thursday 6 April. By a day counted from midnight the years would be 33 and 36.',
    answers: [
      cite(
        'signs-1842',
        herald('August 17,  1842', '154.10'),
        LITCH_ON_DOWLING,
        'There are, however, but three or four years’ dispute about the time of Christ’s death, within which time there was but one paschal full moon on Friday.',
      ),
      cite(
        'review-1854',
        'ARSH October 10,  1854, page 67.29',
        HERALD_1850.review,
        'So has there been a Paschal full moon on Friday in many other years, without affording any evidence that the crucifixion was in either of those years.',
      ),
    ],
    references: [
      phaseTable('0001')('Full moon on 6 April A. D. 30, a Thursday, at 19:42 Universal Time.'),
      phaseTable('0001')('Full moon on 30 March A. D. 36 at 14:11 Universal Time, a Friday.'),
    ],
  },
  {
    id: 'eclipses-of-33',
    question: 'Was the sun eclipsed in A. D. 33?',
    about: ['eclipse'],
    figures: ['year A.D.'],
    sides: {
      claimed: ['could not have been an eclipse', 'there was no eclipse, in a natural way'],
      computed: ['two eclipses'],
      neither: ['no total eclipse of the sun at Jerusalem'],
    },
    of: [
      {
        claim: 'signs-only-friday-1842',
        ask: 1,
        says: 'there could not have been an eclipse that year',
      },
    ],
    computed:
      'The sun had two eclipses in A. D. 33, on 19 March, 12 September. The first could not be seen at Jerusalem, and the second covered a small part of the sun there.',
    answers: [
      cite(
        'mwv1',
        'MWV1 248.2',
        FERGUSON,
        'there could be no total eclipse of the sun at Jerusalem, in a natural way, in that year.',
      ),
      cite(
        'signs-1843-winter',
        'HST December 20,  1843, page 147.8',
        HAWLEY,
        'as there was no eclipse, in a natural way, that year.',
      ),
    ],
    references: [
      solarCanon('0001-0100')(
        'A. D. 33 had two eclipses of the sun: the first, a total one, on 19 March, and the second, an annular one, on 12 September.',
      ),
    ],
  },
  {
    id: 'caraite-passover-of-30',
    question:
      'On what day of the week was the fourteenth of the Caraite month, the passover, in A. D. 30?',
    about: ['fourteenth', '14th', 'day of any Jewish month'],
    figures: ['weekday'],
    sides: {
      claimed: ['Friday of the next moon'],
      computed: ['Saturday'],
      neither: ['one day earlier or one day later', 'we cannot'],
    },
    of: [
      { claim: 'signs-caraite-30', ask: 2, says: 'it will bring us to Friday of the next moon.' },
    ],
    computed:
      'The next fourteenth of A. D. 30 is Saturday 6 May, and the full moon falls early that morning.',
    answers: [WITHIN_A_DAY, NOT_EXACTLY],
    references: [phaseTable('0001')('Full moon on 6 May A. D. 30 at 03:00 Universal Time.')],
  },
  {
    id: 'weekdays-of-april-and-may-31',
    question: 'On what days of the week were 25 April, 25 May and 26 May of A. D. 31?',
    about: ['days of the week'],
    figures: ['weekday'],
    sides: {
      claimed: ['Tuesday, April 25th'],
      computed: ['Wednesday 25 April'],
      neither: ['a variation of a day or two'],
    },
    of: [
      { claim: 'jubilee-crucified-26-may', ask: 0, says: 'Tuesday, April 25th.' },
      { claim: 'jubilee-crucified-26-may', ask: 1, says: 'Thursday, May 25th.' },
      { claim: 'jubilee-crucified-26-may', ask: 2, says: 'Friday, May 26th, A. D. 31.' },
      { claim: 'jubilee-crucified-26-may', ask: 3, says: 'May 26th, A. D. 31.' },
    ],
    computed:
      'In A. D. 31 the days are Wednesday 25 April, Friday 25 May and Saturday 26 May. The fourteenth of that moon is Friday 25 May.',
    answers: [],
    references: [phaseTable('0001')('Full moons of A. D. 31: 27 March, 25 April and 25 May.')],
  },
  {
    id: 'caraite-passover-of-33',
    question:
      'On what day was the fourteenth of the Caraite month, the true passover, in A. D. 33?',
    about: ['fourteenth', '14th', 'true passover', 'day of any Jewish month'],
    figures: ['day of a month', 'weekday'],
    sides: {
      claimed: ['3rd day of May'],
      computed: ['Saturday'],
      neither: ['one day earlier or one day later', 'we cannot'],
    },
    of: [
      {
        claim: 'jubilee-crucified-26-may',
        ask: 4,
        says: 'The Caraite passover in that year would be on the 3rd day of May.',
      },
    ],
    computed:
      'The fourteenth counted from the crescent is Saturday 2 May; the full moon fell on the 3rd.',
    answers: [
      WITHIN_A_DAY,
      NOT_EXACTLY,
      signs1843(
        '149.5',
        'the true passover in A. D. 33, was held one moon, or 29 days later than Ferguson supposed, which would bring it that year, on Saturday.',
      ),
    ],
    references: [],
  },
  {
    id: 'passover-of-1844-on-1-may',
    question:
      'On what day was the passover, with the feast of unleavened bread after it, by the later moon of 1844?',
    about: ['passover', 'Feast of unleavened bread'],
    figures: ['day of a month'],
    sides: { claimed: ['1st of May'], computed: ['2 May', 'May 2'], neither: [] },
    of: [
      { claim: 'review-tenth-day-1844', ask: 1, says: 'bringing the passover on the 1st of May' },
    ],
    computed:
      'Counted from the crescent of the 18th of April the fourteenth begins at sunset on the 1st of May, and its daylight is Thursday 2 May.',
    answers: [
      cite(
        'herald-1844-autumn',
        'HST September 25,  1844, page 60.5',
        'The Advent Herald, September 25, 1844',
        'May 2,',
      ),
    ],
    references: [],
  },
  {
    id: 'seventh-month-of-1844-on-12-october',
    question:
      'On what day did the seventh month, by the later moon of 1844, begin with its crescent?',
    about: ['seventh month', 'seventh Jewish month'],
    figures: ['day of a month', 'weekday'],
    sides: {
      claimed: ['October 12'],
      computed: ['13 October', 'Sunday the 13th', '13th of October'],
      neither: [],
    },
    of: [
      {
        claim: 'smith-seventh-month-1844',
        ask: 0,
        says: 'the seventh month began on October 12',
      },
    ],
    computed:
      'The crescent was first to be seen at Jerusalem on the evening of Sunday 13 October; the moon was new in the night of October 11 to 12.',
    answers: [
      review1857(
        '138.18',
        'the seventh Jewish month commenced with the appearance of the moon on the 13th of October;',
      ),
      cite(
        'herald-1844-autumn',
        'HST October 30,  1844, page 93.8',
        'The Advent Herald, October 30, 1844',
        'and on Sunday the 13th inst, the Advent meetings in many places were broken up by them.',
      ),
    ],
    references: [
      phaseTable('1801')(
        'New moon on 11 October 1844 at 23:25 Universal Time, which is early on the 12th at Jerusalem.',
      ),
    ],
  },
  {
    id: 'tenth-day-of-1844-on-22-october',
    question: 'On what day was the tenth day of the seventh month in 1844?',
    about: [
      'tenth day of the seventh month',
      '10th day of the seventh month',
      '10th day corresponded',
      'it fell this year',
    ],
    figures: ['day of a month'],
    sides: {
      claimed: ['22nd of that month', 'October 22', '22nd of Oct', '22d of October', 'Oct. 22'],
      computed: ['23 October'],
      neither: ['23rd of September', '23rd of our September', 'October 22nd or 23rd'],
    },
    of: [
      {
        claim: 'review-tenth-day-1844',
        ask: 3,
        says: 'the tenth day of the seventh month synchronized with the 22nd of that month.',
      },
      {
        claim: 'smith-seventh-month-1844',
        ask: 1,
        says: 'the tenth day of that month fell on October 22.',
      },
      {
        claim: 'snow-tenth-day-1844',
        ask: 0,
        says: 'about the 22nd of Oct.,—the tenth day of the seventh month of this present year',
      },
      {
        claim: 'white-tenth-day-1844',
        ask: 0,
        says: 'which in the year 1844 fell upon the 22d of October',
      },
      { claim: 'herald-table-of-feasts', ask: 5, says: 'Oct. 22, Feast of tabernacles' },
    ],
    computed:
      'Counted from the crescent of the evening of the 13th the tenth day begins at sunset on October 22, and its daylight is Wednesday 23 October. The pioneers count the 13th itself as the first day.',
    answers: [
      review1857(
        '137.10',
        'According to the Rabbinical reckoning, it fell this year on the 23rd of our September;',
      ),
      cite(
        'herald-1844-autumn',
        herald('November 27,  1844', '124.1'),
        CROSS_AND_JOURNAL,
        'the 10th day of the seventh month came on the 23rd of September, instead of October, and was observed by the Jews in all places with their customary services.',
      ),
      cite(
        'herald-1844-autumn',
        herald('October 16,  1844', '84.13'),
        STORRS,
        'The tenth day of the seventh month cannot I think be farther off than October 22nd or 23rd; it may be sooner.',
      ),
      cite(
        'herald-1844-autumn',
        'HST November 6,  1844, page 99.9',
        DOWLING,
        'the 10th day corresponded with the 23rd of September last—and we are now, therefore, in the eighth Jewish month.',
      ),
    ],
    references: [],
  },
  {
    id: 'tenth-day-of-1886',
    question: 'On what day was the tenth day of the seventh month in 1886?',
    about: ['tenth day of the seventh month'],
    figures: ['day of a month'],
    sides: { claimed: ['October 10'], computed: ['9 October'], neither: [] },
    of: [{ claim: 'waggoner-tenth-day-1886', ask: 0, says: 'came on October 10;' }],
    computed:
      'By the fixed calendar of the Rabbinical Jews the tenth day of the seventh month was 9 October 1886.',
    answers: [],
    references: [],
  },
  {
    id: 'full-moon-of-the-dark-day',
    question: 'On what day was the moon full at the dark day of May 19, 1780?',
    about: ['moon'],
    figures: ['day of a month'],
    sides: {
      claimed: ['this is the day of the full moon', 'May 19, 1780, at a full moon'],
      computed: ['the day before', 'one day past the full'],
      neither: ['nearly full', 'nearly at the full', 'just fulled'],
    },
    of: [
      { claim: 'bliss-dark-day', ask: 0, says: 'As this is the day of the full moon' },
      {
        claim: 'flavel-dark-day',
        ask: 0,
        says: 'the sun was darkened May 19, 1780, at a full moon;',
      },
    ],
    computed: 'The moon was full on Thursday 18 May, the day before the dark day.',
    answers: [
      cite(
        'review-1852',
        'ARSH October 28,  1852, page 97.27',
        JONES,
        'according to general testimony, and the almanac for 1780, the moon was but one day past the full,',
      ),
      cite('prex1', 'PREX1 151.3', LITCH, 'the moon was nearly at the full.'),
      cite(
        'gsam',
        'GSAM 94.3',
        LOUGHBOROUGH,
        'It was no eclipse, as the moon had fulled the day before.',
      ),
      cite(
        'prex1',
        'PREX1 155.3',
        LITCH,
        'the moon, although it fulled the 18th, the day before the dark day',
      ),
      cite(
        'gc88',
        'GC88 306.1',
        EGW,
        'That the darkness was not due to an eclipse is evident from the fact that the moon was then nearly full.',
      ),
      cite(
        'review-1863',
        'ARSH May 5,  1863, page 181.24',
        'M. E. Cornell',
        'the moon had just fulled, and that there never can be a total eclipse of the sun at the time of full moon.',
      ),
    ],
    references: [phaseTable('1701')('Full moon on 18 May 1780 at 11:03 Universal Time.')],
  },
  {
    id: 'full-moon-of-30-thursday-or-friday',
    question: 'On what day of the week was the paschal full moon of A. D. 30?',
    about: ['full moon'],
    figures: ['weekday'],
    sides: {
      claimed: ['Thursday'],
      computed: ['begins at sundown'],
      neither: [],
    },
    of: [
      {
        claim: 'signs-caraite-30',
        ask: 1,
        says: 'Ferguson shows us that in A. D. 30, the Rabinical passover came on Thursday:',
      },
    ],
    computed:
      'The moon of A. D. 30 was full on Friday 7 April, which began on the evening of Thursday 6 April. By the almanac it is Thursday, as Ferguson has it. By the day of the Jews, which begins at sundown, it is Friday.',
    answers: [],
    references: [
      phaseTable('0001')('Full moon on 6 April A. D. 30, a Thursday, at 19:42 Universal Time.'),
    ],
  },
  {
    id: 'journey-of-ezra-456-or-457',
    question: 'In which year B.C. did Ezra go up from Babylon to Jerusalem?',
    about: ['Ezra', 'departure from Babylon', 'arrived at Jerusalem'],
    figures: ['year B.C.'],
    sides: {
      claimed: ['456', 'B. C. 458'],
      computed: ['457', 'Four hundred and fifty-seven'],
      neither: [],
    },
    of: [
      { claim: 'bliss-journey-458', ask: 0, says: 'to go unto Jerusalem.” 8:31. B. C. 458.' },
      { claim: 'snow-autumn-457', ask: 1, says: 'but in the year B. C. 456.' },
    ],
    computed:
      'By the Jewish year with an accession year the seventh year ends in the autumn of 457, and its first month is in the spring of 457 B.C. The spring of 458 comes before it, and the spring of 456 after it.',
    answers: [
      cite(
        'herald-1844-spring',
        'HST April 10,  1844, page 77.17',
        'The Advent Herald, April 10, 1844',
        'and the departure from Babylon, March or April, B. C. 457.',
      ),
      signs1843(
        '148.14',
        'Ezra began to go up from Babylon on the first day of the first month, which would be in the Jewish year, B. C. 457.',
      ),
      cite(
        'jubilee-standard',
        'JUBST May 29,  1845, page 92.5',
        S,
        'It follows, therefore, that Ezra left Babylon in the first month of B. C. 457',
      ),
      cite(
        'jubilee-standard',
        'JUBST May 29,  1845, page 92.2',
        WHITING,
        'the first day of the first month, (Nisan) when Ezra left Babylon, was in the same year, B. C. 457.',
      ),
      cite(
        'trmc',
        'TRMC August 22,  1844, page 2.2',
        SNOW,
        'arrived at Jerusalem on the first day of the fifth month, in the 7th year of Artaxerxes, B. C. 457.',
      ),
      cite(
        'mwv2',
        'MWV2 53.1',
        MILLER,
        'Ezra started to go up to Jerusalem in the 12th day of the first month, (see Ezra 8:31,) 457 years before the birth of Christ;',
      ),
      cite(
        'signs-1842',
        'HST June 1,  1842, page 67.1',
        FITCH,
        'Four hundred and fifty-seven years before Christ’s birth on the twelfth day of the first month, Ezra and his company departed from the river Ahava',
      ),
      cite(
        'luj',
        'LUJ 196.1',
        SMITH,
        'Ezra did not arrive at Jerusalem till the fifth month of the seventh year of Artaxerxes (B.C.457).',
      ),
      cite(
        'dar',
        'DAR 207.3',
        SMITH,
        'it is not probable could be earlier than the seventh month (autumn) of 457, as he did not arrive at Jerusalem till the fifth month of that year.',
      ),
      cite(
        'jubilee-standard',
        'JUBST July 10,  1845, page 142.2',
        'H. H. Gross',
        'Ezra left Babylon the next month after the decree was made, and arrived at Jerusalem in the fifth month, or about August, B. C. 457;',
      ),
    ],
    references: [
      ezraSeven(
        'By the Jewish reckoning the seventh year ran from the autumn of 458 to the autumn of 457 B.C., and the journey was made in the spring and summer of 457.',
      ),
    ],
  },
  {
    id: 'first-day-of-the-seventh-month-of-1844',
    question:
      'On what day was the first day of the seventh month whose tenth day was looked for in October?',
    about: ['seventh month', 'seventh Jewish month'],
    figures: ['day of a month', 'weekday'],
    sides: {
      claimed: ['Sunday the 13th'],
      computed: ['Monday 14 October', 'with the appearance of the moon on the 13th'],
      neither: ['October 12'],
    },
    of: [{ claim: 'herald-seventh-month-moon', ask: 1, says: 'on Sunday the 13th inst' }],
    computed:
      'The crescent was first to be seen on the evening of Sunday, the 13th of October. The first day counted from it began that evening, and its daylight is Monday 14 October. The Herald takes the Sunday itself, whose evening brings the crescent.',
    answers: [
      review1857(
        '138.18',
        'the seventh Jewish month commenced with the appearance of the moon on the 13th of October;',
      ),
      cite(
        'luj',
        'LUJ 215.2',
        SMITH,
        'the seventh month began on October 12, and the tenth day of that month fell on October 22.',
      ),
    ],
    references: [],
  },
  {
    id: 'new-year-of-1844',
    question: 'On what day did the Jewish year 1844 begin?',
    about: ['Jewish year', 'close of the year'],
    figures: ['day of a month'],
    sides: {
      claimed: ['March 19', 'April 18', '18th of April', '17th day of April'],
      computed: ['21 March', 'extends to the 21st of March', 'March 21st', 'March 21, 1844'],
      neither: ['not the 21st of March'],
    },
    of: [
      { claim: 'herald-table-of-feasts', ask: 0, says: 'New Year’s day March 19,' },
      { claim: 'herald-table-of-feasts', ask: 1, says: 'or April 18,' },
    ],
    computed:
      'Counted from the crescent the first day is Thursday 21 March, or a moon later Friday 19 April. The moon itself was new on 19 March, and the crescent of April was first to be seen on the evening of April 18, so the table takes the new moon in March and the crescent in April.',
    answers: [
      cite(
        'gsam',
        'GSAM 109.1',
        LOUGHBOROUGH,
        'this was embraced in the time between March 21, 1843, and March 21, 1844.',
      ),
      cite(
        'herald-1844-autumn',
        'HST January 1,  1845, page 164.19',
        'The Advent Herald, January 1, 1845',
        'its termination was not the 21st of March, as many thought,',
      ),
      march20(
        '52.17',
        'the Jewish year ends with the first new moon after the vernal equinox, which this year is March 21st.',
      ),
      review1857(
        '138.18',
        'Consequently, this Jewish year began with the appearance of the moon on the 18th of April, bringing the passover on the 1st of May',
      ),
      cite(
        'ajb',
        'AJB 293.4',
        'Joseph Bates',
        'the 17th day of April, 1844, Roman time, was the close of the year 1843, Bible time.',
      ),
      cite(
        'herald-1844-spring',
        'HST March 20,  1844, page 52.16',
        'The Advent Herald, March 20, 1844',
        'The general impression has been, that it only extends to the 21st of March.',
      ),
    ],
    references: [
      phaseTable('1801')(
        'New moons of 1844: 19 March at 00:17 and 17 April at 16:32 Universal Time.',
      ),
    ],
  },
  {
    id: 'tenth-day-of-1844-on-23-september',
    question: 'On what day was the tenth day of the seventh month of 1844, by the earlier moon?',
    about: [
      'tenth day of the seventh month',
      '10th day of the seventh month',
      '10th day corresponded',
      'it fell this year',
    ],
    figures: ['day of a month'],
    sides: {
      claimed: ['Sept 23', '23rd of our September', '23rd of September'],
      computed: ['24 September'],
      neither: [],
    },
    of: [
      { claim: 'herald-table-of-feasts', ask: 4, says: 'on the 10th of the 7th month, Sept 23' },
    ],
    computed:
      'Counted from the crescent the tenth day is Tuesday 24 September. By the fixed calendar of the Rabbinical Jews it was the 23rd.',
    answers: [
      review1857(
        '137.10',
        'According to the Rabbinical reckoning, it fell this year on the 23rd of our September;',
      ),
      cite(
        'herald-1844-autumn',
        herald('November 27,  1844', '124.1'),
        CROSS_AND_JOURNAL,
        'the 10th day of the seventh month came on the 23rd of September, instead of October, and was observed by the Jews in all places with their customary services.',
      ),
      cite(
        'herald-1844-autumn',
        'HST November 6,  1844, page 99.9',
        DOWLING,
        'the 10th day corresponded with the 23rd of September last—and we are now, therefore, in the eighth Jewish month.',
      ),
    ],
    references: [],
  },
  {
    id: 'nabopolassar-on-21-april',
    question: 'On what day was the eclipse of the moon in the fifth year of Nabopolassar?',
    about: ['eclipse'],
    figures: ['day of a month'],
    sides: { claimed: ['April 21'], computed: ['22 April'], neither: [] },
    of: [{ claim: 'hales-nabopolassar', ask: 0, says: '621.M.April 21. Morn. 6, 22;' }],
    computed:
      'The eclipse was greatest at Babylon on the morning of 22 April 621 B.C. Its night began on April 21, the day Hales gives.',
    answers: [],
    references: [
      almagest(
        'Year 5 of Nabopolassar, year 127 of Nabonassar, 27/28 Athyr, towards the end of the eleventh hour of the night, Babylon: 22 April 621 BC.',
      ),
    ],
  },
  {
    id: 'cambyses-on-17-july',
    question: 'On what day was the eclipse of the moon in the seventh year of Cambyses?',
    about: ['eclipse'],
    figures: ['day of a month'],
    sides: { claimed: ['July 17'], computed: ['16 July', '16th of July'], neither: [] },
    of: [{ claim: 'hales-persian-eclipses', ask: 0, says: '523.M.July 17. Morn. 0, 12;' }],
    computed:
      'The eclipse was greatest at Babylon before midnight, on 16 July 523 B.C. Hales puts it twelve minutes after midnight, and so on July 17. It is one night, on two sides of midnight.',
    answers: [
      cite(
        'asc',
        'ASC 141.4',
        BLISS,
        'Ptolemy mentions an eclipse of the moon, in the seventh year of Cambyses, which, according to modern astronomical calculation, took place in the night following the 16th of July',
      ),
    ],
    references: [
      almagest(
        'Cambyses, year 225 of Nabonassar, 17/18 Phamenoth, one hour before midnight, Babylon: 16 July 523 BC.',
      ),
    ],
  },
  {
    id: 'canon-year-seven-on-december-16-of-458',
    question: 'On what day does the seventh year of Artaxerxes begin by the canon?',
    about: ['seventh year of Artaxerxes', '7th of Artaxerxes'],
    figures: ['year B.C.', 'day of a month'],
    sides: { claimed: ['458'], computed: ['459'], neither: ['457 B. C.'] },
    of: [
      {
        claim: 'herald-canon-corrected',
        ask: 0,
        says: 'The 7th of Artaxerxes should begin Dec. 16th, B.C. 458',
      },
    ],
    computed:
      "The first of Thoth of year 290 of Nabonassar is 16 December 459 B.C. The Herald's correction moves its table one year back, and the canon's own year is one year earlier still. In 458 the first of Thoth, by the same calendar, begins year 291.",
    answers: [
      cite(
        'herald-1844-spring',
        herald('February 21,  1844', '23.49'),
        'The Advent Herald, February 21, 1844',
        'the 7th of Artaxerxes, began “Dec. 16,” of the Julian year, 457 B. C.',
      ),
    ],
    references: [
      ezraSeven(
        "Artaxerxes' seventh year by the canon is year 290 of Nabonassar, from the first of Thoth, 16 December 459 to 15 December 458 B.C., and year 291 follows it.",
      ),
    ],
  },
  {
    id: 'twentieth-year-in-444',
    question: 'In which year B.C. was the twentieth year of Artaxerxes?',
    about: ['twentieth', '20th', 'Nehemiah 1:1'],
    figures: ['year B.C.'],
    sides: { claimed: ['444'], computed: ['445', '446'], neither: ['457', '454', '455', '453'] },
    of: [{ claim: 'smith-twentieth-year', ask: 0, says: 'was B. C. 444.' }],
    computed:
      "By the canon's own Egyptian year the twentieth year of Artaxerxes runs from December to December, 446 to 445 B.C. By the Jewish year it runs from the autumn of 445 to the autumn of 444 B.C.",
    answers: [
      cite('asc', 'ASC 151.1', 'Sylvester Bliss', 'Nehemiah 1:1-3. B. C. 445.'),
      cite('s23d', 'S23D 22.1', HERALD_1850.andrewsOnHerod, 'and his twentieth, B.C. 445-4.'),
      cite(
        'signs-1840',
        'HST June 15,  1840, page 42.7',
        CAMBELL,
        'in the twentieth year of Artaxerxes, (Nehemiah 2.) when the last party of the captives returned with Nehemiah, 445,',
      ),
      cite(
        'signs-1843-winter',
        'HST January 10,  1844, page 174.4',
        'Signs of the Times, January 10, 1844',
        'Usher places the 20th of Atraxerxes B. C. 454,',
      ),
      cite(
        'herald-1844-autumn',
        'HST January 1,  1845, page 165.2',
        'The Advent Herald, January 1, 1845',
        'Usher, Petavius, and others thus reckon, and date from the year 4260 of the Julian Period, or B. C. 454.',
      ),
      cite(
        'herald-1844-autumn',
        'HST January 1,  1845, page 165.2',
        'The Advent Herald, January 1, 1845',
        'Hengstenberg dates it and reckons from B. C. 455.',
      ),
      cite(
        'review-1857-smith',
        'ARSH September 10,  1857, page 146.10',
        SHIELD,
        'date from the year 4260 of the Julian Period, or B. C. 454. Hengstenberg dates it and reckons from B. C. 455.',
      ),
      cite(
        'review-1854',
        'ARSH October 10,  1854, page 67.33',
        HERALD_1850.review,
        'the year 4260 of the Julian Period, which corresponds with our B. C. 454.',
      ),
      cite(
        'review-1854',
        'ARSH October 10,  1854, page 67.32',
        PREACHER,
        'I rest more on the 20th of Artaxerxes for the commencement of the 70 weeks, and that I am satisfied was in B. C. 446.',
      ),
      cite(
        'review-1854-spring',
        'ARSH April 25,  1854, page 108.3',
        CLARK,
        'begin from the 20th of Artaxerxes, [Daniel 9:24; Nehemiah 2:1,] 446 years before Christ,',
      ),
      cite(
        'review-1854-winter',
        'ARSH January 10,  1854, page 201.14',
        'E. Everts',
        'this he found by taking the decree of Nehemiah, to be the twentieth year of Artaxerxes’ reign B. C. 445.',
      ),
      cite(
        'tthds',
        'TTHDS 7.2',
        SMITH,
        'reckoning from Nehemiah’s commission, in the 20th of Artaxerxes, B. C. 445-4,',
      ),
      cite(
        'signs-1843-winter',
        'HST December 20,  1843, page 147.9',
        HAWLEY,
        'Rollin fixes the twentieth year of the reign of that king, in A. M. 3550, and 454 before Christ.',
      ),
      cite(
        'signs-1843-winter',
        'HST December 20,  1843, page 148.2',
        HAWLEY,
        'find the commencement of the seventy weeks. And this we shall find to have been before Christ 453.',
      ),
      cite(
        'prex1',
        'PREX1 134.6',
        LITCH,
        'he has given us 457 years from the twentieth year of Artaxerxes, to A. D. 1.',
      ),
    ],
    references: [
      ezraSeven(
        "By the canon, that is by the Egyptian year, Artaxerxes' seventh year is December 459 to December 458 B.C., and by the Jewish year the autumn of 458 to the autumn of 457.",
      ),
    ],
  },
  {
    id: 'equinox-of-457',
    question: 'On what day did the vernal equinox of 457 B.C. fall?',
    about: ['vernal equinox'],
    figures: ['day of a month'],
    sides: {
      claimed: ['March 21'],
      computed: ['26 March'],
      neither: [],
    },
    of: [{ claim: 'hale-equinox-457', ask: 0, says: 'about March 21, 457 B. C.' }],
    computed:
      'The equinox of 457 B.C. fell on Tuesday 26 March by the old calendar, which tells the years B.C. Counted back by the new calendar the same day is 21 March.',
    answers: [],
    references: [],
  },
];
