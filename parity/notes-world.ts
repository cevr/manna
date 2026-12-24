import { Array as Arr, Effect, FileSystem, Path } from 'effect';

import { filed, marked, written } from './notes-words.ts';
import { generator, type Environment, type Suite } from './suite.ts';

/** What the fake `osascript` was asked: each script whole, and its input. */
export const ASKED = 'home/host-calls.log';

/** Notes as its scripts see it: each call is written down with its standard
 *  input, which the TypeScript CLI leaves open and empty, so that a tenth of a
 *  second without a byte is its end; and answered as Notes would answer that
 *  script. A step says otherwise with NOTES_SAYS, and a measured run does
 *  without the wait with NOTES_HURRIED. Notes itself is never asked. */
const OSASCRIPT = `#!/bin/sh
[ -n "$NOTES_HURRIED" ] || input=$(perl -e 'vec($r,0,1)=1; while (select($s=$r,undef,undef,0.1)>0) { last unless sysread(STDIN,$b,65536); print $b }')
world=$(dirname "$HOME")
{ printf '%s\\n' osascript; for a in "$@"; do printf '%s\\n' "$a"; done; printf -- '-- input: %s\\n' "$input"; } |
  sed "s|$world|\\$WORLD|g" >>"$HOME/host-calls.log"
if [ -n "\${NOTES_SAYS+said}" ]; then printf '%s\\n' "$NOTES_SAYS"; exit 0; fi
case "$2" in
  *'make new note'*)
    made=$(($(cat "$HOME/made" 2>/dev/null || echo 0) + 1))
    echo "$made" >"$HOME/made"
    echo "x-coredata://FAKE-0000/ICNote/p$made" ;;
  *NOT_FOUND*Known*NOT_FOUND*|*Known*NOT_FOUND*) echo 'x-coredata://FAKE-0000/ICNote/p900' ;;
  *NOT_FOUND*) echo NOT_FOUND ;;
  *) echo Success ;;
esac
`;

/** The environment of a step that Notes answers with this. */
export const saying = (NOTES_SAYS: string): Environment => ({ NOTES_SAYS });

/** The files of a suite that the seed's sessions pick from: generated for both
 *  recorded seeds, since a world is the same for every session. */
const drawn = (kind: string, seed: number, count: number): Environment => {
  const g = generator(seed * 7919);
  const one = () =>
    g.pick(
      () => `${filed(g)}\n${written(g)}`,
      () => written(g),
      () => `---\ntopic: ${kind}\n---\n\n# ${written(g)}`,
      () => marked(g),
    )();
  return Object.fromEntries(Arr.makeBy(count, (i) => [drawnName(kind, seed, i), one()]));
};
const drawnName = (kind: string, seed: number, i: number) => `drawn/${kind}-${seed}-${i}.md`;

/** Generated documents, by path in the working directory. */
export const generated = (kind: string, count: number): Environment => ({
  ...drawn(kind, 42, count),
  ...drawn(kind, 7, count),
});

/** A session is drawn for seed 7 or for seed 42. */
export const recorded = (seed: number): number => {
  if (seed === 7) return 7;
  return 42;
};

/** The paths of a seed's generated documents. */
export const generatedNames = (kind: string, seed: number, count: number) =>
  Arr.makeBy(count, (i) => drawnName(kind, recorded(seed), i));

/** Files besides a suite's own, and modes, by path in the world. */
export interface Extra {
  readonly texts?: Environment;
  readonly bytes?: { readonly [path: string]: Uint8Array };
  /** Symbolic links, by path in the world: where each leads. */
  readonly links?: Environment;
  readonly modes?: { readonly [path: string]: number };
}

/** A world with a Notes that answers, a scratch `outputs`, files of other bytes
 *  and modes, and the CLI's own root in the scratch folder. The modes are opened
 *  again at the end: a folder that takes no files could not be removed. */
export const notesWorld = (extra: Extra): NonNullable<Suite['setup']> =>
  Effect.fn('notesWorld')(function* ({ dir }) {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const encoder = new TextEncoder();
    yield* fs.writeFileString(path.join(dir, 'bin/osascript'), OSASCRIPT, { mode: 0o755 });
    const files = [
      ...Object.entries(extra.texts ?? {}).map(
        ([name, text]) => [name, encoder.encode(text)] as const,
      ),
      ...Object.entries(extra.bytes ?? {}),
    ];
    yield* fs.makeDirectory(path.join(dir, 'cli/outputs'), { recursive: true });
    yield* Effect.forEach(files, ([name, bytes]) =>
      Effect.andThen(
        fs.makeDirectory(path.dirname(path.join(dir, name)), { recursive: true }),
        fs.writeFile(path.join(dir, name), bytes),
      ),
    );
    yield* Effect.forEach(Object.entries(extra.links ?? {}), ([name, to]) =>
      fs.symlink(to, path.join(dir, name)),
    );
    const modes = Object.entries(extra.modes ?? {});
    const set = (mode: (own: number) => number) =>
      Effect.forEach(modes, ([name, own]) => fs.chmod(path.join(dir, name), mode(own)), {
        discard: true,
      });
    yield* Effect.acquireRelease(
      set((own) => own),
      () => Effect.ignore(set(() => 0o755)),
    );
    return {
      MANNA_CLI_ROOT: path.join(dir, 'cli'),
      BUN_OPTIONS: `--preload=${path.join(import.meta.dir, 'notes-root.ts')}`,
    };
  });
