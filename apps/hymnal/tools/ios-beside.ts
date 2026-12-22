/* oxlint-disable effect/noAsyncFunction, effect/noNullish, effect/noTernary -- a touch of the simulator, a host boundary: it goes through the pilot's drive. */

import { clearOf } from './ios-touch';

type Seen = {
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

/**
 * Sends the touch `args` to the button `label` that stands beside links to
 * pages outside the app: only when the tree, read just before, has the
 * touch inside the button and its whole way off every link (`clearOf`; with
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
  const rects = (type: string, named?: string) =>
    ns.flatMap((n) =>
      n.type === type && n.rect && (named === undefined || n.label === named) ? [n.rect] : [],
    );
  clearOf(args, rects('Button', label)[0], rects('Link'), leaves);
  await drive(args);
  await inHymnal();
};
