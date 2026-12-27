/* oxlint-disable effect/noNodeBuiltinImport -- a host boundary: the build and the tests read the committed content from disk before anything else runs. */
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

import type { Content } from './site.ts';

/** Where the course's own files are kept. */
export const CONTENT = join(import.meta.dirname, '../../content');

/** Every text file of `content/`, by its path there. */
export const readContent = (): Content =>
  new Map(
    readdirSync(CONTENT, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && /\.(?:md|jsonl?)$/.test(entry.name))
      .map((entry) => {
        const path = join(entry.parentPath, entry.name);
        return [relative(CONTENT, path), readFileSync(path, 'utf8')] as const;
      }),
  );
