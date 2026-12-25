import { Array as Arr } from 'effect';

import { recorded } from './notes-world.ts';
import { codedAnswers } from './sabbath-school-coded.ts';
import type { Answer, Pages } from './sabbath-school-replay.ts';
import { generator } from './suite.ts';

const SITE = 'https://www.sabbath.school';
const PDF = 'https://pdf.example';

const book = (year: number, quarter: number) =>
  `${SITE}/LessonBook?year=${year}&quarter=${quarter}`;

const button = (href: string, text: string) =>
  `<a class="btn-u btn-u-sm" href="${href}"><i class="fa fa-download"></i> ${text}</a>`;

const week = (name: string, n: number) =>
  `<li>${button(`${PDF}/${name}/${n}-lesson`, 'Teachers PDF')}\n${button(`${PDF}/${name}/${n}-egw`, 'EGW Notes PDF')}</li>\n`;

const page = (body: string) =>
  `<!DOCTYPE html>\n<html><head><title>Lesson Book</title></head><body>${body}</body></html>\n`;

const weeks = (name: string, count: number) =>
  page(`<ul>${Arr.makeBy(count, (i) => week(name, i + 1)).join('')}</ul>`);

/** A page of one week with these two addresses, as they stand in the HTML. */
const linked = (lesson: string, egw: string) =>
  page(button(lesson, 'Teachers PDF') + button(egw, 'EGW Notes PDF'));

/** Pages as nobody should write them: the year of each is its place here, after 1000. */
const BROKEN = [
  /** The buttons are other than expected. */
  page(`<a class="btn-u" href="/a">Teachers PDF</a>${week('b', 1)}`),
  page(week('b', 1).replaceAll('btn-u btn-u-sm', ' btn-u-sm\tx\n btn-u ')),
  page(week('b', 1).replaceAll('btn-u btn-u-sm', 'BTN-U btn-u-sm')),
  page(week('b', 1).replace('Teachers PDF', 'teachers pdf') + week('c', 2)),
  page(week('b', 1).replace('Teachers PDF', '&nbsp;Teachers&#32;<b>P</b>DF\u2003')),
  page(week('b', 1).replace('Teachers PDF', 'Teachers  PDF') + week('c', 2)),
  page(week('b', 1).replace(' href="', ' data-href="') + week('c', 2)),
  /** The order of the two files, one of them twice, one alone at the end. */
  page(`${button(`${PDF}/egw`, 'EGW Notes PDF')}${button(`${PDF}/lesson`, 'Teachers PDF')}`),
  page(
    `${button(`${PDF}/old`, 'Teachers PDF')}${week('b', 1)}${button(`${PDF}/x`, 'Teachers PDF')}`,
  ),
  /** Tags left open, closed twice, one inside another. */
  week('b', 1).replaceAll('</a>', ''),
  week('b', 1).replaceAll('</a>', '</a></a></div></p>'),
  page(week('b', 1)).replaceAll('"', ''),
  page(week('b', 1)).replaceAll('"', "'").toUpperCase(),
  `<table>${week('b', 1)}<tr><td>x</table>${week('c', 2)}`,
  `<table><tr>${week('b', 1)}</tr></table>`,
  `<select><option>${week('b', 1)}</select>${week('c', 2)}`,
  `<template>${week('b', 1)}</template>${week('c', 2)}`,
  `<noscript>${week('b', 1)}</noscript><textarea>${week('b', 1)}</textarea>${week('c', 2)}`,
  `<script>${week('b', 1)}<!--<script></script>--></script><!-- ${week('b', 1)} -->${week('c', 2)}`,
  `<svg>${week('b', 1)}<title>${week('c', 2)}</title></svg><![CDATA[${week('d', 3)}]]>`,
  `<b><p>${week('b', 1)}</b>x</p><i>${week('c', 2)}</i>`,
  `<a class="btn-u btn-u-sm" href="${PDF}/x">Teachers<p>${week('b', 1)}<script>1</script> PDF`,
  `\ufeff${week('b', 1)}\0${week('c', 2)}`,
  `${week('b', 1)}${week('c', 2)}`.slice(0, -30),
  `${week('b', 1)}<a class="btn-u btn-u-sm" href="${PDF}/cut`,
  `<frameset>${week('b', 1)}`,
  '',
  'no page',
] as const;

/** The parts that a seed's pages are made of. */
const PARTS = [
  '<table>',
  '</table>',
  '<tr>',
  '</tr>',
  '<td>',
  '</td>',
  '<caption>',
  '<col>',
  '<tbody>',
  '<p>',
  '</p>',
  '<div>',
  '</div>',
  '<b>',
  '</b>',
  '<i>',
  '</i>',
  '<a>',
  '</a>',
  '<a href="">',
  '<li>',
  '</li>',
  '<ul>',
  '</ul>',
  '<h2>',
  '</h3>',
  '<select>',
  '</select>',
  '<option>',
  '<button>',
  '</button>',
  '<svg>',
  '</svg>',
  '<math>',
  '<mi>',
  '</mi>',
  '<title>',
  '</title>',
  '<script>',
  '</script>',
  '<style>',
  '</style>',
  '<!--',
  '-->',
  '<!',
  '</',
  '<',
  '&amp;',
  '&nbsp',
  '<form>',
  '</form>',
  '<br/>',
  '<template>',
  '</template>',
  '<nobr>',
  'text',
  ' ',
  '<body>',
  '</body>',
  '</html>',
  '<head>',
  '<foreignObject>',
  '<textarea>',
  '</textarea>',
  '<pre>\n',
] as const;

const PAGES_DRAWN = 12;

/** A file and a page in every coding, whole and broken: one is asked for in the
 *  page of a year after 200, the other is itself the page of one after 400. */
const CODED_FILE = codedAnswers(
  new Uint8Array([...Buffer.from('%PDF-1.4 '), ...Arr.makeBy(6000, (i) => (i * i * 31 + i) % 251)]),
);
const CODED_PAGE = codedAnswers(new TextEncoder().encode(weeks('page', 1)));

export const codedYears = [CODED_FILE, CODED_PAGE].flatMap((answers, i) =>
  Object.keys(answers).map((_, n) => 200 * (i + 1) + n),
);

const coded: Pages = Object.fromEntries([
  ...Object.entries(CODED_FILE).flatMap(([name, answer], i) => [
    [book(200 + i, 1), { body: linked(`${PDF}/coded/${name}`, `${PDF}/ok`) }] as const,
    [`${PDF}/coded/${name}`, answer] as const,
  ]),
  ...Object.values(CODED_PAGE).map((answer, i) => [book(400 + i, 1), answer] as const),
]);

const drawnYear = (seed: number) => 1100 + recorded(seed);

/** The years of a seed's pages. */
export const drawnYears = (seed: number) =>
  Arr.makeBy(PAGES_DRAWN, (i) => drawnYear(seed) + i * 50);

export const brokenYears = Arr.makeBy(BROKEN.length, (i) => 1000 + i);

const drawn = (seed: number): Pages => {
  const g = generator(seed * 104729);
  const parts = (most: number) => Arr.makeBy(g.next() % most, () => g.pick(...PARTS)).join('');
  const one = () =>
    Arr.makeBy(
      4,
      (i) =>
        parts(6) +
        g.pick('<a', '<A') +
        ` class="btn-u btn-u-sm" href="${PDF}/drawn/${i}">` +
        g.pick('', '', '<i class=x></i>', parts(3)) +
        g.pick(' Teachers PDF', 'EGW Notes PDF ', ['Teachers PDF', 'EGW Notes PDF'][i % 2] ?? '') +
        g.pick('</a>', '</a>', ''),
    ).join('') + parts(4);
  return Object.fromEntries(
    drawnYears(seed).map((year) => [book(year, 1), { body: one() }] as const),
  );
};

const answers = (year: number, given: ReadonlyArray<Answer>): Pages =>
  Object.fromEntries(given.map((answer, i) => [book(year, i + 1), answer] as const));

/** Weeks end in the order of these waits: three are fetched at once. */
const paced = (name: string, waits: ReadonlyArray<readonly [number, number]>): Pages =>
  Object.fromEntries(
    waits.flatMap(([lesson, egw], i) => [
      [`${PDF}/${name}/${i + 1}-lesson`, { wait: lesson }] as const,
      [`${PDF}/${name}/${i + 1}-egw`, { wait: egw }] as const,
    ]),
  );

const steady: ReadonlyArray<readonly [number, number]> = [
  [0, 100],
  [0, 250],
  [0, 400],
  ...Arr.makeBy(11, () => [0, 450] as const),
];

const chunks = (text: string) => `${text.length.toString(16)}\r\n${text}\r\n`;

/** The pages the suite replays. 2026's last quarter is the site's own page as it
 *  was on 24 December 2026; the rest are written by hand. */
export const PAGES: Pages = {
  [book(2026, 4)]: { file: 'pages/lessonbook-2026-q4.html.txt' },
  'https://sabbath-school-pdf.adventech.io/*': {},
  ...Object.fromEntries(
    steady.map(([, wait], i) => {
      const number = String(i + 1).padStart(2, '0');
      return [`${SITE}/SSchool/2026/4/EGW_Notes_2026_Q4_L${number}.pdf`, { wait }] as const;
    }),
  ),
  [`${SITE}/*`]: { status: '404 Not Found', body: 'no such page\n' },
  [`${PDF}/*`]: {},
  ...answers(2025, [
    { body: weeks('q1', 13) },
    { body: weeks('q2', 12) },
    { body: weeks('q3', 14) },
    { body: weeks('q4', 3) },
  ]),
  ...paced('q1', steady),
  ...paced('q2', steady),
  ...paced('q3', steady),
  ...paced('b', steady),
  [`${PDF}/c/2-lesson`]: { wait: 250 },
  [`${PDF}/d/3-lesson`]: { wait: 500 },
  ...paced('q0', [
    [0, 0],
    [0, 0],
    [400, 400],
  ]),
  ...Object.fromEntries([60, 120, 240, 480].map((wait, i) => [`${PDF}/drawn/${i}`, { wait }])),
  ...paced('q4', [
    [500, 500],
    [0, 0],
    [200, 200],
  ]),
  /** The book's own address: refused, broken, elsewhere, late, coded. */
  ...answers(2024, [
    { status: '404 Not Found', body: weeks('a', 1) },
    { status: '500 Internal Server Error', body: weeks('a', 1) },
    { body: weeks('a', 1), cut: 200 },
    { body: page('<p>No lessons.</p>') },
  ]),
  ...answers(2023, [
    { status: '302 Found', headers: [`Location: ${SITE}/moved`], body: '' },
    { status: '301 Moved Permanently', headers: ['Location: /moved'], body: '' },
    { status: '302 Found', headers: [`Location: ${SITE}/around`], body: '' },
    { status: '302 Found', headers: ['Location: http://pdf.example/book'], body: '' },
  ]),
  [`${SITE}/moved`]: { body: weeks('moved', 1) },
  [`${SITE}/around`]: { status: '302 Found', headers: ['Location: /around'], body: '' },
  'http://pdf.example/book': { body: weeks('plain', 1) },
  ...answers(2022, [
    { body: weeks('late', 1), wait: 3000 },
    { body: Bun.gzipSync(weeks('gzip', 1)), headers: ['Content-Encoding: gzip'] },
    { body: `${chunks(weeks('chunk', 1))}0\r\n\r\n`, chunked: true },
    { body: chunks(weeks('chunk', 1)), chunked: true },
  ]),
  ...answers(2021, [
    { status: '204 No Content', body: '' },
    { status: '302 Found', body: weeks('nowhere', 1) },
    { status: '203 Non-Authoritative Information', body: weeks('proxy', 1) },
    { body: new Uint8Array([...Buffer.from(weeks('bytes', 1)), 0xff, 0xc3]) },
  ]),
  /** A file's address: refused, cut, elsewhere, late, or no address at all. */
  ...answers(2020, [
    { body: linked(`${PDF}/ok`, `${PDF}/gone`) },
    { body: linked(`${PDF}/cut`, `${PDF}/ok`) },
    { body: linked(`${PDF}/moved`, `${PDF}/late`) },
    { body: linked(`${PDF}/empty`, 'http://pdf.example/plain') },
  ]),
  [`${PDF}/gone`]: { status: '410 Gone', body: 'gone' },
  [`${PDF}/cut`]: { body: 'only a part', cut: 6 },
  [`${PDF}/moved`]: {
    status: '307 Temporary Redirect',
    headers: [`Location: ${SITE}/file`],
    body: '',
  },
  [`${SITE}/file`]: { body: new Uint8Array([0x25, 0x50, 0, 0xff, 0xfe, 0x0d, 0x0a, 0x80]) },
  [`${PDF}/late`]: { wait: 2000 },
  [`${PDF}/empty`]: { body: '' },
  'http://pdf.example/plain': {},
  ...answers(2019, [
    { body: linked('/files/one.pdf', `${PDF}/ok`) },
    { body: linked('', `${PDF}/ok`) },
    { body: linked(` HTTPS://PDF.example/a b/é"?q=1&amp;r=&lt;2>\n`, `${PDF}/a#part`) },
    { body: linked('//pdf.example/x', `${PDF}/ok`) },
  ]),
  ...answers(2018, [
    { body: linked(`${PDF}/a/../b/./c%20d`, 'https:\\\\pdf.example\\back') },
    { body: linked('ftp://pdf.example/x', `${PDF}/ok`) },
    { body: linked('pdf.example/x', `${PDF}/ok`) },
    { body: linked(`${PDF}/{a,b}[1-2]`, `${PDF}?bare|^\``) },
  ]),
  /** Files are in the way of these. */
  ...answers(1950, [
    { body: linked(`${PDF}/ok`, `${PDF}/ok`) },
    { body: linked(`${PDF}/ok`, `${PDF}/ok`) },
    { body: linked(`${PDF}/ok`, `${PDF}/gone`) },
  ]),
  /** A week of three that fails when the others are in. */
  ...answers(2017, [{ body: weeks('q0', 3).replace('q0/2-lesson', 'late-gone') }]),
  [`${PDF}/late-gone`]: { status: '500 Internal Server Error', body: '', wait: 2500 },
  ...Object.fromEntries(BROKEN.map((body, i) => [book(1000 + i, 1), { body }] as const)),
  ...coded,
  /** The coding is the last answer's, not that of the one that led to it. */
  [book(199, 1)]: {
    status: '302 Found',
    headers: [`Location: ${SITE}/coded`, 'Content-Encoding: gzip'],
    body: '',
  },
  [`${SITE}/coded`]: { body: weeks('moved', 1) },
  ...drawn(7),
  ...drawn(42),
};
