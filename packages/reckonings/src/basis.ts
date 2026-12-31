import { herald } from './data/cite.ts';

/** A fact the data rests on that only the live corpus shows: the paragraph and the words that show it. */
export interface Basis {
  readonly id: string;
  readonly work: string;
  readonly ref: string;
  readonly words: string;
  readonly shows: string;
}

/**
 * Who signed the jubilee reckoning of October 2, 1844, who wrote the 2520 years of January 10,
 * 1856, and the year Miller's first pamphlet was printed: each held to the paragraph that shows it.
 */
export const bases: ReadonlyArray<Basis> = [
  {
    id: 'signed-c-s',
    work: 'herald-1844-autumn',
    ref: herald('October 2,  1844', '69.19'),
    words: 'are we ready? C. S.',
    shows: 'The article of October 2, 1844 that reckons the round of jubilees is signed "C. S."',
  },
  {
    id: 'by-h-edson',
    work: 'review-1856-vol7',
    ref: '1641.4100',
    words:
      'Seven Times, or 2520 years of Assyrian or Pagan and Papal Captivity considered. BY H. EDSON',
    shows:
      'The heading of "The Times of the Gentiles" (ARSH January 10, 1856, page 113) names Hiram Edson as its writer.',
  },
  {
    id: 'esh-1833',
    work: 'mwm',
    ref: 'MWM 106.2',
    words:
      'Evidences from Scripture and History of the Second Coming of Christ, about the year 1843; and of his Personal Reign of One Thousand Years. By William Miller.',
    shows:
      "Bliss gives the title page of Miller's first pamphlet: Brandon, Vermont, Telegraph Office, 1833.",
  },
];
