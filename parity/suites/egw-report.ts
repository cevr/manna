import { wrapped } from '../notes-words.ts';
import { replaying, REQUESTS, type Pages } from '../sabbath-school-replay.ts';
import { generator, step, type Step, type Suite } from '../suite.ts';

const SITE = 'https://egw.cvr.im/sync';

const failing = (...words: ReadonlyArray<string>): Step => ({
  ...step('egw', 'report', ...words),
  fails: true,
});

/** A report as apps/egw-search writes it (server/cloudflare/sync-report.ts). */
const REPORT = `# EGW sync, 2026-10-18

The library lists 1207 books. The corpus holds 1190; it held 1188 before this run.

## Added (2)

- **1888** The Ellen G\\. White 1888 Materials
- **AG** God’s Amazing Grace

## Updated by the library (1)

Books whose archive changed since they were installed, and every paragraph that changed with them.

### PP — Patriarchs and Prophets

1 edited, 1 removed.

**PP 45\\.3** · edited

> The same words, and a run of them long enough that the quotation has to go on in a second line, then ~~the old ones~~ **the new \\(and better\\) ones**, to the end of the paragraph\\.

**PP 46\\.1** · removed

> ~~Gone \\[with its brackets\\] & all~~

## Installed without vectors (1)

A \`reembed\` run adds them.

- book 130: the model said 429
`;

const ODD = {
  empty: { body: '' },
  bom: { body: new Uint8Array([0xef, 0xbb, 0xbf, 0x23, 0x20, 0xff, 0x41, 0xc3]) },
  moved: { status: '302 Found', headers: [`Location: ${SITE}/latest.md`] },
  broken: { body: REPORT, cut: 40 },
  refused: { status: '500 Internal Server Error', body: REPORT },
  'a%20b%2F%C3%BC%3F': { body: 'a *name* to escape\n' },
} satisfies Pages;

const DRAWN = 12;

/** The corpus sync's report, from a server on this machine in place of
 *  egw.cvr.im. */
export const suite: Suite = {
  stores: {},
  files: {},
  mutants: ['drop-newline', 'swap-status', 'drop-stderr', 'empty', 'reorder-arguments'],
  setup: (world, session) => {
    const pages = [42, 7].flatMap((seed) => {
      const g = generator(seed);
      return Array.from(
        { length: DRAWN },
        (_, n) => [`${SITE}/${seed}-${n}.md`, { body: wrapped(g) }] as const,
      );
    });
    return replaying({
      [`${SITE}/latest.md`]: { body: REPORT },
      ...Object.fromEntries(
        Object.entries(ODD).map(([name, page]) => [`${SITE}/${name}.md`, page]),
      ),
      ...Object.fromEntries(pages),
    })(world, session);
  },
  sessions: (seed) => [
    {
      name: 'report',
      steps: [
        step('egw', 'report'),
        step('egw', 'report', 'latest'),
        ...['0;15', '7', '15;0', '', ';', 'x;15'].map((COLORFGBG) => ({
          ...step('egw', 'report'),
          env: { COLORFGBG },
        })),
        step('egw', 'report', 'empty'),
        step('egw', 'report', 'bom'),
        step('egw', 'report', 'moved'),
        step('egw', 'report', 'a b/ü?'),
        failing('broken'),
        failing('refused'),
        failing('20200101T000000Z'),
        failing(''),
      ],
      watch: [REQUESTS],
    },
    {
      name: `seed-${seed}`,
      steps: Array.from({ length: DRAWN }, (_, n) => step('egw', 'report', `${seed}-${n}`)),
    },
  ],
};
