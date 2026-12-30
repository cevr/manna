import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Path } from 'effect';

/** An app folder whose react-native resolves a `hermes-compiler`, so an iOS boot parses. */
export const hermesApp = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const app = yield* fs.makeTempDirectoryScoped();
  const native = path.join(app, 'node_modules', 'react-native');
  const compiler = path.join(native, 'node_modules', 'hermes-compiler');
  yield* fs.makeDirectory(path.join(compiler, 'hermesc', 'osx-bin'), { recursive: true });
  yield* fs.writeFileString(path.join(native, 'package.json'), '{"name":"react-native"}');
  yield* fs.writeFileString(path.join(compiler, 'package.json'), '{"name":"hermes-compiler"}');
  yield* fs.writeFileString(path.join(compiler, 'hermesc', 'osx-bin', 'hermesc'), '');
  return app;
}).pipe(Effect.provide(BunServices.layer));
