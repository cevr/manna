import { describe, expect, test } from 'bun:test';
import { Effect, Option, Schema } from 'effect';

import { SiteFile } from '../content/schema.ts';
import { content, jsonOf, refusalOf } from './fixtures.ts';
import { compileSite } from './site.ts';

const site = Effect.runSync(compileSite(content));
const decode = Schema.decodeSync(Schema.fromJsonString(SiteFile));

const upTo = (last: number) => Array.from({ length: last }, (_, at) => at + 1);

describe('the compiled site', () => {
  test('serves the fifteen research files, each opening on its findings', () => {
    expect(site.home.research).toEqual(
      Array.from({ length: 15 }, (_, at) => String(at + 1).padStart(2, '0')),
    );
    for (const id of site.home.research) {
      const file = decode(site.files.get(`research-${id}`) ?? '');
      expect(file._tag === 'Document' && file.sections[0]?.finding).toBe(true);
    }
  });

  test('serves a sheet for every chapter that has questions, whose book the workshop says is under way', () => {
    expect(site.home.sheets.map(({ book, chapters }) => [book, chapters])).toEqual([
      ['sdp', upTo(18)],
      ['ssp', upTo(24)],
      ['cis', upTo(50)],
      ['gc', [3]],
    ]);
    const guides = decode(site.files.get('guides') ?? '');
    const gc = guides._tag === 'Guides' && guides.guides.find(({ id }) => id === 'gc');
    expect(gc && [gc.state, gc.items === gc.sheets[0]?.questions]).toEqual(['under way', true]);
    expect([...site.files.keys()].filter((name) => name.startsWith('sheet-')).length).toBe(93);
  });

  test('shows no path of the machine it was written on, no address and no raw markup', () => {
    const leaks = [...site.files, ['home', jsonOf(site.home)] as const].flatMap(([name, text]) =>
      [
        ...text.matchAll(
          /\/Users\/|\/private\/|~\/|[\w.+-]+@[\w-]+\.[a-z]{2,}|<script|<iframe|\son[a-z]+=/gi,
        ),
      ].map((match) => `${name}: ${match[0]}`),
    );
    expect(leaks).toEqual([]);
  });

  test('serves each of the 21 questions in full, his answer with it', () => {
    expect(site.home.decisions).toBe(21);
    for (let n = 1; n <= site.home.decisions; n += 1) {
      const file = decode(site.files.get(`decision-${String(n)}`) ?? '');
      expect(
        file._tag === 'Question' && [
          file.decision.n,
          Option.isSome(file.decision.answer),
          file.document.sections.some((section) => section.title === 'The choices'),
        ],
      ).toEqual([n, true, true]);
    }
  });

  test('is refused whole when a file is missing or a research file states no findings', () => {
    expect(
      Effect.runSync(
        compileSite(new Map([...content].filter(([file]) => file !== 'progress.json'))).pipe(
          Effect.match({ onFailure: (problem) => problem.message, onSuccess: () => '' }),
        ),
      ),
    ).toBe('content/progress.json:1: the file is missing');
    expect(
      refusalOf('research/02-sdp-map.md', (text) => text.replace('For the course', 'More')),
    ).toBe(
      'content/research/02-sdp-map.md:1: no section states the findings: head one "Findings" or "For the course"',
    );
  });
});
