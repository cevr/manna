import { Option } from 'effect';

import type { Bearing, Quote } from '../../schema.ts';
import { cite, review } from '../cite.ts';
import { COMMITTEE, JAMES_WHITE } from './names.ts';

/**
 * A piece signed at its foot: who the data says speaks, the paragraph quoted from it, and the signature that follows that
 * paragraph, or follows `closes`, the piece's last paragraph, where the quoted one is not the last.
 */
export interface Signed {
  readonly by: string;
  readonly work: string;
  readonly ref: string;
  readonly closes?: Quote;
  readonly signature: Quote;
}

/** What a signed piece is quoted for beside its bearing: its signature, and the paragraph it closes with. */
export const footOf = (piece: Signed): ReadonlyArray<Quote> => [
  piece.signature,
  ...Option.toArray(Option.fromUndefinedOr(piece.closes)),
];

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
  {
    by: JAMES_WHITE,
    work: 'review-1856-autumn',
    ref: review('October 30,  1856', '205.9'),
    closes: cite(
      'review-1856-autumn',
      review('October 30,  1856', '205.15'),
      JAMES_WHITE,
      'So with the Philadelphia period. It terminated in the past.',
    ),
    signature: cite('review-1856-autumn', '1675.8008', JAMES_WHITE, 'J. W.'),
  },
];

/** The signed piece a bearing quotes. */
export const pieceOf = (
  bearing: Bearing,
  pieces: ReadonlyArray<Signed> = signedPieces,
): Option.Option<Signed> =>
  Option.fromUndefinedOr(
    pieces.find((piece) =>
      bearing.quotes.some((quote) => quote.work === piece.work && quote.ref === piece.ref),
    ),
  );
