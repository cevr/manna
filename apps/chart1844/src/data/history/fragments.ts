/** Clauses of a record's context that share no word of weight with a span of their sentence, and why each is no claim that wants one. */
export interface Fragment {
  readonly record: string;
  readonly clauses: ReadonlyArray<string>;
  readonly why: string;
}

/**
 * Every such clause of the data, each read at its page. A clause that is not listed here is taken for one made up out
 * of our own heads until it has been read, and then it is reworded to rest on its span or listed with the kind of
 * fragment it is.
 */
export const readFragments: ReadonlyArray<Fragment> = [
  {
    record: 'crimean-war',
    clauses: ['Britain'],
    why: 'A name alone, parted from its verb by a joining word: the span calls it the United Kingdom.',
  },
  {
    record: 'fall-of-the-west-476',
    clauses: ['the head of the army'],
    why: 'An apposition that puts into English the title the span gives Orestes, magister militum.',
  },
  {
    record: 'french-leave-egypt',
    clauses: ['after him'],
    why: 'A connective: it points back to Kléber, whom the sentence before it names.',
  },
  {
    record: 'murad-i',
    clauses: ['the day of his death'],
    why: 'A date phrase: the span that gives his birth and death ends with the same 15 June 1389.',
  },
  {
    record: 'persepolis',
    clauses: ['as one account says'],
    why: 'A connective that lays the motive to its teller, whom the span quotes.',
  },
  {
    record: 'roxana',
    clauses: ["the year of his father's death."],
    why: 'A date phrase: the page has Alexander the Great die at Babylon in the same 323 BC.',
  },
];
