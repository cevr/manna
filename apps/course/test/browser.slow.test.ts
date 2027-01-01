/* oxlint-disable effect/noAsyncFunction, effect/noNewPromise, effect/noTestLifecycleHooks -- a browser check, a host boundary: Playwright answers with promises, and one browser and one server serve every case. */

/**
 * The built page read as its owner reads it, on a phone's width and a laptop's. It needs
 * `bun run build` first; `bun run test:slow` builds, then runs it.
 */
import { afterAll, beforeAll, describe, expect, test } from 'bun:test';

import type { Browser, Page } from '@playwright/test';
import { Effect, Schema } from 'effect';

import { serveDist } from '../scripts/serve.ts';
import { content } from '../src/compile/fixtures.ts';
import { compileSite } from '../src/compile/site.ts';
import { SiteFile } from '../src/content/schema.ts';
import { launch } from './chromium.ts';

const site = Effect.runSync(compileSite(content));
const decode = Schema.decodeSync(Schema.fromJsonString(SiteFile));
const listed = [...site.files.values()]
  .filter((text) => text.startsWith('{"_tag":"Lessons"'))
  .map((text) => decode(text))
  .flatMap((file) => (file._tag === 'Lessons' && file.parts) || [])
  .flatMap(({ lessons }) => lessons);
/** The written lessons as the site is served them, and the first lesson after them that is only planned. */
const written = site.home.written.flatMap((n) => {
  const file = decode(site.files.get(`lesson-${String(n)}`) ?? '');
  if (file._tag !== 'Written') return [];
  return [{ ...file, n, title: listed.find((lesson) => lesson.n === n)?.title ?? '' }];
});
const planned = Math.max(...site.home.written) + 1;

const server = serveDist();
let browser: Browser;
beforeAll(async () => {
  browser = await launch([]);
});
afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

/** Reads the page at `path` with `read`, and holds it to throw nothing and to need no scrolling sideways. */
const visit = async <A>(width: number, path: string, read: (page: Page) => Promise<A>) => {
  const context = await browser.newContext({ viewport: { width, height: 844 } });
  const page = await context.newPage();
  const errors: Array<string> = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(new URL(path, server.url).href, { waitUntil: 'networkidle' });
  const found = await read(page);
  const over = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  await context.close();
  expect({ path, errors, over }).toEqual({ path, errors: [], over: 0 });
  return found;
};

describe.each([390, 1280])('the built workshop at %d px', (width) => {
  test('opens on the six stages and the work so far, and fetches none of the rest', async () => {
    const context = await browser.newContext({ viewport: { width, height: 844 } });
    const page = await context.newPage();
    const asked: Array<string> = [];
    page.on('request', (request) => asked.push(new URL(request.url()).pathname));
    await page.goto(new URL('/workshop', server.url).href, { waitUntil: 'networkidle' });
    expect(await page.locator('.ladder .at').allTextContents()).toEqual([
      '0',
      '10',
      '25',
      '50',
      '75',
      '100',
    ]);
    expect(await page.locator('.work > li').count()).toBe(9);
    expect(asked.filter((path) => path.startsWith('/course/'))).toEqual([]);
    await page.getByRole('link', { name: /Lessons 31 to 56/ }).click();
    await page.locator('.lessons > li').first().waitFor();
    expect(new URL(page.url()).search).toBe('?stage=25');
    expect(await page.locator('.lessons > li').count()).toBe(26);
    await context.close();
  });

  test('lists 191 lessons, and a lesson links what it needs and what it unlocks', async () => {
    expect(
      await visit(width, '/workshop/lessons', (page) => page.locator('.lessons > li').count()),
    ).toBe(191);
    await visit(width, '/workshop/lessons/4', async (page) => {
      const needs = page.locator('.block > div', { hasText: 'Needs first' }).getByRole('link');
      expect(await needs.evaluateAll((all) => all.map((a) => a.getAttribute('href')))).toEqual([
        '/workshop/lessons/3',
      ]);
      await needs.first().click();
      await page.getByRole('heading', { level: 1, name: /^3\. / }).waitFor();
      await page.goBack();
      await page.getByRole('heading', { level: 1, name: /^4\. / }).waitFor();
    });
  });

  test('asks the Cross’s first question, and answers it only on the teacher’s sheet', async () => {
    await visit(width, '/workshop/guides/cis/1', async (page) => {
      const first = page.locator('.sheet > li').first();
      expect(await first.textContent()).toBe(
        'What has the Lord given to every voyager on the sea of life? When was it given? Repeat the words of which it consists.',
      );
      expect(await page.locator('.answer').count()).toBe(0);
      await page.getByRole('button', { name: 'Teacher' }).click();
      await first.locator('.words').first().waitFor();
      expect(await first.locator('.ref').first().textContent()).toStartWith('CIS ');
      expect(new URL(page.url()).searchParams.has('teacher')).toBe(true);
      await page.getByRole('link', { name: /Next/ }).click();
      await page.getByRole('heading', { level: 1, name: /^2\. / }).waitFor();
      expect(await page.locator('.answer').count()).toBeGreaterThan(0);
    });
  });

  test('holds 21 decisions, 15 research files, 163 visuals and nine guides, each page fitting the screen', async () => {
    const count = (path: string, what: string) =>
      visit(width, path, (page) => page.locator(what).count());
    expect(
      await Promise.all([
        count('/workshop/decisions', '.decisions > li'),
        count('/workshop/research', '.lessons > li'),
        count('/workshop/visuals', '.visuals > li'),
        count('/workshop/guides', '.work > li'),
        count('/workshop/guides/sdp/about/outline', '.diagram img'),
        count('/workshop/plan', '.document article'),
        count('/workshop/lessons/192', 'main h1'),
      ]),
    ).toEqual([21, 15, 163, 9, 1, 1, 1]);
  });

  test('shows his answer under each decision, in his words, and the question in full', async () => {
    await visit(width, '/workshop/decisions', async (page) => {
      await page.locator('.decisions > li').first().waitFor();
      expect(await page.locator('.decisions > li > .given').count()).toBe(21);
      const own = page.locator('#decision-10 .given');
      expect(await own.textContent()).toContain('Your answer: (a)');
      expect(await own.locator('blockquote').textContent()).toBe("“find DAR's sources”");
      await page.getByRole('link', { name: 'Read question 10 in full' }).click();
      await page.getByRole('heading', { level: 2, name: 'The choices' }).waitFor();
      expect(new URL(page.url()).pathname).toBe('/workshop/decisions/10');
      expect(await page.locator('.given blockquote').textContent()).toBe("“find DAR's sources”");
    });
    await visit(width, '/workshop/decisions?show=open', async (page) => {
      await page.getByText('None yet.').waitFor();
    });
    const all = Array.from({ length: 21 }, (_, at) => `/workshop/decisions/${String(at + 1)}`);
    expect(
      await Promise.all(
        all.map((path) => visit(width, path, (page) => page.locator('.given').count())),
      ),
    ).toEqual(all.map(() => 1));
  });

  test('marks the written lessons and no other, and one that is only planned has no text', async () => {
    await visit(width, '/workshop/lessons', async (page) => {
      const marked = page.locator('.lessons > li', { has: page.locator('.written') });
      expect(await marked.locator('a').allTextContents()).toEqual(
        written.map(({ n, title }) => `${String(n)} ${title} written`),
      );
    });
    await visit(width, `/workshop/lessons/${String(planned)}`, async (page) => {
      await page
        .getByRole('heading', { level: 1, name: new RegExp(`^${String(planned)}\\. `) })
        .waitFor();
      expect(await page.locator('.written-lesson').count()).toBe(0);
    });
  });

  test.each(written)(
    'reads the chapter, guide, key and outline of lesson $n there, the slides apart',
    async ({ n, chapter, guide, key, outline, slides }) => {
      const opening = /<p>([^<&]{20,})<\/p>/.exec(chapter.html)?.[1] ?? 'no opening line';
      const answer = /<li>\s*(?:<p>)?<strong>([^<&]+)<\/strong>/.exec(key.html)?.[1] ?? 'no answer';
      const pictures = (html: string) => [...html.matchAll(/<img /g)].map(() => true);
      await visit(width, `/workshop/lessons/${String(n)}`, async (page) => {
        const lesson = page.locator('.written-lesson');
        const drawn = () =>
          lesson
            .locator('img')
            .evaluateAll((all) =>
              Promise.all(
                all.map(
                  (img) =>
                    img instanceof HTMLImageElement &&
                    img.decode().then(() => img.naturalWidth > 0),
                ),
              ),
            );
        await lesson.getByText(opening).waitFor();
        expect(await drawn()).toEqual(pictures(chapter.html));
        await page.getByRole('link', { name: 'Study guide', exact: true }).click();
        await lesson.getByText('Three plain questions.').waitFor();
        expect(await lesson.getByText(answer).count()).toBe(0);
        expect(await drawn()).toEqual(pictures(guide.html));
        await page.getByRole('button', { name: "Teacher's key" }).click();
        await lesson.getByText(answer).first().waitFor();
        expect(new URL(page.url()).search).toBe('?form=guide&teacher=1');
        await page.getByRole('link', { name: 'Outline study' }).click();
        await page.getByRole('heading', { name: outline.title, exact: true }).waitFor();
        const extra = lesson.locator('.extra');
        expect(await extra.textContent()).toContain('You can teach the lesson without them.');
        await extra.getByRole('link', { name: 'Slides' }).click();
        await page.getByRole('heading', { name: slides.title, exact: true }).waitFor();
        expect(await drawn()).toEqual(pictures(slides.html));
      });
    },
  );

  test.each(written)(
    'draws lesson $n there in the form its screen is given: tall on a phone, wide on a laptop',
    async ({ n }) => {
      await visit(width, `/workshop/lessons/${String(n)}`, async (page) => {
        const drawings = page.locator('.written-lesson picture img');
        await drawings.first().waitFor();
        const tall = await drawings.evaluateAll((all) =>
          all.map((img) => img instanceof HTMLImageElement && img.currentSrc.includes('-narrow-')),
        );
        expect(tall).toEqual(tall.map(() => width === 390));
      });
    },
  );

  test('reads every research file without scrolling sideways', async () => {
    const files = Array.from({ length: 15 }, (_, at) => String(at + 1).padStart(2, '0'));
    expect(
      await Promise.all(
        files.map((file) =>
          visit(width, `/workshop/research/${file}`, (page) =>
            page.locator('.document article').count(),
          ),
        ),
      ),
    ).toEqual(files.map(() => 1));
  });
});
