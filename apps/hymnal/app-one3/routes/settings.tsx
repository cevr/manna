import { pick } from '../player/pick';
import { Settings } from '../settings/Settings';
import { BackHeader } from '../ui/BackHeader';
import { onWeb } from '../ui/platform';

/** Settings: a sheet over home on a phone; on the web a page under v2's `‹ Hymns` link. */
export default function SettingsRoute() {
  return (
    <>
      {pick(onWeb, <BackHeader href="/" title="Hymns" />, <></>)}
      <Settings />
    </>
  );
}
