import { ChordScreen } from '../chords/ChordSheet';
import { pick } from '../player/pick';
import { BackHeader } from '../ui/BackHeader';
import { onWeb } from '../ui/platform';

/** How to play the chords a tap on a hymn's page names: a sheet over the page on a phone; on the web a page under v2's `‹ Hymns` link. */
export default function ChordRoute() {
  return (
    <>
      {pick(onWeb, <BackHeader href="/" title="Hymns" />, <></>)}
      <ChordScreen />
    </>
  );
}
