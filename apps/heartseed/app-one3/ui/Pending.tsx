import passage from 'virtual:heartseed-passage';

import { look, MARGIN } from './look';

/** The frame a launch shows until the store has answered: the reference alone, with no heading, button or claim. */
export function Pending() {
  return (
    <div style={{ flex: 1, padding: `calc(env(safe-area-inset-top) + 16px) ${MARGIN}px 0` }}>
      <p style={look.reference}>{passage.reference}</p>
    </div>
  );
}
