import { FullPlayer } from '../player/Sheet';
import { pick } from '../player/pick';
import { BackHeader } from '../ui/BackHeader';
import { onWeb } from '../ui/platform';

/** The full player, a sheet over the stack that the bottom bar opens; on the web a page under v2's `‹ Hymns` link. */
export default function Player() {
  return (
    <>
      {pick(onWeb, <BackHeader href="/" title="Hymns" />, <></>)}
      <FullPlayer />
    </>
  );
}
