import { Option } from 'effect';
import { useRouter } from 'one';
import { useEffect, useRef } from 'react';

/** Where One keeps the entry's place among those it pushed: 0 for a page the browser loaded by its address, kept over a reload. */
interface OneEntry {
  readonly __one?: { readonly index?: number };
}

/** Whether the browser holds a page of the app under this one: by its own list of the site's entries, else, in a browser without one (Chrome before 102, Firefox before 147, Safari before 26.2), by One's count, which knows only the pages One pushed. */
const pageUnder = () => {
  if ('navigation' in window && window.navigation) return window.navigation.canGoBack;
  const entry: Option.Option<OneEntry> = Option.fromNullishOr(window.history.state);
  return Option.exists(entry, ({ __one }) => (__one?.index ?? 0) > 0);
};

/**
 * What a page's `Done` does on the web: the browser's own Back to the page of
 * the app under it, which works after a reload where One's `back()` does
 * nothing, or home in its place when there is none. One showing of the page
 * leaves once, however often `Done` is pressed while it goes; a page the
 * browser kept whole and shows again (`pageshow`) is a new showing.
 */
export function useDone() {
  const router = useRouter();
  const left = useRef(false);
  useEffect(() => {
    const shown = () => {
      left.current = false;
    };
    window.addEventListener('pageshow', shown);
    return () => window.removeEventListener('pageshow', shown);
  }, []);
  return () => {
    if (left.current) return;
    left.current = true;
    if (pageUnder()) return window.history.back();
    void router.replace('/');
  };
}
