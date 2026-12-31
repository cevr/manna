import { Option } from 'effect';

/** A field that may be absent, as an Option. */
export const present = Option.fromUndefinedOr;
