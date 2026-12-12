import { AboutScreen } from '../about/AboutSheet';
import { pick } from '../player/pick';
import { BackHeader } from '../ui/BackHeader';
import { onWeb } from '../ui/platform';

/** About this hymn: a sheet over the hymn's page on a phone; on the web a page under v2's `‹ Hymns` link. */
export default function AboutRoute() {
  return (
    <>
      {pick(onWeb, <BackHeader href="/" title="Hymns" />, <></>)}
      <AboutScreen />
    </>
  );
}
