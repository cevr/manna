import { useNavigation, useRouter } from 'one';

/** What a screen's `Done` does on a phone: back to the screen under it, or home in its place when the stack holds none (a page opened by a link). `done.web.ts` is the web's. */
export function useDone() {
  const router = useRouter();
  const navigation = useNavigation();
  return () => {
    if (navigation.getState().index > 0) return router.back();
    void router.replace('/');
  };
}
