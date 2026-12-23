import { Option } from 'effect';

/** A note's opening ("Note. —", "Notes. —") inside a prose paragraph,
 *  after its first words: a note always opens its own paragraph, by the
 *  text that keeps a note apart in the break rule. */
export const noteInside = (text: string): Option.Option<string> =>
  Option.map(
    Option.fromNullishOr(/(?<=\S\s+)N[oO][a-zA-Z]{1,4}\s*[.,]?\s*[—–-].*$/u.exec(text)),
    (found) => found[0],
  );
