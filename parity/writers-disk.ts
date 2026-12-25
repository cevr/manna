#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Console, Effect, Equal, Fiber, Option, Path, Random, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';

import { binaryFlag, seedFlag } from './flags.ts';
import { root } from './world.ts';
import {
  chance,
  type Disk,
  documentOf,
  type Form,
  FORMS,
  LESSON_FORMS,
  median,
  type Mishap,
  type Strike,
  type World,
  worldOf,
} from './writers-world.ts';

/** A law that the candidate broke, and where. */
class WritersDiffer extends Schema.TaggedError<WritersDiffer>()('WritersDiffer', {
  broken: Schema.Array(Schema.String),
}) {
  override get message() {
    return [...this.broken, `WRITERS EXIT: 1 (${this.broken.length} broken)`].join('\n');
  }
}

/** The program that is judged and the TypeScript binary, each in its world. */
interface Both {
  readonly candidate: World;
  readonly original: World;
  readonly forms: ReadonlyArray<Form>;
}

const NAME = 'light.md';

const startOf = (form: Form, name: string, bytes: number): Disk => {
  const notes: string[] = [];
  if (form.noted) notes.push('p1');
  return { documents: { [name]: documentOf(form, bytes) }, notes };
};

const nameOf = (letter: string, bytes: number) => {
  const wide = new TextEncoder().encode(letter).length;
  const free = bytes - 3;
  return `${letter.repeat(Math.floor(free / wide))}${'a'.repeat(free % wide)}.md`;
};

const NAMES = [200, 240, 242, 243, 250, 255].flatMap((bytes) =>
  ['n', '光'].map((letter) => ({
    what: `${bytes} bytes of ${letter}`,
    name: nameOf(letter, bytes),
  })),
);

/** Law 1: a document of any name that a disk takes is written, and one note is
 *  made of it, when a form runs twice. */
const names = Effect.fn('names')(function* ({ candidate, original, forms }: Both) {
  const broken: string[] = [];
  let held = 0;
  for (const form of forms) {
    for (const { what, name } of NAMES) {
      const twice = Effect.fn('twice')(function* (world: World) {
        yield* world.reset(startOf(form, name, 200));
        const first = yield* world.run(form, name);
        const once = yield* world.disk;
        const second = yield* world.run(form, name);
        return { codes: [first.code, second.code], once, twice: yield* world.disk };
      });
      const ours = yield* twice(candidate);
      const theirs = yield* twice(original);
      if (Equal.equals(ours, theirs)) held += 1;
      else {
        const told = (it: typeof ours) =>
          `exits ${it.codes.join(' ')}, ${it.twice.notes.length} notes`;
        broken.push(`names: ${form.name}, ${what}: ${told(ours)}; original ${told(theirs)}`);
      }
    }
  }
  yield* Console.log(`names: ${held} of ${forms.length * NAMES.length} equal`);
  return broken;
});

/** Law 1, for output that nobody reads (`manna export … | head -1`): the id of
 *  the note is saved all the same. */
const unread = Effect.fn('unread')(function* ({ candidate, original, forms }: Both) {
  const broken: string[] = [];
  for (const form of forms) {
    const twice = Effect.fn('twice')(function* (world: World) {
      yield* world.reset(startOf(form, NAME, 200));
      const first = yield* world.run(form, NAME, { unread: true });
      const second = yield* world.run(form, NAME, { unread: true });
      return { codes: [first.code, second.code], disk: yield* world.disk };
    });
    const ours = yield* twice(candidate);
    const theirs = yield* twice(original);
    if (Equal.equals(ours, theirs)) continue;
    const told = (it: typeof ours) => `exits ${it.codes.join(' ')}, ${it.disk.notes.length} notes`;
    broken.push(`unread: ${form.name}: ${told(ours)}; original ${told(theirs)}`);
  }
  yield* Console.log(`unread: ${forms.length - broken.length} of ${forms.length} equal`);
  return broken;
});

/** Dresses the document in all that a file has besides its text: an old creation
 *  date, a mode, a group, an access list, Finder's tags and flags, an attribute
 *  of one's own, the hidden flag, a second hard link and a symbolic link. */
const DRESS = `cd "$1" && touch -t 202001020304 "$2" && chmod 640 "$2" && chgrp 12 "$2"
chmod +a 'everyone allow readattr' "$2"
xattr -w com.apple.metadata:_kMDItemUserTags '("Red\\n6")' "$2"
xattr -wx com.apple.FinderInfo 0000000000000000000C00000000000000000000000000000000000000000000 "$2"
xattr -w org.example.own mine "$2"
ln "$2" ../hard.md; mkdir ../kept; [ "$3" = link ] && mv "$2" ../kept/real.md && ln -s ../kept/real.md "$2"
chflags -L hidden "$2"; stat -L -f %i "$2"`;

const WORN = `cd "$1"; stat -L -f '%FB %Sp %u %g %Sf %l' "$2"; stat -f '%HT' "$2"; ls -leL "$2" | tail -n +2
[ "$(stat -L -f %i "$2")" = "$3" ] && echo 'the same file'
xattr -lx "$2"; cmp "$2" ../hard.md && echo 'the hard link has the text'; readlink "$2"; ls -a . ../kept`;

/** Law 2: whatever a file has besides its text is there after a write. */
const metadata = Effect.fn('metadata')(function* ({ candidate, original, forms }: Both) {
  const broken: string[] = [];
  let held = 0;
  const kinds = ['file', 'link'] as const;
  for (const form of forms) {
    for (const kind of kinds) {
      const worn = Effect.fn('worn')(function* (world: World) {
        yield* world.shell('rm -rf cli/outputs/hard.md cli/outputs/kept');
        yield* world.reset(startOf(form, NAME, 200));
        const inode = (yield* world.shell(DRESS, world.content, NAME, kind)).trim();
        const before = yield* world.shell(WORN, world.content, NAME, inode);
        const { code } = yield* world.run(form, NAME);
        const after = yield* world.shell(WORN, world.content, NAME, inode);
        return { code, before, after, written: (yield* world.disk).documents };
      });
      const ours = yield* worn(candidate);
      const theirs = yield* worn(original);
      const kept = Equal.equals([ours.code, ours.written], [theirs.code, theirs.written]);
      const dressed = ours.before.includes('org.example.own') && ours.before.includes('hidden');
      if (dressed && kept && ours.after === ours.before && theirs.after === theirs.before)
        held += 1;
      else {
        const lost = ours.before
          .split('\n')
          .filter((line) => !ours.after.split('\n').includes(line));
        broken.push(
          `metadata: ${form.name}, ${kind}: lost ${lost.map((line) => line.trim()).join(' | ')}`,
        );
      }
    }
  }
  yield* Console.log(`metadata: ${held} of ${forms.length * kinds.length} equal`);
  return broken;
});

/** What stopped runs left. */
interface Left {
  readonly runs: number;
  readonly stray: number;
  readonly old: number;
  readonly written: number;
  readonly empty: number;
  readonly torn: number;
  readonly unsaved: number;
}
const NONE: Left = { runs: 0, stray: 0, old: 0, written: 0, empty: 0, torn: 0, unsaved: 0 };
const plus = (a: Left, b: Left): Left => ({
  runs: a.runs + b.runs,
  stray: a.stray + b.stray,
  old: a.old + b.old,
  written: a.written + b.written,
  empty: a.empty + b.empty,
  torn: a.torn + b.torn,
  unsaved: a.unsaved + b.unsaved,
});
const told = (left: Left) =>
  `${left.runs} stopped: ${left.old} old, ${left.written} new, ${left.empty} empty, ${left.torn} torn, ${left.stray} with a stray file, ${left.unsaved} with a note whose id is not saved`;

/** The text of the document after a whole run is the one new text there is. */
const judged = (form: Form, before: Disk, whole: Disk, after: Disk): Left => {
  const text = after.documents[NAME];
  const old = text === before.documents[NAME];
  const written = text === whole.documents[NAME];
  const made = form.makes && after.notes.length > before.notes.length;
  return {
    runs: 1,
    stray: Number(Object.keys(after.documents).length > 1),
    old: Number(old),
    written: Number(written),
    empty: Number(text === ''),
    torn: Number(!old && !written && text !== ''),
    unsaved: Number(made && !written),
  };
};

/** Runs a form, stops it, and says what is left; the next run of the same line
 *  leaves the files and notes that the original leaves from the same disk. */
const stopped = Effect.fn('stopped')(function* (
  world: World,
  oracle: Option.Option<World>,
  form: Form,
  start: Disk,
  strike: Strike,
) {
  yield* world.reset(start);
  yield* world.run(form, NAME, { strike });
  yield* world.settle;
  const after = yield* world.disk;
  if (Option.isNone(oracle)) return { after, again: Option.none<string>() };
  yield* world.reset(after);
  yield* oracle.value.reset(after);
  yield* world.run(form, NAME);
  yield* oracle.value.run(form, NAME);
  const [ours, theirs] = [yield* world.disk, yield* oracle.value.disk];
  if (Equal.equals(ours, theirs)) return { after, again: Option.none<string>() };
  return {
    after,
    again: Option.some(`${ours.notes.length} notes, original ${theirs.notes.length}`),
  };
});

const WINDOW = 0.03;

/** Runs of a form that are stopped at so many points: of a whole run, or within
 *  30 ms of the note. */
interface Campaign {
  readonly form: Form;
  readonly signal: Strike['signal'];
  readonly from: Strike['from'];
  readonly count: number;
  readonly bytes: number;
}

const campaigns = (forms: ReadonlyArray<Form>): ReadonlyArray<Campaign> =>
  forms.flatMap((form) => {
    const signals = ['SIGINT', 'SIGKILL'] as const;
    const whole = signals.map((signal): Campaign => ({
      form,
      signal,
      from: 'start',
      count: 40,
      bytes: 2000,
    }));
    if (!form.makes) return whole;
    return [
      ...whole,
      ...signals.map((signal): Campaign => ({
        form,
        signal,
        from: 'note',
        count: 20,
        bytes: 450_000,
      })),
    ];
  });

/** What a campaign left of a program, and where the next run was not the
 *  oracle's. */
const campaign = Effect.fn('campaign')(function* (
  { form, signal, from, count, bytes }: Campaign,
  world: World,
  oracle: Option.Option<World>,
) {
  const start = startOf(form, NAME, bytes);
  const runs = yield* Effect.forEach(Arr.range(1, 5), () =>
    Effect.andThen(world.reset(start), world.run(form, NAME)),
  );
  const whole = yield* world.disk;
  let span = WINDOW;
  if (from === 'start') span = median(runs.map(({ took }) => took)) / 1000;
  let left = NONE;
  const reruns: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const strike = { signal, from, after: (yield* chance) * span };
    const { after, again } = yield* stopped(world, oracle, form, start, strike);
    left = plus(left, judged(form, start, whole, after));
    if (Option.isSome(again)) {
      reruns.push(`rerun: ${form.name}, ${signal} from the ${from}: ${again.value}`);
    }
  }
  return { left, reruns };
});

const faults = (where: string, signal: Strike['signal'], ours: Left): ReadonlyArray<string> => [
  ...[`${where}: ${ours.stray} left a stray file`].filter(() => ours.stray > 0),
  ...[`${where}: ${ours.empty} empty`].filter(() => ours.empty > 0),
  ...[`${where}: ${ours.torn} torn`].filter(() => ours.torn > 0),
  ...[`${where}: ${ours.unsaved} ids not saved`].filter(
    () => signal === 'SIGINT' && ours.unsaved > 0,
  ),
];

/** How many more notes without an id the candidate may have than the original,
 *  of the kills at random points near the note. */
const LUCK = 3;

/** Laws 3 and 4: what a run that is stopped leaves, and what the next one makes
 *  of that. An interrupt never leaves a note without its id. A kill from the
 *  start is told and not judged: its points are a share of each program's own
 *  time, and most of the port's is the script; `window` compares the two in
 *  milliseconds. */
const interrupted = Effect.fn('interrupted')(function* ({ candidate, original, forms }: Both) {
  const broken: string[] = [];
  let [ours, theirs, oursNear, theirsNear] = [NONE, NONE, NONE, NONE];
  for (const each of campaigns(forms)) {
    const { left: their } = yield* campaign(each, original, Option.none());
    const { left: our, reruns } = yield* campaign(each, candidate, Option.some(original));
    const where = `${each.form.name}, ${each.signal} from the ${each.from}`;
    yield* Console.log(`${where}\n  original  ${told(their)}\n  candidate ${told(our)}`);
    broken.push(...reruns, ...faults(`interrupted: ${where}`, each.signal, our));
    ours = plus(ours, our);
    theirs = plus(theirs, their);
    if (each.signal === 'SIGKILL' && each.from === 'note') {
      oursNear = plus(oursNear, our);
      theirsNear = plus(theirsNear, their);
    }
  }
  yield* Console.log(
    [
      `interrupted, original:  ${told(theirs)}`,
      `interrupted, candidate: ${told(ours)}`,
      `killed near the note, original:  ${told(theirsNear)}`,
      `killed near the note, candidate: ${told(oursNear)}`,
      `rerun: ${ours.runs} compared with the original's from the same disk`,
    ].join('\n'),
  );
  if (oursNear.unsaved > theirsNear.unsaved + LUCK) {
    broken.push(`interrupted: ${oursNear.unsaved} ids not saved near the note`);
  }
  return broken;
});

/** How long a program that is killed has a note, or a script that makes one,
 *  without the id on the disk: from the start of the first script, and from the
 *  last note, to the last change of the document; the medians of 20 runs. No
 *  program can close this window, so the candidate's is to be no longer than the
 *  original's, but for the millisecond that two medians of one program differ
 *  by. */
const window = Effect.fn('window')(function* ({ candidate, original, forms }: Both) {
  const broken: string[] = [];
  for (const form of forms.filter(({ makes }) => makes)) {
    const start = startOf(form, NAME, 450_000);
    const open = Effect.fn('open')(function* (world: World) {
      yield* world.reset(start);
      yield* world.run(form, NAME);
      const times = yield* world.shell(
        'stat -f %Fc "$1" "$2" "$3"',
        `${world.home}/asked`,
        `${world.home}/made`,
        `${world.content}/${NAME}`,
      );
      const [asked = 0, note = 0, written = 0] = times.trim().split('\n').map(Number);
      return { script: (written - asked) * 1000, note: (written - note) * 1000 };
    });
    const spans = yield* Effect.forEach(Arr.range(1, 20), () =>
      Effect.all({ theirs: open(original), ours: open(candidate) }),
    );
    const middle = (of: 'theirs' | 'ours') => ({
      script: median(spans.map((span) => span[of].script)),
      note: median(spans.map((span) => span[of].note)),
    });
    const [theirs, ours] = [middle('theirs'), middle('ours')];
    for (const from of ['script', 'note'] as const) {
      const both = `${ours[from].toFixed(2)} ms, original ${theirs[from].toFixed(2)} ms`;
      yield* Console.log(`window: ${form.name}, from the ${from}: ${both}`);
      if (ours[from] > theirs[from] + 1) {
        broken.push(`window: ${form.name}, from the ${from}: ${both}: it is longer`);
      }
    }
  }
  return broken;
});

/** Looks at a document's size, over and over, until it is told to stop, and
 *  says how many times it looked and how many times there was nothing. */
const WATCHER = `rm -f "$2"
exec perl -e 'my ($document, $done, $looks, $empty) = (@ARGV, 0, 0);
open my $on, ">", "$done.on"; close $on;
my $end = time + 30;
until (-e $done || time > $end) { for (1 .. 200) { $looks += 1; my $size = -s $document; $empty += 1 if -e _ && !$size } }
print "$looks $empty"' "$1" "$2"`;

/** While a document is written over, nobody finds it empty: a run that is
 *  killed at any moment leaves words in it. */
const emptied = Effect.fn('emptied')(function* ({ candidate, original, forms }: Both) {
  const broken: string[] = [];
  for (const form of forms) {
    const start = startOf(form, NAME, 450_000);
    const watched = Effect.fn('watched')(function* (world: World) {
      const done = `${world.dir}/watched`;
      let sum = { looks: 0, empty: 0 };
      for (let i = 0; i < 10; i += 1) {
        yield* world.reset(start);
        yield* world.shell('rm -f "$1.on"', done);
        const watcher = yield* Effect.forkChild(
          world.shell(WATCHER, `${world.content}/${NAME}`, done),
        );
        yield* world.shell('until test -e "$1.on"; do sleep 0.01; done', done);
        yield* world.run(form, NAME);
        yield* world.shell(': > "$1"', done);
        const [looks = 0, empty = 0] = (yield* Fiber.join(watcher)).split(' ').map(Number);
        sum = { looks: sum.looks + looks, empty: sum.empty + empty };
      }
      return sum;
    });
    const [theirs, ours] = [yield* watched(original), yield* watched(candidate)];
    const line = `emptied: ${form.name}: ${ours.empty} of ${ours.looks} looks, original ${theirs.empty} of ${theirs.looks}`;
    yield* Console.log(line);
    if (ours.empty > 0 || ours.looks < 1000) broken.push(line);
  }
  return broken;
});

/** What a run left, and how it ended. */
const outcome = Effect.fn('outcome')(function* (
  world: World,
  form: Form,
  name: string,
  mishap: Mishap,
) {
  const { code } = yield* world.run(form, name, mishap);
  return {
    code,
    modes: yield* world.shell('ls -l "$1" | cut -c1-10', world.content),
    ...(yield* world.disk),
  };
});
type Outcome = Effect.Success<ReturnType<typeof outcome>>;

const outcomeTold = ({ code, documents, notes }: Outcome) => {
  const texts = Object.values(documents).map((text) => `${text.length} bytes`);
  return `exit ${code}, ${notes.length} notes, ${texts.join(' and ') || 'no document'}`;
};

/** A document that is taken away while Notes works on it: at every step of the
 *  first script and, with `--split`, of the last. Then what a link names is
 *  taken, and then the folder. */
const vanished = Effect.fn('vanished')(function* ({ candidate, original, forms }: Both) {
  const broken: string[] = [];
  let held = 0;
  let total = 0;
  for (const form of forms) {
    const name = form.document ?? NAME;
    const turns = [1];
    if (form.name === 'export --split') turns.push(2);
    const whens = turns.flatMap((turn) =>
      ['asked', 'made', 'answered'].map((at) => `${at} ${turn}`),
    );
    const cases = [
      ...whens.map((when) => ({ what: 'file', when, runs: 20 })),
      { what: 'link', when: 'made 1', runs: 3 },
      { what: 'folder', when: 'made 1', runs: 3 },
    ];
    for (const { what, when, runs } of cases) {
      const once = Effect.fn('once')(function* (world: World) {
        yield* world.reset(startOf(form, name, 200));
        const gone = yield* world.shell(
          `cd "$1" && case $3 in
file) printf %s "$1/$2" ;;
folder) printf %s "$1" ;;
link) mkdir -p ../kept && mv -f "$2" ../kept/real.md && ln -s ../kept/real.md "$2" && printf %s "$1/../kept/real.md" ;;
esac`,
          world.content,
          name,
          what,
        );
        return yield* outcome(world, form, name, { vanish: `${when} ${gone}` });
      });
      let equal = 0;
      let told = '';
      for (let i = 0; i < runs; i += 1) {
        const [ours, theirs] = [yield* once(candidate), yield* once(original)];
        if (Equal.equals(ours, theirs)) equal += 1;
        else told = `${outcomeTold(ours)}; original ${outcomeTold(theirs)}`;
      }
      held += equal;
      total += runs;
      if (equal < runs) {
        broken.push(`vanished: ${form.name}, ${what}, ${when}: ${equal} of ${runs} equal: ${told}`);
      }
    }
  }
  yield* Console.log(`vanished: ${held} of ${total} equal`);
  return broken;
});

/** Sizes of a document, in bytes, and of the most that a file may have, in
 *  kilobytes. Notes takes no text of megabytes. */
const LIMITS = [
  { bytes: 2000, limit: 1 },
  { bytes: 100_000, limit: 0 },
  { bytes: 100_000, limit: 20 },
  { bytes: 5_000_000, limit: 20 },
  { bytes: 5_000_000, limit: 3000 },
];

/** A write that the system stops part of the way leaves what the original's
 *  leaves. */
const cut = Effect.fn('cut')(function* ({ candidate, original, forms }: Both) {
  const broken: string[] = [];
  let held = 0;
  let total = 0;
  for (const form of forms) {
    const name = form.document ?? NAME;
    for (const { bytes, limit } of LIMITS.filter((each) => !form.makes || each.bytes < 1_000_000)) {
      const once = Effect.fn('once')(function* (world: World) {
        yield* world.reset(startOf(form, name, bytes));
        return yield* outcome(world, form, name, { limit });
      });
      for (let i = 0; i < 6; i += 1) {
        const [ours, theirs] = [yield* once(candidate), yield* once(original)];
        total += 1;
        if (Equal.equals(ours, theirs)) held += 1;
        else if (i === 0) {
          broken.push(
            `cut: ${form.name}, ${bytes} bytes, ${limit} KB: ${outcomeTold(ours)}; original ${outcomeTold(theirs)}`,
          );
        }
      }
    }
  }
  yield* Console.log(`cut: ${held} of ${total} equal`);
  return broken;
});

const LAWS = { names, unread, metadata, vanished, cut, emptied, window, interrupted };

/** The laws of the write itself, which hold the lessons of `sabbath-school` too. */
const OF_THE_WRITE = new Set(['vanished', 'cut']);

const lawFlag = Flag.Literals('law', [
  'all',
  'names',
  'unread',
  'metadata',
  'vanished',
  'cut',
  'emptied',
  'window',
  'interrupted',
]).pipe(Flag.withDefault('all'));

const formFlag = Flag.Literals('form', [
  'all',
  ...[...FORMS, ...LESSON_FORMS].map(({ name }) => name),
]).pipe(Flag.withDefault('all'));

const originalFlag = Flag.String('original').pipe(Flag.withDefault('packages/cli/bin/manna'));

/** What the commands that write documents leave on the disk, beside what the
 *  TypeScript binary leaves from the same start. */
Command.make(
  'writers-disk',
  { binary: binaryFlag, original: originalFlag, law: lawFlag, form: formFlag, seed: seedFlag },
  ({ binary, original, law, form, seed }) =>
    Effect.gen(function* () {
      const path = yield* Path.Path;
      const base = yield* root;
      const both: Both = {
        candidate: yield* worldOf(path.resolve(base, binary)),
        original: yield* worldOf(path.resolve(base, original)),
        forms: FORMS.filter(({ name }) => form === 'all' || form === name),
      };
      const every = [...FORMS, ...LESSON_FORMS].filter(
        ({ name }) => form === 'all' || form === name,
      );
      const broken: string[] = [];
      for (const [name, holds] of Object.entries(LAWS)) {
        if (law === 'all' || law === name) {
          let forms = both.forms;
          if (OF_THE_WRITE.has(name)) forms = every;
          broken.push(...(yield* holds({ ...both, forms })));
        }
      }
      if (broken.length > 0) return yield* WritersDiffer.make({ broken });
      yield* Console.log(`WRITERS EXIT: 0 (${law}, seed ${seed})`);
    }).pipe(Effect.scoped, Random.withSeed(seed)),
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
