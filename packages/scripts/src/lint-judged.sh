#!/bin/sh
# `bun run lint:judged`: the one command that runs the judged rules
# (`judged/`), by hand; no other script, hook, suite or workflow calls it
# (`gate.test.ts`). It asks a paid model, on the key it finds, about every
# item the store holds no answer for, then runs the full lint with the answers
# reported at their lines. An argument goes to the runner (`--strict`).
#
# `--review` first: the stored answers alone, with no key, no model call and
# no write, the items with no answer counted as `unjudged`.
#
# `JUDGED_LINT` has the lint plugin (`packages/scripts/lint/judged.ts`) read
# the answers, `last-run` or `store`; unset, it reads and reports nothing.
set -eu
cd "$(dirname "$0")/../../.."

if [ "${1:-}" = --review ]; then
  shift
  bun --no-env-file packages/scripts/src/lint-review.ts "$@"
  JUDGED_LINT=store bun --no-env-file packages/scripts/src/lint.ts --report-unused-disable-directives-severity=error
  exit
fi

bun --no-env-file packages/scripts/src/lint-judged.ts "$@"
JUDGED_LINT=last-run bun --no-env-file packages/scripts/src/lint.ts --report-unused-disable-directives-severity=error
