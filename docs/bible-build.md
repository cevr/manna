# Bible corpus builds and installation

`bun run --cwd packages/core sync:bible`, `sync:bible:force`, and
`manna sync [--force]` run from source build the workspace Bible database from
bundled JSON assets. A built `manna` holds no such assets: its `sync` ends with
status 1. The default output is `packages/core/data/bible.db`. Both entry points
call `defaultBibleSyncPaths` and `syncBible` in
`packages/core/src/sync/bible-sync.ts`.

A build does not update an installed database. The builder has no runtime
destination or HOME/USERPROFILE lookup. Without `--force`, an existing workspace
database stays unchanged. A rebuild stages the canonical schema in `.building`
and moves it into the workspace output after installation succeeds.

Installation is explicit. `manna init` consumes `BIBLE_ARTIFACT_RELEASE` through
`ensureArtifacts` in `packages/cli/src/commands/init.ts`. It fetches the pinned
GitHub release asset. It does not consume the local Bible build output.

## Build and sync audit

The table records source inspection. The regression tests measure isolated
filesystem effects with synthetic data. No full corpus build, real model load,
native compilation, or owner database access is needed for these guards.

| Entry point                                                              | Output and HOME effects                                                                                                                                                                                                     | Disposition                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Core `sync:bible`, `sync:bible:force`; CLI `manna sync [--force]`        | Workspace `data/bible.db` only; no runtime copy                                                                                                                                                                             | `bible-sync.ts` builds only the workspace output. Scratch-home tests cover force, existing output, HOME/USERPROFILE/neither, and installed sentinel bytes.                                                                                                                                                                                                                                           |
| Scripts `build:topics`                                                   | Workspace `packages/core/data/topics.db` by default. Bible and writings inputs can default to HOME/.bible; `topics-compiler/lookups.ts` opens them read-only.                                                               | No implicit installation. Explicit `--out` is the operator's destination.                                                                                                                                                                                                                                                                                                                            |
| Scripts `build:webster`                                                  | Workspace `webster.db` and manifest; `webster-compiler/compile.ts` rejects output inside HOME/.bible.                                                                                                                       | Preserve the existing guard. `initializeWebster` belongs to explicit init installation.                                                                                                                                                                                                                                                                                                              |
| CLI `build` (`packages/cli/scripts/build.ts`)                            | Workspace `bin/manna`, package/bin data assets, ONNX dylibs, and package `node_modules/.bin/manna`                                                                                                                          | Workspace staging only; no implicit HOME installation. The binary finds its root from its own path (`<root>/bin/manna`) at run time, so it can be copied into any checkout's `bin/`.                                                                                                                                                                                                                 |
| Core `scripts/build-native.sh`                                           | Workspace `dist-native`; Zig caches default to `packages/core/node_modules/.cache/zig/{global,local}`                                                                                                                       | Workspace cache defaults. Explicit `ZIG_GLOBAL_CACHE_DIR` and `ZIG_LOCAL_CACHE_DIR` remain supported independently. The fake-toolchain test copies the script and uses scratch artifacts only.                                                                                                                                                                                                       |
| CLI `process-bible-data.ts`, `process-tske.ts`, `scrape-margin-notes.ts` | Bundled core source assets                                                                                                                                                                                                  | Workspace source-data generation.                                                                                                                                                                                                                                                                                                                                                                    |
| `manna egw sync`, `manna egw download`                                   | Acquire and install writings into runtime storage                                                                                                                                                                           | Explicit runtime installation. A repository build must not invoke these commands.                                                                                                                                                                                                                                                                                                                    |
| `manna egw vectors`                                                      | `vectors.db` (each text's vector by its hash) and the index in three parts, `vectors.bvi`, `vectors.library.bvi` and `vectors.reference.bvi`, under HOME/.bible (or `BIBLE_DATA_DIR`); reads the corpus and the model only. | Explicit runtime maintenance, hours over the whole corpus; it goes on where it stopped and embeds only new text. A repository build must not invoke it.                                                                                                                                                                                                                                              |
| `manna egw relink [code...]`                                             | Rewrites `paragraph_bible_refs` of HOME/.bible/egw-paragraphs.db (or `EGW_PARAGRAPH_DB`) from the stored paragraphs                                                                                                         | Explicit runtime maintenance; reads no network. Needed after the link reading changes, and when `egw download`, `egw sync`, `egw add` or this command ends by saying links wait for the KJV: they were read before the corpus held it (book 1965, `manna egw download --id 1965`), so a link that prints only verse numbers names fewer verses than it lists. A repository build must not invoke it. |
| CLI `scripts/backfill-book-classification.ts`                            | Updates HOME/.bible/egw-paragraphs.db unless dry-run                                                                                                                                                                        | Explicit runtime maintenance, outside package builds. Follow-up: require an explicit database destination and a safe maintenance contract before using it as build tooling.                                                                                                                                                                                                                          |
| Hymnal                                                                   | Runtime reader `core/src/hymnal/service-bun.ts`; init installs the corpus.                                                                                                                                                  | Corpus generation belongs to hymnal tooling and must use workspace outputs.                                                                                                                                                                                                                                                                                                                          |
| Study (`core/src/study/service-bun.ts`, CLI `commands/study.ts`)         | Bible is immutable/read-only. Writings opens read-write for schema initialization. Bundle output uses caller paths.                                                                                                         | No repository corpus build/sync entry. Follow-up: review the runtime writings initialization contract. This is not a universally read-only service.                                                                                                                                                                                                                                                  |
| Bun runtime (build and sync processes)                                   | Defaults to HOME/Library/Caches/bun on macOS.                                                                                                                                                                               | Out of scope follow-up; isolated builds redirect `BUN_RUNTIME_TRANSPILER_CACHE_PATH`.                                                                                                                                                                                                                                                                                                                |

Corpus outputs and model/toolchain caches use workspace defaults. Bun's runtime
transpiler cache remains an out-of-scope follow-up, as listed above. An explicit
cache override or output path is the operator's selected location. A checkout
inside the user's home remains a valid workspace. This boundary is not a generic
filesystem sandbox.

## Owner release procedure

Release publication and pin updates are explicit owner actions. Run regression
checks separately from full corpus generation and release publication.

1. In an isolated workspace, create scratch HOME and a separate Bun transpiler
   cache. Build and validate the full corpus there:

   ```sh
   biblebuild_scratch_home=$(mktemp -d /tmp/biblebuild-home.XXXXXX)
   biblebuild_bun_cache=$(mktemp -d /tmp/biblebuild-bun-cache.XXXXXX)
   HOME="$biblebuild_scratch_home" BUN_RUNTIME_TRANSPILER_CACHE_PATH="$biblebuild_bun_cache" bun run --cwd packages/core sync:bible:force
   ```

2. Record the SHA-256 digest and exact byte length of that final `bible.db`.
   Keep the bytes and metadata together. The database includes installation
   time, so do not rebuild it after hashing and assume the digest is unchanged.
   A workflow artifact can transport review bytes. Init needs a stable release
   asset.

3. Publish `bible.db` as an asset on a new immutable release in `cevr/manna`.
   For example, the owner can replace each placeholder and run:

   ```sh
   gh release create <new-tag> packages/core/data/bible.db --repo cevr/manna --title <title> --notes-file <release-notes-file>
   ```

   Use a new `db-<version>` tag. Do not replace an existing release asset under
   its old digest.

4. In a separate owner-controlled release change, update
   `BIBLE_ARTIFACT_RELEASE` in
   `packages/core/src/corpus-supply/file-artifact.ts`: release URL, revision,
   `sha256:<hex>` digest, and exact byte length. The source of truth for the
   current pin is `BIBLE_ARTIFACT_RELEASE` in
   [file-artifact.ts](../packages/core/src/corpus-supply/file-artifact.ts).

5. Ship the pin through the normal CLI distribution. The user explicitly runs
   `manna init` to install, or its existing `--force` option when replacement is
   intended.
