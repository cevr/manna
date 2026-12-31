import { MILLER, cite } from '../../cite.ts';
import { CHRIST_AM, axis } from '../axis.ts';
import { BLISS } from '../works.ts';
import type { Birth } from './schema.ts';

const kjv = (ref: string, text: string) => ({ ref, text });
const asc = (ref: string, text: string) => cite('asc', ref, BLISS, text);
const SMITH = 'Uriah Smith';

/** The birth of Christ, where Miller's years from creation reach 4157 and both genealogies end. */
export const birth: Birth = {
  id: 'christ',
  name: 'Jesus Christ',
  who: 'Jesus, who is called Christ, is born of Mary in Bethlehem of Judaea in the days of Herod the king.',
  at: axis(CHRIST_AM),
  event: 'birth-of-christ',
  scriptures: [
    kjv(
      'Matthew 1:16',
      'And Jacob begat Joseph the husband of Mary, of whom was born Jesus, who is called Christ.',
    ),
    kjv(
      'Matthew 2:1',
      'Now when Jesus was born in Bethlehem of Judaea in the days of Herod the king',
    ),
    kjv('Luke 2:7', 'And she brought forth her firstborn son'),
  ],
  quotes: [
    cite(
      'ltsgj',
      'LTSGJ 25.1',
      MILLER,
      "makes the year of Christ's birth, according to our computation, 4157 years after the creation or fall of man",
    ),
    cite('mwv1', 'MWV1 39', MILLER, 'but it may possibly have exceeded 24 years.4574157'),
  ],
  readings: [
    {
      figure: 'years the birth of Christ stands before the Christian era',
      axis: 0,
      reads: 3,
      by: SMITH,
      note: 'Miller sets the birth at 4157 years from creation, where his count of years before Christ ends; Smith puts it something over three years before the era, in B.C. 4, and says the dates called B.C. are still reckoned from the point the era adopted.',
      quotes: [
        cite(
          'tbi',
          'TBI 62.2',
          SMITH,
          'Six centuries afterward it was discovered that Christ was actually born something over three years before this date, so that the date of his birth stands B.C.4.',
        ),
      ],
      scriptures: [],
    },
    {
      figure: 'years the birth of Christ stands before the Christian era',
      axis: 0,
      reads: 4,
      by: BLISS,
      note: 'Bliss, following Eusebius and Hales, puts it four years before the common era, in 5 B.C.',
      quotes: [asc('ASC 165.3', 'Four years before the Vulgar Era, or B. C. 5.')],
      scriptures: [],
    },
    {
      figure: 'years the birth of Christ stands before the Christian era',
      axis: 0,
      reads: 4,
      by: 'James Ferguson',
      note: "The extract from Ferguson's Astronomy that Miller prints as his Appendix No. I, and names beside this row, says the era was fixed four years too late.",
      quotes: [
        cite(
          'mwv1',
          'MWV1 244.1',
          'James Ferguson',
          'fixed it to the end of the 4713th year of the Julian period, which was four years too late.',
        ),
      ],
      scriptures: [],
    },
  ],
};
