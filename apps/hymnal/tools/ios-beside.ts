/* oxlint-disable effect/noAsyncFunction, effect/noNullish, effect/noTernary, effect/noThrowStatement, effect/noNewError -- a touch of the simulator, a host boundary: it goes through the pilot's drive. */

import { clearOf } from './ios-touch';

type Seen = {
  readonly index?: number;
  readonly parentIndex?: number;
  readonly type?: string;
  readonly label?: string;
  readonly rect?: {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
  };
};

/** The drive's read of the tree, its touch, and its look at the app in front, which throws on any but the hymnal. */
interface Hands {
  readonly all: () => Promise<ReadonlyArray<Seen>>;
  readonly drive: (args: Array<string>) => Promise<string>;
  readonly inHymnal: () => Promise<void>;
}

/** The nodes of the sheet `target` stands on: all below the nearest node over both it and the sheet's grabber, so a page the sheet covers is left out; every node when no sheet is up. */
const onItsSheet = (ns: ReadonlyArray<Seen>, target: Seen | undefined) => {
  const at = new Map(ns.flatMap((n) => (n.index === undefined ? [] : [[n.index, n] as const])));
  const over = (n: Seen | undefined): ReadonlyArray<Seen> =>
    n === undefined ? [] : [n, ...over(at.get(n.parentIndex ?? -1))];
  const grabber = over(ns.find((n) => n.label === 'Sheet Grabber'));
  const root = over(target).find((n) => grabber.includes(n));
  return root === undefined ? ns : ns.filter((n) => over(n).includes(root));
};

/**
 * Sends the touch `args` to the button `label` that stands beside links to
 * pages outside the app: only when the tree, read just before, has the
 * touch inside the button and its whole way off every link of its sheet (`clearOf`; with
 * `leaves` a drag may end off the button), and the hymnal is looked for in
 * front after it. Anything else throws.
 */
export const pressBeside = async (
  { all, drive, inHymnal }: Hands,
  label: string,
  args: Array<string>,
  leaves = false,
) => {
  const ns = await all();
  const button = ns.find((n) => n.type === 'Button' && n.label === label && n.rect);
  const links = onItsSheet(ns, button).flatMap((n) =>
    n.type === 'Link' && n.rect ? [{ ...n.rect, name: n.label ?? 'with no name' }] : [],
  );
  if (links.length === 0) throw new Error(`no link read beside ${label}: ${args.join(' ')}`);
  clearOf(args, button?.rect, links, leaves);
  await drive(args);
  await inHymnal();
};
