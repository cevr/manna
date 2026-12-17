import { Command } from 'effect/cli';
import { BunServices } from '@effect/platform-bun';
import { layerWebsterBun } from '@manna/core/webster/bun';
import { Console, Effect, Layer, References } from 'effect';

import { concordance, verse } from './bible.js';
import { check } from './check.js';
import { egwWithSubcommands } from './egw.js';
import { exportOutput } from './export.js';
import { find } from './find.js';
import { handbook } from './handbook.js';
import { hymns } from './hymns.js';
import { init } from './init.js';
import { messages } from './messages.js';
import { notes } from './notes.js';
import { readings } from './readings.js';
import { sabbathSchool } from './sabbath-school.js';
import { slides } from './slides.js';
import { studies } from './studies.js';
import { study } from './study.js';
import { sync } from './sync.js';
import { ties } from './ties.js';
import { topics } from './topics.js';
import { wiki } from './wiki.js';
import { webster } from './webster.js';
import { cliOptions, CliOptions } from '../services/cli-options.js';
import { CliProcessLive } from '../services/process.js';

const rootHelp = `Bible study tools

Usage: manna <command> [options]

Commands:
  verse             Read or search Bible text
  find              Find verses from an idea or half-remembered wording
  ties              The verses the pioneers cite beside a verse, with their sources
  concordance       Search Strong's concordance entries
  egw               Read or search Ellen G. White writings
  check             Verify a document's quotations against the corpus
  studies           Generate and manage studies
  sabbath-school    Generate Sabbath School outlines
  messages          Generate sermon messages
  readings          Manage reading material
  slides            Build presentation decks
  handbook          Generate handbook studies
  hymns             Search hymns
  webster           Look up Webster 1828 words or search definitions
  notes             Export and organize Apple Notes
  export            Export generated output
  init              Initialize local data
  sync              Synchronize local data
  study             Study one verse or one Strong's number
  topics            Report or install runtime topic content
  wiki              Browse compiled topic pages

Run 'manna <command> --help' for command-specific help.`;

/** The single production graph for non-interactive CLI commands. */
export const rootCommand = Command.make('manna', cliOptions, () => Console.log(rootHelp)).pipe(
  Command.withSubcommands([
    concordance,
    verse,
    find,
    ties,
    egwWithSubcommands,
    check,
    slides,
    handbook,
    hymns,
    webster.pipe(Command.provide(() => layerWebsterBun().pipe(Layer.provide(BunServices.layer)))),
    messages,
    notes,
    sabbathSchool,
    studies,
    readings,
    exportOutput,
    init,
    sync,
    study,
    topics,
    wiki,
  ]),
  Command.provideSync(CliOptions, (input) => {
    let verbose = false;
    if ('verbose' in input) verbose = input.verbose;
    return { verbose };
  }),
  Command.provideEffect(References.MinimumLogLevel, (input) => {
    let level: 'Debug' | 'Info' = 'Info';
    if ('verbose' in input && input.verbose) level = 'Debug';
    return Effect.succeed(level);
  }),
  Command.provide(() => CliProcessLive),
);
