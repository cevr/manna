import type { Work } from '../../schema.ts';

/** The works the records of history quote that no other data set quotes: Litch's trumpets, the Review's chart of the trumpets, and Keith's Signs of the Times, which James White leans on and the corpus lacks. */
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
  {
    id: 'keith-signs',
    code: 'SOT1',
    archive: 'b33029453_0001',
    ocr: true,
    title:
      'The Signs of the Times, as Denoted by the Fulfilment of Historical Predictions, vol. 1 (second edition)',
    author: 'Alexander Keith',
    voice: 'PIONEER',
    year: 1832,
    yearBasis:
      'Second edition in two volumes (Edinburgh, William Whyte); its title page prints no year in the OCR, and a footnote in its last chapter cites a paper of June 16th, 1832, so it is of 1832 or after; the first edition is usually dated 1832.',
  },
];
