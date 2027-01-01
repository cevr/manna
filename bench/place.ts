import { Array as Arr, Config, Console, Effect, FileSystem, Path, Schema } from 'effect';

import { run } from './shell.ts';

/** The command that is compared, and how often each place runs it. */
export const COMPARED = { command: 'verse', runs: 500 };
/** How far apart the least instructions of the two places may be: of that many
 *  runs they still differ a little, from one process to the next. */
const WIDTH = 0.01;
/** The part of a place's runs that makes a reading a common one. */
const COMMON = 0.05;

/** What run.ts --place writes. */
export const Readings = Schema.fromJsonString(
  Schema.Struct({
    shipped: Schema.Array(Schema.Struct({ instructions: Schema.Finite })),
    counted: Schema.Array(Schema.Struct({ allocations: Schema.Finite, allocated: Schema.Finite })),
  }),
);

class Depends extends Schema.TaggedError<Depends>()('Depends', { said: Schema.String }) {
  override get message() {
    return `the bench's numbers depend on where it runs: ${this.said}`;
  }
}

/** The files the bench is made of, besides the packages. */
const PARTS = ['bench', 'ergo', 'ergo-toolchain.json', 'package.json', 'tsconfig.json'];
/** What they import that no program is built from. */
const LINKED = ['node_modules', 'packages', 'parity'];

const summary = ({ shipped, counted }: typeof Readings.Type) => {
  const seen = Arr.groupBy(
    counted.map((each) => `${each.allocations} allocations of ${each.allocated} bytes`),
    (each) => each,
  );
  const common = Object.keys(seen).filter(
    (each) => (seen[each]?.length ?? 0) >= COMMON * counted.length,
  );
  return {
    instructions: Math.min(...shipped.map((each) => each.instructions)),
    seen: new Set(Object.keys(seen)),
    common: common.toSorted(),
  };
};

/** Fails unless one command costs the same from a checkout at a short path and
 *  from one 200 bytes longer, there with a longer PATH and TMPDIR and with more
 *  variables. Each checkout builds the programs for itself.
 *
 *  Go's runtime allocates a few objects more or less from run to run, so no one
 *  run and no least one is the number. The readings that are common at one place
 *  must be there at the other, byte for byte. A longer path moves them all. */
export const samePlace = Effect.fn('samePlace')(function* (root: string, ergo: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const top = yield* fs.makeTempDirectoryScoped({
    directory: '/private/tmp',
    prefix: 'manna-place-',
  });
  const read = Effect.fnUntraced(function* (name: string, env: Readonly<Record<string, string>>) {
    const cwd = path.join(top, name);
    yield* fs.makeDirectory(cwd);
    yield* Effect.forEach(PARTS, (part) =>
      run(['cp', '-cR', path.join(root, part), path.join(cwd, part)], { cwd: root }),
    );
    yield* Effect.forEach(LINKED, (part) =>
      fs.symlink(path.join(root, part), path.join(cwd, part)),
    );
    const to = path.join(top, `${name.slice(0, 1)}.json`);
    yield* run([process.execPath, 'bench/run.ts', `--place=${to}`], {
      cwd,
      env: { ERGO: ergo, ...env },
    });
    return summary(yield* Schema.decodeEffect(Readings)(yield* fs.readFileString(to)));
  });

  const temporary = path.join(top, 't'.repeat(200));
  yield* fs.makeDirectory(temporary);
  const near = yield* read('s', {});
  const far = yield* read('l'.repeat(201), {
    PATH: [yield* Config.String('PATH'), '/nonexistent/'.padEnd(200, 'p')].join(':'),
    TMPDIR: temporary,
    MANNA_PLACE_ONE: '1'.repeat(4000),
    MANNA_PLACE_TWO: '2',
  });
  const apart = Math.abs(far.instructions / near.instructions - 1);
  const instructions = `${near.instructions} and ${far.instructions} instructions`;
  const same =
    near.common.length > 0 &&
    near.common.every((each) => far.seen.has(each)) &&
    far.common.every((each) => near.seen.has(each));
  if (!same || apart > WIDTH) {
    const said = `${instructions}; ${near.common.join(', ')} and ${far.common.join(', ')}`;
    return yield* Depends.make({ said });
  }
  yield* Console.log(
    `bench: ${COMPARED.command} from a short place and a long one: ${instructions}, ${near.common[0]}`,
  );
}, Effect.scoped);
