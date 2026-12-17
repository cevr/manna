### verified-from-source-not-in-the-binary

- **Date:** 2026-12-16
- **Kind:** owner
- **Said:** "manna find: the embedding model onnx-community/embeddinggemma-300m-ONNX is unavailable: ResolveMessage: Cannot find module 'onnxruntime-node' Require stack: /$bunfs/root/manna"
- **Source:** tmp/orchestrate/ties/find-binary/spec.md (Goal)
- **Wrong:** `manna find` passed its verifier run from source (`bun packages/cli/src/main.ts`), but the owner runs the compiled binary, where it failed on `--build` and every query. `manna egw search`'s vector leg was dead in the binary too and said only "lexical only". A command verified from source is not verified in the compiled binary.
- **Cause:** transformers.js 4's node build loads its runtime by `createRequire(import.meta.url)("onnxruntime-node")`, a call the bundler cannot follow, so `bun build --compile` left onnxruntime-node out. The compile now rewrites it to a plain `require` (`packages/cli/scripts/compile.ts` `compilePlugins`) and fails the build when the call is gone. The pioneer index's reader stamp hashed functions' printed source, which the bundler prints differently, so the binary now carries the stamp computed from source (`compileDefines`).
- **Guard:** code: `packages/cli/test/lib/compiled-embedding.slow.test.ts` `loads the embedding model and embeds a text, as find and search do`
