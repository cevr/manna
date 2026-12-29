/**
 * A button's checked state for VoiceOver, as near v2's as One 3.26.4 lets it
 * be. v2's React Native turns `aria-checked` into the value `checked` or
 * `unchecked` on a button ("Sound, checked, button"). One 3.26.4 drops
 * `aria-checked` on a button and reads it only with a checkable role; the
 * `checkbox` role gives the value `checkbox, checked` or `checkbox,
 * unchecked`, with no button trait ("Sound, checkbox, checked"). A button
 * given no checked state keeps its own role.
 */

import { pick } from './pick';

export const checkable = (checked?: boolean) =>
  pick<{ readonly role?: 'checkbox'; readonly 'aria-checked'?: boolean }>(
    checked === true || checked === false,
    { role: 'checkbox', 'aria-checked': checked === true },
    {},
  );
