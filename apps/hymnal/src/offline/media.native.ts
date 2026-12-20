/** Native media: the recordings' storage on One's file system (`files.ts`), each folder excluded from backup on iOS (`backup.ios.ts`). */
import { mediaOver } from './files';
import { protectDirectory } from './backup';

export const mediaLayer = mediaOver(protectDirectory);
