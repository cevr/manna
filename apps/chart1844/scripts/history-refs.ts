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

import { addressOf, ReadPages, type ReadPage } from '../src/data/history/reads.ts';
import { history } from '../src/data/history/index.ts';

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
      yield* fs.writeFileString(
        `${keep.value}/${encodeURIComponent(address).slice(-180)}.html`,
        page,
      );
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

/**
 * Asks once for every address the records of history cite that has no good entry yet, with a pause between, and writes
 * what each gave to src/data/history/reads.json. `--all` asks again for every address but those read in the browser; `--keep <dir>` also saves the
 * pages, to read a context against its page.
 */
const refs = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const stdio = yield* Stdio.Stdio;
  const args = yield* stdio.args;
  const at = args.indexOf('--keep');
  const keep = Arr.get(args, at + 1).pipe(Option.filter(() => at >= 0));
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
    if (already) {
      pages.push(already);
      continue;
    }
    const page = yield* readPage(address, keep).pipe(
      Effect.mapError((cause) => new RefsError({ message: `${address}: ${String(cause)}` })),
    );
    pages.push(page);
    if (page.status !== 200 || page.disambiguation)
      yield* Console.log(`${page.status} ${page.title} ${address}`);
    yield* Effect.sleep('700 millis');
  }
  yield* fs.writeFileString(file, `${yield* Schema.encodeEffect(ReadPages)(pages)}\n`);
  yield* Console.log(`${pages.length} addresses`);
});

refs.pipe(Effect.provide([BunServices.layer, FetchHttpClient.layer]), BunRuntime.runMain);
