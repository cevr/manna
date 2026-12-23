/**
 * Local books: texts kept outside the EGW library, added to the paragraph
 * corpus in the platform's shape (`FORMAT.md`).
 */

export * from './format.js';
export { bibleOf, noBible, type Bible, type KjvVerse } from '../bible/quoted.js';
export {
  placeOf,
  readCitations,
  readTable,
  type Citation,
  type CitationPlace,
  type CitationReading,
  type Unlinked,
} from './citations.js';
export {
  addLocalBook,
  checkLocalBook,
  checkRemoval,
  listLocalBooks,
  LOCAL_BOOK_ID_BASE,
  localBookId,
  LocalBookRefusedError,
  planLocalBook,
  removeLocalBook,
  requireParagraphDatabase,
  type LocalBookAddReport,
  type LocalBookPlan,
  type LocalBookRemoveReport,
} from './install.js';
