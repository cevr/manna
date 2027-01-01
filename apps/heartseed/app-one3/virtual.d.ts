/** Whether this is a development build: `config/options.ts` answers it with `live/build/dev.ts` in the dev server and `live/build/release.ts` in a build, since One writes no `NODE_ENV` into a phone's bundle. */
declare module 'virtual:heartseed-build' {
  export const dev: boolean;
}
