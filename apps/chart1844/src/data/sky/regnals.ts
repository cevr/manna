import { herald } from '../cite.ts';
import { ezraSeven } from './references.ts';
import type { Bearing, Regnal } from './schema.ts';
import { cite, HALES, PRIDEAUX, SNOW_IN_HERALD } from './voices.ts';

const SEVENTH: ReadonlyArray<Bearing> = [
  { kind: 'event', id: 'decree-of-artaxerxes' },
  { kind: 'landmark', id: 'decree-457' },
];

/** The first day of Thoth of year 290 of Nabonassar, the seventh of Artaxerxes by the canon. */
export const SEVENTH_OF_NABONASSAR = 290;

/** The reckoning of the kings' years on which the seventh year of Artaxerxes stands. */
export const regnals: ReadonlyArray<Regnal> = [
  {
    id: 'ptolemys-canon',
    name: "Ptolemy's canon of the kings",
    what: 'A list of the kings and the years each reigned, from Nabonassar, tied to our years by the eclipses Ptolemy dates by them.',
    fixes:
      'The first day of the era of Nabonassar, 26 February 747 BC, and through it every reign of the list.',
    known: 'pioneer',
    bears: [...SEVENTH, { kind: 'period', id: '2300-miller' }, { kind: 'period', id: '2300-snow' }],
    scriptures: [],
    quotes: [
      cite(
        'herald-1844-spring',
        herald('February 21,  1844', '23.49'),
        HALES.herald,
        'It began with the reign of Nabonassar, Feb. 26, B. C., 747.',
      ),
      cite(
        'signs-1843-winter',
        herald('December 5,  1843', '135.10'),
        PRIDEAUX.canon,
        'Being fixed by the eclipses, the truth of it may at any time be demonstrated by astronomical calculations',
      ),
    ],
    references: [
      ezraSeven(
        "Ptolemy's canon gives the years of each king from Nabonassar, whose first year began on 26 February 747 BC, a date established by lunar eclipses.",
      ),
    ],
  },
  {
    id: 'egyptian-year',
    name: 'The Egyptian year of the canon',
    what: "The canon counts a king's first year from the new year's day before his accession, with no accession year. The Egyptian year has 365 days and no leap day.",
    fixes:
      'By this count the seventh year of Artaxerxes begins in December 459 BC and ends in December 458 BC.',
    known: 'pioneer',
    seventh: { from: 459, to: 458 },
    bears: SEVENTH,
    scriptures: [],
    quotes: [
      cite(
        'herald-1844-spring',
        herald('February 21,  1844', '23.49'),
        'The Advent Herald, February 21, 1844',
        'Now the reign of each king in this canon was always reckoned from “the new-year’s day before his accession;”',
      ),
      cite(
        'herald-1844-spring',
        herald('February 21,  1844', '23.49'),
        'The Advent Herald, February 21, 1844',
        'But as the year of this era consisted invariably of just 365 days, without any leap year',
      ),
    ],
    references: [
      ezraSeven(
        "The Egyptians used no accession year: a Persian king's first year began with the Thoth 1 before his first Persian year. Xerxes' fifteenth year is year 277 of Nabonassar, so Artaxerxes' first is year 284 and his seventh year 290, which runs from December 459 to December 458 BC.",
      ),
    ],
  },
  {
    id: 'persian-year',
    name: 'The Persian spring year with an accession year',
    what: 'The Persians called the rest of the year in which a king came to the throne his accession year, and began to number his years with the new year of the next spring.',
    fixes:
      'By this count the seventh year of Artaxerxes runs from the spring of 458 to the spring of 457 BC.',
    known: 'post-pioneer',
    seventh: { from: 458, to: 457 },
    bears: SEVENTH,
    scriptures: [],
    quotes: [],
    references: [
      ezraSeven(
        'The Babylonians and the Persians used the accession-year system, with a new year in the spring. The seventh year of Artaxerxes by the Persian system is the interval from the spring of 458 to the spring of 457 BC.',
      ),
    ],
  },
  {
    id: 'jewish-year',
    name: 'The Jewish autumn year with an accession year',
    what: 'The month Chisleu and the month Nisan after it stand in the same year, the twentieth of Artaxerxes, so his year of the king does not begin in the spring. A papyrus of Elephantine is dated by the same autumn year.',
    fixes:
      'By this count the seventh year of Artaxerxes runs from the autumn of 458 to the autumn of 457 BC, and takes in the spring and summer of 457 BC.',
    known: 'post-pioneer',
    seventh: { from: 458, to: 457 },
    bears: SEVENTH,
    scriptures: [
      {
        ref: 'Nehemiah 1:1',
        text: 'And it came to pass in the month Chisleu, in the twentieth year, as I was in Shushan the palace,',
      },
      {
        ref: 'Nehemiah 2:1',
        text: 'And it came to pass in the month Nisan, in the twentieth year of Artaxerxes the king,',
      },
    ],
    quotes: [],
    references: [
      ezraSeven(
        "The papyrus Kraeling 6 of Elephantine fits only a Jewish year from autumn to autumn. With an accession year before it, the seventh year of Artaxerxes runs from the autumn of 458 to the autumn of 457 BC, and Ezra's journey from late March to late July 457 BC.",
      ),
    ],
  },
  {
    id: 'ezra-seventh-year',
    name: "Ezra's journey in the seventh year",
    what: 'Ezra leaves Babylon on the first day of the first month and comes to Jerusalem on the first day of the fifth month, in the seventh year of Artaxerxes.',
    fixes:
      'The seventh year of Artaxerxes takes in a spring and the summer after it; the Signs of the Times put that spring in 457.',
    known: 'pioneer',
    bears: [...SEVENTH, { kind: 'period', id: '70-weeks-miller' }],
    scriptures: [
      { ref: 'Ezra 7:7', text: 'in the seventh year of Artaxerxes the king.' },
      {
        ref: 'Ezra 7:8',
        text: 'And he came to Jerusalem in the fifth month, which [was] in the seventh year of the king.',
      },
      {
        ref: 'Ezra 7:9',
        text: 'For upon the first [day] of the first month began he to go up from Babylon, and on the first [day] of the fifth month came he to Jerusalem',
      },
    ],
    quotes: [
      cite(
        'signs-1843',
        herald('July 12,  1843', '148.14'),
        'Signs of the Times, July 12, 1843',
        'Ezra began to go up from Babylon on the first day of the first month, which would be in the Jewish year, B. C. 457.',
      ),
    ],
    references: [],
  },
  {
    id: 'autumn-accession',
    name: "Snow's autumn beginning of the reign",
    what: 'Snow reasons that the king began his reign in autumn, so that his seventh year begins in the autumn of 457.',
    fixes: 'The seventh year, and the 70 weeks and the 2300 days with it, from the autumn of 457.',
    known: 'pioneer',
    bears: [
      ...SEVENTH,
      { kind: 'period', id: '2300-snow' },
      { kind: 'period', id: '70-weeks-snow' },
    ],
    scriptures: [],
    quotes: [
      cite(
        'herald-1844-spring',
        herald('April 3,  1844', '69.3'),
        SNOW_IN_HERALD,
        'Now it appears, from the best light we can obtain in this point, that he began his reign in autumn.',
      ),
      cite(
        'herald-1844-spring',
        herald('April 3,  1844', '69.3'),
        SNOW_IN_HERALD,
        'This seventh year, then, must have commenced in the autumn of B. C. 457.',
      ),
      cite(
        'herald-1844-spring',
        herald('April 3,  1844', '69.3'),
        SNOW_IN_HERALD,
        'The 2300 days of Daniel 8., began with the 70 weeks B. C. 457.',
      ),
    ],
    references: [],
  },
  {
    id: 'ur-tablet',
    name: 'A tablet of Ur names Xerxes in his last month',
    what: 'A clay tablet from Ur, dated in the thirteenth year of Artaxerxes, tells of an agreement signed in the month Kislimu of the twenty-first year of Xerxes, so he was still named as king there in December 465 BC.',
    fixes: 'Artaxerxes came to the throne no earlier than December 465 BC.',
    known: 'post-pioneer',
    bears: SEVENTH,
    scriptures: [],
    quotes: [],
    references: [
      ezraSeven(
        'A tablet excavated at Ur is dated in the thirteenth year of Artaxerxes and says that the first agreement was signed in the month Kislimu of the twenty-first year of Xerxes. Kislimu began on 17 December 465 BC, so documents were still dated by Xerxes at Ur then, and his death cannot have been much earlier.',
      ),
    ],
  },
  {
    id: 'elephantine-ap6',
    name: 'The Elephantine papyrus of the accession of Artaxerxes',
    what: 'A papyrus of the Jews of Elephantine bears a date in two calendars, 18 Kislev and a day of Thoth, in the year 21 and the accession of Artaxerxes. The number of the day of Thoth is broken: 7, 14 or 17 fit the strokes, and 17 is restored because it alone agrees with 18 Kislev. The computed moon puts 18 Kislev on that day, but the restoration rests on such a reckoning, so it is no independent proof.',
    fixes: 'The accession of Artaxerxes was known in Egypt by 2 January 464 BC.',
    known: 'post-pioneer',
    bears: SEVENTH,
    scriptures: [],
    quotes: [],
    references: [
      ezraSeven(
        'The papyrus AP 6 of the Jews of Elephantine is dated 18 Kislev, which is a day of Thoth, in the year 21, the beginning of the reign of Artaxerxes. The number of the day is broken and could be restored to 7, 14 or 17. Only 17 Thoth, 2/3 January 464 BC, agrees with 18 Kislev in that year, so 17 is restored. News of his accession had reached Egypt by then.',
      ),
    ],
  },
  {
    id: 'elephantine-double-dates',
    name: 'The double-dated papyri of Elephantine',
    what: "Papyri of the Jews of Elephantine, in Egypt, give a day of the moon's month beside a day of the Egyptian year, and so fix years of Xerxes, Artaxerxes and Darius to our calendar.",
    fixes: "The years of the Persian kings of that century, in agreement with Ptolemy's canon.",
    known: 'post-pioneer',
    bears: SEVENTH,
    scriptures: [],
    quotes: [],
    references: [
      ezraSeven(
        "The double-dated papyri from Elephantine, written by Jews in Egypt, give a lunar month and day beside the Egyptian one. They fix the fifteenth year of Xerxes and years of Artaxerxes and Darius II, and agree with Ptolemy's Canon for the Persian kings of the fifth century BC.",
      ),
    ],
  },
];
