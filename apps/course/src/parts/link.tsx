/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, and a render branch in an attribute reads plainest as a ternary. */
import { useRegistry } from '@manna/atom-solid';
import type { JSX } from '@solidjs/web';

import type { Go } from './entrances.ts';

/** Whether a click asks for this page to move, and not for a new tab, a window or a download. */
export const isPlain = (event: MouseEvent) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

/** The links of one of the site's two apps: a real address, followed without the page loading again when `go` knows it. */
export const linkOf =
  (go: Go) =>
  (props: {
    readonly href: string;
    readonly class?: string;
    readonly current?: boolean;
    readonly children: JSX.Element;
  }) => {
    const registry = useRegistry();
    return (
      <a
        href={props.href}
        class={props.class}
        aria-current={props.current === true ? 'page' : undefined}
        onClick={(event) => {
          if (isPlain(event) && go(registry, props.href)) event.preventDefault();
        }}
      >
        {props.children}
      </a>
    );
  };
