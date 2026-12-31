import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import {
  Array as Arr,
  Console,
  Data,
  DateTime,
  Effect,
  FileSystem,
  Option,
  Path,
  Schema,
  Stdio,
} from 'effect';
import { FetchHttpClient, HttpClient, HttpClientRequest } from 'effect/http';

import { givesYear, yearsIn } from '../src/data/history/carried.ts';
import { digestOf, GroundsFile, PagesFile, YearsFile } from '../src/data/history/grounds.ts';
import { addressOf, ReadPages, type ReadPage } from '../src/data/history/reads.ts';
import { history } from '../src/data/history/index.ts';
import { isScripture } from '../src/data/history/witness.ts';

/** Why the pages could not be read. */
class RefsError extends Data.TaggedError('RefsError')<{ readonly message: string }> {}

const titleOf = (page: string) =>
  Option.fromNullishOr(/<title[^>]*>([^<]*)<\/title>/i.exec(page)?.[1]).pipe(
    Option.map((title) =>
      title
        .replaceAll('&amp;', '&')
        .replaceAll('&#039;', "'")
        .replaceAll('&quot;', '"')
        .replace(/\s+/g, ' ')
        .trim(),
    ),
    Option.getOrElse(() => ''),
  );

/** Wikipedia names its disambiguation pages by category in the page's own settings; no title shows it. */
const disambiguates = (page: string) =>
  /"wgCategories":\[[^\]]*disambiguation/i.test(page) || /\(disambiguation\)/.test(titleOf(page));

const ENTITIES = new Map([
  ['amp', '&'],
  ['lt', '<'],
  ['gt', '>'],
  ['quot', '"'],
  ['apos', "'"],
  ['nbsp', ' '],
  ['thinsp', ' '],
  ['ndash', '–'],
  ['mdash', '—'],
  ['rsquo', '’'],
  ['lsquo', '‘'],
  ['ldquo', '“'],
  ['rdquo', '”'],
  ['hellip', '…'],
  ['minus', '−'],
]);

/** The text a reader sees on a page, one line to a block, without its scripts, menus, footnote marks and edit links. */
const textOf = (page: string): ReadonlyArray<string> =>
  page
    .replace(/ data-(?:mw|parsoid)=(?:'[^']*'|"[^"]*")/g, '')
    .replace(/<(script|style|nav|footer|noscript|svg|button)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<sup[^>]*class="[^"]*reference[^"]*"[\s\S]*?<\/sup>/gi, '')
    .replace(/<span[^>]*class="mw-editsection"[\s\S]*?<\/span><\/span>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<([a-z][a-z0-9]*)\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi, '<$1>')
    .replace(
      /<\/?(?:p|div|li|ul|ol|h[1-6]|tr|table|section|br|blockquote|dd|dt|dl|figure|figcaption|caption|main|article|aside)\b[^>]*>/gi,
      '\n',
    )
    .replace(/<\/?t[dh]\b[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
      String.fromCodePoint(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, digits: string) => String.fromCodePoint(Number(digits)))
    .replace(/&([a-z]+);/gi, (entity, name: string) => ENTITIES.get(name) ?? entity)
    .replace(/[\u200b\ufeff\u2060]/g, '')
    .split('\n')
    .map((line) => line.replace(/[\s\u00a0\u2009\u202f]+/g, ' ').trim())
    .filter((line) => line.length > 0);

/** The sentence or sentences of a line a span stands in, or the span alone where they run past sixty words. */
const passageOf = (lines: ReadonlyArray<string>, span: string): Option.Option<string> =>
  Option.map(
    Arr.findFirst(lines, (line) => line.includes(span)),
    (line) => {
      const at = line.indexOf(span);
      const before = Math.max(
        0,
        ...[...line.slice(0, at).matchAll(/[.!?]["”’)]* /g)].map(
          (stop) => stop.index + stop[0].length,
        ),
      );
      const rest = line.slice(at + span.length);
      const end = Option.match(Option.fromNullishOr(/[.!?]["”’)]*(?= |$)/.exec(rest)), {
        onNone: () => line.length,
        onSome: (stop) => at + span.length + stop.index + stop[0].length,
      });
      const whole = line.slice(before, end);
      if (whole.split(' ').length > 60) return span;
      return whole;
    },
  );

const keptAs = (directory: string, address: string) =>
  `${directory}/${encodeURIComponent(address).slice(-180)}.html`;

/** One page asked for, and what came back: its status, its last address after redirects, and its title. */
const readPage = (address: string, keep: Option.Option<string>) =>
  Effect.gen(function* () {
    const http = yield* HttpClient.HttpClient;
    const fs = yield* FileSystem.FileSystem;
    const today = DateTime.formatIsoDate(yield* DateTime.now);
    const response = yield* http.execute(
      HttpClientRequest.get(address).pipe(
        HttpClientRequest.setHeader('user-agent', 'manna-history-refs/1.0 (seeve.c@gmail.com)'),
      ),
    );
    const page = yield* response.text;
    if (Option.isSome(keep) && response.status === 200)
      yield* fs.writeFileString(keptAs(keep.value, address), page);
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(page)?.[1];
    return {
      address,
      status: response.status,
      final: Option.getOrElse(Option.fromNullishOr(canonical), () => address),
      title: titleOf(page),
      disambiguation: disambiguates(page),
      read: today,
      by: 'script',
    } satisfies ReadPage;
  });

/** Finds every span of grounds.json in the text of its kept page, and writes the passages they stand in. */
const passages = (directory: string) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const data = path.join(import.meta.dir, '../src/data/history');
    const grounds = yield* fs
      .readFileString(path.join(data, 'grounds.json'))
      .pipe(Effect.flatMap(Schema.decodeEffect(GroundsFile)));
    const held = yield* fs.readFileString(path.join(data, 'pages.json')).pipe(
      Effect.flatMap(Schema.decodeEffect(PagesFile)),
      Effect.orElseSucceed(() => ({})),
    );
    const heldBy = new Map(Object.entries(held));
    const spans = Map.groupBy(
      Object.values(grounds)
        .flat()
        .flatMap((sentence) => sentence.grounds)
        .filter(({ page }) => !isScripture(page)),
      (ground) => ground.page,
    );
    const lost: Array<string> = [];
    const found: Array<readonly [string, ReadonlyArray<string>]> = [];
    for (const address of [...spans.keys()].sort()) {
      const kept = keptAs(directory, address);
      const text = yield* fs.readFileString(kept).pipe(Effect.when(fs.exists(kept)));
      const wanted = (spans.get(address) ?? []).map(({ words }) => words);
      const passagesIn = Option.match(text, {
        onNone: () => {
          const before = heldBy.get(address) ?? [];
          return (words: string) => before.filter((passage) => passage.includes(words));
        },
        onSome: (page) => {
          const lines = textOf(page);
          return (words: string) => Option.toArray(passageOf(lines, words));
        },
      });
      const stood = wanted.flatMap((words) => {
        const each = passagesIn(words);
        if (each.length === 0) lost.push(`${address}: ${words}`);
        return each;
      });
      found.push([address, [...new Set(stood)].sort()]);
    }
    yield* fs.writeFileString(
      path.join(data, 'pages.json'),
      `${yield* Schema.encodeEffect(PagesFile)(Object.fromEntries(found))}\n`,
    );
    yield* Console.log(
      `${found.length} pages, ${found.reduce((sum, [, each]) => sum + each.length, 0)} passages`,
    );
    if (lost.length > 0)
      return yield* new RefsError({ message: `no page holds:\n${lost.join('\n')}` });
  });

/** Adds to years.json the years the contexts give now, and drops a year that stands on no page of its record any more, where every page of the record is kept. */
const years = (directory: string) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const file = (yield* Path.Path).join(import.meta.dir, '../src/data/history/years.json');
    const held = new Map(
      Object.entries(
        yield* fs.readFileString(file).pipe(Effect.flatMap(Schema.decodeEffect(YearsFile))),
      ),
    );
    const found: Array<readonly [string, ReadonlyArray<string>]> = [];
    for (const record of history) {
      const kept = yield* Effect.forEach(
        record.references.map((reference) => keptAs(directory, addressOf(reference))),
        (page) => fs.readFileString(page).pipe(Effect.when(fs.exists(page))),
      );
      const all = [...new Set([...(held.get(record.id) ?? []), ...yearsIn(record.context)])];
      const text = Option.map(Option.all(kept), (pages) => pages.flatMap(textOf).join('\n'));
      found.push([
        record.id,
        all.filter((year) => Option.isNone(text) || givesYear(text.value, year)).sort(),
      ]);
    }
    yield* fs.writeFileString(
      file,
      `${yield* Schema.encodeEffect(YearsFile)(Object.fromEntries(found))}\n`,
    );
    yield* Console.log(`${found.reduce((sum, [, each]) => sum + each.length, 0)} years`);
  });

/** Writes anew the digests of the records named, once their sentences have been read again beside their spans. */
const readAgain = (ids: ReadonlySet<string>) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const file = (yield* Path.Path).join(import.meta.dir, '../src/data/history/grounds.json');
    const grounds = yield* fs
      .readFileString(file)
      .pipe(Effect.flatMap(Schema.decodeEffect(GroundsFile)));
    yield* fs.writeFileString(
      file,
      `${yield* Schema.encodeEffect(GroundsFile)(
        Object.fromEntries(
          Object.entries(grounds).map(([id, sentences]) => [
            id,
            sentences.map((sentence) => ({
              ...sentence,
              digest: Option.getOrElse(
                Option.liftPredicate(digestOf(sentence), () => ids.has(id)),
                () => sentence.digest,
              ),
            })),
          ]),
        ),
      )}\n`,
    );
    yield* Console.log(`digests of ${[...ids].join(', ')}`);
  });

/**
 * Asks once for every address the records of history cite that has no good entry yet, with a pause between, and writes
 * what each gave to src/data/history/reads.json. `--all` asks again for every address but those read in the browser; `--keep <dir>` also saves the
 * pages, and writes to src/data/history/pages.json the passage of each kept page that every span of grounds.json
 * stands in, and to years.json the years of the contexts; an address with no page there yet is asked for, twice where the
 * first answer refuses, and a page that still refuses is named and keeps the passages it has. A span its page does not
 * hold is printed and fails the run. `--held` asks for nothing and does the same over the passages pages.json already has. `--read <id>,<id>` asks for nothing and writes anew the digests of those records' sentences in grounds.json.
 */
const refs = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const stdio = yield* Stdio.Stdio;
  const args = yield* stdio.args;
  const at = args.indexOf('--keep');
  const keep = Arr.get(args, at + 1).pipe(Option.filter(() => at >= 0));
  const reread = args.indexOf('--read');
  if (reread >= 0) return yield* readAgain(new Set((args[reread + 1] ?? '').split(',')));
  if (args.includes('--held')) {
    const nowhere = path.join(import.meta.dir, 'no-kept-pages');
    yield* passages(nowhere);
    return yield* years(nowhere);
  }
  const file = path.join(import.meta.dir, '../src/data/history/reads.json');
  const held = yield* fs.readFileString(file).pipe(
    Effect.flatMap(Schema.decodeEffect(ReadPages)),
    Effect.orElseSucceed(() => []),
  );
  const cited = [...new Set(history.flatMap((record) => record.references.map(addressOf)))].sort();
  const good = new Map(
    held
      .filter(
        (page) =>
          (page.by === 'browser' || !args.includes('--all')) &&
          page.status === 200 &&
          !page.disambiguation,
      )
      .map((page) => [page.address, page]),
  );
  const pages: Array<ReadPage> = [];
  for (const address of cited) {
    const already = good.get(address);
    const here = yield* Option.match(keep, {
      onNone: () => Effect.succeed(true),
      onSome: (directory) => fs.exists(keptAs(directory, address)),
    });
    if (already && here) {
      pages.push(already);
      continue;
    }
    const asked = readPage(address, keep).pipe(
      Effect.mapError((cause) => new RefsError({ message: `${address}: ${String(cause)}` })),
    );
    const page = yield* asked.pipe(
      Effect.filterOrElse(
        ({ status }) => status === 200,
        () => Effect.andThen(Effect.sleep('5 seconds'), asked),
      ),
    );
    pages.push(already ?? page);
    if (page.status !== 200 || page.disambiguation)
      yield* Console.log(`${page.status} ${page.title} ${address}`);
    yield* Effect.sleep('700 millis');
  }
  yield* fs.writeFileString(file, `${yield* Schema.encodeEffect(ReadPages)(pages)}\n`);
  yield* Console.log(`${pages.length} addresses`);
  if (Option.isSome(keep)) {
    yield* passages(keep.value);
    yield* years(keep.value);
  }
});

refs.pipe(Effect.provide([BunServices.layer, FetchHttpClient.layer]), BunRuntime.runMain);
