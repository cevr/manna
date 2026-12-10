/**
 * Whether the browser asks for reduced motion (`prefers-reduced-motion: reduce`),
 * re-rendering on change, as react-native-web's `AccessibilityInfo` reads it for
 * v2's Reanimated springs. One 3.2.1's `useReducedMotion` from `one` fails the
 * web build (`Cannot find module …/platform/gestures.web`), so the page asks
 * the media query itself.
 */

import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

const listen = (changed: () => void) => {
  const media = globalThis.matchMedia?.(QUERY);
  media?.addEventListener('change', changed);
  return () => media?.removeEventListener('change', changed);
};

const reduced = () => globalThis.matchMedia?.(QUERY).matches === true;

export function useReducedMotion() {
  return useSyncExternalStore(listen, reduced, () => false);
}
