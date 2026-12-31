import type { Telling } from '@manna/reckonings';

/** A note under the name of who says it, the one way every note on an event to come is shown. */
export const Told = (props: Telling) => (
  <>
    <p class="by">{props.by}</p>
    <p class="note">{props.note}</p>
  </>
);
