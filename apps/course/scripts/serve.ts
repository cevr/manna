/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNodeBuiltinImport -- a host boundary: a static file server for the built page, which the browser check and a reader at the desk start; Bun.serve answers each request with a file of dist/ or the page. */

import { join, normalize } from 'node:path';

/** The page a path no file answers belongs to: the workshop's under `workshop`, the reader's anywhere else. */
const pageFor = (path: string) => {
  if (/^workshop(?:\/|$)/.test(path)) return 'workshop/index.html';
  return 'index.html';
};

/** The file a request names under `root`, or the page its path belongs to. */
const fileFor = async (root: string, path: string) => {
  const page = Bun.file(join(root, pageFor(path)));
  if (path === '') return page;
  const file = Bun.file(join(root, path));
  if (await file.exists()) return file;
  return page;
};

/** Serves the built page from `dist/` on `port` (0 for any free port), every unknown path answered with the page it belongs to. */
export const serveDist = (port = 0) => {
  const root = join(import.meta.dir, '..', 'dist');
  return Bun.serve({
    port,
    hostname: '127.0.0.1',
    fetch: async (request) =>
      new Response(
        await fileFor(root, normalize(new URL(request.url).pathname).replace(/^\/+/, '')),
      ),
  });
};

if (import.meta.main) {
  const server = serveDist(Number(process.argv[2] ?? 4173));
  console.log(`serving dist at ${server.url.href}`);
}
