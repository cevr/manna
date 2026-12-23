/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNodeBuiltinImport, effect/noThrowStatement, effect/noNewError -- the steps' files on this Mac, a host boundary: folders by node, and the tools that make or read one file. */

import { existsSync } from 'node:fs';
import { mkdir, readdir, rm } from 'node:fs/promises';

import { fileIn, matching } from './ios-shapes';
import { run, tried } from './ios-spawn';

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
const hymnal = new URL('..', import.meta.url).pathname;
const plist = `${hymnal}app-one3/.one/native/ios-simulator/Hymnal.app/Info.plist`;
const name = /^[A-Za-z][\w.:]*$/;

/** A silent recording 200 s long, written to `path`. */
export const silence = async (path: string) =>
  run([
    'ffmpeg',
    '-y',
    '-loglevel',
    'error',
    '-f',
    'lavfi',
    '-i',
    'anullsrc=r=44100:cl=stereo',
    '-t',
    '200',
    '-b:a',
    '64k',
    fileIn(path),
  ]);
/** A self-signed certificate for 127.0.0.1 and its key. */
export const localCertificate = async (key: string, cert: string) =>
  run([
    'openssl',
    'req',
    '-x509',
    '-newkey',
    'rsa:2048',
    '-nodes',
    '-keyout',
    fileIn(key),
    '-out',
    fileIn(cert),
    '-days',
    '30',
    '-subj',
    '/CN=127.0.0.1',
    '-addext',
    'subjectAltName=IP:127.0.0.1,DNS:localhost',
    '-addext',
    'extendedKeyUsage=serverAuth',
    '-addext',
    'basicConstraints=critical,CA:TRUE',
  ]);
/** Whether `path` carries the extended attribute `attribute`. */
export const hasAttribute = async (attribute: string, path: string) =>
  (await tried(['xattr', '-p', matching("an attribute's name", name, attribute), fileIn(path)]))
    .exitCode === 0;
/** The value at `key` of the built app's own property list, as JSON; empty when it has none. */
export const plistValue = async (key: string) => {
  const at = matching("a property's name", name, key);
  return (await tried(['plutil', '-extract', at, 'json', '-o', '-', plist])).stdout.trim();
};
/** This One 3 app built for the simulator, in its own folder and no other: it throws when handed anything. Answers the build's own output. */
export const appBuilt = async (...none: ReadonlyArray<never>) => {
  if (none.length > 0) throw new Error('appBuilt builds this app alone, and takes no folder');
  return tried(['bun', 'run', 'build:app-one3:ios']);
};
