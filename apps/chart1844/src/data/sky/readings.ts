import { herald, review } from '../cite.ts';
import type { Reading } from './schema.ts';

/** The writers of the paragraphs we quote whose words another prints with no mark of quotation the corpus keeps. */
export const readings: ReadonlyArray<Reading> = [
  {
    work: 'mwv1',
    refs: ['MWV1 244.1', 'MWV1 246.5', 'MWV1 247.1', 'MWV1 247.2', 'MWV1 248.2'],
    by: 'James Ferguson',
    names: { ref: 'MWV1 244', text: 'EXTRACT FROM FERGUSON’S ASTRONOMY' },
  },
  {
    work: 'asc',
    refs: ['ASC 40'],
    by: 'William Hales',
    names: { ref: 'ASC 39.1', text: 'Dr. Hales gives the following eclipses' },
  },
  {
    work: 'herald-1844-spring',
    refs: [herald('April 3,  1844', '69.3')],
    by: 'Samuel S. Snow',
    says: [
      'The 2300 days of Daniel 8., began with the 70 weeks B. C. 457.',
      'But this was not in the year B. C. 457, but in the year B. C. 456.',
      'The seventh year of Artaxerxes, in which Ezra went up, began,',
      'Now it appears, from the best light we can obtain in this point,',
      'This seventh year, then, must have commenced in the autumn of B. C. 457.',
      'it must have been the spring of B. C. 456',
    ],
    names: {
      ref: herald('April 3,  1844', '68.24'),
      text: 'The following article from the pen of Bro. Snow, we re-publish',
    },
  },
  {
    work: 'signs-1842',
    refs: [herald('August 17,  1842', '154.10')],
    by: 'Josiah Litch',
    names: {
      ref: herald('April 6,  1842', '8.33'),
      text: 'Refutation of “Dowling’s Reply to Miller,” by J. Litch.',
    },
  },
  {
    work: 'luj',
    refs: ['LUJ 193.1'],
    by: 'William Hales',
    says: ['for the true paschal full moon should come not on the day of the crucifixion,'],
    names: { ref: 'LUJ 193.1', text: 'Dr. Hales claims as proof that that was not the year;' },
  },
  {
    work: 'signs-1842',
    refs: [herald('June 1,  1842', '67.1')],
    by: 'Charles Fitch',
    names: { ref: herald('June 1,  1842', '66'), text: 'Extract from Fitch’s Sermons, No. 7' },
  },
  {
    work: 'signs-1840',
    refs: [herald('June 15,  1840', '42.7')],
    by: 'David Cambell, as the Signs prints the name',
    names: { ref: '1653.1222', text: 'DAVID CAMBELL.' },
  },
  {
    work: 'herald-1844-autumn',
    refs: [herald('October 16,  1844', '84.13')],
    by: 'George Storrs',
    names: { ref: herald('October 16,  1844', '84.22'), text: 'Geo. Storrs.' },
  },
  {
    work: 'herald-1844-autumn',
    refs: [herald('November 27,  1844', '124.1')],
    by: 'Cross and Journal',
    names: { ref: herald('November 27,  1844', '124.1'), text: '—Cross and Journal.' },
  },
  {
    work: 'review-1854',
    refs: [review('October 10,  1854', '67.29'), review('October 10,  1854', '67.31')],
    by: 'The Advent Herald',
    names: { ref: review('October 10,  1854', '67.33'), text: '- Ad. Herald.' },
  },
  {
    work: 'review-1857-smith',
    refs: [review('September 3,  1857', '137.10'), review('September 3,  1857', '138.18')],
    by: 'The Advent Shield',
    names: {
      ref: review('August 27,  1857', '129.7'),
      text: 'we take from the Advent Shield, published in January, 1845.',
    },
  },
];
