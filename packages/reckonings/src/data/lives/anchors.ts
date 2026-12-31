import { SNOW, cite, trmc } from '../cite.ts';
import type { Anchor } from './schema.ts';

/**
 * The years of the periods Miller's table also reaches: creation, the end of the 6000 years, the decree of 457 B.C.,
 * the captivity of Manasseh in 677 B.C., Hoshea bound in 723 B.C. and the captivity of 607 B.C.
 */
export const anchors: ReadonlyArray<Anchor> = [
  { edge: { period: '6000-miller', role: 'start' }, am: 0 },
  { edge: { period: '6000-miller', role: 'end' }, am: 6000 },
  { edge: { period: '6000-snow', role: 'start' }, am: 0 },
  {
    edge: { period: '6000-snow', role: 'end' },
    am: 6000,
    differs: {
      note: "Snow keeps the table's 4157 years but counts them as 4156 and a fraction from an autumn creation, so the 6000 full years end within 1844, not in 1843.",
      quotes: [
        cite(
          'trmc',
          trmc('1.3'),
          SNOW,
          'Deducting this from 6000 years, the remainder is 1843 and a fraction. Therefore the period will end within A. D. 1844.',
        ),
      ],
    },
  },
  { edge: { period: '2300-miller', role: 'start' }, am: 3700 },
  { edge: { period: '2300-snow', role: 'start' }, am: 3700 },
  { edge: { period: '70-weeks-miller', role: 'start' }, am: 3700 },
  { edge: { period: '70-weeks-snow', role: 'start' }, am: 3700 },
  { edge: { period: '69-weeks-snow', role: 'start' }, am: 3700 },
  { edge: { period: '2520-miller', role: 'start' }, am: 3480 },
  { edge: { period: '2520-snow', role: 'start' }, am: 3480 },
  { edge: { period: '2520-edson', role: 'start' }, am: 3434 },
  { edge: { period: 'jubilee-miller', role: 'start' }, am: 3550 },
  { edge: { period: 'jubilee-1844', role: 'start' }, am: 3550 },
];
