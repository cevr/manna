/**
 * A pushed screen's header where the platform draws none (the web): a link
 * back to the list, named by it.
 */

import { type Href, Link } from 'one';

export function BackHeader({ href, title }: { readonly href: Href; readonly title: string }) {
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
      <Link href={href} style={{ fontSize: 17, textDecoration: 'none', color: 'var(--accent)' }}>
        ‹ {title}
      </Link>
    </header>
  );
}
