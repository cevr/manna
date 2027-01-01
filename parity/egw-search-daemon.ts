#!/usr/bin/env bun
/* oxlint-disable effect/noGlobals, effect/noNodeBuiltinImport, effect/noNullish -- a stand-in program of its own, which ends with its session */

import { appendFileSync, existsSync } from 'node:fs';

/** A search daemon that says it is of `fingerprint` and has one answer for every
 *  query. It writes what it is asked, its own name aside, into `daemon.log`. Its
 *  socket is named from its folder, a home, since a socket's whole path may have
 *  104 bytes. It ends when that home is gone. */
const [fingerprint = ''] = process.argv.slice(2);

const some = <A>(value: A) => ({ _tag: 'Some', value });
const none = { _tag: 'None' };

const resultOf = (query: string, scope: string) => ({
  query,
  route: 'hybrid',
  scope,
  locate: some({
    refcode: 'GC 1.1',
    bookCode: 'GC',
    bookTitle: 'The Great Controversy',
    paragraphId: 'GC:1.1',
    publicationId: 132,
    rawParaId: some('1.1'),
  }),
  paragraphs: [
    {
      paragraphId: 'GC:1.1',
      publicationId: 132,
      rawParaId: some('1.1'),
      refcode: none,
      bookCode: 'GC',
      bookTitle: 'The Great Controversy',
      author: 'Ellen Gould White',
      snippet: `what the daemon says ${'😀é "'.repeat(60)}`,
      isHeading: true,
      isFurniture: false,
      backMatter: true,
      score: 0.1 + 0.2,
      lexicalRank: some(2),
      vectorRank: none,
    },
  ],
  vector: { _tag: 'ran', fingerprint, scanned: 12_345 },
  nonSelective: false,
});

const answerTo = (tag: string, query: string, scope: string) => {
  if (tag === 'daemon.status') return { pid: 4242, fingerprint };
  if (tag === 'search.query') return resultOf(query, scope);
  return null;
};

setInterval(() => {
  if (!existsSync('.bible')) process.exit();
}, 1000);

Bun.listen({
  unix: '.bible/search-daemon.sock',
  socket: {
    data: (socket, bytes) => {
      for (const line of bytes.toString().split('\n').filter(Boolean)) {
        const { _tag, id, tag, payload } = JSON.parse(line);
        if (_tag !== 'Request') continue;
        const scope = payload?.scope?.value ?? 'egw';
        if (tag !== 'daemon.status') {
          const { text, bookCode, filter, limit } = payload ?? {};
          const asked = JSON.stringify({ text, scope, bookCode, filter, limit });
          appendFileSync('daemon.log', `${tag} ${asked}\n`);
        }
        const exit = { _tag: 'Success', value: answerTo(tag, payload?.text, scope) };
        socket.write(`${JSON.stringify({ _tag: 'Exit', requestId: id, exit })}\n`);
      }
    },
  },
});
