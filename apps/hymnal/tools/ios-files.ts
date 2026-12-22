/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNodeBuiltinImport -- the steps' files on this Mac, a host boundary: folders by node, and the tools that make or read one file. */

import { $ } from 'bun';
import { existsSync } from 'node:fs';
import { mkdir, readdir, rm } from 'node:fs/promises';

/** The folder `path`, made if missing. */
export const folder = (path: string) => mkdir(path, { recursive: true });
/** The names in the folder `path`, in order; none when it is missing. */
export const namesIn = async (path: string) => {
  if (!existsSync(path)) return [];
  return (await readdir(path)).toSorted();
};
export const removed = (path: string) => rm(path, { recursive: true, force: true });

/** What `url` answers, written to `path`. */
export const downloaded = async (url: string, path: string) => Bun.write(path, await fetch(url));
/** A silent recording 200 s long, written to `path`. */
export const silence = (path: string) =>
  $`ffmpeg -y -loglevel error -f lavfi -i anullsrc=r=44100:cl=stereo -t 200 -b:a 64k ${path}`.quiet();
/** A self-signed certificate for 127.0.0.1 and its key. */
export const localCertificate = (key: string, cert: string) =>
  $`openssl req -x509 -newkey rsa:2048 -nodes -keyout ${key} -out ${cert} -days 30 -subj /CN=127.0.0.1 -addext subjectAltName=IP:127.0.0.1,DNS:localhost -addext extendedKeyUsage=serverAuth -addext basicConstraints=critical,CA:TRUE`.quiet();
/** Whether `path` carries the extended attribute `name`. */
export const hasAttribute = async (name: string, path: string) =>
  (await $`xattr -p ${name} ${path}`.nothrow().quiet()).exitCode === 0;
/** The value at `key` of the property list `path`, as JSON; empty when it has none. */
export const plistValue = async (key: string, path: string) =>
  (await $`plutil -extract ${key} json -o - ${path}`.nothrow().quiet()).stdout.toString().trim();
/** The One 3 app built for the simulator, in `hymnal`; answers the build's own output. */
export const appBuilt = (hymnal: string) =>
  $`bun run build:app-one3:ios`.cwd(hymnal).nothrow().quiet();
