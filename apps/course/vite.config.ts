/* oxlint-disable effect/noNodeBuiltinImport, effect/noNullish, effect/noGlobals -- the build's host adapter: Vite's hooks read the content from disk, answer null for every id they leave alone, and hand back module source text. */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { recordsCut } from '@manna/chart1844/records-cut';
import { Effect, Schema } from 'effect';
import { type Connect, defineConfig, type Plugin } from 'vite';
import solid from 'vite-plugin-solid';

import { plainSite, REACH } from './src/compile/copy.ts';
import { CONTENT, readContent, readPages } from './src/compile/read-content.ts';
import { compileGarden } from './src/compile/garden.ts';
import { heldQuestions } from './src/compile/questions-law.ts';
import { compileSite } from './src/compile/site.ts';
import { Front } from './src/content/schema.ts';

/** The compiled modules: each app's opening data, and the mark every served file's address carries. */
const MODULES = {
  site: 'virtual:course-site',
  front: 'virtual:course-front',
  mark: 'virtual:course-mark',
} as const;
const DIAGRAM = 'sdp-questions/p307.png';

const compile = () => {
  const content = readContent();
  Effect.runSync(plainSite(readPages(REACH.site)));
  Effect.runSync(heldQuestions(content));
  const { home, files: worked, pictures: shown } = Effect.runSync(compileSite(content));
  const garden = Effect.runSync(compileGarden(content));
  const files = new Map([...worked, ...garden.texts()]);
  const pictures = new Map([...shown, ...garden.pictures]);
  const mark = createHash('sha256')
    .update(JSON.stringify([...files]))
    .digest('hex')
    .slice(0, 8);
  return {
    home,
    front: Schema.encodeSync(Front)(garden.front),
    files,
    pictures,
    mark,
  };
};

type Compiled = ReturnType<typeof compile>;

/** What `content/` compiles to, compiled once and again after `forget`: every module and every address asks for it. */
const compiled = (() => {
  let kept: Compiled | undefined;
  return {
    now: () => (kept ??= compile()),
    forget: () => {
      kept = undefined;
    },
  };
})();

/** A module that exports what `json` says as `name`. */
const exported = (name: string, json: string) =>
  `export const ${name} = JSON.parse(${JSON.stringify(json)});`;

/** Answers every address under `/workshop` that names no file with the workshop's own page. */
const toWorkshop: Connect.NextHandleFunction = (request, _response, next) => {
  if (/^\/workshop(?:[/?][^.]*)?$/.test(request.url ?? '')) request.url = '/workshop/index.html';
  next();
};

/**
 * The course compiled from `content/`. Each app's first screen goes into its opening script;
 * every other file is served by its name with one mark of what they all hold, and read when a page
 * asks for it. A content file that no longer parses fails the build with its name and line.
 */
const course = (building: boolean): Plugin => ({
  name: 'course-site',
  resolveId: (id) => {
    if (Object.values<string>(MODULES).includes(id)) return `\0${id}`;
    return null;
  },
  load(id) {
    const name = Object.values(MODULES).find((each) => id === `\0${each}`);
    if (name === undefined) return null;
    const { home, front, files, pictures, mark } = compiled.now();
    if (name === MODULES.site) return exported('home', JSON.stringify(home));
    if (name === MODULES.front) return exported('front', JSON.stringify(front));
    if (building) {
      for (const [name, source] of files)
        this.emitFile({ type: 'asset', fileName: `course/${name}-${mark}.json`, source });
      for (const [name, file] of pictures)
        this.emitFile({
          type: 'asset',
          fileName: `course/${name}`,
          source: readFileSync(join(CONTENT, file)),
        });
      this.emitFile({
        type: 'asset',
        fileName: `course/diagram-${mark}.png`,
        source: readFileSync(join(CONTENT, DIAGRAM)),
      });
    }
    return `export const mark = ${JSON.stringify(mark)};`;
  },
  configurePreviewServer(server) {
    server.middlewares.use(toWorkshop);
  },
  configureServer(server) {
    server.middlewares.use(toWorkshop);
    server.watcher.add(CONTENT);
    server.watcher.on('change', (path) => {
      if (!path.startsWith(CONTENT)) return;
      compiled.forget();
      for (const id of Object.values(MODULES)) {
        const module = server.moduleGraph.getModuleById(`\0${id}`);
        if (module !== undefined) server.moduleGraph.invalidateModule(module);
      }
      server.ws.send({ type: 'full-reload' });
    });
    server.middlewares.use('/course/', (request, response, next) => {
      const picture = compiled.now().pictures.get((request.url ?? '').slice(1));
      if (picture !== undefined) {
        if (picture.endsWith('.svg')) response.setHeader('content-type', 'image/svg+xml');
        return response.end(readFileSync(join(CONTENT, picture)));
      }
      const name = /^\/([a-z0-9-]+)-[0-9a-f]{8}\.(json|png)$/.exec(request.url ?? '');
      if (name === null) return next();
      if (name[2] === 'png') return response.end(readFileSync(join(CONTENT, DIAGRAM)));
      response.setHeader('content-type', 'application/json');
      return response.end(compiled.now().files.get(name[1] ?? '') ?? '');
    });
  },
});

export default defineConfig(({ command }) => ({
  base: '/',
  plugins: [course(command === 'build'), recordsCut(command === 'build'), solid()],
  server: { port: 5294 },
  preview: { allowedHosts: true },
  build: {
    target: 'esnext',
    outDir: 'dist',
    rolldownOptions: { input: ['index.html', 'workshop/index.html'] },
  },
}));
