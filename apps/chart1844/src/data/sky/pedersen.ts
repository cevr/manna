import type { Listed } from './schema.ts';

/** Entry 7 of the dated observations in Pedersen's Appendix A, the one that prints year 256 of Nabonassar, as the text of the PDF gives its lines. */
export const listed: ReadonlyArray<Listed> = [
  {
    observation: 'darius-31',
    title: 'A Survey of the Almagest, Appendix A: dated observations',
    source: 'Olaf Pedersen, https://ia802806.us.archive.org/25/items/ilmetauqeet_gmail_667/667.pdf',
    sha256: 'd4be10961370edbdc09275961454b4c18a76eedf99bfd1a846a112bbdad7e852',
    page: 409,
    read: '2026-12-21',
    lines: [
      '7   491 B.C. April 25 [Man 1, 239].',
      'Darius 31 (Nabonassar 256) Tybi 3/4 [IV, 9; Hei 1, 329].',
      'In the middle of the 6th night hour.',
      'Babylon?',
      'Maximum of partial (2 digits southern) lunar eclipse (Es page 170).',
    ],
  },
];
