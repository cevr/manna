import { Predicate } from 'effect';
import { useLinkTo } from 'one';
import type { GestureResponderEvent } from 'react-native';

type Press = (event?: GestureResponderEvent) => void;

const isPress = (value: unknown): value is Press => Predicate.isFunction(value);

/**
 * A link's props for a `Pressable`: its `href` (an anchor on the web) and
 * an `onPress` that opens it inside the app, keeping a modified click to the
 * browser. One 2's `useLinkTo` names that handler `onPress` and One 3's
 * names it `onClick` (One 3's `hooks-useLinkTo.md`); this takes the one the
 * running One gives, so the same source serves both builds.
 */
export function useLinkPress(options: { readonly href: string; readonly replace?: boolean }) {
  const link = useLinkTo(options);
  const press = [Reflect.get(link, 'onPress'), Reflect.get(link, 'onClick')].find(isPress);
  return {
    href: link.href,
    role: link.role,
    onPress: (event?: GestureResponderEvent) => press?.(event),
  };
}
