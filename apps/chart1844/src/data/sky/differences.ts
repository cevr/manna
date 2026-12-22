import { EGW, herald, LITCH } from '../cite.ts';
import { BLISS } from '../lives/works.ts';
import { almagest, ezraSeven, lunarCanon, phaseTable, solarCanon } from './references.ts';
import type { Difference, Voice } from './schema.ts';
import {
  ANDREWS,
  cite,
  FERGUSON,
  HALES,
  HERALD_1850,
  LITCH_ON_DOWLING,
  LOUGHBOROUGH,
  PRIDEAUX,
  S,
  SHIELD,
  SMITH,
  WHITING,
} from './voices.ts';

const DECEMBER_5 = 'Signs of the Times, December 5, 1843';
const december5 = (page: string, by: string | Voice, text: string) =>
  cite('signs-1843-winter', herald('December 5,  1843', page), by, text);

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
  'they did not always do it exactly, but often varied from the astronomical truth therein.',
);

/** Every place a claim and the computed tables do not meet, both kept and neither corrected. */
export const differences: ReadonlyArray<Difference> = [
  {
    id: 'canon-year-seven-and-457',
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
    answers: [],
    references: [
      ezraSeven(
        "The canon counts by the Egyptian year from the Thoth 1 before a king's first Persian year; Artaxerxes' seventh is year 290 of Nabonassar, December 459 to December 458 B.C. By the Jewish year from autumn to autumn the seventh year runs from the autumn of 458 to the autumn of 457 B.C., and Ezra's journey falls in 457 B.C.",
      ),
    ],
  },
  {
    id: 'canon-year-seven-on-december-16',
    of: [
      {
        claim: 'herald-seventh-of-the-canon',
        ask: 0,
        says: 'the 7th of Artaxerxes, began “Dec. 16,” of the Julian year, 457 B. C.',
      },
    ],
    computed:
      'The first of Thoth of year 290 of Nabonassar is 16 December 459 B.C.: the same day of the month, in an earlier year.',
    answers: [],
    references: [
      ezraSeven(
        "Xerxes' fifteenth year is year 277 of Nabonassar, so Artaxerxes' seventh is year 290. The first of Thoth fell in December in that century.",
      ),
    ],
  },
  {
    id: 'seventh-year-autumn-457-or-458',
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
        'signs-1843',
        herald('July 12,  1843', '148.14'),
        'Signs of the Times, July 12, 1843',
        'Ezra began to go up from Babylon on the first day of the first month, which would be in the Jewish year, B. C. 457.',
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
    ],
    references: [
      ezraSeven(
        'By the Jewish reckoning, with an accession year from December 465 B.C., the seventh year ran from the autumn of 458 to the autumn of 457 B.C.',
      ),
    ],
  },
  {
    id: 'eclipse-of-xerxes-463-or-464',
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
    of: [
      { claim: 'hales-herod-passover', ask: 1, says: 'which fell that year on the 12th of April;' },
    ],
    computed:
      'The fourteenth counted from the crescent is Wednesday 11 April; the passover meal of that evening begins the fifteenth, the 12th of April.',
    answers: [WITHIN_A_DAY],
    references: [],
  },
  {
    id: 'friday-passover-of-31',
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
    answers: [A_DAY_OR_TWO, WITHIN_A_DAY, NOT_EXACTLY],
    references: [phaseTable('0001')('Full moons of A. D. 31: 27 March, 25 April and 25 May.')],
  },
  {
    id: 'full-moon-of-31-tuesday-or-thursday',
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
      december5(
        '136.8',
        HALES.signs,
        'which in the calculations of Newton, Ferguson, and Lamy, and the computation of Bacon is reckoned on Tuesday;',
      ),
    ],
    references: [phaseTable('0001')('Full moon on 27 March A. D. 31 at 10:55 Universal Time.')],
  },
  {
    id: 'passion-on-25-march',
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
    ],
    references: [],
  },
  {
    id: 'full-moon-of-33-friday-or-thursday',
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
        'asc',
        'ASC 177.3',
        BLISS,
        'Roger Bacon found, 178 by computation, that the Paschal full moon, A. D. 33, fell on Friday;',
      ),
      cite(
        'mwv1',
        'MWV1 247.2',
        FERGUSON,
        'as we have shown that he was crucified on the day of a paschal full moon, and on a Friday',
      ),
      cite(
        'signs-1843',
        'HST April 5,  1843, page 34.1',
        'Signs of the Times, April 5, 1843',
        'According to Ferguson, by astronomical calculations, our Savior was crucified A. D. 33, which is 1810 years to April 3rd, 1843.',
      ),
      cite(
        'prex1',
        'PREX1 140.1',
        LITCH,
        'that 1809 years had elapsed the 3rd of last April since Christ’s death.',
      ),
      cite(
        'signs-1842',
        herald('August 17,  1842', '154.10'),
        LITCH_ON_DOWLING,
        'There are, however, but three or four years’ dispute about the time of Christ’s death, within which time there was but one paschal full moon on Friday.',
      ),
      cite(
        'signs-1843',
        herald('July 12,  1843', '149.1'),
        'Signs of the Times, July 12, 1843',
        'in A. D. 33, the first full moon after the vernal equinox came on Friday',
      ),
      cite(
        'herald-1844-spring',
        herald('March 20,  1844', '53.1'),
        'The Advent Herald, March 20, 1844',
        'In that year the first full moon after the vernal equinox fell on Friday on which day of the week our Lord was crucified;',
      ),
      cite(
        'luj',
        'LUJ 192.2',
        HALES.smithOnBacon,
        'finding by computation that the paschal full moon fell on Friday in the year 33, was led by that circumstance to suppose',
      ),
      cite(
        'jubilee-standard',
        'JUBST May 29,  1845, page 93.3',
        S,
        'the Passover full moon occurred on Friday, in the year 33, and not for several years before or after.',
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
    of: [
      { claim: 'snow-rabbinical-33', ask: 1, says: 'and not for several years before and after.' },
    ],
    computed:
      'Of the years 26 to 36 the fourteenth after the equinox falls on Friday in these: 30, 33. In 30 the full moon came after sunset on Thursday 6 April, and by the day counted from sunset that is Friday.',
    answers: [
      cite(
        'signs-1843',
        herald('July 12,  1843', '149.5'),
        'Signs of the Times, July 12, 1843',
        'Ferguson shows us that in A. D. 30, the Rabinical passover came on Thursday:',
      ),
    ],
    references: [
      phaseTable('0001')('Full moon on 6 April A. D. 30, a Thursday, at 19:42 Universal Time.'),
    ],
  },
  {
    id: 'only-friday-by-the-full-moon',
    of: [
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
        'signs-1843',
        herald('July 12,  1843', '152.1'),
        'Signs of the Times, July 12, 1843',
        'the Jews began their day at sundown.',
      ),
    ],
    references: [
      phaseTable('0001')('Full moon on 6 April A. D. 30, a Thursday, at 19:42 Universal Time.'),
      phaseTable('0001')('Full moon on 30 March A. D. 36 at 14:11 Universal Time, a Friday.'),
    ],
  },
  {
    id: 'eclipses-of-33',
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
    ],
    references: [
      solarCanon('0001-0100')(
        'A. D. 33 had two eclipses of the sun: the first, a total one, on 19 March, and the second, an annular one, on 12 September.',
      ),
    ],
  },
  {
    id: 'caraite-passover-of-30',
    of: [
      { claim: 'signs-caraite-30', ask: 2, says: 'it will bring us to Friday of the next moon.' },
    ],
    computed:
      'The next fourteenth of A. D. 30 is Saturday 6 May, and the full moon falls early that morning.',
    answers: [WITHIN_A_DAY],
    references: [phaseTable('0001')('Full moon on 6 May A. D. 30 at 03:00 Universal Time.')],
  },
  {
    id: 'weekdays-of-april-and-may-31',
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
      cite(
        'signs-1843',
        herald('July 12,  1843', '149.5'),
        'Signs of the Times, July 12, 1843',
        'which would bring it that year, on Saturday.',
      ),
    ],
    references: [],
  },
  {
    id: 'passover-of-1844-on-1-may',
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
        'May 2, Feast of unleavened bread, the week after.',
      ),
    ],
    references: [],
  },
  {
    id: 'seventh-month-of-1844-on-12-october',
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
      cite(
        'review-1857-smith',
        'ARSH September 3,  1857, page 138.18',
        SHIELD,
        'the seventh Jewish month commenced with the appearance of the moon on the 13th of October;',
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
      cite(
        'review-1857-smith',
        'ARSH September 3,  1857, page 138.18',
        SHIELD,
        'the seventh Jewish month commenced with the appearance of the moon on the 13th of October;',
      ),
    ],
    references: [],
  },
  {
    id: 'tenth-day-of-1886',
    of: [{ claim: 'waggoner-tenth-day-1886', ask: 0, says: 'came on October 10;' }],
    computed:
      'By the fixed calendar of the Rabbinical Jews the tenth day of the seventh month was 9 October 1886.',
    answers: [],
    references: [],
  },
  {
    id: 'full-moon-of-the-dark-day',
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
    ],
    references: [phaseTable('1701')('Full moon on 18 May 1780 at 11:03 Universal Time.')],
  },
  {
    id: 'full-moon-of-30-thursday-or-friday',
    of: [
      {
        claim: 'signs-caraite-30',
        ask: 1,
        says: 'Ferguson shows us that in A. D. 30, the Rabinical passover came on Thursday:',
      },
    ],
    computed:
      'The moon of A. D. 30 was full on Friday 7 April, which began on the evening of Thursday 6 April. By the almanac it is Thursday, as Ferguson has it. By the day of the Jews, which begins at sundown, it is Friday.',
    answers: [
      cite(
        'signs-1843',
        herald('July 12,  1843', '152.1'),
        'Signs of the Times, July 12, 1843',
        'the Jews began their day at sundown.',
      ),
    ],
    references: [
      phaseTable('0001')('Full moon on 6 April A. D. 30, a Thursday, at 19:42 Universal Time.'),
    ],
  },
  {
    id: 'journey-of-ezra-456-or-457',
    of: [{ claim: 'snow-autumn-457', ask: 1, says: 'but in the year B. C. 456.' }],
    computed:
      'By the Jewish year with an accession year the seventh year ends in the autumn of 457, and its first month is in the spring of 457 B.C. The spring of 456 comes after it.',
    answers: [
      cite(
        'herald-1844-spring',
        herald('April 10,  1844', '77.17'),
        'The Advent Herald, April 10, 1844',
        'and the time of Ezra’s leaving Babylon to be March or April B. C. 456, which is a mistake.',
      ),
      cite(
        'signs-1843',
        herald('July 12,  1843', '148.14'),
        'Signs of the Times, July 12, 1843',
        'Ezra began to go up from Babylon on the first day of the first month, which would be in the Jewish year, B. C. 457.',
      ),
      cite(
        'jubilee-standard',
        'JUBST May 29,  1845, page 92.5',
        S,
        'It follows, therefore, that Ezra left Babylon in the first month of B. C. 457',
      ),
      cite(
        's23d',
        'S23D 27.1',
        ANDREWS,
        'Sixty-nine of the 70 weeks from the decree in B.C. 457 ended in A.D. 27, when our Lord was baptized',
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
    of: [{ claim: 'herald-seventh-month-moon', ask: 1, says: 'on Sunday the 13th inst' }],
    computed:
      'The crescent was first to be seen on the evening of Sunday, the 13th of October. The first day counted from it began that evening, and its daylight is Monday 14 October. The Herald takes the Sunday itself, whose evening brings the crescent.',
    answers: [
      cite(
        'review-1857-smith',
        'ARSH September 3,  1857, page 138.18',
        SHIELD,
        'the seventh Jewish month commenced with the appearance of the moon on the 13th of October;',
      ),
    ],
    references: [],
  },
  {
    id: 'new-year-of-1844',
    of: [
      { claim: 'herald-table-of-feasts', ask: 0, says: 'New Year’s day March 19,' },
      { claim: 'herald-table-of-feasts', ask: 1, says: 'or April 18,' },
    ],
    computed:
      'Counted from the crescent the first day is Thursday 21 March, or a moon later Friday 19 April. The moon itself was new on 19 March, and the crescent of April was first to be seen on the evening of April 18, so the table takes the new moon in March and the crescent in April.',
    answers: [
      cite(
        'herald-1844-spring',
        herald('March 20,  1844', '52.17'),
        'The Advent Herald, March 20, 1844',
        'the Jewish year ends with the first new moon after the vernal equinox, which this year is March 21st.',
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
    of: [
      { claim: 'herald-table-of-feasts', ask: 4, says: 'on the 10th of the 7th month, Sept 23' },
    ],
    computed:
      'Counted from the crescent the tenth day is Tuesday 24 September. By the fixed calendar of the Rabbinical Jews it was the 23rd.',
    answers: [
      cite(
        'review-1857-smith',
        'ARSH September 3,  1857, page 137.10',
        SHIELD,
        'According to the Rabbinical reckoning, it fell this year on the 23rd of our September;',
      ),
    ],
    references: [],
  },
  {
    id: 'nabopolassar-on-21-april',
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
    of: [{ claim: 'hales-persian-eclipses', ask: 0, says: '523.M.July 17. Morn. 0, 12;' }],
    computed:
      'The eclipse was greatest at Babylon before midnight, on 16 July 523 B.C. Hales puts it twelve minutes after midnight, and so on July 17. It is one night, on two sides of midnight.',
    answers: [
      cite(
        'asc',
        'ASC 141.4',
        BLISS,
        'according to modern astronomical calculation, took place in the night following the 16th of July',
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
    of: [
      {
        claim: 'herald-canon-corrected',
        ask: 0,
        says: 'The 7th of Artaxerxes should begin Dec. 16th, B.C. 458',
      },
    ],
    computed:
      "The first of Thoth of year 290 of Nabonassar is 16 December 459 B.C. The Herald's correction moves its table one year back, and the canon's own year is one year earlier still. In 458 the first of Thoth, by the same calendar, begins year 291.",
    answers: [],
    references: [
      ezraSeven(
        "Artaxerxes' seventh year by the canon is year 290 of Nabonassar, from the first of Thoth, 16 December 459 to 15 December 458 B.C., and year 291 follows it.",
      ),
    ],
  },
  {
    id: 'twentieth-year-in-444',
    of: [{ claim: 'smith-twentieth-year', ask: 0, says: 'was B. C. 444.' }],
    computed:
      "By the canon's own Egyptian year the twentieth year of Artaxerxes runs from December to December, 446 to 445 B.C. By the Jewish year it runs from the autumn of 445 to the autumn of 444 B.C.",
    answers: [],
    references: [
      ezraSeven(
        "By the canon, that is by the Egyptian year, Artaxerxes' seventh year is December 459 to December 458 B.C., and by the Jewish year the autumn of 458 to the autumn of 457.",
      ),
    ],
  },
  {
    id: 'equinox-of-457',
    of: [{ claim: 'hale-equinox-457', ask: 0, says: 'about March 21, 457 B. C.' }],
    computed:
      'By the Julian calendar the equinox of 457 B.C. fell on Tuesday 26 March. Counted back by the Gregorian calendar the same day is 21 March, but the years B.C. are told by the Julian.',
    answers: [
      cite('tbi', 'TBI 121.1', SMITH, 'This is called the Gregorian calendar'),
      cite('tbi', 'TBI 121.1', SMITH, 'Old Style follows the Julian manner of reckoning'),
    ],
    references: [],
  },
];
