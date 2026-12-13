/**
 * A hymn page's head line, as v2's (`src/reader/HymnPage.tsx` `AboutLine`):
 * its section and first passage, muted, with an accent `›`, a button named
 * `About this hymn` that carries the line as its value and opens the sheet
 * of its topics, passages and the hymns like it (`/about?hymn=<n>`). Drawn
 * again only when its hymn or section change, never with the page round it.
 * The iPhone's is `AboutLine.ios.tsx`.
 */

import { useRouter } from 'one';
import { memo } from 'react';

import { referencesOf } from '~/hymns/indexes';
import { headLine } from '~/reader/head-line';

import '../about/about.css';

export const aboutHref = (number: number) => `/about?hymn=${number}` as const;

export const AboutLine = memo(function AboutLine({
  number,
  section,
}: {
  readonly number: number;
  readonly section: string;
}) {
  const router = useRouter();
  const line = headLine(section, referencesOf(number));
  return (
    <button
      type="button"
      data-testid="hymn-about"
      aria-label="About this hymn"
      aria-valuetext={line}
      className="about-line"
      onClick={() => void router.push(aboutHref(number))}
    >
      {line}
      <span style={{ whiteSpace: 'pre', color: 'var(--accent)' }}>{'  ›'}</span>
    </button>
  );
});
