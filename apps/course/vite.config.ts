/* oxlint-disable effect/noNodeBuiltinImport, effect/noNullish, effect/noGlobals -- the build's host adapter: Vite's hooks read the content from disk, answer null for every id they leave alone, and hand back module source text. */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

import { recordsCut } from '@manna/reckonings/vite';
import { Effect, Option, Schema } from 'effect';
import { type Connect, defineConfig, type Plugin } from 'vite';
import solid from 'vite-plugin-solid';

import { plainSite, REACH } from './src/compile/copy.ts';
import { CONTENT, readContent, readPages } from './src/compile/read-content.ts';
import { compileGarden } from './src/compile/garden.ts';
import { heldQuestions } from './src/compile/questions-law.ts';
import { compileSite } from './src/compile/site.ts';
import { tour } from './src/compile/tour.ts';
import { fileName } from './src/content/names.ts';
import { Front, SiteFile } from './src/content/schema.ts';

const encodeFile = Schema.encodeSync(Schema.fromJsonString(SiteFile));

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
  const files = new Map([...worked, ...garden.texts(), [fileName.tour, encodeFile(tour)]]);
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

/** The views of the reader's site: the front page's, and those of every page that is read. */
const VIEWS = [
  { name: 'front', test: /\/course\/src\/reader\/(?:front|years)\.tsx$/ },
  {
    name: 'reading',
    test: /\/course\/src\/reader\/(?:lesson|book|chapter|study|note|tour|text|great-image)\.tsx$|\/course\/src\/reader\/(?:study-machine|marks)\.ts$/,
  },
];

/** What the pages and the chart run on together, in one file and once: a second copy or a finer cut weighs more. */
const SHARED = {
  name: 'shared',
  minShareCount: 2,
  test: /\/node_modules\/|\/packages\/(?:atom-solid|url-state)\/|\/course\/src\/(?:content|parts)\//,
};

/** Asks for the view a page opens with beside its opening script, not after it: the front page's at `/`, none on the chart or an old address of it, nor on a stop, which has its own. */
const ahead = (files: Readonly<Record<string, ReadonlyArray<string>>>) =>
  `{const{pathname:p,search:s}=location;for(const f of(${JSON.stringify(files)})[p==='/'?s?'':'front':/^\\/(chart\\/?$|stops\\/.)/.test(p)?'':'reading']??[])document.head.append(Object.assign(document.createElement('link'),{rel:'modulepreload',href:'/'+f}))}`;

const viewsAhead: Plugin = {
  name: 'course-views-ahead',
  transformIndexHtml: {
    order: 'post',
    handler: (_html, { bundle, path }) => {
      if (path !== '/index.html') return [];
      const names = VIEWS.map(({ name }) => name);
      const files = Object.fromEntries(
        Object.values(bundle ?? {}).flatMap((each) => {
          if (each.type !== 'chunk' || !names.includes(each.name)) return [];
          return [[each.name, [each.fileName, ...each.imports]]];
        }),
      );
      return [{ tag: 'script', children: ahead(files), injectTo: 'head' }];
    },
  },
};

const Named = Schema.fromJsonString(Schema.Struct({ name: Schema.String }));

/** The package a module's file lies in, by the nearest `package.json` over it that says a name: that name, and its folder. */
const packageOf = (
  file: string,
): Option.Option<{ readonly name: string; readonly folder: string }> => {
  const folder = dirname(file);
  if (folder === dirname(folder)) return Option.none();
  const json = join(folder, 'package.json');
  if (!existsSync(json)) return packageOf(folder);
  return Schema.decodeOption(Named)(readFileSync(json, 'utf8')).pipe(
    Option.map(({ name }) => ({ name, folder: relative(import.meta.dirname, folder) })),
    Option.orElse(() => packageOf(folder)),
  );
};

/**
 * Writes `.vite/packages.json`: for each script of the build, every package with code left in it and
 * the folders that code was read from. A second copy of a package is a second folder.
 */
const packagesHeld: Plugin = {
  name: 'course-packages-held',
  generateBundle(_options, bundle) {
    const scripts = Object.values(bundle).flatMap((each) => {
      if (each.type !== 'chunk') return [];
      const held: Record<string, Array<string>> = {};
      for (const [id, { renderedLength }] of Object.entries(each.modules)) {
        if (renderedLength === 0) continue;
        for (const { name, folder } of Option.toArray(packageOf(id.replace(/\?.*$/, '')))) {
          const folders = (held[name] ??= []);
          if (!folders.includes(folder)) folders.push(folder);
        }
      }
      return [[each.fileName, held]];
    });
    this.emitFile({
      type: 'asset',
      fileName: '.vite/packages.json',
      source: JSON.stringify(Object.fromEntries(scripts)),
    });
  },
};

export default defineConfig(({ command }) => ({
  base: '/',
  plugins: [
    course(command === 'build'),
    recordsCut(command === 'build'),
    solid(),
    viewsAhead,
    packagesHeld,
  ],
  server: { port: 5294 },
  preview: { allowedHosts: true },
  build: {
    target: 'esnext',
    outDir: 'dist',
    rolldownOptions: {
      input: ['index.html', 'workshop/index.html'],
      output: {
        codeSplitting: { includeDependenciesRecursively: false, groups: [...VIEWS, SHARED] },
      },
    },
  },
}));
