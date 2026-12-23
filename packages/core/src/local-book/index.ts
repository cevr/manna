/**
 * Local books: texts kept outside the EGW library, added to the paragraph
 * corpus in the platform's shape (`FORMAT.md`).
 */

export * from './format.js';
export { bibleOf, noBible, type Bible } from '../bible/quoted.js';
export {
  placeOf,
  readCitations,
  readTable,
  type Citation,
  type CitationPlace,
  type CitationReading,
} from './citations.js';
export {
  addLocalBook,
  checkLocalBook,
  checkRemoval,
  LocalBookRefusedError,
  removeLocalBook,
  requireParagraphDatabase,
  type LocalBookAddReport,
} from './install.js';
