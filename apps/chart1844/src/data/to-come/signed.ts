import type { Quote } from '../../schema.ts';
import { cite, review } from '../cite.ts';
import { COMMITTEE } from './names.ts';

/** A piece signed at its foot: who the data says speaks, the paragraph quoted from it, and the signature that follows that paragraph. */
export interface Signed {
  readonly by: string;
  readonly work: string;
  readonly ref: string;
  readonly signature: Quote;
}

/** The pieces the events to come quote whose speaker is known only by the names signed under them. */
export const signedPieces: ReadonlyArray<Signed> = [
  {
    by: COMMITTEE,
    work: 'review-1865',
    ref: review('February 21,  1865', '100.26'),
    signature: cite(
      'review-1865',
      '1678.3942',
      COMMITTEE,
      'John Byington, James White, for J. N. Loughborough, Geo. W. Amadon',
    ),
  },
];
