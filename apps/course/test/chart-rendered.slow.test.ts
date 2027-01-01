/* oxlint-disable effect/noAsyncFunction, effect/noTestLifecycleHooks -- a browser harness, a host boundary: it serves the built page and reads it in a Chromium of its own through Playwright's promises. */

/**
 * The law of the approval store on the built page: every piece of text a written stop gives a reader
 * or a screen reader is a text the store holds, a record's words, worked out from the data, or a
 * label with a reason. `readings.ts` says what the data has a stop give; this file reads what it
 * gives, but for the site's own head and foot, which stand about every page. Run `bun run build` first.
 */

import { afterAll, describe, expect, test } from 'bun:test';
import type { Page } from '@playwright/test';
import { Option } from 'effect';

import { texts, stops } from '@manna/reckonings/stops';
import type { Stop } from '@manna/reckonings/stops';
import { serveDist } from '../scripts/serve.ts';
import { launch } from './chromium.ts';
import { knownOf, loading, minutesOf, placed, strangers, type Piece } from './readings.ts';

const WIDTHS = [
  { width: 390, height: 844 },
  { width: 1280, height: 800 },
] as const;

const server = serveDist();
const browser = await launch(['--use-mock-keychain', '--password-store=basic']);

afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

/**
 * Every piece of text in the document as it stands: its title; of each element its own text, what
 * its `::before`, `::after` and `::marker` draw, the value of a field, and the attributes that name
 * or describe it. What generated content is given by anything but strings stands as the sheet
 * computes it. A page within the page, and a list numbered by anything but its items, are pieces no
 * stop is known to give.
 */
const readPieces = (page: Page): Promise<ReadonlyArray<Piece>> =>
  page.evaluate(() => {
    const PARTS =
      'li[id], section[id], .stop-head, .stop-facts, .stop-see, .stop-ours, .stop-onward, .stop-heard';
    const NAMING = [
      'aria-label',
      'aria-description',
      'aria-placeholder',
      'aria-roledescription',
      'aria-valuetext',
      'alt',
      'label',
      'placeholder',
      'title',
    ];
    const STRING = /"((?:[^"\\]|\\[^])*)"/g;
    const drawn = (content: string, quotes: string) => {
      if (content === 'none' || content === 'normal') return '';
      if (/^(?:open|close)-quote$/.test(content) && quotes === 'auto') return '';
      if (content.replace(STRING, '').replace(/[\s/]/g, '') !== '') return `${content} ${quotes}`;
      return [...content.matchAll(STRING)].map(([, text = '']) => text).join('');
    };
    const numbered = (el: Element, type: string) => {
      if (type === 'none') return '';
      if (type !== 'decimal') return type;
      const list = el.parentElement ?? document.body;
      const each = [...list.children];
      const set = [list, ...each].flatMap((one) => {
        const { counterReset, counterSet, counterIncrement } = getComputedStyle(one);
        return [counterReset, counterSet, counterIncrement].filter((by) => /list-item/.test(by));
      });
      const given = ['start', 'reversed']
        .filter((name) => list.hasAttribute(name))
        .concat(
          ['value'].filter((name) => el.hasAttribute(name)),
          set,
        );
      if (given.length > 0) return `numbered by ${given.join(', ')}`;
      const items = each.filter((one) => getComputedStyle(one).display.includes('list-item'));
      return String(items.indexOf(el) + 1);
    };
    const marker = (el: Element) => {
      const { display, listStyleType } = getComputedStyle(el);
      if (!display.includes('list-item')) return '';
      const { content, quotes } = getComputedStyle(el, '::marker');
      return drawn(content, quotes) || numbered(el, listStyleType);
    };
    const around = (el: Element, which: '::before' | '::after') => {
      const { content, quotes } = getComputedStyle(el, which);
      return drawn(content, quotes);
    };
    const own = (el: Element) =>
      [...el.childNodes]
        .filter((node) => node instanceof Text)
        .map(({ data }) => data)
        .join('');
    const within = (el: Element) => {
      if (el.matches('iframe, frame, object, embed')) return el.localName;
      if (el.matches('details:not(:has(> summary))')) return 'a summary of the browser’s';
      return '';
    };
    const valued = (el: Element) => {
      if (el instanceof HTMLTextAreaElement) return el.value;
      if (!(el instanceof HTMLInputElement)) return '';
      if (el.matches('[type="submit" i], [type="reset" i]')) return el.value || el.type;
      return el.value;
    };
    const unread = (el: Element) =>
      el.matches('.skip, .top, .foot, .top *, .foot *') ||
      (el.matches('head, head *, script, style, template') &&
        getComputedStyle(el).display === 'none');
    return [
      { where: 'page', kind: 'title', text: document.title },
      ...[...document.querySelectorAll('*')]
        .filter((el) => !unread(el))
        .flatMap((el) => {
          const part = el.closest(PARTS);
          const where = part?.id || part?.classList[0] || 'page';
          return [
            { where, kind: 'text', text: own(el) },
            { where, kind: '::before', text: around(el, '::before') },
            { where, kind: '::after', text: around(el, '::after') },
            { where, kind: '::marker', text: marker(el) },
            { where, kind: 'value', text: valued(el) },
            { where, kind: 'within', text: within(el) },
            ...NAMING.map((name) => ({ where, kind: name, text: el.getAttribute(name) ?? '' })),
          ];
        }),
    ].map((piece) => ({ ...piece, text: piece.text.replace(/^[ \n]+|[ \n]+$/g, '') }));
  });

/** The pieces of the page, marks alone among them, but for what its live region says of the stop's coming. */
const pieces = async (page: Page): Promise<ReadonlyArray<Piece>> => {
  const said = loading.map(placed);
  return (await readPieces(page)).filter(
    (piece) => piece.text !== '' && !said.includes(placed(piece)),
  );
};

const opened = async (
  stop: Stop,
  size: (typeof WIDTHS)[number],
  check: (page: Page) => Promise<void>,
) => {
  const page = await browser.newPage({ viewport: size });
  await page.goto(new URL(`/stops/${stop.id}`, server.url).href);
  await page.waitForSelector('[data-arriving="Reading"] article');
  await check(page);
  await page.close();
};

/** The minutes a stop takes, by the words its own page draws. */
const minutesRead = async (written: Stop) => {
  const minutes: number[] = [];
  await opened(written, WIDTHS[1], async (page) => {
    const drawn = await page.evaluate(() =>
      [...document.querySelectorAll('section[id] > h2, .stop-row > p, .stop-verse > p')].map((el) =>
        [...el.childNodes]
          .filter((node) => node instanceof Text)
          .map(({ data }) => data)
          .join(''),
      ),
    );
    minutes.push(minutesOf(drawn));
  });
  return minutes.map((each) => [written.id, each] as const);
};
const read = new Map((await Array.fromAsync(stops, minutesRead)).flat());

const SHUT = '[aria-expanded="false"], details:not([open]) > summary';
/** Presses everything on the page that opens something, until nothing is shut. */
const openAll = async (page: Page) => {
  await page.evaluate((shut) => {
    for (const el of document.querySelectorAll<HTMLElement>(shut)) el.click();
  }, SHUT);
  await page.waitForFunction((shut) => document.querySelectorAll(shut).length === 0, SHUT);
};

const NONE = { unknown: [], missing: [] };

describe('every piece of text a stop gives is known', () => {
  for (const stop of stops)
    for (const size of WIDTHS)
      test(`${stop.id} at ${String(size.width)}, shut and with everything opened`, () =>
        opened(stop, size, async (page) => {
          expect(strangers(await pieces(page), knownOf(stop, false, read))).toEqual(NONE);
          await openAll(page);
          expect(strangers(await pieces(page), knownOf(stop, true, read))).toEqual(NONE);
        }));
});

const stop = Option.getOrThrow(Option.fromUndefinedOr(stops[0]));

describe('words the data does not have a stop give', () => {
  test('are found however they are put on the page, each where it stands', () =>
    opened(stop, WIDTHS[1], async (page) => {
      await page.evaluate(() => {
        const row = document.querySelector('#edson .stop-row') ?? document.body;
        const put = (html: string) => row.insertAdjacentHTML('beforeend', html);
        put(`<style>.zz{counter-reset:zz;--f:zz,'Read the font list.',serif}
          .zz .zz::after{content:counters(var(--f))}</style><i class="zz"><i class="zz"></i></i>`);
        put(
          "<style>.sheet::before{content:'Read\u00a0the\u00a0sheet.'}</style><i class='sheet'></i>",
        );
        put(
          "<style>.item{display:list-item;list-style:'Read the marker.'}</style><i class='item'></i>",
        );
        put("<style>.marks{quotes:'Read the marks.' ''}</style><q class='marks'></q>");
        put('<p>[slowly.]</p><p>slowly</p><p>[Read this before li]</p><p>[Read-this-slowly.]</p>');
        put(`<p>${['Read', 'what', 'is', 'joined.'].join(' ')}</p>`);
        put(
          '<img alt="Read the picture." /><i title="Read the title." aria-label="Read the name."></i>',
        );
        put('<input placeholder="Read the field." />');
        put('<input type="button" value="Read the button." /><textarea>Read the box.</textarea>');
        put('<iframe srcdoc="<p>Read the frame.</p>"></iframe><p>(?)</p>');
        put('<ol start="5" style="list-style:decimal"><li></li></ol>');
        put('<ol style="list-style:decimal"><li value="6"></li></ol>');
        put('<ol style="list-style:decimal;counter-reset:list-item 6"><li></li></ol>');
        document.querySelector('#edson .stop-row > p')?.append(' Read the paragraph.');
        const heading = document.querySelector('#at-a-glance');
        heading?.after(heading.cloneNode(true));
        document.body.append('Read the page.');
        document.title = 'Read the tab.';
      });
      const { unknown, missing } = strangers(await pieces(page), knownOf(stop, false, read));
      expect(unknown).toEqual([
        'page, title: Read the tab.',
        'page, text: Read the page.',
        'stop-facts, text: At a glance',
        expect.stringMatching(/^edson, text: .* Read the paragraph\.$/),
        'edson, ::after: counters(zz, "Read the font list.", serif) auto',
        'edson, ::before: Read\u00a0the\u00a0sheet.',
        'edson, ::marker: "Read the marker."',
        'edson, ::before: open-quote "Read the marks." ""',
        'edson, ::after: close-quote "Read the marks." ""',
        'edson, text: [slowly.]',
        'edson, text: slowly',
        'edson, text: [Read this before li]',
        'edson, text: [Read-this-slowly.]',
        'edson, text: Read what is joined.',
        'edson, alt: Read the picture.',
        'edson, aria-label: Read the name.',
        'edson, title: Read the title.',
        'edson, placeholder: Read the field.',
        'edson, value: Read the button.',
        'edson, text: Read the box.',
        'edson, value: Read the box.',
        'edson, within: iframe',
        'edson, text: (?)',
        'edson, ::marker: numbered by start',
        'edson, ::marker: numbered by value',
        'edson, ::marker: numbered by list-item 6',
      ]);
      expect(missing).toEqual([
        'page, title: The seven times, stop 4 of 20',
        expect.stringMatching(/^edson, text: Miller and Snow dated one 2520/),
      ]);
    }));

  test('are found when only the file of the stop holds them', async () => {
    const page = await browser.newPage({ viewport: WIDTHS[1] });
    await page.route(/\/stop-the-seven-times-[^/]*\.json/, async (route) => {
      const file = await (await route.fetch()).text();
      await route.fulfill({
        body: file.replace('In 1856 Hiram Edson', 'Read on. In 1856 Hiram Edson'),
      });
    });
    await page.goto(new URL(`/stops/${stop.id}`, server.url).href);
    await page.waitForSelector('[data-arriving="Reading"] article');
    const { unknown } = strangers(await pieces(page), knownOf(stop, false, read));
    expect(unknown).toEqual([expect.stringMatching(/^edson, text: .* Read on\. In 1856/)]);
    await page.close();
  });

  test('are found once the store holds them no more, though they wait or were approved', () =>
    opened(stop, WIDTHS[1], async (page) => {
      const given = await pieces(page);
      for (const [name, found] of [
        [
          'the-seven-times/edson/heading',
          ['edson, text: Edson begins again', 'edson, aria-label: Link to Edson begins again'],
        ],
        ['the-great-jubilee/title', ['stop-onward, text: The great jubilee']],
      ] as const) {
        const store = texts.filter((text) => text.name !== name);
        expect(strangers(given, knownOf(stop, false, read, store)).unknown).toEqual([...found]);
      }
    }));
});
