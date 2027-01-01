/* oxlint-disable effect/noNodeBuiltinImport -- a check of the built files on disk, a host boundary: it reads dist/ and the sources with node:fs, as the browser test serves them. */

/**
 * The built page carries no byte of the 1850 scan. The holder labels its scan a protected view, so
 * the page draws the 1850 chart as its own redrawing: the only image built is the 1843 scan, byte
 * for byte, nothing in the build names the holder's host but the course's research, which cites it, and, where the scan has been fetched
 * into `sources/charts/local/`, no slice of it appears in any built file. And the page opens
 * without its sources: the scripts the chart opens with stay under a size and hold no source
 * paragraph, each source being a file of its own. It needs `bun run build` first.
 */

import { describe, expect, test } from 'bun:test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

import { toCome } from '@manna/reckonings';
import { stops } from '@manna/reckonings/stops';
import { stopFileOf } from '@manna/reckonings/stop-words';
import { bodyWords, filesOf, SOURCES } from '@manna/reckonings/records';
import { drawn } from '@manna/reckonings/drawn';
import { paragraphsOf } from '@manna/reckonings/paragraphs';

const app = join(import.meta.dir, '..');
const dist = join(app, 'dist');
const charts = join(SOURCES, 'charts');

const files = readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name));

const contains = (haystack: Uint8Array, needle: Uint8Array) =>
  Buffer.from(haystack).indexOf(Buffer.from(needle)) >= 0;

/** A lesson's drawing as built, for the reader or the workshop: it may carry the paintings it is drawn over. */
const DRAWING = /\/course\/(?:lesson|read)-\d+-image-[^/]+\.svg$/;

/** The photographs and paintings a built file carries inside itself, decoded. */
const inlinedIn = (built: Buffer) =>
  [
    ...built.toString('latin1').matchAll(/data:image\/(?:jpe?g|png|webp)(?:;base64,([\w+/=]*))?/gi),
  ].map(([, text]) => Buffer.from(text ?? '', 'base64'));

/**
 * The most the chart's own scripts, those the site's opening does not name, may weigh gzipped, in
 * bytes (`Bun.gzipSync`, level 6): 77,773 when this was set, and a twentieth more. What the chart
 * runs on with the rest of the site is weighed in `chart.slow.test.ts`.
 */
const OPENING_BUDGET = 81_661;

/** The most the chart's own sheet may weigh gzipped, in bytes: 9,383 on 24 December 2026, and a twentieth more. */
const OPENING_SHEET_BUDGET = 9_852;

const built = readdirSync(join(dist, 'assets'));

/** The scripts `name` cannot run without, itself first: what it imports, and what those import. */
const withImports = (name: string, seen = new Set<string>()): ReadonlySet<string> => {
  if (seen.has(name)) return seen;
  seen.add(name);
  const script = readFileSync(join(dist, 'assets', name), 'utf8');
  for (const [, next = ''] of script.matchAll(/(?:from|import)\s*["']\.\/([^"']+\.js)["']/g))
    withImports(next, seen);
  return seen;
};

/** The scripts and sheets a reader who opens the chart downloads before it draws: what index.html names, and the chart's. */
const page = readFileSync(join(dist, 'index.html'), 'utf8');
const namedIn = (kind: 'js' | 'css') =>
  [...page.matchAll(new RegExp(`(?:src|href)="/assets/([^"]+\\.${kind})"`, 'g'))].map(
    (match) => match[1] ?? '',
  );
const chartIn = (kind: 'js' | 'css') =>
  built.filter((name) => new RegExp(`^app-[\\w-]{8}\\.${kind}$`).test(name));
const allOf = (names: ReadonlyArray<string>) => [
  ...new Set(names.flatMap((name) => [...withImports(name)])),
];
const site = allOf(namedIn('js'));
const scripts = allOf([...namedIn('js'), ...chartIn('js')]);
const own = scripts.filter((name) => !site.includes(name));
const readAll = (names: ReadonlyArray<string>) =>
  names.map((name) => readFileSync(join(dist, 'assets', name)));
const opening = readAll(scripts);
const openingSheets = readAll([...namedIn('css'), ...chartIn('css')]);

/** The scripts and sheets of a stop, which the opening leaves out: its view. */
const left = files.filter((file) => /^stop.*\.(?:js|css)$/.test(basename(file)));

const weightOf = (parts: ReadonlyArray<Uint8Array<ArrayBuffer>>) =>
  parts.reduce((sum, part) => sum + Bun.gzipSync(part, { level: 6 }).length, 0);

/**
 * The most each file of words that several records or places share may weigh gzipped, in bytes: the
 * weight of 22 December 2026 and 5%. Only the reader who opens something in it pays for a file, and
 * once; a file that outgrows this is due to be cut finer.
 */
const FILE_BUDGETS = new Map(
  Object.entries({
    period: 17_872,
    witness: 5_635,
    element: 20_362,
    question: 6_182,
    story: 6_151,
    journey: 5_037,
    '1850': 4_963,
    places: 3_102,
  }),
);

/**
 * The most the file of any one event to come may weigh gzipped, in bytes: one bound for them all,
 * set on 22 December 2026 with room for the sources then about to join the heaviest. No one fetch a
 * reader asks for is heavy; an event that outgrows this is due to be cut by depth.
 */
const EVENT_BUDGET = 6_704;

/**
 * The most any one stop of the tour may weigh gzipped, in bytes, its file of words with the script
 * and the sheet that show it: the heaviest file of words the page already served when the first stop
 * was written, so no stop asks more of a reader.
 */
const STOP_BUDGET = 20_362;

const recordFiles = filesOf(readFileSync(join(charts, '1850.transcription.md'), 'utf8'));

const corpus = join(SOURCES, 'corpus');
const works = readdirSync(corpus).map((name) => ({
  name,
  bytes: readFileSync(join(corpus, name)),
}));

/** The longest run of a work's paragraphs that a script holds letter for letter, however it quotes a string. */
const longestRun = (file: string) =>
  paragraphsOf(file)
    .flatMap((paragraph) => paragraph.text.split(/[^\w ,.;:()-]/))
    .reduce((longest, run) => [longest, run][Number(run.length > longest.length)] ?? '', '');

describe('what the page downloads to open', () => {
  test('its scripts stay under their size', () => {
    expect(own.length).toBeGreaterThan(0);
    expect(weightOf(readAll(own))).toBeLessThanOrEqual(OPENING_BUDGET);
  });

  test('its sheets stay under their size', () => {
    expect(chartIn('css')).toHaveLength(1);
    expect(weightOf(readAll(chartIn('css')))).toBeLessThanOrEqual(OPENING_SHEET_BUDGET);
  });

  test('it leaves the view of a stop out, and names the file of no stop, so no stop added weighs on it', () => {
    expect(left.map((file) => basename(file).replace(/-[\w-]{8}\./, '.')).toSorted()).toEqual([
      'stop-view.css',
      'stop-view.js',
    ]);
    const script = opening.map((bytes) => bytes.toString('utf8')).join('\n');
    expect(stops.length).toBeGreaterThan(0);
    expect(stops.filter((stop) => script.includes(`${stopFileOf(stop.id)}-`))).toEqual([]);
    const sheet = openingSheets.map((bytes) => bytes.toString('utf8')).join('\n');
    expect(sheet).not.toContain('.stop-body');
  });

  test('its scripts hold no source file, by a paragraph heading or by its longest run of words', () => {
    const script = opening.map((bytes) => bytes.toString('utf8')).join('\n');
    const held = works.filter(({ bytes }) => {
      const file = bytes.toString('utf8');
      const headings = file.split('\n').filter((line) => line.startsWith('@ '));
      return [...headings, longestRun(file)].some((words) => script.includes(words));
    });
    expect(works.length).toBeGreaterThan(0);
    expect(held.map((work) => work.name)).toEqual([]);
  });

  test('its scripts hold no word of a record beside its name, but the verse written past the rule', () => {
    const script = opening
      .map((bytes) => bytes.toString('utf8'))
      .join('\n')
      .replaceAll(/\\+(["'`$])/g, '$1');
    const held = bodyWords.filter(
      (words) => words !== drawn.pastTheRule.text && script.includes(words),
    );
    expect(bodyWords.length).toBeGreaterThan(1000);
    expect(held).toEqual([]);
  });

  test('each file of words is one built file, byte for byte', () => {
    const built = files.filter((file) => /\/assets\/.+\.json$/.test(file));
    expect(built.length).toBe(recordFiles.size);
    const astray = [...recordFiles].filter(([name, text]) => {
      const own = built.filter((file) => basename(file).startsWith(`${name}-`));
      return own.filter((file) => readFileSync(file, 'utf8') === text).length !== 1;
    });
    expect(astray.map(([name]) => name)).toEqual([]);
  });

  test('no file of words weighs more than its ceiling, nor any event, nor any stop with its view, more than the one each kind shares', () => {
    const events = toCome.map((event) => `event-${event.id}`);
    const told = stops.map((stop) => stopFileOf(stop.id));
    expect([...FILE_BUDGETS.keys(), ...events, ...told].toSorted()).toEqual(
      [...recordFiles.keys()].toSorted(),
    );
    const ceilings = new Map([
      ...FILE_BUDGETS,
      ...events.map((name) => [name, EVENT_BUDGET] as const),
      ...told.map(
        (name) => [name, STOP_BUDGET - weightOf(left.map((file) => readFileSync(file)))] as const,
      ),
    ]);
    const over = [...recordFiles].filter(
      ([name, text]) =>
        Bun.gzipSync(Buffer.from(text), { level: 6 }).length > (ceilings.get(name) ?? 0),
    );
    expect(over.map(([name]) => name)).toEqual([]);
  });

  test('each source is one built file, byte for byte', () => {
    const texts = files.filter((file) => file.endsWith('.txt'));
    const astray = works.filter(({ name, bytes }) => {
      const own = texts.filter((file) => basename(file).startsWith(`${name.slice(0, -4)}-`));
      return own.filter((file) => readFileSync(file).equals(bytes)).length !== 1;
    });
    expect(astray.map((work) => work.name)).toEqual([]);
  });
});

describe('the built page', () => {
  test('builds one image into the scripts’ folder, the 1843 scan byte for byte', () => {
    const images = files.filter((file) => /\/assets\/.+\.(?:jpe?g|png|webp|gif|avif)$/i.test(file));
    expect(images.length).toBe(1);
    expect(images.every((file) => /1843/.test(file))).toBe(true);
    expect(
      images.map((file) =>
        Buffer.from(readFileSync(file)).equals(readFileSync(join(charts, '1843.jpg'))),
      ),
    ).toEqual([true]);
  });

  test('names no host or path of the 1850 scan', () => {
    const cited = /\/course\/research-\d+-[^/]+\.json$/;
    const named = files.filter(
      (file) =>
        !cited.test(file) &&
        /centerforadventistresearch|full-image\.php|local\/1850|1850\.jpg/i.test(
          readFileSync(file, 'latin1'),
        ),
    );
    expect(named).toEqual([]);
  });

  test('inlines no image but in the drawings of the lessons', () => {
    const inlining = files.filter((file) => inlinedIn(readFileSync(file)).length > 0);
    expect(inlining.filter((file) => !DRAWING.test(file))).toEqual([]);
  });

  test('holds no slice of the 1850 scan, where it has been fetched', () => {
    const scan = join(charts, 'local', '1850.jpg');
    const slices = [scan]
      .filter((file) => existsSync(file))
      .map((file) => readFileSync(file))
      .flatMap((bytes) =>
        [0.25, 0.5, 0.75]
          .map((at) => Math.floor(bytes.length * at))
          .filter((start) => start + 4096 <= bytes.length)
          .map((start) => bytes.subarray(start, start + 4096)),
      );
    const holding = files.filter((file) => {
      const built = readFileSync(file);
      return [built, ...inlinedIn(built)].some((bytes) =>
        slices.some((slice) => contains(bytes, slice)),
      );
    });
    expect(holding).toEqual([]);
  });
});
