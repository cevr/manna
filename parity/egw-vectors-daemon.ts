#!/usr/bin/env bun
/* oxlint-disable effect/noGlobals, effect/noNodeBuiltinImport, effect/noNullish -- a stand-in program of its own, which ends with its session */

import { appendFileSync } from 'node:fs';

/** A search daemon that holds an old index: writes each request's tag, its
 *  payload and whether it was answered into `daemon.log`. Its socket is
 *  named from its folder, a home, since a socket's whole path may have 104 bytes. */
Bun.listen({
  unix: '.bible/search-daemon.sock',
  socket: {
    data: (socket, bytes) => {
      for (const line of bytes.toString().split('\n').filter(Boolean)) {
        const { _tag, id, tag, payload } = JSON.parse(line);
        appendFileSync('daemon.log', `${_tag} ${tag} ${JSON.stringify(payload)}\n`);
        socket.write(
          `${JSON.stringify({ _tag: 'Exit', requestId: id, exit: { _tag: 'Success', value: null } })}\n`,
        );
      }
    },
  },
});
