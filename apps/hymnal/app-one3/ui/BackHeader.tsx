/**
 * A pushed screen's header where the platform draws none (the web): a link
 * back to the list, named by it, and what the screen puts at the header's
 * trailing edge (a hymn's `Favourite` button), as a phone's title bar holds it.
 */

import { type Href, Link } from 'one';
import type { ReactNode } from 'react';

export function BackHeader({
  href,
  title,
  children,
}: {
  readonly href: Href;
  readonly title: string;
  readonly children?: ReactNode;
}) {
  return (
    <header
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 16,
        paddingRight: 16,
        paddingTop: 12,
        paddingBottom: 8,
      }}
    >
      <Link
        href={href}
        style={{ minWidth: 0, fontSize: 17, textDecoration: 'none', color: 'var(--accent)' }}
      >
        ‹ {title}
      </Link>
      {children}
    </header>
  );
}
