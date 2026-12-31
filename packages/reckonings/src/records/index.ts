/** The records whole and the files they are served in: for a build and its checks, never an opening script. */
export { bodyOf, filesOf, proofs } from './bodies.ts';
export { differencesOf, writerSaid } from './procession.ts';
export { tour } from './tour.ts';
export { entries, entryById, type Cited } from './whole.ts';
export { bodyWords } from './words.ts';

/** The folder of the source files and the charts, as they are committed. */
export const SOURCES: string = new URL('../../sources/', import.meta.url).pathname;
