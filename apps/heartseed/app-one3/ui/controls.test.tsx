import { expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';

import { Back } from './Back';
import { look } from './look';
import { Page } from './Page';
import { Pending } from './Pending';
import { Pill } from './Pill';
import { Press } from './Press';
import { Row } from './Row';
import { areaStyle, HEIGHTS, LOOKS, standing } from './touch';

const nothing = () => {};

test('a launch not yet answered shows the reference alone: no heading, button or claim', () => {
  const drawn = renderToStaticMarkup(<Pending />);
  expect(drawn.replaceAll(/<[^>]*>/g, '')).toBe('Isaiah 41:10');
  expect(drawn).not.toMatch(/<(h\d|button|a|img)\b/);
});

test('a pill and a text control dim to 0.8 while pressed, and a row fills and does not dim', () => {
  expect(LOOKS.dim).toEqual({ property: 'opacity', value: '0.8' });
  expect(LOOKS.hearing).toEqual({ property: 'background-color', value: 'var(--hearing)' });
  expect(LOOKS.card).toEqual({ property: 'background-color', value: 'var(--card)' });
});

test('a disabled control stands at 0.6 and takes no press; a held one takes none and looks open', () => {
  expect(standing('disabled')).toEqual({ opacity: 0.6 });
  const disabled = renderToStaticMarkup(<Pill label="Begin" taking="disabled" onPress={nothing} />);
  expect(disabled).toContain('disabled=""');
  expect(disabled).toContain('opacity:0.6');
  const held = renderToStaticMarkup(<Pill label="Begin" taking="held" onPress={nothing} />);
  expect(held).toContain('disabled=""');
  expect(held).not.toContain('opacity');
});

test('no control is shorter than 44 pt, and a row is 52', () => {
  expect(Math.min(...Object.values(HEIGHTS))).toBe(44);
  expect(look.pill.minHeight).toBe(44);
  expect(look.row.minHeight).toBe(52);
});

test('a text control is touched 10 pt past each edge, a word’s peek 4', () => {
  expect(areaStyle('text')).toMatchObject({ top: -10, right: -10, bottom: -10, left: -10 });
  expect(areaStyle('peek')).toMatchObject({ top: -4, right: -4, bottom: -4, left: -4 });
});

test('the way back stands before the title, first for VoiceOver too', () => {
  const page = renderToStaticMarkup(
    <Page title="About" way={<Back to="Your field" onPress={nothing} />}>
      <Row label="Licences" onPress={nothing} />
    </Page>,
  );
  const back = page.indexOf('<button');
  expect(page.slice(back)).toStartWith('<button type="button" aria-label="Your field"');
  expect(back).toBeLessThan(page.indexOf('<h1'));
});

test('a foot sits outside the scroll', () => {
  const page = renderToStaticMarkup(
    <Page title="Heartseed" foot={<Pill label="Continue" onPress={nothing} />}>
      <p>between</p>
    </Page>,
  );
  const scroll = page.slice(
    page.indexOf('data-testid="scroll"'),
    page.indexOf('between</p></div>'),
  );
  expect(scroll).not.toContain('Continue');
  expect(page.indexOf('Continue')).toBeGreaterThan(page.indexOf('between</p></div>'));
});

test('text and its control grow: no control is given a fixed height', () => {
  const drawn = [
    <Press key="1" label="one" style={look.pill} onPress={nothing}>
      one
    </Press>,
    <Row key="2" label="two" onPress={nothing} />,
    <Pill key="3" label="three" onPress={nothing} />,
  ].map((each) => renderToStaticMarkup(each));
  for (const each of drawn) expect(each).not.toMatch(/[";](max-)?height:/);
});
