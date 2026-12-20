import { HYMNS_ORIGIN } from '~/remote';

/** Where the recordings are fetched and streamed from: on the web, always the recordings' host. */
export const recordingsOrigin = (): string => HYMNS_ORIGIN;
