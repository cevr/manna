import type { Work } from '../../schema.ts';

/** The works the chart elements quote that the periods do not, each a book of the manna EGW corpus. */
export const chartWorks: ReadonlyArray<Work> = [
  {
    id: 'ew',
    code: 'EW',
    bookId: 28,
    title: 'Early Writings',
    author: 'Ellen G. White',
    voice: 'SOP',
    yearBasis:
      'A compilation (its preface, EW iii.2, names the first three books it reprints); no imprint year in the corpus copy. The passage on the 1843 chart quoted from it was first printed in Present Truth, November 1, 1850 (PT November 1, 1850, par. 11).',
  },
  {
    id: 'review-1850',
    code: 'ARSH',
    bookId: 1659,
    title: 'Second Advent Review, and Sabbath Herald, vol. 1',
    author: 'The Review and Herald, James White, editor',
    voice: 'PIONEER',
    year: 1850,
    yearBasis:
      "Issues dated November 1850 to June 1851; the year counted is that of its first issue. Unsigned notes are the editor's.",
  },
  {
    id: 'bp3',
    code: 'BP3',
    bookId: 974,
    title:
      "[Bates' Pamphlet #3] An Explanation of the Typical and Anti-typical Sanctuary by the Scriptures",
    author: 'Joseph Bates',
    voice: 'PIONEER',
    yearBasis: 'No imprint year in the corpus copy.',
  },
  {
    id: 'sstr',
    code: 'SSTR',
    bookId: 1560,
    title: 'The Sounding of the Seven Trumpets of Revelation 8 and 9',
    author: 'James White',
    voice: 'PIONEER',
    yearBasis: 'No imprint year in the corpus copy.',
  },
];
