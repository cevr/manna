import { useNavigation, useRouter } from 'one';

/** What a screen's `Done` does: back to the screen under it, or home in its place when the stack holds none (a page opened by its address, or loaded again). */
export function useDone() {
  const router = useRouter();
  const navigation = useNavigation();
  return () => {
    if (navigation.getState().index > 0) return router.back();
    void router.replace('/');
  };
}
