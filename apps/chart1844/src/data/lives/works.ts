import type { Work } from '../../schema.ts';

export const BLISS = 'Sylvester Bliss';

/** The works the lives, the events and the landmarks quote that no period quotes. */
export const livesWorks: ReadonlyArray<Work> = [
  {
    id: 'asc',
    code: 'ASC',
    bookId: 959,
    title: 'Analysis of Sacred Chronology',
    author: BLISS,
    voice: 'PIONEER',
    year: 1850,
    yearBasis: 'Its preface is signed "Boston, April 23, 1850."',
  },
  {
    id: 'tbi',
    code: 'TBI',
    bookId: 1381,
    title: 'The Biblical Institute',
    author: 'James White and Uriah Smith',
    voice: 'PIONEER',
    year: 1877,
    yearBasis:
      'Its preface gives it as a synopsis of the lectures held at Oakland, California, April 1-17, 1877.',
  },
];
