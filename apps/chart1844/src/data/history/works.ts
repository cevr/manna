import type { Work } from '../../schema.ts';

/** The works the records of history quote that no other data set quotes: Litch's trumpets and the Review's chart of the trumpets. */
export const historyWorks: ReadonlyArray<Work> = [
  {
    id: 'prex2',
    code: 'PREX2',
    bookId: 1030,
    title: 'Prophetic Expositions, vol. 2',
    author: 'Josiah Litch',
    voice: 'PIONEER',
    year: 1842,
    yearBasis:
      'Usually dated 1842 (Boston, Joshua V. Himes); the corpus copy prints no imprint year.',
  },
  {
    id: 'review-1860',
    code: 'ARSH',
    bookId: 1687,
    title: 'Advent Review, and Sabbath Herald, vol. 16',
    author: 'Uriah Smith',
    voice: 'PIONEER',
    year: 1860,
    yearBasis:
      'The issue of May 29, 1860, whose notes "Revelation 8 & 9" on the trumpets the corpus marks UrSe (Uriah Smith).',
  },
];
