import { Location, parseHref } from '@manna/url-state';
import { Effect, Layer, SubscriptionRef } from 'effect';

type Entry = Effect.Success<Location['Service']['current']>;

const relative = (href: string) => {
  const url = parseHref(href);
  return `${url.pathname}${url.search}${url.hash}`;
};

/**
 * The page's address when it is shown inside another page (a sandboxed frame, whose own address
 * cannot move): one entry kept in memory, each write replacing it, Back a no-op.
 */
export const layerEmbedded = (href: string): Layer.Layer<Location> =>
  Layer.effect(
    Location,
    Effect.gen(function* () {
      const current = yield* SubscriptionRef.make<Entry>({
        href: relative(href),
        key: 'embed-0',
        navigation: 'load',
      });
      const write = (navigation: 'push' | 'replace') => (to: string) =>
        SubscriptionRef.update(current, (entry) => ({
          href: relative(to),
          key: `embed-${String(Number(entry.key.slice(6)) + 1)}`,
          navigation,
        }));
      return Location.of({
        current: SubscriptionRef.get(current),
        changes: SubscriptionRef.changes(current),
        push: write('push'),
        replace: write('replace'),
        back: Effect.void,
      });
    }),
  );
