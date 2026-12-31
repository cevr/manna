import { plain } from '../../sources.ts';

/** Where one sentence ends and the next begins; an initial or an era (B. C.) ends none. */
const ENDS = /(?<=[a-z0-9)\]]{2}['"]?[.?!]['"]?) (?=['"[]?[A-Z])/;

/** The sentences of a paragraph, in plain marks. */
export const sentences = (paragraph: string): ReadonlyArray<string> => plain(paragraph).split(ENDS);
