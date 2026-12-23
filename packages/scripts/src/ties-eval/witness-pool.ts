import { Option } from 'effect';
import { isTeaching, logicalLines, splitOf, type Split, type TeachingFile } from './extract.ts';
import { fnvHex } from './sample.ts';
import { contentWords } from '@manna/core/find';
import { REFCODE, claimOf, quotes } from './witness-claim.ts';

/** A witness item: the claim a line of his makes, and the Ellen White paragraph it cites. */
export interface WitnessItem {
  readonly id: string;
  readonly query: string;
  readonly refcode: string;
  readonly paragraph: string;
  readonly file: string;
  readonly line: number;
  readonly split: Split;
}

/** The paragraph a refcode names in the Ellen White scope: its id and text. */
export type Resolve = (
  refcode: string,
) => Option.Option<{ readonly paragraph: string; readonly text: string }>;

/** A claim left with a hole where a reference stood: a function word or a lone mark before
 *  punctuation, or two function words in a row. */
const BROKEN =
  /\b(?:and|or|of|to|in|the|with|by|a|an|see|cf)\s*[:;,.]|\s[:;,.](?:\s|$)|\b(?:the|a|of|and) (?:and|is|of|the)\b/iu;

/** A working note rather than a claim. */
const NOTE = /\b(?:will quote|quote fully|slide \d+|suggested placement|todo|tbd)\b/iu;

type Outcome =
  | { readonly _tag: 'drop'; readonly reason: string }
  | { readonly _tag: 'item'; readonly item: WitnessItem };

const drop = (reason: string): Outcome => ({ _tag: 'drop', reason });

/** Why a line gives no witness item, or the item; the reasons are counted in the lock. */
const itemOf = (
  file: TeachingFile,
  logical: { readonly line: number; readonly text: string },
  resolve: Resolve,
): Outcome => {
  const text = logical.text.trim();
  const codes = [...new Set([...text.matchAll(REFCODE)].map((m) => `${m[1]} ${m[2]}.${m[3]}`))];
  if (codes.length === 0) return drop('no refcode');
  if (/^(?:#|>|\|)/u.test(text)) return drop('a heading, quote or table row');
  if (codes.length > 1) return drop('cites more than one paragraph');
  const refcode = codes[0] ?? '';
  const target = resolve(refcode);
  if (Option.isNone(target)) return drop('refcode outside the Ellen White scope');
  const claim = claimOf(text);
  const words = claim.split(' ').length;
  if (words < 6) return drop('claim under six words');
  if (words > 40) return drop('claim over 40 words');
  if (contentWords(claim).length < 4) return drop('claim under four content words');
  if (NOTE.test(claim)) return drop('a note to himself');
  if (BROKEN.test(claim)) return drop('claim broken where a reference was taken out');
  if (quotes(claim, target.value.text)) return drop('claim quotes its paragraph');
  return {
    _tag: 'item',
    item: {
      id: `w-${fnvHex(`${file.path}:${logical.line}:${refcode}`)}`,
      query: claim,
      refcode,
      paragraph: target.value.paragraph,
      file: file.path,
      line: logical.line,
      split: splitOf(file.path),
    },
  };
};

/** The witness pool from his teaching files, one item per paragraph (the first line citing it),
 *  and the count of lines dropped for each reason. */
export const witnessPool = (files: readonly TeachingFile[], resolve: Resolve) => {
  const dropped = new Map<string, number>();
  const pool = new Map<string, WitnessItem>();
  for (const file of files.filter((f) => isTeaching(f.path))) {
    for (const logical of logicalLines(file.text)) {
      const outcome = itemOf(file, logical, resolve);
      if (outcome._tag === 'drop') {
        const reason = outcome.reason;
        if (reason !== 'no refcode') dropped.set(reason, (dropped.get(reason) ?? 0) + 1);
      } else if (pool.has(outcome.item.paragraph)) {
        dropped.set('paragraph already drawn', (dropped.get('paragraph already drawn') ?? 0) + 1);
      } else {
        pool.set(outcome.item.paragraph, outcome.item);
      }
    }
  }
  return {
    pool: [...pool.values()],
    dropped: [...dropped].toSorted(([a], [b]) => a.localeCompare(b)),
  };
};
