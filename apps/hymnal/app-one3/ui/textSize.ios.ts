import { One } from 'one';
import { UIFontMetrics } from 'one/ios/UIKit';
import { useEffect, useReducer } from 'react';

/**
 * A text size grown with the system's text size up to `cap` times, as v2's
 * `maxFontSizeMultiplier`: UIKit's own scaling of `size`, read again each
 * time the app comes back to the front (the text size is set in Settings or
 * Control Center, which take the front). Text given it sets
 * `text-size-adjust: none`, so One does not grow it a second time.
 */
export const useCappedTextSize = (size: number, cap: number): number => {
  const [, reread] = useReducer((count: number) => count + 1, 0);
  useEffect(
    () =>
      One.AppState.subscribe((state) => {
        if (state === 'active') reread();
      }),
    [],
  );
  return Math.min(UIFontMetrics.default.scaledValueFor(size), size * cap);
};
