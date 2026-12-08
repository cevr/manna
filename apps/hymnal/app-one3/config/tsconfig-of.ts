/** The paths of a tsconfig: each specifier pattern and where it resolves. */
type Paths = Readonly<Record<string, ReadonlyArray<string>>>;

/** One's app preset, as far as the app's tsconfig reads it. */
export interface Preset {
  readonly compilerOptions: { readonly paths: Paths };
}

const PRESET_DIR = './.one/types/tsconfig/';

/** `path`, written from the preset's folder, written from the app's. */
const rebased = (path: string) =>
  new URL(path, `file:///app/${PRESET_DIR.slice(2)}`).pathname.replace(/^\/app\//, './');

/** The app's tsconfig, as written. */
export interface Tsconfig {
  readonly extends: string;
  readonly include: ReadonlyArray<string>;
  readonly compilerOptions: { readonly types: ReadonlyArray<string>; readonly paths: Paths };
}

/**
 * The app's tsconfig: the preset extended, its paths rebased to the app,
 * with `~/*` and bun's types added, and the app's files with the v2 virtual
 * modules' declarations (`src/virtual.d.ts`).
 */
export const tsconfigOf = (preset: Preset): Tsconfig => ({
  extends: `${PRESET_DIR}app.json`,
  include: ['./**/*', '../src/virtual.d.ts'],
  compilerOptions: {
    types: ['bun'],
    paths: {
      ...Object.fromEntries(
        Object.entries(preset.compilerOptions.paths).map(([specifier, targets]) => [
          specifier,
          targets.map(rebased),
        ]),
      ),
      '~/key-value': ['./state/key-value.ts'],
      '~/*': ['../src/*'],
    },
  },
});
