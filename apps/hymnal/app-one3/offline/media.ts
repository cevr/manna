/** The saved recordings' storage on a phone: v2's, on One's file system in application support (`files.ts`), each folder excluded from backup by v2's own Foundation call (`src/offline/backup.ios.ts`). */
import { mediaOver } from '~/offline/files';

import { protectDirectory } from '~/offline/backup';

export const mediaLayer = mediaOver(protectDirectory);
