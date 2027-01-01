/* oxlint-disable effect/noAsyncFunction -- a remove answers a promise, as home's own does. */

import { expect, test } from 'bun:test';
import { Option } from 'effect';
import { renderToStaticMarkup } from 'react-dom/server';

import { fieldOf } from '~/field';
import { type FurrowPlant, HOME_ICONS } from '~/home';
import { role } from '../ui/tokens';
import { standing } from '../ui/touch';
import { Layout } from './Field';
import { Furrows } from './Furrows';
import { Icon, iconUrl } from './Icon';
import type { Shown } from './known';
import { iconLines } from './probe-lines';

const nothing = () => {};

/** The controls of `markup` whose names hold `name`, each as its whole tag and what it holds. */
const controls = (markup: string, name = '') =>
  [...markup.matchAll(/<button.*?<\/button>/gs)]
    .map(([control]) => control)
    .filter((control) => control.includes(`aria-label="${name}`));

const plants: ReadonlyArray<FurrowPlant> = [
  { reference: 'Psalms 1:1', stage: 'not planted', ready: false, label: 'Psalms 1:1, not planted' },
  { reference: 'Psalms 1:2', stage: 'seed', ready: true, label: 'Psalms 1:2, seed, ready today' },
  { reference: 'Psalms 1:3', stage: 'full corn', ready: false, label: 'Psalms 1:3, full corn' },
];

const shown: Shown = {
  field: fieldOf({ _tag: 'Read', plants: new Map() }, []),
  furrows: [
    {
      id: 'psalms',
      source: { _tag: 'Passage', range: { book: 19, chapter: 1, first: 1, last: 3 } },
      kind: 'held',
      title: 'Psalms 1:1-3',
      icon: 'harp',
      caption: '3 verses · 1 ready today',
      plants,
    },
  ],
  singles: [],
  passages: { _tag: 'Read', passages: [], lists: [], singles: [] },
  greeting: { words: 'Good morning', icon: 'sun' },
  card: {
    headline: Option.some('1 verse · about 1 min'),
    parts: Option.some('1 to review'),
    action: { _tag: 'Start' },
  },
  starts: () => true,
};

const layout = (removing: boolean, over: Partial<Shown> = {}, tips = false) =>
  renderToStaticMarkup(
    <Layout
      shown={{ ...shown, ...over }}
      scheme="light"
      tips={tips}
      scrolled={0}
      onScrolled={nothing}
      removing={removing}
      onPending={nothing}
      onToday={nothing}
      onStart={nothing}
      onUproot={async () => ''}
      onAdd={nothing}
      onSettings={nothing}
      onHow={nothing}
      onGotIt={nothing}
      onOpen={nothing}
    />,
  );

test('a list is its name and caption, its plants over the soil, and no icon; its marks, chevron and soil are not heard (C8, C9, C10)', () => {
  const list = renderToStaticMarkup(
    <Furrows
      furrows={shown.furrows}
      underFirst=""
      taking="open"
      onPlant={nothing}
      onOpen={nothing}
    />,
  );
  expect(list).not.toContain('<img');
  const heard = list.replaceAll(/<(span|div) aria-hidden="true"[^>]*>[^<]*<\/\1>/g, '');
  expect(heard.replaceAll(/<[^>]*>/g, '')).toBe('Psalms 1:1-33 verses · 1 ready today');
  expect(controls(list, 'Open Psalms 1:1-3')[0]).toContain('›');
  const soil = list.lastIndexOf(role('furrow'));
  expect(soil).toBeGreaterThan(list.lastIndexOf('<button'));
});

test('a plant is a gold dot when ready over an ink dash once planted, the soil’s when not, and no word (C10, C11)', () => {
  const list = renderToStaticMarkup(
    <Furrows
      furrows={shown.furrows}
      underFirst=""
      taking="open"
      onPlant={nothing}
      onOpen={nothing}
    />,
  );
  const drawn = plants.map(({ label }) => {
    const [plant = ''] = controls(list, label);
    return {
      gold: plant.includes(role('sun')),
      ink: plant.includes(role('ink')),
      soil: plant.includes(role('soil')),
      dots: plant.split('width:8px').length - 1,
      text: plant.replaceAll(/<[^>]*>/g, ''),
    };
  });
  expect(drawn).toEqual([
    { gold: false, ink: false, soil: true, dots: 1, text: '' },
    { gold: true, ink: true, soil: false, dots: 1, text: '' },
    { gold: false, ink: true, soil: false, dots: 1, text: '' },
  ]);
});

test('while a remove is pending no control takes a press: Start is dimmed, the rest stand as they were, and Add a list is not offered (C5, C15, C16)', () => {
  const open = controls(layout(false));
  const held = controls(layout(true));
  expect(open.filter((control) => control.includes('disabled=""'))).toEqual([]);
  expect(held.filter((control) => !control.includes('disabled=""'))).toEqual([]);
  const dim = `opacity:${standing('disabled').opacity}`;
  expect(held.filter((control) => control.includes(dim))).toEqual(controls(layout(true), 'Start'));
  expect(controls(layout(false), 'Add a list')).toHaveLength(1);
  expect(controls(layout(true), 'Add a list')).toHaveLength(0);
  expect(controls(layout(true), 'Settings')).toHaveLength(1);
});

test('a card with neither a line nor a way to start is not drawn (C7)', () => {
  const card = { headline: Option.none(), parts: Option.none(), action: { _tag: 'None' } } as const;
  expect(layout(false)).toContain('data-testid="today-card"');
  expect(layout(false, { card })).not.toContain('data-testid="today-card"');
});

test('Got it stands on home only while the tips do', () => {
  expect(controls(layout(false), 'Got it')).toHaveLength(0);
  expect(controls(layout(false, {}, true), 'Got it')).toHaveLength(1);
});

test('each icon is its scheme’s own picture, and VoiceOver meets none (B12)', () => {
  const pictures = HOME_ICONS.flatMap((name) => [iconUrl(name, 'light'), iconUrl(name, 'dark')]);
  expect(new Set(pictures).size).toBe(HOME_ICONS.length * 2);
  const icon = renderToStaticMarkup(<Icon name="sun" scheme="dark" size={28} />);
  expect(icon).toContain('aria-hidden="true"');
  expect(icon).toContain(iconUrl('sun', 'dark'));
  const images = [...layout(false).matchAll(/<img[^>]*>/g)].map(([image]) => image);
  expect(images).toHaveLength(2);
  for (const image of images) expect(image).toContain('aria-hidden="true"');
});

test('the probe counts the icons that loaded and names those that failed (Q2)', () => {
  expect(iconLines(4, new Set(['sun light']), new Set())).toEqual(['icons loaded 1 of 4']);
  expect(iconLines(4, new Set(), new Set(['sun dark', 'bow light']))).toEqual([
    'icons loaded 0 of 4',
    'icons failed sun dark, bow light',
  ]);
});
