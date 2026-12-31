import { herald, review } from '../cite.ts';
import type { Cites, Reading } from './schema.ts';

/** The writers of the paragraphs we quote whose words another prints with no mark of quotation the corpus keeps. */
export const readings: ReadonlyArray<Reading> = [
  {
    work: 'mwv1',
    refs: ['MWV1 244.1', 'MWV1 246.5', 'MWV1 247.1', 'MWV1 247.2', 'MWV1 248.2'],
    by: 'James Ferguson',
    names: { ref: 'MWV1 244', text: 'EXTRACT FROM FERGUSON’S ASTRONOMY' },
    same: { work: 'prex1', ref: 'PREX1 139.2' },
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
    work: 'asc',
    refs: ['ASC 177.3'],
    by: 'William Hales',
    says: [
      'Roger Bacon found, 178 by computation, that the Paschal full moon, A. D. 33, fell on Friday; and this circumstance led him, and several others, Scaliger, Usher, Pearson, etc., to conclude that this was the year of the crucifixion.',
    ],
    names: { ref: 'ASC 177.3', text: 'says Dr. Hales,' },
    same: { work: 'signs-1843-winter', ref: herald('December 5,  1843', '136.1') },
  },
  {
    work: 'stthd',
    refs: ['STTHD 84.3'],
    by: 'William Hales',
    says: [
      'is indisputably fixed by means of the great lunar eclipse soon after, Sept.27,',
      'to induce them to swear fidelity to Tiberius, as recorded by Tacitus',
    ],
    names: { ref: 'STTHD 84.3', text: 'Dr. Hales' },
    same: { work: 'asc', ref: 'ASC 31.1' },
  },
  {
    work: 'signs-1843-winter',
    refs: [
      herald('December 20,  1843', '147.3'),
      herald('December 20,  1843', '147.8'),
      herald('December 20,  1843', '147.9'),
      herald('December 20,  1843', '148.2'),
    ],
    by: 'Silas Hawley Jr.',
    names: { ref: '1654.3778', text: 'By Silas Hawley Jr.' },
  },
  {
    work: 'review-1852',
    refs: [review('October 28,  1852', '97.27')],
    by: 'Henry Jones',
    names: {
      ref: review('October 28,  1852', '100.2'),
      text: 'a tract of 48 pages by Henry Jones',
    },
  },
  {
    work: 'review-1854',
    refs: [
      review('October 10,  1854', '67.4'),
      review('October 10,  1854', '67.28'),
      review('October 10,  1854', '67.32'),
    ],
    by: 'A preacher the Herald does not name',
    names: { ref: review('October 10,  1854', '67.2'), text: 'respectable preacher' },
  },
  {
    work: 'review-1857-smith',
    refs: [review('September 10,  1857', '146.10')],
    by: 'The Advent Shield',
    names: {
      ref: review('August 27,  1857', '129.7'),
      text: 'we take from the Advent Shield, published in January, 1845.',
    },
    same: { work: 'herald-1844-autumn', ref: herald('January 1,  1845', '165.2') },
  },
  {
    work: 'review-1854',
    refs: [
      review('October 10,  1854', '67.29'),
      review('October 10,  1854', '67.31'),
      review('October 10,  1854', '67.33'),
    ],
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

/** The works with no year of their own that an issue we hold cites, and so were in print before it. */
export const citing: ReadonlyArray<Cites> = [
  {
    work: 'prex1',
    by: { work: 'signs-1843-winter', ref: herald('December 20,  1843', '147.9') },
    text: 'See Prophetic Expos., vol. i. p. 135.',
  },
];
