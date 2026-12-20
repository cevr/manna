/* oxlint-disable effect/noThrowStatement, effect/noNewError -- the storage's Promise operation wraps this native boundary once. */
import { Backup } from './backup/Backup.swift';

/** Excludes the recordings folder at `uri` and all it holds from backup before any media write (`backup/Backup.swift`), as v2's Foundation call does. */
export const protectDirectory = (uri: string): Promise<void> =>
  Backup.exclude(uri).then((excluded) => {
    if (!excluded) throw new Error('recording backup exclusion');
  });
