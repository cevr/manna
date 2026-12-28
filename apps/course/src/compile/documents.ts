/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
import { Effect } from 'effect';

import type { DocumentFile } from '../content/schema.ts';
import { html, plain } from './markdown.ts';
import { type Line, linesOf, refuse, type Section, sectionsOf } from './source.ts';

const wordsOf = (lines: ReadonlyArray<Line>) => lines.map((line) => line.text).join('\n');

const documentOf = Effect.fn('course.document')(function* (
  file: string,
  text: string,
  isFinding: (section: Section) => boolean,
) {
  const lines = linesOf(file, text);
  const [title] = lines;
  if (title === undefined || !title.text.startsWith('# '))
    return yield* refuse({ file, line: 1 }, 'the file should open with its "# Title"');
  const { before, sections } = sectionsOf(lines.slice(1), [1, 2]);
  const cut = sections
    .filter((section) => section.lines.some((line) => line.text.trim() !== ''))
    .map((section, at) => ({
      n: at + 1,
      title: plain(section.title),
      finding: isFinding(section),
      html: html(wordsOf(section.lines)),
      at: section.heading,
    }));
  return {
    _tag: 'Document',
    title: plain(title.text.slice(2)),
    intro: html(wordsOf(before)),
    sections: cut.map(({ n, title: named, finding, html: words }) => ({
      n,
      title: named,
      finding,
      html: words,
    })),
  } satisfies DocumentFile;
});

const twoDigits = (n: number) => String(n).padStart(2, '0');

/** Where the full question behind decision `n` is kept. */
export const questionFile = (n: number) => `decisions/${twoDigits(n)}.md`;

/** A document the course keeps, cut at its headings, none of them a finding. */
export const readDocument = (file: string, text: string) => documentOf(file, text, () => false);

/** The question behind decision `n` of `total` as it was put to the owner, with all he needed to answer it. */
export const readQuestion = Effect.fn('course.question')(function* (
  n: number,
  total: number,
  text: string,
) {
  const file = questionFile(n);
  const document = yield* readDocument(file, text);
  const head = `${twoDigits(n)} of ${String(total)}: `;
  if (!document.title.startsWith(head))
    return yield* refuse({ file, line: 1 }, `the title should open with "${head.trim()}"`);
  return { ...document, title: document.title.slice(head.length) } satisfies DocumentFile;
});

/** The headings a research file states what it found under, the summary first and then what it asks of the course. */
const FINDINGS = [
  /findings|the finding that|in short$|in one page/i,
  /^(?:\d+\. )?For the course/,
] as const;

const NUMBER = /^(\d{2})-[a-z0-9-]+\.md$/;

/** One research file, its findings put before the rest. */
export const readResearch = Effect.fn('course.research')(function* (name: string, text: string) {
  const file = `research/${name}`;
  const id = NUMBER.exec(name)?.[1];
  if (id === undefined)
    return yield* refuse({ file, line: 1 }, 'a research file is named "NN-topic.md"');
  const document = yield* documentOf(file, text, (section) =>
    FINDINGS.some((finding) => finding.test(section.title)),
  );
  const ordered = [
    ...FINDINGS.flatMap((finding) =>
      document.sections.filter((section) => section.finding && finding.test(section.title)),
    ),
    ...document.sections.filter((section) => !section.finding),
  ];
  const [first] = ordered;
  if (first?.finding !== true)
    return yield* refuse(
      { file, line: 1 },
      'no section states the findings: head one "Findings" or "For the course"',
    );
  const point = /<li>([\s\S]*?)(?=<\/li>|\n<ul|\n<ol)/.exec(first.html);
  const lead = (point ?? /<p>([\s\S]*?)<\/p>/.exec(first.html))?.[1] ?? '';
  return {
    id,
    title: document.title.replace(/^\d+\. /, ''),
    lead: lead.trim(),
    document: { ...document, sections: ordered } satisfies DocumentFile,
  };
});

/** The sections of the plan that have pages of their own: the ladder, the lessons and the visuals. */
const PAGED = /^(?:4|7|10)\. /;

/** The plan's other sections, to be read as they stand. */
export const readPlan = Effect.fn('course.planDocument')(function* (text: string) {
  const plan = yield* readDocument('course.md', text);
  return {
    ...plan,
    sections: plan.sections.filter((section) => !PAGED.test(section.title)),
  } satisfies DocumentFile;
});
