import { One } from 'one';
import { UIFontMetrics } from 'one/ios/UIKit';
import { useEffect, useReducer } from 'react';

/**
 * The reader's text size as a scale of the usual size, as v2's `fontScale`:
 * UIKit's scaling of the body's 17 points, read again each time the app
 * comes back to the front (the text size is set in Settings or Control
 * Center). Text drawn at it sets `text-size-adjust: none`, so One does not
 * grow it a second time, and every row's height follows it exactly.
 */
export const useTextScale = (): number => {
  const [, reread] = useReducer((count: number) => count + 1, 0);
  useEffect(
    () =>
      One.AppState.subscribe((state) => {
        if (state === 'active') reread();
      }),
    [],
  );
  return UIFontMetrics.default.scaledValueFor(17) / 17;
};
