import { Match } from 'effect';

import { LITCH, MILLER, SNOW } from '../cite.ts';
import { BLISS } from '../lives/works.ts';
import type { Quote, Reprint, Voice } from './schema.ts';

export const SMITH = 'Uriah Smith';
export const ANDREWS = 'John N. Andrews';
export const LOUGHBOROUGH = 'John N. Loughborough';
/** The brother whose letter on the seventy weeks the Review prints a part of and answers. */
export const CLARK: Voice = {
  by: 'The brother the Review answers, B. Clark',
  original: 'His letter, by the heading of the Review, “The seventy weeks, letter to B. Clark”',
  quotedIn: [
    {
      by: 'U. S., in the Review and Herald, April 25, 1854',
      work: 'review-1854-spring',
      ref: 'ARSH April 25,  1854, page 108.2',
      how: 'DEAR BROTHER:- In presenting your objections to dating the seventy weeks of Daniel 9, from the 7th of Artaxerxes, B. C. 457, you say:',
    },
  ],
};

/** Marsh, summing up his reckoning in his paper, in the words Loughborough prints from it. */
export const MARSH: Voice = {
  by: 'Marsh',
  original: 'The Voice, May 27, 1846',
  quotedIn: [
    {
      by: LOUGHBOROUGH,
      work: 'gsam',
      ref: 'GSAM 502.2',
      how: 'There you have it in his own words. It is seen from this reasoning that Marsh not only gave up the “shut door,”',
    },
  ],
};

export const HASKELL = 'Stephen N. Haskell';
/** A writer the Jubilee Standard names only by a letter; its articles on prophetic chronology carry it. */
export const S = 'S., a writer of the Jubilee Standard';

const HERALD = 'The Advent Herald';
const HALES_NAME = 'William Hales';

/** A quotation from a work of `works.ts`: its author speaking for himself, or the voice of the writer he quotes. */
export const cite = (work: string, ref: string, voice: string | Voice, text: string): Quote => {
  const spoken: Voice = Match.value(voice).pipe(
    Match.when(Match.string, (by) => ({ by })),
    Match.orElse((named) => named),
  );
  return { work, ref, ...spoken, text };
};

const quotedBy =
  (by: string, work: string) =>
  (ref: string, how: string): Reprint => ({ by, work, ref, how });

const inBliss = quotedBy(BLISS, 'asc');
const inMiller = quotedBy(MILLER, 'mwv1');
const inSigns = quotedBy('Signs of the Times', 'signs-1843-winter');
const inJubilee = quotedBy(S, 'jubilee-standard');
const inAndrews = quotedBy(ANDREWS, 's23d');
const inHerald = quotedBy(HERALD, 'herald-1844-autumn');

const hales = (step: Reprint): Voice => ({ by: HALES_NAME, quotedIn: [step] });

/** William Hales's Analysis of Chronology, by the paragraph that names him for the words we quote. */
export const HALES = {
  era: hales(inBliss('ASC 24.3', 'Says Dr. Hales:-')),
  philometor: hales(inBliss('ASC 26.1', '-Hales, vol. i., pp. 269-70.')),
  canon: hales(inBliss('ASC 26.3', 'says Dr. Hales,')),
  pydna: hales(inBliss('ASC 22.6', '-Hales, vol. i., pp. 249-50.')),
  nativity: hales(inBliss('ASC 32.2', '-Hales, vol. i., pp. 189-192.')),
  eclipses: hales(inBliss('ASC 38.1', 'Says Dr. Hales:-')),
  list: hales(inBliss('ASC 39.1', 'Dr. Hales gives the following eclipses')),
  passion: hales(inBliss('ASC 177.2', 'Hales, vol. i., pp. 176-7')),
  thursday: hales(inBliss('ASC 177.3', 'says Dr. Hales,')),
  signs: hales(
    inSigns('HST December 5,  1843, page 136.4', '—Dr. Hales’ New Anal. Chro. vol. 2, p. 897.'),
  ),
  herald: hales(
    quotedBy(HERALD, 'herald-1844-spring')(
      'HST February 21,  1844, page 23.49',
      'Dr. Hales, in whose work on chronology, it is found',
    ),
  ),
  smithOnThursday: hales(
    quotedBy(SMITH, 'luj')('LUJ 193.1', 'Dr. Hales claims as proof that that was not the year;'),
  ),
  signsOnBacon: hales(inSigns('HST December 5,  1843, page 136.1', 'Again Dr. Hales says,')),
  smithOnAugustus: hales({
    ...quotedBy(SMITH, 'stthd')(
      'STTHD 84.3',
      'as recorded by Tacitus, Anal.1:28, and Dio.lib.57, p.604.',
    ),
    names: { ref: 'STTHD 84.3', text: 'Dr. Hales' },
  }),
  smithOnPassion: hales(
    quotedBy(SMITH, 'dar')('DAR 204.1', 'Hales, Vol. I, pp. 69, 70, thus speaks:'),
  ),
} satisfies Record<string, Voice>;

/** James Ferguson's Astronomy, the extract at the end of Miller's lectures. */
export const FERGUSON: Voice = {
  by: 'James Ferguson',
  original: 'Ferguson’s Astronomy',
  quotedIn: [inMiller('MWV1 244', 'EXTRACT FROM FERGUSON’S ASTRONOMY')],
};

/** Humphrey Prideaux on the canon and on the calendar of the Jews. */
export const PRIDEAUX = {
  canon: {
    by: 'Humphrey Prideaux',
    original: 'Hist. Jews, Vol. I. p. 242',
    quotedIn: [
      inSigns(
        'HST December 5,  1843, page 135.10',
        'Of Ptolemy’s canon which is built upon astronomical demonstrations, Dr. Prideaux says',
      ),
    ],
  },
  calendar: {
    by: 'Humphrey Prideaux',
    original: 'Hist. Jews, Vol. 1. p. 53',
    quotedIn: [inSigns('HST December 5,  1843, page 135.5', 'Again, Dr. Prideaux says')],
  },
} satisfies Record<string, Voice>;

/** William Whiston's note to Josephus. */
export const WHISTON: Voice = {
  by: 'William Whiston',
  quotedIn: [
    inSigns(
      'HST December 20,  1843, page 150.31',
      'William Whiston. A. M. Prof. of Mathematics in the university of Cambridge, says,',
    ),
  ],
};

/** The same extract as Litch prints it in his Prophetic Expositions. */
export const FERGUSON_IN_LITCH: Voice = {
  by: 'James Ferguson',
  quotedIn: [quotedBy(LITCH, 'prex1')('PREX1 138.4', 'Ferguson, in his astronomy, remarks:')],
};

/** A sermon of Fitch in extracts in the Signs of June 1, 1842. */
export const FITCH: Voice = {
  by: 'Charles Fitch',
  quotedIn: [
    quotedBy('Signs of the Times', 'signs-1842')(
      'HST June 1,  1842, page 66',
      'Extract from Fitch’s Sermons, No. 7',
    ),
  ],
};

/** The writer on the return of the Jews whom the Signs of June 15, 1840 takes from Zion's Watchman. */
export const CAMBELL: Voice = {
  by: 'David Cambell, as the Signs prints the name',
  original: 'Zion’s Watchman',
  quotedIn: [
    quotedBy('Signs of the Times', 'signs-1840')(
      '1653.1222',
      'DAVID CAMBELL. From Zion’s Watchman.',
    ),
  ],
};

/** The letter on the tenth day of the seventh month that the Herald prints over his name. */
export const STORRS: Voice = {
  by: 'George Storrs',
  quotedIn: [inHerald('HST October 16,  1844, page 84.22', 'Geo. Storrs.')],
};

/** The paper whose charge of a mistaken month the Herald prints and answers. */
export const CROSS_AND_JOURNAL: Voice = {
  by: 'Cross and Journal',
  quotedIn: [inHerald('HST November 27,  1844, page 124.1', '—Cross and Journal.')],
};

/** The writer whose argument on the nativity the Signs sets after that of Hales. */
export const PLAYFAIR: Voice = {
  by: 'Playtair, as the Signs prints the name',
  quotedIn: [
    inSigns(
      'HST December 20,  1843, page 151.6',
      'Playtair gives a similar argument to that of Dr. Hales, as follows.',
    ),
  ],
};

export const JARVIS: Voice = {
  by: 'Samuel Farmar Jarvis',
  quotedIn: [inBliss('ASC 157.2', 'Dr. Jarvis.')],
};

/** The consul Cassiodorus, whom Hales quotes and Bliss after him. */
export const CASSIODORUS: Voice = {
  by: 'Aurelius Cassiodorius Senator',
  original: 'About A. D. 514',
  quotedIn: [
    {
      by: HALES_NAME,
      work: 'asc',
      ref: 'ASC 172.2',
      how: 'a curious and valuable passage of a respectable Roman Consul, Aurelius Cassiodorius Senator, about A. D. 514.',
    },
    inBliss('ASC 177.2', 'Hales, vol. i., pp. 176-7'),
  ],
};

const HERALD_IN_REVIEW = quotedBy('The Review and Herald, October 10, 1854', 'review-1854')(
  'ARSH October 10,  1854, page 67.33',
  '- Ad. Herald.',
);

/** The Advent Herald's articles on the canon and the weeks, as four later writers reprint them. */
export const HERALD_1850 = {
  andrews: {
    by: HERALD,
    original: 'March 2, 1850',
    quotedIn: [inAndrews('S23D 19.3', 'The Herald speaks as follows:')],
  },
  smith: {
    by: HERALD,
    original: 'March 2, 1850, the date Andrews and Loughborough give the same text',
    quotedIn: [quotedBy(SMITH, 'dar')('DAR 205.2', '— Advent Herald.')],
  },
  loughborough: {
    by: HERALD,
    original: 'March 2, 1850',
    quotedIn: [
      quotedBy(LOUGHBOROUGH, 'gsam')(
        'GSAM 502.3',
        'a slip I took from the Advent Herald of Boston, Mass., an article published on the date of March 2, 1850.',
      ),
    ],
  },
  andrewsOnHerod: {
    by: HERALD,
    original: 'Feb. 15, 1851',
    quotedIn: [inAndrews('S23D 23.1', '-Advent Herald, Feb. 15, 1851.')],
  },
  smithOnReign: {
    by: HERALD,
    original: 'Feb. 15, 1851, the date Andrews gives the same text; Smith prints Feb. 15, 1857',
    quotedIn: [quotedBy(SMITH, 'stthd')('STTHD 79.1', 'Again the Herald says:—')],
  },
  andrewsOnObjector: {
    by: HERALD,
    original: 'May 22, 1852',
    quotedIn: [
      inAndrews(
        'S23D 30.4',
        'the Editor of the Herald gives the answers, which are inclosed in brackets:',
      ),
    ],
  },
  review: {
    by: HERALD,
    quotedIn: [HERALD_IN_REVIEW],
  },
} satisfies Record<string, Voice>;

/** The man the Herald talks with on the seventy weeks, called He in its report and never named. */
export const PREACHER: Voice = {
  by: 'A preacher the Herald does not name',
  quotedIn: [
    {
      by: HERALD,
      work: 'review-1854',
      ref: 'ARSH October 10,  1854, page 67.2',
      how: 'one of, if not their most intelligent and respectable preacher,',
    },
    HERALD_IN_REVIEW,
  ],
};

/** Silas Hawley's articles on the seventy weeks, which the Signs prints with notes of its own against them. */
export const HAWLEY: Voice = {
  by: 'Silas Hawley Jr.',
  quotedIn: [inSigns('1654.3778', 'By Silas Hawley Jr.')],
};

/** The tract on the signs in the heavens that the Review prints in October of 1852. */
export const JONES: Voice = {
  by: 'Henry Jones',
  original: 'Modern Phenomena of the Heavens, 1843',
  quotedIn: [
    quotedBy('The Review and Herald, October 28, 1852', 'review-1852')(
      'ARSH October 28,  1852, page 100.2',
      'WHAT we have published on this subject is from a tract of 48 pages by Henry Jones, published in 1843.',
    ),
  ],
};

/** The Advent Shield's history of the seventh-month movement, which the Review prints again in its numbers of August and September 1857. */
export const SHIELD: Voice = {
  by: 'The Advent Shield',
  original: 'January, 1845',
  quotedIn: [
    quotedBy('The Review and Herald, August 27 to September 10, 1857', 'review-1857-smith')(
      'ARSH August 27,  1857, page 129.7',
      'The following article on the movement which took place in regard to the seventh month, Jewish time, in 1844, we take from the Advent Shield, published in January, 1845.',
    ),
  ],
};

const WHITING_IN_JUBILEE = inJubilee(
  'JUBST May 29,  1845, page 92.1',
  'by N. N. Whiting, published in the Advent Shield, No. 1:',
);

/** N. N. Whiting's article on prophetic chronology. */
export const WHITING: Voice = {
  by: 'N. N. Whiting',
  original: 'The Advent Shield, No. 1',
  quotedIn: [WHITING_IN_JUBILEE],
};

/** The encyclopedia whose eclipse Whiting takes. */
export const EDINBURGH: Voice = {
  by: 'The Edinburgh Encyclopedia',
  quotedIn: [
    {
      by: 'N. N. Whiting',
      work: 'jubilee-standard',
      ref: 'JUBST May 29,  1845, page 92.2',
      how: 'According to the Edinburgh Encyclopedia, there was an',
    },
    WHITING_IN_JUBILEE,
  ],
};

/** Snow's letter to the Midnight Cry of the spring of 1844. */
export const SNOW_IN_HERALD: Voice = {
  by: SNOW,
  original: 'The Midnight Cry',
  quotedIn: [
    quotedBy('The Advent Herald, April 3, 1844', 'herald-1844-spring')(
      'HST April 3,  1844, page 68.24',
      'The following article from the pen of Bro. Snow, we re-publish at his request from the Midnight Cry.',
    ),
  ],
};

/** Litch's pamphlet against Dowling, the extract the Signs prints with no name to it. */
export const LITCH_ON_DOWLING: Voice = {
  by: LITCH,
  original: 'Refutation of Dowling’s Reply to Miller',
  quotedIn: [
    {
      by: 'Signs of the Times, August 17, 1842',
      work: 'signs-1842',
      ref: 'HST August 17,  1842, page 154.6',
      how: 'From the Refutation of Dowling’s reply to Miller, on the 70 weeks of Daniel 9:24.',
      names: {
        ref: 'HST April 6,  1842, page 8.33',
        text: 'Refutation of “Dowling’s Reply to Miller,” by J. Litch.',
      },
    },
  ],
};

/** Dowling's letter against the seventh month, in a New York paper and through it in the Herald. */
export const DOWLING: Voice = {
  by: 'John Dowling',
  original: 'The New York Sun, Oct. 21, 1844',
  quotedIn: [
    {
      by: 'The New York Sun',
      work: 'herald-1844-autumn',
      ref: 'HST November 6,  1844, page 99.6',
      how: 'We have received the following highly interesting letter from the Rev. Dr. Dowling,',
    },
    inHerald(
      'HST November 6,  1844, page 99.5',
      'The New York Sun of Oct. 21, contained a letter which it introduced',
    ),
  ],
};

export const KENT: Voice = {
  by: 'A. Kent',
  original: 'New Bedford, Nov. 5, 1844',
  quotedIn: [inHerald('HST November 27,  1844, page 124.7', 'New Bedford, Nov. 5, 1844. A. Kent.')],
};

export const FIRST_CENTURY: Voice = {
  by: 'Our First Century',
  original: 'Page 329',
  quotedIn: [quotedBy(SMITH, 'dar')('DAR 424.1', '— Our First Century, p. 329.')],
};
