import type { Unanswering } from './schema.ts';

/** The claims read beside a difference's question and set aside, each with what its words lack. */
export const unanswering: ReadonlyArray<Unanswering> = [
  {
    claim: 'andrews-seventy-weeks',
    to: 'journey-of-ezra-456-or-457',
    why: 'It dates the decree in B.C. 457 and names no journey.',
  },
  {
    claim: 'signs-ezra-spring-457',
    to: 'seventh-year-autumn-457-or-458',
    why: 'It dates the journey of Ezra, and does not say when the king’s seventh year began.',
  },
  {
    claim: 'herald-reign-464-3',
    to: 'canon-year-seven-and-457',
    why: 'It counts the seventh year from the reign’s beginning, and names neither the canon nor whose year it counts by.',
  },
  {
    claim: 'signs-ferguson-april-3',
    to: 'full-moon-of-33-friday-or-thursday',
    why: 'It dates the crucifixion on April 3rd, and names neither the moon nor a day of the week.',
  },
  {
    claim: 'bliss-passion-25-march',
    to: 'friday-passover-of-31',
    why: 'It gives a day of March for the passion, and no day of the week.',
  },
  {
    claim: 'smith-four-passovers',
    to: 'passion-on-25-march',
    why: 'It gives the year of the last passover, and no day of March.',
  },
  {
    claim: 'herald-seventh-month-moon',
    to: 'seventh-month-of-1844-on-12-october',
    why: 'It names the month in one sentence and Sunday the 13th in another, and no words of it within a quotation’s length say that the month began that day.',
  },
  {
    claim: 'signs-day-at-sundown',
    to: 'only-friday-by-the-full-moon',
    why: 'It says at what hour the day of the full moon begins, and names neither a year nor a Friday.',
  },
  {
    claim: 'signs-day-at-sundown',
    to: 'full-moon-of-30-thursday-or-friday',
    why: 'It says at what hour the day of the full moon begins, and says nothing of the moon of A. D. 30.',
  },
  {
    claim: 'smith-old-and-new-style',
    to: 'equinox-of-457',
    why: 'It tells how the two calendars differ, and gives no day for the equinox of 457 B.C.',
  },
];
