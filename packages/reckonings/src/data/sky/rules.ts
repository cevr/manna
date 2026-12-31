import { herald } from '../cite.ts';
import type { Rule } from './schema.ts';
import { cite, S, SMITH } from './voices.ts';

const passover = (page: string, text: string) =>
  cite('signs-1843', herald('July 12,  1843', page), 'Signs of the Times, July 12, 1843', text);

/** The rules every date of the sky is told by, printed with the tables. */
export const rules: ReadonlyArray<Rule> = [
  {
    id: 'calendar',
    name: 'The calendar',
    says: 'Every date to the end of 1582 is by the Julian calendar, and every later one by the Gregorian. A date B.C. is Julian too, counted back with no year 0: the year before A.D. 1 is 1 B.C.',
    quotes: [
      cite(
        'tbi',
        'TBI 121.1',
        SMITH,
        'To bring it back, 10 days were taken out of October, 1582, and the 5th day of the month was reckoned as the 15th.',
      ),
      cite('tbi', 'TBI 121.1', SMITH, 'This is called the Gregorian calendar'),
      cite('tbi', 'TBI 121.1', SMITH, 'Old Style follows the Julian manner of reckoning'),
    ],
  },
  {
    id: 'evening-day',
    name: 'The day from evening to evening',
    says: 'A numbered day of a Jewish month runs from sunset to sunset and is named here by its daylight. The fourteenth named Friday began at sunset on Thursday.',
    quotes: [
      passover('152.1', 'the Jews began their day at sundown.'),
      cite(
        'herald-1844-autumn',
        herald('September 18,  1844', '53.12'),
        'The Advent Herald, September 18, 1844',
        'must, therefore, have extended from our Thursday evening to Friday evening.',
      ),
    ],
  },
  {
    id: 'full-moon-day',
    name: 'The weekday of a full moon',
    says: 'A full moon has its date by the almanac, whose day changes at midnight, and its weekday by the day of the Jews, which changes at sunset: a moon full on a Thursday after sunset is a full moon of Friday. Where the two differ both are printed.',
    quotes: [
      passover(
        '152.1',
        'Consequently the 14th day of the moon, which was the day of full moon, and the day of the passover, began at sundown the, night before the crucifixion.',
      ),
    ],
  },
  {
    id: 'crescent',
    name: 'The first of the month',
    says: "A month begins on the first evening the crescent could be seen by the bare eye at Jerusalem: Yallop's q above -0.014 at the best moment of the evening (NAO Technical Note 69). The first day is the daylight after that evening, and every day of the month is counted from it. It assumes a clear sky.",
    quotes: [
      cite(
        'jubilee-standard',
        'JUBST May 29,  1845, page 93.4',
        S,
        'The Jews began their months with the first visible appearance of the new moon.',
      ),
    ],
  },
  {
    id: 'doubt',
    name: 'The doubt of a crescent',
    says: 'Where q stands near its limit the crescent could as well have been seen an evening earlier or later, and the row says so. Every day of that row then moves by one. In A.D. 26 it can move more: the moon called before has its fourteenth the day before the equinox, so if its crescent was seen a day later it becomes the first month, and the first month falls a whole moon earlier.',
    quotes: [],
  },
  {
    id: 'first-month',
    name: 'The first month',
    says: 'Two reckonings are given side by side. Equinox is the first moon whose fourteenth is on or after the day of the March equinox, the rule the pioneers give for the Rabbinical Jews. Barley is the moon after it, the rule they give for the Caraite Jews. Before and after are the moons on either side.',
    quotes: [
      cite(
        'herald-1844-autumn',
        herald('September 11,  1844', '45.3'),
        'The Advent Herald, September 11, 1844',
        'The Rabbinical Jews observe the first full moon after the vernal equinox irrespective of the barley harvest and which is usually one moon earlier than the Caraite Jews observe',
      ),
    ],
  },
  {
    id: 'clock',
    name: 'The clock',
    says: "Instants are in Universal Time. A day at Jerusalem is by its mean time, 2 hours 21 minutes later; an eclipse at another place by that place's mean time.",
    quotes: [],
  },
  {
    id: 'egyptian-year',
    name: 'The Egyptian year',
    says: "Ptolemy's dates are in years of 365 days with no leap day, counted from the first of Thoth of year 1 of Nabonassar, 26 February 747 B.C.",
    quotes: [],
  },
  {
    id: 'pages',
    name: 'Page numbers inside a quotation',
    says: 'The corpus leaves the page numbers of the printed book inside its paragraphs. A number that is the page after the one the reference names, standing between the words of a sentence with no weeks, days or years after it to count, is printed here as [page 27]. The data keeps the quotation as the corpus has it.',
    quotes: [],
  },
  {
    id: 'speakers',
    name: 'Who speaks',
    says: 'A quotation is said by the writer whose words they are. Where another prints him, the reprint is named with the words that introduce or credit him. A writer or a paper is one witness however many later writers print him again.',
    quotes: [],
  },
];
