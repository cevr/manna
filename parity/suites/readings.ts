import { shelfSuite } from '../notes-shelf.ts';

/** Readings are listed by chapter, and these name none, as `zeta.md` does. */
const tied = ['2026-12-01-peace.md', '2026-12-01-Peace-again.md', '2025-01-31-élan.md'];

export const suite = shelfSuite('readings', { sessions: [], texts: {}, tied });
