# Manna

A monorepo for Bible study tools: the `manna` CLI, EGW search, and narrated
explainer films.

**Goals:** before planning a new ask, or when two asks compete, read `GOALS.md`: name the outcome the ask moves and the guard it could break.

## Project Structure

```
manna/
├── apps/
│   ├── animations/     # Narrated storybook explainer films (@manna/animations, built on @manna/film)
│   ├── chart1844/      # The page that draws the 1843/1844 reckonings of @manna/reckonings (Solid 2; opens on the story, a chapter a screen from before the earth to 1844 and the events to come, the chart lighting each; the chart itself a tap away, where scroll travels the 6000 years; WebGPU→WebGL2→2D) (@manna/chart1844)
│   ├── course/         # The prophecy and history site: lessons, notes and the nine old books, every chapter exported from the corpus into content/books/ (`export-books`), each with its backlinks, one with questions to mark, and under /workshop the work on the course; compiled from the records in content/ and held to laws (Solid 2, static) (@manna/course)
│   ├── egw-search/     # EGW search: Solid 2 page over an Effect HttpApi server (@manna/egw-search; Alchemy → Cloudflare, egw.cvr.im)
│   ├── firsttheblade/  # The First the Blade site: Solid 2 prerender behind an Effect Worker (@manna/firsttheblade; Alchemy → Cloudflare)
│   ├── heartseed/      # Heartseed: Scripture memory on One (React 19.3, React Native 0.88) for iOS first (@manna/heartseed)
│   ├── hymnal/         # The hymnal app: One 2.22 (React 19.3, React Native 0.88) for iOS, Android and web (@manna/hymnal-app)
│   └── selah/          # Native macOS Scripture memorization (@manna/selah; SwiftUI, FSRS)
├── packages/
│   ├── core/           # Shared business logic: corpora, search, study data (@manna/core)
│   ├── cli/            # The `manna` CLI (@manna/cli)
│   ├── film/           # The film engine, tools and lab (@manna/film)
│   ├── hymnal/         # Hymn chords read from MIDI, and the compiled SDA Hymnal (1985) the app reads (@manna/hymnal; schema at @manna/hymnal/hymn)
│   ├── atom-solid/     # Solid 2 bindings for Effect atoms (@manna/atom-solid, used by the film lab and egw-search)
│   ├── url-state/      # Typed URL state: Effect Schema codecs, a Location service, an atom binding (@manna/url-state)
│   ├── ui/             # Base UI's unstyled parts ported to Solid 2 (@manna/ui; browser tests via its test:browser)
│   ├── reckonings/     # The 1843/1844 reckonings: source-checked data, its sources and laws, the tour's stops and the texts of ours the owner approves (@manna/reckonings; an app imports only its exports)
│   ├── sim/            # The simulator driver an app's `sim` script runs, the app given as data (@manna/sim; the hymnal's is apps/hymnal/scripts/sim-app.ts)
│   └── scripts/        # Corpus compilers and repo tooling (@manna/scripts)
```

## Package Manager

This project uses **Bun** as its package manager and runtime.

## Key Commands

```bash
bun install                    # Install dependencies
bun run typecheck              # Type check all packages
bun run fmt                    # Format code with oxfmt
bun run gate                   # The feedback cycle: oxlint (deterministic rules) + every workspace's unit tests, turbo-cached
bun run test:slow              # Typecheck, builds, slow tests, browser and built-page checks, full lint, e2e; by hand and before deploys
bun run lint                   # The full lint: oxlint's deterministic rules over every file; a reviewer runs it too
bun run lint:judged            # By hand only, called by nothing: the lint plus the judged rules, which ask a paid model; --review reads their stored answers alone (no key, no model call, no write)
bun run test:perf              # The CLI's performance budgets (local only; reads packages/core/data/bible.db)
bun run test:budget [<ws>…]    # Each unit-test task alone under 1 s (each @manna/film part 1.1 s), no total (local only)
bun run test:reads             # Each file, module and native library a unit-test task's bun processes open is one that cached task hashes (in test:slow)
bun run --filter @manna/selah gate  # Native Swift gate on macOS (also in test:slow)
```

## The gate is the feedback cycle

The local gate verifies a change; CI does not (owner, 2026-10-19: "CI is not a verification tool for us"). Agents never check or wait on CI, and never fix a test only CI sees red; this overrides the global "CI red: fix til green".

- **`bun run gate`** asks one thing: did the change break something plain? It runs oxlint's deterministic rules, the lessons ledger's check (`docs/lessons.md` against the files its guards name), the env pass-through check (`packages/scripts/src/env-pass.ts`: each variable a test, or a module its task preloads, reads is one turbo hands the task that runs it), the embedded pioneer list's check (`scripts/ergo-pioneers.ts` with `--check`: `ergo/pioneers/line.tsv` is what `books.json` gives) and every workspace's unit tests (`*.test.*`, not `*.slow.test.*`), turbo-cached on each workspace's inputs, and prints its wall time. Its tests run a third of the cores' count of tasks at once, and a test process alive past 60 s ends them with 124, named (`packages/scripts/src/gate-tests/bound.ts`). Warm, it takes about a second. A workspace's unit-test tasks are the tasks the gate's turbo `test` runs in it: its `test`, or each part of one whose tests are cut into parts (`@manna/film`'s `test:lab`, `test:tools` and `test:engine`, `packages/film/README.md`; `@manna/hymnal-app`'s `test:search`, `test:find`, `test:home`, `test:tempo`, `test:player`, `test:bar`, `test:reader`, `test:seek`, `test:follow`, `test:hymns`, `test:tuner`, `test:settings`, `test:rest`, `test:infra` and `test:one3`, `apps/hymnal/README.md`; `@manna/sim`'s `test:host` and `test:drive`, `packages/sim/README.md`; `@manna/chart1844`'s `test:page`, `test:sheet`, `test:stops` and `test:url`, `apps/chart1844/README.md`; `@manna/reckonings`'s `test:law`, `test:sky`, `test:lives`, `test:history`, `test:line`, `test:records` and `test:stops`, `packages/reckonings/README.md`; `@manna/course`'s `test:law`, `test:scripts`, `test:guides`, `test:study`, `test:site`, `test:written`, `test:page`, `test:garden`, `test:change`, `test:plan`, `test:notes`, `test:copy`, `test:books` and `test:reader`, `apps/course/README.md`; `@manna/heartseed`'s parts, listed in `apps/heartseed/README.md`). `bun run test --filter=<workspace>` at the root runs every part of one workspace (`bun run --cwd ../.. test --filter=<workspace>` from its folder). Each task stays under 1 s alone, each `@manna/film` part under 1.1 s (`bun run test:budget`). Run it between units and once at a unit's merge.
- **Pre-commit** (`lefthook.yml`) runs `oxlint --fix` and `oxfmt` on the staged files, then an incremental typecheck of the workspaces the staged files lie in, then the lessons ledger's check on every commit.
- **`bun run test:slow`** runs the rest: every typecheck and build, each workspace's `*.slow.test.*` files, browser and built-page checks, Selah's native gate, the full lint, the format check and the dead exports. A task of its turbo run alive past 60 minutes is a hang: a watchdog names it (`test:slow: <workspace>#<task> alive past 60 min`), ends it, runs the tasks after it, and the suite fails (`packages/scripts/src/slow-tasks.ts`; the number is `SLOW_TASK_BOUND_MS` in `packages/scripts/src/gate-tests/bound.ts`). Run it by hand, and before a deploy: each workspace's deploy runs its own `test:slow` first.

A mistake found once becomes a guard only when the guard is cheap: an oxlint rule in `.oxlintrc.json` or a unit test, else a skill line. The lessons ledger, `docs/lessons.md` and one file per new entry, `docs/lessons/<id>.md` (so parallel units' entries never conflict), records each guard, and its test holds each guard to what its file holds. A reviewer gives each finding its guard class and its cheapest guard; a finding with no cheap guard is classed `none` and needs no entry. `bun run merge-audit --review <file>` is an optional check of a unit's reviews against the ledger. How to add a guard: `packages/film/README.md`, **A mistake found once** and **Judged rules**. The film e2e is a tool a unit runs by hand, not a check of the gate.

## Workspaces

- Work on `main` directly, unless the work runs in parallel with other work.
- **Parallel work:** each unit gets its own workspace.
  - On the workbox, the warm source is `/workspaces/bible-tools`. Run `workrift create <branch>` inside it. Run `workrift deps` when `bun.lock` changed. After the merge, run `workrift remove <path>`. `workrift prune --dry-run` lists stale ones; run it before any `git status` inside a rift, which marks the rift recent.
  - On the laptop, run `rift create --name <name> --copy-all ~/Developer/personal/manna`.
- **The film e2e** (`bun run test:e2e`) is heavy, and two at once on one machine time each other out. Check a change with `bun run test:e2e:check --base <log>`, unwrapped: it takes the host's e2e lock itself (`lockf -k /tmp/manna-e2e.lock`), so parallel workspaces queue, waits for the load to fall to the core count, reruns every failure alone three times, and writes `<log>.verdict.md`, each failure classed unit-caused, unresolved, green-alone or base; base only when the base's own check saw it red alone too (`packages/film/README.md`). A bare `bun run test:e2e` takes no lock.
- **Red first** (optional tool): `bun run redfirst <base>` runs the test files a branch added or changed against the base's product sources, in a scratch worktree of the base, and names every new or changed case that passes there (`redfirst green on base: <file>:<line> <name>`): a test its defect cannot fail. Use it when a test's value is in doubt. It installs and runs twice, so it is never a hook.
- **Comments:** Code carries no line or block comments other than tool directives (a suppression with its `--` reason, `@ts-expect-error`) (`effect/noComments`). A `/** */` doc comment directly above a declaration or member says what it does now and why; any other fact a reader needs lives in a name, a test or a doc. History told in words (what it used to do, which pass changed it) is a finding.
- **Doc lines** (optional tool): `bun run doc-lines <base>` prints every line of the docs the docs test reads that names a file `<base>...HEAD` changed (`doc-lines <doc>:<line> <file>: <the line>`), read by the docs test's own anchor reader. A sentence's claim goes stale with no name in it changing, so the docs test cannot see it; use the list to find the lines a change may have made untrue.
- **One gate at merge:** before a unit's fast-forward, run `bun run gate` once at its head in the merge worktree. The merge log carries its last line. Each commit's own pre-commit typecheck covers the workspaces it touched.
- **Renders:** a workspace's renders are found through `out/<film>/catalogue.json`. Moving render files without their catalogue records loses them.

## Runtime observability

The EGW search dev servers run through Agent Tail and keep one plain-text
session in `tmp/logs/`. `tmp/logs/latest` points at the active session.

```bash
bun run dev:egw-search         # web.log + api.log
bun run logs                   # last 200 lines from the active session
bun run logs:errors            # scan the active session for likely failures
bun run logs:follow            # follow every log in the active session
```

Before opening DevTools or adding temporary diagnostics, inspect
`tmp/logs/latest/combined.log` and run `bun run logs:errors`. Effect-native code
uses `Effect.log*` with stable event names and inline `key=value` context. Host
boundaries use one line per event in the form `[area] action key=value`. Never
log credentials, tokens, or private reading/note content. Do not introduce a
second development log directory or transport.

## Verifying an app

To run an app and check a change in it as its user does, use its verify
skill: the First the Blade site is `.claude/skills/verify-firsttheblade`
(launch, doctor, drive, proof); the hymnal, on its iOS simulator or the web,
is `.claude/skills/verify-hymnal`; Heartseed, on its iOS simulator, is
`.claude/skills/verify-heartseed`.

<!-- effect-solutions:start -->

## Web UI

New web UI loads the `ui`, `composition-patterns`, `react` (read as Solid), `effect` and `graphical-ui` skills, is built with Solid 2 and effect-machine, and reuses `@manna/atom-solid`, `@manna/url-state` and `@manna/ui` as egw-search does. The exception is `apps/hymnal`: it is React on One (React Native and web from one tree), with Effect atoms through `@effect/atom-react` (owner, 2026-10-17).

## Effect Best Practices

**Before implementing Effect features**, run `effect-solutions list` and read
the relevant guide.

Topics include: services and layers, data modeling, error handling,
configuration, testing, HTTP clients, CLIs, observability, and project
structure.

**Effect Source Reference:** Use the `repo-explorer` skill to explore the Effect
repository for real implementations when docs aren't enough.

<!-- effect-solutions:end -->

## Architecture

The project uses Effect's dependency injection pattern:

- **Services** defined with `Context.Service` in `@manna/core`
- **Adapters** provide platform-specific implementations. Bun is the only
  host: core's adapters are the `*-bun.ts` files and `src/platform-bun/`, and
  oxlint keeps `bun:*` and platform imports out of every other core module
- CLI provides `AppleScriptLive`, `ChimeLive` and `CliLoggerLive` over
  `BunServices` and `FetchHttpClient`
- egw-search provides its own server layers over `@manna/core`
