import { Option } from 'effect';

/** A corpus book as the pioneer-line filter reads it. */
export interface CorpusBook {
  readonly author: string;
  readonly code: string;
  readonly title: string;
  readonly type: string;
  readonly subtype: string;
  readonly section: string;
}

/** Whether a book is on the pioneer line, left out, or left out because it is doubtful. */
export type Verdict = 'kept' | 'excluded' | 'doubtful';

/** A book's verdict and the reason for it. */
export interface Ruling {
  readonly verdict: Verdict;
  readonly reason: string;
  readonly detail?: string;
}

/** The authors on the pioneer line (plan.md, Decisions) besides Ellen White: every book of theirs
 *  in the corpus is kept. Provisional; ties-mine turns it into the committed allow-list. */
export const LINE_AUTHORS: readonly string[] = [
  'Uriah Smith',
  'Stephen Nelson Haskell',
  'S.N. Haskell, Wm. Ings, J.H. Durland',
  'John Nevins Andrews',
  'James Springer White',
  'Joseph Harvey Waggoner',
  'John Norton Loughborough',
  'Joseph Bates',
  'Alonzo Trevier Jones',
  'Ellet Joseph Waggoner',
  'William Warren Prescott',
  'William Miller',
  'Josiah Litch',
  'Sylvester Bliss',
  'Joshua V. Himes',
  'Signs of the Times [J.V. Himes]',
  'Charles Fitch',
  'Apollos Hale',
  'George Storrs',
  'Nathan(iel) N. Whiting',
  'Owen Russel Loomies Crosier (Crozier)',
];

const ELLEN_WHITE = 'Ellen Gould White';
const ESTATE = 'Ellen G. White Estate';

/** Her books published in her lifetime (to 1915), by code: the Testimonies and their numbered
 *  pamphlets, Spirit of Prophecy, Spiritual Gifts, the Redemption pamphlets, the Special
 *  Testimonies, the other pamphlets (PH), and the named books. */
const LIFETIME_PATTERNS: readonly RegExp[] = [
  /^\d+T$/u,
  /^T\d+a?$/u,
  /^\d+SP$/u,
  /^\d+[ab]?SG$/u,
  /^\d+Red$/u,
  /^SpT/u,
  /^PH\d+$/u,
];

const LIFETIME_BOOKS = new Set([
  'AA',
  'AY',
  'ApM',
  'CE',
  'CEv',
  'COL',
  'CT',
  'CTBH',
  'DA',
  'EW',
  'Ed',
  'ExV',
  'ExV53',
  'ExV54',
  'GC',
  'GC88',
  'GW',
  'GW92',
  'HL',
  'HS',
  'LP',
  'LS80',
  'LS88',
  'MB',
  'MC',
  'MH',
  'PP',
  'SA',
  'SC',
  'SL',
  'TSS',
  'WLF',
]);

/** Her words, but in a form the owner's line may not admit without a ruling: a lifetime book
 *  finished or extended after her death, a collection of her letters with editorial apparatus,
 *  or the Bible Commentary's gathered comments. Left out until ruled on. */
const DOUBTFUL = new Map([
  ['LS', 'Life Sketches (1915): chapters added after her death'],
  ['PK', 'Prophets and Kings (1917): finished after her death'],
  ['SJ', 'The Story of Jesus (1896): adapted for children by others'],
  ['SWk', 'The Southern Work: 1898 pamphlet, 1966 edition with additions'],
  ['1EGWLM', 'Letters and Manuscripts vol. 1 (2014): annotated edition'],
  ['1888', 'The 1888 Materials (1987): a collection with editorial matter'],
  ['PC', 'The Paulson Collection: letters gathered after her death'],
  ['KC', 'The Kress Collection: letters gathered after her death'],
  ['SpM', 'The Spalding and Magan Collection: letters gathered after her death'],
  ['BCL', 'Battle Creek Letters (1928): letters gathered after her death'],
  ['LSMS', 'Life Sketches Manuscript: unpublished draft'],
  ['MMM', 'Manuscripts and Memories of Minneapolis (1988): a collection with editorial matter'],
]);

/** When each author on the line died, and where that is told. A book whose edition is of that year
 *  or later is not one the author saw through the press, so it is left out as doubtful. */
export const DEATHS: ReadonlyMap<string, { readonly year: number; readonly source: string }> =
  new Map([
    [
      'Uriah Smith',
      { year: 1903, source: 'Encyclopedia of Seventh-day Adventists, "Smith, Uriah (1832–1903)"' },
    ],
    [
      'Stephen Nelson Haskell',
      {
        year: 1922,
        source:
          'Encyclopedia of Seventh-day Adventists, "Haskell, Stephen Nelson (1834–1922)": died October 9, 1922',
      },
    ],
    [
      'S.N. Haskell, Wm. Ings, J.H. Durland',
      {
        year: 1922,
        source:
          'Haskell, the first named: Encyclopedia of Seventh-day Adventists, "Haskell, Stephen Nelson (1834–1922)"',
      },
    ],
    [
      'John Nevins Andrews',
      {
        year: 1883,
        source: 'Encyclopedia of Seventh-day Adventists, "Andrews, John Nevins (1829–1883)"',
      },
    ],
    [
      'James Springer White',
      {
        year: 1881,
        source: 'Encyclopedia of Seventh-day Adventists, "White, James Springer (1821–1881)"',
      },
    ],
    [
      'Joseph Harvey Waggoner',
      {
        year: 1889,
        source:
          'Encyclopedia of Seventh-day Adventists, "Waggoner, Joseph Harvey (1820–1889)": buried April 20, 1889',
      },
    ],
    [
      'John Norton Loughborough',
      {
        year: 1924,
        source: 'Encyclopedia of Seventh-day Adventists, "Loughborough, John Norton (1832–1924)"',
      },
    ],
    [
      'Joseph Bates',
      { year: 1872, source: 'Encyclopedia of Seventh-day Adventists, "Bates, Joseph (1792–1872)"' },
    ],
    [
      'Alonzo Trevier Jones',
      {
        year: 1923,
        source: 'Encyclopedia of Seventh-day Adventists, "Jones, Alonzo Trevier (1850–1923)"',
      },
    ],
    [
      'Ellet Joseph Waggoner',
      {
        year: 1916,
        source: 'Encyclopedia of Seventh-day Adventists, "Waggoner, Ellet Joseph (1855–1916)"',
      },
    ],
    [
      'William Warren Prescott',
      {
        year: 1944,
        source:
          'Encyclopedia of Seventh-day Adventists, "Prescott, William Warren (1855–1944)": died January 21, 1944',
      },
    ],
    [
      'William Miller',
      {
        year: 1849,
        source:
          'Encyclopedia of Seventh-day Adventists, "Miller, William (1782–1849)": died December 20, 1849',
      },
    ],
    [
      'Josiah Litch',
      {
        year: 1886,
        source:
          'Encyclopedia of Seventh-day Adventists, "Litch, Josiah (1809–1886)": died January 31, 1886',
      },
    ],
    [
      'Sylvester Bliss',
      {
        year: 1863,
        source: 'Encyclopedia of Seventh-day Adventists, "Bliss, Sylvester (1814–1863)"',
      },
    ],
    [
      'Joshua V. Himes',
      {
        year: 1895,
        source:
          'Encyclopedia of Seventh-day Adventists, "Himes, Joshua Vaughan (1805–1895)": died July 27, 1895',
      },
    ],
    [
      'Signs of the Times [J.V. Himes]',
      {
        year: 1895,
        source:
          'Himes, its editor: Encyclopedia of Seventh-day Adventists, "Himes, Joshua Vaughan (1805–1895)"',
      },
    ],
    [
      'Charles Fitch',
      {
        year: 1844,
        source: 'Encyclopedia of Seventh-day Adventists, "Fitch, Charles (1804–1844)"',
      },
    ],
    [
      'Apollos Hale',
      { year: 1898, source: 'Encyclopedia of Seventh-day Adventists, "Hale, Apollos (1807–1898)"' },
    ],
    [
      'George Storrs',
      {
        year: 1879,
        source:
          'Encyclopedia of Seventh-day Adventists, "Storrs, George (1796–1879)": died December 28, 1879',
      },
    ],
    [
      'Nathan(iel) N. Whiting',
      { year: 1872, source: 'Wikipedia, "Nathaniel N. Whiting": June 19, 1792 – June 18, 1872' },
    ],
    [
      'Owen Russel Loomies Crosier (Crozier)',
      {
        year: 1912,
        source:
          'Encyclopedia of Seventh-day Adventists, "Crosier (Crozier), Owen Russell Loomis (1820–1912)": died September 12, 1912',
      },
    ],
    ['Ellen Gould White', { year: 1915, source: 'Ellen G. White Estate: died July 16, 1915' }],
  ]);

/** Edition years the corpus gives only in a book's front matter, with the words that give them. */
const FRONT_MATTER_EDITIONS: ReadonlyMap<
  string,
  { readonly year: number; readonly source: string }
> = new Map([
  ['FEE', { year: 1890, source: '"Entered according to Act of Congress in the year 1890"' }],
  ['ATNM', { year: 1891, source: '"Entered according to Act of Congress, in the year 1891"' }],
  ['ESRS', { year: 1889, source: '"Pacific Press Publishing Company, 1889."' }],
  [
    'FPSDA',
    {
      year: 1903,
      source: 'editor\'s note: "appears to have been published after Uriah Smith\'s death in 1903"',
    },
  ],
  [
    'HEVI',
    {
      year: 1984,
      source: '"Heavenly Visions (1984?)", drawn from his Review articles of 1899 and 1903',
    },
  ],
  [
    'SANC',
    { year: 1931, source: 'the 1931 reprint, edited for reading: "W. C. White. October 9, 1931"' },
  ],
  ['SPCR', { year: 1969, source: '"Ellen G. White Estate, Washington, D.C., January 1969"' }],
]);

/** A book's edition year: its front matter's, else a year its code ends with (DAR1909), else a
 *  year its title gives in brackets ("Gospel Workers (1915 ed.)"). */
export const editionYear = (book: CorpusBook): Option.Option<number> =>
  Option.fromNullishOr(FRONT_MATTER_EDITIONS.get(book.code)).pipe(
    Option.map((front) => front.year),
    Option.orElse(() =>
      Option.fromNullishOr(
        /(1[6-9]\d\d|20\d\d)$/u.exec(book.code) ?? /[([](1[6-9]\d\d|20\d\d)\b/u.exec(book.title),
      ).pipe(Option.map((match) => Number(match[1]))),
    ),
  );

/** The reason every book the death-year rule moves is left out under. */
export const AFTER_DEATH = 'an edition of the year its author died or later';

/** A book's place on the pioneer line, by its author and, for Ellen White, by what the book is:
 *  her own books of her lifetime, her periodical articles, letters and manuscripts are kept;
 *  compilations, study guides, devotional re-arrangements, adaptations, indexes and anything the
 *  White Estate or another author wrote are left out; a doubtful book is listed and left out; and
 *  any book kept so far whose edition is of its author's death year or later is doubtful. */
export const ruling = (book: CorpusBook): Ruling => {
  const rule = byKind(book);
  if (rule.verdict !== 'kept') return rule;
  return Option.all([Option.fromNullishOr(DEATHS.get(book.author)), editionYear(book)]).pipe(
    Option.filter(([death, edition]) => edition >= death.year),
    Option.match({
      onNone: () => rule,
      onSome: ([death, edition]): Ruling => ({
        verdict: 'doubtful',
        reason: AFTER_DEATH,
        detail: `edition ${edition}, its author died ${death.year}`,
      }),
    }),
  );
};

const byKind = (book: CorpusBook): Ruling => {
  if (LINE_AUTHORS.includes(book.author))
    return { verdict: 'kept', reason: 'an author on the line' };
  if (book.author === ESTATE) return { verdict: 'excluded', reason: 'by the White Estate' };
  if (book.author !== ELLEN_WHITE) return { verdict: 'excluded', reason: 'an author off the line' };
  if (book.type === 'periodical') return { verdict: 'kept', reason: 'her periodical articles' };
  if (book.type === 'manuscript') return { verdict: 'kept', reason: 'her letters and manuscripts' };
  if (book.subtype === 'devotional') {
    return { verdict: 'excluded', reason: 'a devotional re-arrangement' };
  }
  if (book.subtype === 'ModernEnglish')
    return { verdict: 'excluded', reason: 'a modern adaptation' };
  if (book.section === 'reference')
    return { verdict: 'excluded', reason: 'a reference work or index' };
  if (book.subtype === 'commentary') {
    return {
      verdict: 'doubtful',
      reason: 'the Bible Commentary: her comments gathered after her death',
    };
  }
  if (/MR\d*$|^MR\d+$/u.test(book.code)) {
    return {
      verdict: 'doubtful',
      reason: 'Manuscript Releases: letters released with editorial notes',
    };
  }
  const doubt = DOUBTFUL.get(book.code);
  if (doubt) return { verdict: 'doubtful', reason: doubt };
  if (LIFETIME_BOOKS.has(book.code) || LIFETIME_PATTERNS.some((p) => p.test(book.code))) {
    return { verdict: 'kept', reason: 'her book, published in her lifetime' };
  }
  if (/Idx$/u.test(book.code)) return { verdict: 'excluded', reason: 'a reference work or index' };
  return {
    verdict: 'excluded',
    reason: 'a compilation or adaptation made after her death',
  };
};

/** The authors whose books the pioneer index reads before the ruling: the line and Ellen White. */
export const CANDIDATE_AUTHORS: readonly string[] = [ELLEN_WHITE, ESTATE, ...LINE_AUTHORS];
