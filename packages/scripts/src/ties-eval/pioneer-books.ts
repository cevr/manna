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

/** A book's place on the pioneer line, by its author and, for Ellen White, by what the book is:
 *  her own books of her lifetime, her periodical articles, letters and manuscripts are kept;
 *  compilations, study guides, devotional re-arrangements, adaptations, indexes and anything the
 *  White Estate or another author wrote are left out; a doubtful book is listed and left out. */
export const ruling = (book: CorpusBook): Ruling => {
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
