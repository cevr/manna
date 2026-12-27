/* oxlint-disable effect/noNodeBuiltinImport, effect/noNullish, effect/noGlobals -- the build's host adapter: Vite's hooks read the content from disk, answer null for every id they leave alone, and hand back module source text. */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { Effect } from 'effect';
import { defineConfig, type Plugin } from 'vite';
import solid from 'vite-plugin-solid';

import { CONTENT, readContent } from './src/compile/read-content.ts';
import { compileSite } from './src/compile/site.ts';

const SITE = 'virtual:course-site';
const DIAGRAM = 'sdp-questions/p307.png';

const compiled = () => {
  const { home, files } = Effect.runSync(compileSite(readContent()));
  const mark = createHash('sha256')
    .update(JSON.stringify([...files]))
    .digest('hex')
    .slice(0, 8);
  return { home, files, mark };
};

/**
 * The course compiled from `content/`. The first screen's part of it goes into the opening script;
 * every other file is served by its name with one mark of what they all hold, and read when a page
 * asks for it. A content file that no longer parses fails the build with its name and line.
 */
const course = (building: boolean): Plugin => ({
  name: 'course-site',
  resolveId: (id) => {
    if (id === SITE) return `\0${id}`;
    return null;
  },
  load(id) {
    if (id !== `\0${SITE}`) return null;
    const { home, files, mark } = compiled();
    if (building) {
      for (const [name, source] of files)
        this.emitFile({ type: 'asset', fileName: `course/${name}-${mark}.json`, source });
      this.emitFile({
        type: 'asset',
        fileName: `course/diagram-${mark}.png`,
        source: readFileSync(join(CONTENT, DIAGRAM)),
      });
    }
    return `export const home = JSON.parse(${JSON.stringify(JSON.stringify(home))});\nexport const mark = ${JSON.stringify(mark)};`;
  },
  configureServer(server) {
    server.watcher.add(CONTENT);
    server.watcher.on('change', (path) => {
      if (!path.startsWith(CONTENT)) return;
      const module = server.moduleGraph.getModuleById(`\0${SITE}`);
      if (module !== undefined) server.moduleGraph.invalidateModule(module);
      server.ws.send({ type: 'full-reload' });
    });
    server.middlewares.use('/course/', (request, response, next) => {
      const name = /^\/([a-z0-9-]+)-[0-9a-f]{8}\.(json|png)$/.exec(request.url ?? '');
      if (name === null) return next();
      if (name[2] === 'png') return response.end(readFileSync(join(CONTENT, DIAGRAM)));
      response.setHeader('content-type', 'application/json');
      return response.end(compiled().files.get(name[1] ?? '') ?? '');
    });
  },
});

export default defineConfig(({ command }) => ({
  base: '/',
  plugins: [course(command === 'build'), solid()],
  server: { port: 5294 },
  preview: { allowedHosts: true },
  build: { target: 'esnext', outDir: 'dist' },
}));
